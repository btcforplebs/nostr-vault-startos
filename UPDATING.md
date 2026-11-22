# Updating

**Upstream** is the box image built from `linux/Dockerfile` in
[btcforplebs/nostr-vault](https://github.com/btcforplebs/nostr-vault): one container that runs havend (the vault,
relay, Blossom and web app) and nv-mesh (the FIPS mesh) under `linux/supervise.sh`.

## Where the pin lives

`startos/manifest/index.ts`, `images['nostr-vault'].source`.

- **Local and test builds** read `./image/nostr-vault-linux.oci.tar`, a two-arch OCI archive (git-ignored). Build it
  from the nostr-vault checkout at the commit you want, on a machine with buildx and an amd64 emulator:

  ```sh
  docker buildx build --platform linux/amd64,linux/arm64 -f linux/Dockerfile \
    --build-arg NV_COMMIT=$(git rev-parse --short=12 HEAD) --provenance=false \
    -o type=oci,dest=nostr-vault-linux.oci.tar .
  ```

- **Store releases** use the published image pinned by its multi-arch index digest, which the nostr-vault
  `linux-image.yml` workflow writes into the Linux release notes:

  ```ts
  source: { dockerTag: 'ghcr.io/btcforplebs/nostr-vault-linux:<version>@sha256:<index digest>' }
  ```

## Bumping

1. Point the image at the new release (above).
2. Bump `startos/versions/current.ts` to `<nostr-vault version>:0` (ExVer), moving the old one into `other` in
   `startos/versions/index.ts` if it needs a migration.
3. Check the box's environment in `startos/main.ts` against `linux/README.md` and `linux/mesh/README.md` for new or
   renamed `NV_*` settings.
4. `make` (runs `tsc --noEmit`, the SDK lint, prettier and `start-cli s9pk pack` for both arches).
