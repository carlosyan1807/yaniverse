'use client'

import { createContext } from '#/utils/index.ts'

export const [ToastDurationContext, useToastDuration] = createContext<number>({
  name: 'ToastDuration',
  strict: false,
  defaultValue: 5000,
})
