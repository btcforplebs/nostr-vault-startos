import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v3_3_0_0 = VersionInfo.of({
  version: '3.3.0:0',
  releaseNotes: {
    en_US:
      'Nostr Vault 3.3.0: pair a phone from the box page with a scan and check words, Desktop Vaults, and trust rank worked out on the box for your phones. The image is now the published one, pinned by digest.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
