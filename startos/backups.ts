import { sdk } from './sdk'

// The whole vault, minus the box's mesh key. A restored box makes a new mesh npub and the owner approves it again
// under My Devices (nostr-vault linux/mesh/README.md): the key is a device identity, made again by design, and a
// copied key would let a restored box pose as one that is still running. mesh/npub and mesh/status.json describe
// that key, so they stay out too: else havend reads the old box npub on the first start after a restore (seen on
// StartOS 0.4.2.1). The patterns are relative to the volume.
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withOptions({
    exclude: ['/mesh/key/', '/mesh/npub', '/mesh/status.json'],
  })
    .addVolume('main')
    .addVolume('startos'),
)
