import { sdk } from '../sdk'
import { setOwner } from './setOwner'
import { showBoxNpub } from './showBoxNpub'

export const actions = sdk.Actions.of()
  .addAction(setOwner)
  .addAction(showBoxNpub)
