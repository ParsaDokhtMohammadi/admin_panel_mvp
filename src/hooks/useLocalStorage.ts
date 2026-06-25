import { useCallback, useEffect, useState } from 'react'
import { lsGet, lsSet } from '../utils/localStorage'

const LS_EVENT = 'ls-update'

export function useLocalStorage<T>(key: string, initial: T): [T, (val: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => lsGet<T>(key, initial))

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string }>).detail
      if (detail.key === key) {
        setValue(lsGet<T>(key, initial))
      }
    }
    window.addEventListener(LS_EVENT, handler)
    return () => window.removeEventListener(LS_EVENT, handler)
  }, [key, initial])

  const setter = useCallback(
    (val: T | ((prev: T) => T)) => {
      setValue(prev => {
        const next = typeof val === 'function' ? (val as (p: T) => T)(prev) : val
        lsSet(key, next)
        window.dispatchEvent(new CustomEvent(LS_EVENT, { detail: { key } }))
        return next
      })
    },
    [key],
  )

  return [value, setter]
}
