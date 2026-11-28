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
    // The box image, nostr-vault linux/Dockerfile, published by its linux-image.yml workflow and pinned by the
    // multi-arch index digest (see UPDATING.md). For a local test build, use
    //   source: { ociLayout: { path: './image/nostr-vault-linux.oci.tar' } }
    'nostr-vault': {
      source: {
        dockerTag:
          'ghcr.io/btcforplebs/nostr-vault-linux:3.3.1-linux@sha256:5f2676d9eb65237ff9112b018f802fc949b9a3614dfdc4f40b15b08844aa20f3',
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
