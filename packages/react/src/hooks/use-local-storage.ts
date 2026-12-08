import { createStorageHelper } from '@yaniverse/toolkit/browser'

import { createUseLocalStorage } from './factory/create-use-local-storage.ts'
import { createUseLocalStorageState } from './factory/create-use-local-storage-state.ts'

const localStorageHelper = createStorageHelper({ type: 'local' })

export const useLocalStorage = createUseLocalStorage(localStorageHelper)

export const useLocalStorageState = createUseLocalStorageState(localStorageHelper)
