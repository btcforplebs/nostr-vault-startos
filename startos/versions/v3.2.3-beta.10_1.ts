import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v3_2_3_beta_10_1 = VersionInfo.of({
  version: '3.2.3-beta.10:1',
  releaseNotes: {
    en_US:
      'The mesh is offered only on LAN addresses: loopback and the StartOS bridge are left out.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
