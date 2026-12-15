import { buttonRecipe } from '@yaniverse/design/recipes'
import type { ButtonProps } from '@yaniverse/react/components'
import { Button } from '@yaniverse/react/components'

const roundedOptions = Object.keys(buttonRecipe.variants.rounded) as ButtonProps['rounded'][]

export default function Example() {
  return (
    <div className="grid grid-cols-6 gap-4">
      {roundedOptions.map((rounded) => (
        <Button key={rounded} rounded={rounded}>
          {rounded}
        </Button>
      ))}
    </div>
  )
}
