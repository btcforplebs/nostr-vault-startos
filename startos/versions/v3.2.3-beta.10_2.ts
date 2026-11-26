import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v3_2_3_beta_10_2 = VersionInfo.of({
  version: '3.2.3-beta.10:2',
  releaseNotes: {
    en_US:
      "Backups also leave out the box's old mesh npub and status, so a restored box shows its new npub from the first start.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
