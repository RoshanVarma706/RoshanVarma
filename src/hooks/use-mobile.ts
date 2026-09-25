import * as React from "react"

const MOBILE_BREAKPOINT = 768

/** Tracks whether the viewport is below the mobile breakpoint (SSR-safe). */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    // Subscribe first; the change event also fires the initial value in
    // modern browsers, avoiding a synchronous setState inside the effect.
    const onChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const raf = requestAnimationFrame(() => {
      setIsMobile(mql.matches)
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  return !!isMobile
}
