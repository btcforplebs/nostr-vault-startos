# Nostr Vault for StartOS

[Nostr Vault](https://github.com/btcforplebs/nostr-vault) packaged for StartOS 0.4 (SDK `@start9labs/start-sdk`
4.1.0). This README is the technical reference; `instructions.md` is what the user sees.

## Image and arches

One image, the nostr-vault box image (`linux/Dockerfile`), for `x86_64` and `aarch64`. `emulateMissing: false`:
nv-mesh is native code, and there is no riscv64 build. See `UPDATING.md` for where the image comes from.

## Volumes

| Volume | Mount | What |
|---|---|---|
| `main` | `/data` in the box | The vault: `box/`, `vault/`, `mesh-devices.json`, and `mesh/` (nv-mesh's: `key/` 0700, `npub`, `status.json`) |
| `startos` | not mounted | `store.json`: the owner npub set by the action |

## Processes

One daemon, `box`: the image's entrypoint (tini, `linux/supervise.sh`) with `runAsInit`. It starts as root to set
the owners of `/data` and `/data/mesh`, then runs havend as uid 10002 and nv-mesh as uid 10001, each with no
capabilities, and restarts either one if it exits. The mesh key is readable by nv-mesh alone.

Environment set by `startos/main.ts`:

| Var | Value | Why |
|---|---|---|
| `NV_OWNER` | the npub from **Set owner npub** | The box never starts unclaimed (no claim mode here) |
| `NV_DATA_DIR`, `NV_PORT` | `/data`, `8080` | As the image |
| `NV_UPDATE_VIA` | `startos` | havend answers `managed`; the web app says to update from the Marketplace |
| `NV_MOVE_ROOT` | empty | Storage › Move is off; StartOS owns the disk |
| `NV_MESH_UDP_PORT` | `47821` | A fixed port StartOS forwards (below) |
| `NV_MESH_LAN_ADDR` | the server's LAN IPv4s on the `mesh` range, minus `lxcbr0`, `lo`, 127/8, 169.254/16 and addresses the user turned off | Offered to own devices instead of the `lxcbr0` bridge address. Unset when StartOS lists none: the mesh still works through relays and seeds |

Reading the LAN addresses with `.const()` restarts the box when they change (a new DHCP lease).

## Interfaces

| Host | Binding | Interface |
|---|---|---|
| `ui` | `bindPort(8080, http)`, StartOS adds TLS | `ui` (type `ui`): web app, relay websocket (same origin, so `wss://`), Blossom and `/api/box/` (NIP-98, owner only) |
| `mesh` | `bindPortRange(47821, 2 ports)`, same port outside | `mesh` (range, `api`): FIPS UDP. SDK 4.1.0 ranges bind TCP and UDP; only UDP 47821 is used |

HTTP traffic reaches havend from the StartOS proxy, never from loopback, so it is never mistaken for mesh traffic.
Owner rights are always NIP-98/NIP-42.

## Health checks

- **Web Interface**: port 8080 listening.
- **Mesh**: reads `mesh/status.json` (written every 5 s). Starting, stale (> 30 s, failure), nv-mesh's own error
  (failure), "Waiting for a device" when no device is listed. Running: counts the owner's devices with a session,
  `direct` (also in `peers`) or `through a public seed` (in `sessions` only, nostr-vault `MeshReach`). Up 30 s+ with
  no link at all, not even a seed: "The network blocks the mesh (UDP)" (failure).

## Actions

- **Set owner npub** (`set-owner`, only while stopped): writes `store.json`. A critical task on install, so the
  service can't start without it. Changing it later hands the box to the new account.
- **Show box npub** (`show-box-npub`, any status): `mesh/npub`, copyable and as a QR code.

## Backups

`main` and `startos` volumes, rsync with `exclude: ['/mesh/key/', '/mesh/npub', '/mesh/status.json']`. A restored box makes a new mesh npub on first
start and the owner adds it under My Devices again; the old key never leaves the box.

## Not in this package

- Storage › Move vault (off), the in-app updater (the Marketplace updates), the tray and window (headless).
- The S3 backup settings action from the plan; the vault's own S3 backup still works from the web app.
