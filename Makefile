# Both arches the box image is built for (nostr-vault linux/Dockerfile). Keep in step with the manifest's `arch`.
ARCHES := x86 arm
# overrides to s9pk.mk must precede the include statement
include node_modules/@start9labs/start-sdk/s9pk.mk
