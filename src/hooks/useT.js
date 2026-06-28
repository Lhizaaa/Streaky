import { useCallback } from 'react'
import { useStore } from './useStore'
import { translate } from '../lib/i18n'

/**
 * Returns a translator bound to the current language plus the language code.
 * Usage: const { t, lang } = useT(); t('nav.home')
 */
export function useT() {
  const { settings } = useStore()
  const lang = settings.language
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang])
  return { t, lang }
}
