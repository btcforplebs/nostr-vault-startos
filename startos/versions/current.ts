import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.3.1:0',
  releaseNotes: {
    en_US:
      'Nostr Vault 3.3.1: the Mesh health line says how many of your devices are on the mesh, directly or through a public seed (slower), and says so when the network blocks the mesh. The box reports seed-routed sessions so phones on the next app update show "On the mesh through a public seed" instead of Offline. Also in this build: the vault engine and web app changes since 3.3.0.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
