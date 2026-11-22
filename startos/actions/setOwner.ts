import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { npubPattern } from '../utils'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  owner: Value.text({
    name: i18n('Owner npub'),
    description: i18n(
      'The npub of the Nostr account this vault belongs to. Only this account can manage the box. Paste the npub, never the nsec: the box never holds your private key.',
    ),
    required: true,
    default: null,
    placeholder: 'npub1…',
    patterns: [
      {
        regex: npubPattern,
        description: i18n('An npub: npub1 followed by 58 letters and digits'),
      },
    ],
  }),
})

export const setOwner = sdk.Action.withInput(
  'set-owner',

  async () => ({
    name: i18n('Set owner npub'),
    description: i18n('Choose the Nostr account that owns this vault'),
    warning: i18n(
      'Changing the owner hands the box to that account. Its devices then manage the vault, and the old owner can no longer.',
    ),
    allowedStatuses: 'only-stopped',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({
    owner: (await storeJson.read((s) => s.owner).once()) ?? undefined,
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { owner: input.owner.trim() })
  },
)
