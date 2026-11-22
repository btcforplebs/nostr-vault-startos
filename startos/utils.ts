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

/** The StartOS bridge gateway: never a LAN address a phone can reach. */
export const bridgeGateway = 'lxcbr0'

/** A bech32 npub, as linux/supervise.sh checks it. */
export const npubPattern = '^npub1[02-9ac-hj-np-z]{58}$'
