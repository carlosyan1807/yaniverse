import { tableRecipe } from '@yaniverse/design/recipes'

import { StaticTable } from './shared.tsx'

const densityOptions = Object.keys(tableRecipe.variants.density)

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      {densityOptions.map((density) => (
        <StaticTable
          key={density}
          columnHeaderProps={{ density: density as keyof typeof tableRecipe.variants.density }}
          cellProps={{ density: density as keyof typeof tableRecipe.variants.density }}
          rootProps={{ density: density as keyof typeof tableRecipe.variants.density }}
        />
      ))}
    </div>
  )
}
