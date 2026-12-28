import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursor = useRef(null)

  useEffect(() => {
    const dot = cursor.current
    const enabled = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)'
    )

    function hide() {
      dot.hidden = true
    }

    function onMediaChange() {
      if (!enabled.matches) hide()
    }

    function move(event) {
      if (!enabled.matches || event.pointerType !== 'mouse') {
        hide()
        return
      }
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      dot.hidden = false
    }

    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    enabled.addEventListener('change', onMediaChange)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      enabled.removeEventListener('change', onMediaChange)
    }
  }, [])

  return <div className="cursor" ref={cursor} aria-hidden="true" hidden />
}
