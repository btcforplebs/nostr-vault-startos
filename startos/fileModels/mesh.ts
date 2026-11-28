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
    uptime_s: z.number().catch(0),
    /** Npubs the engine has a direct link to (own devices and public seeds). */
    peers: z.array(z.string()).catch([]),
    /** Npubs with an end-to-end session; one not in `peers` is reached only through a public seed (3.3.1+). */
    sessions: z.array(z.string()).catch([]),
    error: z.string().nullable().catch(null),
    updated: z.number().catch(0),
  }),
)

/**
 * mesh-devices.json: the owner's devices, which havend writes and nv-mesh reads (NV_MESH_DEVICES unset here).
 * It can be `["npub1…"]`, `[{"npub": "npub1…", …}]` or `{"devices": [ … ]}` (nostr-vault linux/mesh/src/main.rs
 * read_devices). Anything else reads as no devices.
 */
export const meshDevices = FileHelper.json(
  { base: sdk.volumes.main, subpath: './mesh-devices.json' },
  z
    .union([
      z.array(z.unknown()),
      z
        .looseObject({ devices: z.array(z.unknown()) })
        .transform((o) => o.devices),
    ])
    .catch([])
    .transform((list) =>
      list
        .map((e) =>
          typeof e === 'string'
            ? e
            : e &&
                typeof e === 'object' &&
                typeof (e as { npub?: unknown }).npub === 'string'
              ? (e as { npub: string }).npub
              : '',
        )
        // nv-mesh writes npubs re-encoded (lowercase); bech32 allows all-caps, so match on lowercase.
        .map((n) => n.trim().toLowerCase())
        .filter((n) => n.startsWith('npub1')),
    ),
)
