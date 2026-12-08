import { RawColors } from './components/raw-colors.tsx'
import { SemanticColors } from './components/semantic-colors.tsx'
import preview from './config/preview.tsx'

const meta = preview.meta({
  title: '设计',
  tags: ['!autodocs', 'noPanel'],
})

export default meta

export const Palettes = meta.story({ name: 'Raw Colors', render: () => <RawColors /> })
export const Colors = meta.story({ name: 'Semantic Colors', render: () => <SemanticColors /> })
