type CardComponent = typeof CardRoot & {
  Root: typeof CardRoot
  Header: typeof CardHeader
  Title: typeof CardTitle
  Description: typeof CardDescription
  Body: typeof CardBody
  Footer: typeof CardFooter
  Media: typeof CardMedia
  displayName?: string | undefined
}

import { CardBody } from './card-body.tsx'
import { CardDescription } from './card-description.tsx'
import { CardFooter } from './card-footer.tsx'
import { CardHeader } from './card-header.tsx'
import { CardMedia } from './card-media.tsx'
import { CardRoot } from './card-root.tsx'
import { CardTitle } from './card-title.tsx'

/** Card 单套公共面：装配根 + 部件 dot 键（`Card.Header` / `Card.Body` / …）。 */
export const Card: CardComponent = Object.assign(CardRoot, {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Body: CardBody,
  Footer: CardFooter,
  Media: CardMedia,
})

export { type CardBodyProps } from './card-body.tsx'
export { type CardDescriptionProps } from './card-description.tsx'
export { type CardFooterProps } from './card-footer.tsx'
export { type CardHeaderProps } from './card-header.tsx'
export { type CardMediaProps } from './card-media.tsx'
export { type CardRootProps, type CardRootProps as CardProps } from './card-root.tsx'
export { type CardTitleProps } from './card-title.tsx'

export { CardBody, CardDescription, CardFooter, CardHeader, CardMedia, CardRoot, CardTitle }
