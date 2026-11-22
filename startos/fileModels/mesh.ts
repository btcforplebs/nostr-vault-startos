import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Files nv-mesh writes in the vault's data folder (nostr-vault linux/mesh/README.md). Read only, never written here.

/** mesh/npub: the box's mesh npub, made on first start. */
export const meshNpub = FileHelper.string({
  base: sdk.volumes.main,
  subpath: './mesh/npub',
})

/** mesh/status.json: written every 5 s (the engine's status plus npub, devices, error, updated). */
export const meshStatus = FileHelper.json(
  { base: sdk.volumes.main, subpath: './mesh/status.json' },
  z.looseObject({
    running: z.boolean().catch(false),
    npub: z.string().nullable().catch(null),
    devices: z.number().catch(0),
    error: z.string().nullable().catch(null),
    updated: z.number().catch(0),
  }),
)
