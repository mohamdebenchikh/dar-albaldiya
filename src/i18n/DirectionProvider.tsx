import { useEffect, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

const rtlLangs = ['ar']

export default function DirectionProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation()

  useEffect(() => {
    const dir = rtlLangs.includes(i18n.language) ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return <>{children}</>
}
