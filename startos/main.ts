import { meshStatus } from './fileModels/mesh'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { dataDir, isLanIpv4, meshUdpPort, uiPort } from './utils'

/** status.json is written every 5 s; older than this, nv-mesh is not running. */
const meshStaleSeconds = 30

export const main = sdk.setupMain(async ({ effects }) => {
  const owner = await storeJson.read((s) => s.owner).const(effects)
  if (!owner) {
    throw new Error(i18n('Set the owner npub before starting Nostr Vault'))
  }

  // The LAN IPv4 addresses StartOS forwards the mesh port on (not the bridge, loopback, or ones the user turned off). nv-mesh offers these to own devices instead of the
  // container's bridge address, which a phone can't reach (nostr-vault linux/mesh/README.md, NV_MESH_LAN_ADDR).
  const lanAddrs =
    (await sdk.host
      .getOwn(effects, 'mesh', (host) => {
        const addrs = host?.bindingRanges[meshUdpPort]?.addresses
        const off = new Set((addrs?.disabled ?? []).map(([h]) => h))
        return (addrs?.available ?? [])
          .filter(
            (a) =>
              !a.public &&
              a.metadata.kind === 'ipv4' &&
              isLanIpv4(a.hostname, a.metadata.gateway) &&
              !off.has(a.hostname),
          )
          .map((a) => a.hostname)
          .sort()
      })
      .const()) ?? []

  const env: Record<string, string> = {
    NV_OWNER: owner,
    NV_DATA_DIR: dataDir,
    NV_PORT: String(uiPort),
    // StartOS updates the box: the app's Update button says so (havend answers "managed").
    NV_UPDATE_VIA: 'startos',
    // Set and empty: Storage > Move is off, StartOS owns the disk.
    NV_MOVE_ROOT: '',
    NV_MESH_UDP_PORT: String(meshUdpPort),
  }
  // Unset when StartOS lists no LAN address: nv-mesh then reads its own interfaces, and the mesh still works
  // through the relays and seeds, only not LAN-direct.
  if (lanAddrs.length) env.NV_MESH_LAN_ADDR = lanAddrs.join(',')

  return sdk.Daemons.of(effects)
    .addDaemon('box', {
      subcontainer: sdk.SubContainer.of(
        effects,
        { imageId: 'nostr-vault' },
        sdk.Mounts.of().mountVolume({
          volumeId: 'main',
          subpath: null,
          mountpoint: dataDir,
          readonly: false,
        }),
        'nostr-vault-sub',
      ),
      // tini + supervise.sh: starts as root to set up /data, then runs havend (uid 10002) and nv-mesh (uid 10001)
      // with no privileges left, so the mesh key is kept from havend.
      exec: {
        command: sdk.useEntrypoint(),
        runAsInit: true,
        env,
      },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('The web app and relay are ready'),
            errorMessage: i18n('The web app and relay are not ready'),
          }),
      },
      requires: [],
    })
    .addHealthCheck('mesh', {
      ready: {
        display: i18n('Mesh'),
        fn: async () => {
          const s = await meshStatus.read().once()
          if (!s || s.updated === 0) {
            return {
              result: 'loading',
              message: i18n('The mesh is starting'),
            }
          }
          if (Date.now() / 1000 - s.updated > meshStaleSeconds) {
            return {
              result: 'failure',
              message: i18n('The mesh stopped reporting'),
            }
          }
          // With no devices nv-mesh waits and reports that in `error` too, so this comes first.
          if (s.devices === 0) {
            return {
              result: 'success',
              message: i18n(
                'Waiting for a device: add the box npub (Actions > Show box npub) under Profile > Mesh > My Devices',
              ),
            }
          }
          if (s.error) {
            return { result: 'failure', message: s.error }
          }
          return {
            result: 'success',
            message: s.running
              ? i18n('The mesh is up for your devices')
              : i18n('The mesh is starting'),
          }
        },
      },
      requires: ['box'],
    })
})
