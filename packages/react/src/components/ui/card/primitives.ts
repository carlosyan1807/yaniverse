'use client'

import { ark } from '@ark-ui/react/factory'
import type { ComponentProps } from 'react'

import { cardRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext } from '#/components/shared/index.ts'

/** Card primitives：recipe part 的薄绑定（root / header / title / description / body / footer / media）。无行为语义。 */
const { withProvider, withContext, useStyleContext, usePartProps } = createStyleContext(cardRecipe, { name: 'Card' })

export const Root = withProvider(ark.div, 'root')

export const Header = withContext(ark.div, 'header')

export const Title = withContext(ark.h3, 'title')

export const Description = withContext(ark.p, 'description')

export const Body = withContext(ark.div, 'body')

export const Footer = withContext(ark.div, 'footer')

export const Media = withContext(ark.figure, 'media')

export const partAttrs = createPartAttrs(cardRecipe, 'card')

export { usePartProps, useStyleContext }

export interface RootProps extends ComponentProps<typeof Root> {}

export interface HeaderProps extends ComponentProps<typeof Header> {}

export interface TitleProps extends ComponentProps<typeof Title> {}

export interface DescriptionProps extends ComponentProps<typeof Description> {}

export interface BodyProps extends ComponentProps<typeof Body> {}

export interface FooterProps extends ComponentProps<typeof Footer> {}

export interface MediaProps extends ComponentProps<typeof Media> {}
