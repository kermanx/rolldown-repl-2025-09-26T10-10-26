import type { RolldownOptions } from 'rolldown'

const config: RolldownOptions = {
  input: './index.cjs',
  output: {
    'format': 'cjs',
  },
  moduleTypes: {
    '.ww': 'asset',
  },
}

export default config
