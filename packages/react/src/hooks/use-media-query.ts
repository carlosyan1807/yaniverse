import { createMediaQueryHelper } from '@yaniverse/toolkit/browser'

import { createUseMediaQuery } from './factory/create-use-media-query.ts'

const mediaQueryHelper = createMediaQueryHelper()

export const useMediaQuery = createUseMediaQuery(mediaQueryHelper)
