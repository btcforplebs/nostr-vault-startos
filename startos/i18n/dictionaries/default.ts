export const DEFAULT_LANG = 'en_US'

const dict = {
  'Owner npub': 0,
  'The npub of the Nostr account this vault belongs to. Only this account can manage the box. Paste the npub, never the nsec: the box never holds your private key.': 1,
  'An npub: npub1 followed by 58 letters and digits': 2,
  'Set owner npub': 3,
  'Choose the Nostr account that owns this vault': 4,
  'Changing the owner hands the box to that account. Its devices then manage the vault, and the old owner can no longer.': 5,
  'Show box npub': 6,
  "The box's own mesh npub, to add on your phone or computer under My Devices": 7,
  'No box npub yet': 8,
  'The box makes its mesh npub the first time it starts. Start Nostr Vault, then run this action again.': 9,
  'Box npub': 10,
  'In Nostr Vault on your phone or computer: Profile > Mesh > My Devices > Add a device, then Paste instead with this npub. This is the box, not your account.': 11,
  'Set the Nostr account that owns this vault': 12,
  'Web UI': 13,
  'The Nostr Vault web app, the relay and the media server, all on one address': 14,
  Mesh: 15,
  'UDP for the FIPS mesh. Your own devices use it to reach the box directly on the same network': 16,
  'Set the owner npub before starting Nostr Vault': 17,
  'Web Interface': 18,
  'The web app and relay are ready': 19,
  'The web app and relay are not ready': 20,
  'The mesh is starting': 21,
  'The mesh stopped reporting': 22,
  'Waiting for a device: add the box npub (Actions > Show box npub) under Profile > Mesh > My Devices': 23,
  'Devices on the mesh': 24,
  direct: 25,
  'through a public seed (slower)': 26,
  'The network blocks the mesh (UDP): nothing linked, not even a public seed': 27,
  'The mesh is up, no device connected right now': 28,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
