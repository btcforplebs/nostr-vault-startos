import { meshNpub } from '../fileModels/mesh'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const showBoxNpub = sdk.Action.withoutInput(
  'show-box-npub',

  async () => ({
    name: i18n('Show box npub'),
    description: i18n(
      "The box's own mesh npub, to add on your phone or computer under My Devices",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  async () => {
    const npub = (await meshNpub.read().once())?.trim()
    if (!npub) {
      return {
        version: '1' as const,
        title: i18n('No box npub yet'),
        message: i18n(
          'The box makes its mesh npub the first time it starts. Start Nostr Vault, then run this action again.',
        ),
        result: null,
      }
    }
    return {
      version: '1' as const,
      title: i18n('Box npub'),
      message: i18n(
        'In Nostr Vault on your phone or computer: Profile > Mesh > My Devices > Add a device, then Paste instead with this npub. This is the box, not your account.',
      ),
      result: {
        type: 'single' as const,
        value: npub,
        copyable: true,
        qr: true,
        masked: false,
        launchable: false,
      },
    }
  },
)
