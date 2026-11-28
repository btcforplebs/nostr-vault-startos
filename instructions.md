# Nostr Vault

Nostr Vault keeps a copy of your Nostr notes, lists, messages and media on this server. It is owned by one Nostr
account, and your phones and computers running Nostr Vault use it as your home vault.

## First start

1. Run the **Set owner npub** action and paste your account's **npub** (never your nsec: the box never holds your
   private key). Nostr Vault won't start until this is set.
2. Start the service, then open the **Web UI**. Sign in with the same account (a signer extension or a bunker).

The Web UI is served over HTTPS with your server's certificate. A phone or computer that opens it by its `.local`
address or LAN IP needs your server's root CA installed and trusted, as for every other service here.

## Pair your devices over the mesh

1. Run **Show box npub**. This is the box's own mesh identity, not your account.
2. In Nostr Vault on your phone or computer: **Profile › Mesh › My Devices › Add a device**, then **Paste instead**
   with the box npub. Approve the device on the box when the Web UI asks.

The **Mesh** health check says "Waiting for a device" until the first device is added. Away from home, devices
reach the box through the mesh's relays and seeds, with no router ports. On the same network they link directly.
Once a device is connected, the check says how many are on the mesh directly and how many through a public seed
(slower: the direct UDP link was blocked). If it says the network blocks the mesh, nothing on UDP gets out: check
the router or firewall in front of the server.

## Updates

Update Nostr Vault from the StartOS Marketplace. The app's own Update button says the same.

## Backups

StartOS backups copy the whole vault except the box's mesh key. After a restore, the box has a new mesh npub: run
**Show box npub** again and add it under My Devices on each device (you can remove the old one).

## Storage

The vault lives on the StartOS data drive. The app's **Storage › Move vault** is turned off here.
