import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v3_3_0_0 } from './v3.3.0_0'
import { v3_2_3_beta_10_0 } from './v3.2.3-beta.10_0'
import { v3_2_3_beta_10_1 } from './v3.2.3-beta.10_1'
import { v3_2_3_beta_10_2 } from './v3.2.3-beta.10_2'

export const versionGraph = VersionGraph.of({
  current,
  other: [v3_3_0_0, v3_2_3_beta_10_2, v3_2_3_beta_10_1, v3_2_3_beta_10_0],
})
