import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.3-beta.10:0',
  releaseNotes: {
    en_US: 'First StartOS package of Nostr Vault.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
