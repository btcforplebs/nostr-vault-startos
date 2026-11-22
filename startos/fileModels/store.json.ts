import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// The package's own settings, on the `startos` volume (never inside the vault's /data).
const shape = z.looseObject({
  /** The owner's npub: havend's NV_OWNER. Set by the "Set owner npub" action. */
  owner: z.string().nullable().catch(null),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: './store.json' },
  shape,
)
