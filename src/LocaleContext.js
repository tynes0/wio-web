import { createContext, useContext } from 'react'

export const LocaleContext = createContext({
  locale: 'en',
  setLocale: () => {},
  t: (value) => value,
})

export const useLocale = () => useContext(LocaleContext)
