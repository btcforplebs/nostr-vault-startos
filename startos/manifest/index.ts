import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'nostr-vault',
  title: 'Nostr Vault',
  license: 'MIT',
  packageRepo: 'https://github.com/btcforplebs/nostr-vault-startos',
  upstreamRepo: 'https://github.com/btcforplebs/nostr-vault',
  marketingUrl: 'https://nostrvault.app/',
  donationUrl: null,
  description: { short, long },
  // main: the vault's data folder (/data in the image). startos: this package's own settings.
  volumes: ['main', 'startos'],
  images: {
    // The box image, nostr-vault linux/Dockerfile, both arches in one OCI archive (see UPDATING.md).
    // A store release swaps this for the published image pinned by digest:
    //   source: { dockerTag: 'ghcr.io/btcforplebs/nostr-vault-linux:<version>@sha256:<index digest>' }
    'nostr-vault': {
      source: {
        ociLayout: { path: './image/nostr-vault-linux.oci.tar' },
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
  hardwareRequirements: {
    // The .deb caps the vault at 1.5 GiB and the mesh at 512 MiB.
    ram: 2 * 1024 ** 3,
  },
})
