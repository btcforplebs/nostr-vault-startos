import { sdk } from './sdk'

// The whole vault, minus the box's mesh key. A restored box makes a new mesh npub and the owner approves it again
// under My Devices (nostr-vault linux/mesh/README.md): the key is a device identity, made again by design, and a
// copied key would let a restored box pose as one that is still running. The pattern is relative to the volume.
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withOptions({ exclude: ['/mesh/key/'] })
    .addVolume('main')
    .addVolume('startos'),
)
