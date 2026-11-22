import { setOwner } from '../actions/setOwner'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// The box is never claimed by whoever visits first: it won't start until the owner is set here.
export const taskSetOwner = sdk.setupOnInit(async (effects) => {
  if (await storeJson.read((s) => s.owner).once()) return
  await sdk.action.createOwnTask(effects, setOwner, 'critical', {
    reason: i18n('Set the Nostr account that owns this vault'),
  })
})
