// Ports and paths shared by main.ts, interfaces.ts and the actions. They match the box image
// (nostr-vault linux/Dockerfile and linux/supervise.sh).

/** havend: the relay websocket, Blossom, the web app and the owner-only /api/box/. */
export const uiPort = 8080

/**
 * nv-mesh's UDP port. Fixed (not 0) because StartOS forwards a declared range, and the same number inside and
 * outside, because the host's masquerade keeps the port and own devices are told this one.
 * A range is 2 ports at least; nv-mesh uses the first.
 */
export const meshUdpPort = 47821
export const meshUdpPorts = 2

/** The box's data folder in the image (NV_DATA_DIR). The `main` volume is mounted here. */
export const dataDir = '/data'

/**
 * Whether an IPv4 address StartOS lists for a binding is one a phone on the LAN can reach. StartOS also lists the
 * container bridge (gateway `lxcbr0`, 10.0.3.1) and loopback (gateway `lo`, 127.0.0.1); nv-mesh refuses those in
 * NV_MESH_LAN_ADDR and would exit at every start (seen on StartOS 0.4.2.1).
 */
export function isLanIpv4(hostname: string, gateway: string): boolean {
  if (gateway === 'lxcbr0' || gateway === 'lo') return false
  return !/^(127\.|169\.254\.|0\.)/.test(hostname)
}

/** A bech32 npub, as linux/supervise.sh checks it. */
export const npubPattern = '^npub1[02-9ac-hj-np-z]{58}$'
