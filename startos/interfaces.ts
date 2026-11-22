import { i18n } from './i18n'
import { sdk } from './sdk'
import { meshUdpPort, meshUdpPorts, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // havend: the web app, the relay websocket (same origin, so wss:// over StartOS TLS) and Blossom.
  const ui = sdk.MultiHost.of(effects, 'ui')
  const uiOrigin = await ui.bindPort(uiPort, { protocol: 'http' })
  const uiReceipt = await uiOrigin.export([
    sdk.createInterface(effects, {
      name: i18n('Web UI'),
      id: 'ui',
      description: i18n(
        'The Nostr Vault web app, the relay and the media server, all on one address',
      ),
      type: 'ui',
      masked: false,
      schemeOverride: null,
      username: null,
      path: '',
      query: {},
    }),
  ])

  // nv-mesh's UDP port (this SDK binds a range for TCP and UDP; only UDP is used), forwarded at the same number so a phone on the same Wi-Fi links directly.
  const mesh = sdk.MultiHost.of(effects, 'mesh')
  const meshRange = await mesh.bindPortRange({
    internalStartPort: meshUdpPort,
    externalStartPort: meshUdpPort,
    numberOfPorts: meshUdpPorts,
  })
  await meshRange.export(
    sdk.createRangeInterface(effects, {
      id: 'mesh',
      name: i18n('Mesh'),
      description: i18n(
        'UDP for the FIPS mesh. Your own devices use it to reach the box directly on the same network',
      ),
    }),
  )

  return [uiReceipt]
})
