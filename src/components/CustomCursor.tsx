import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`
      }
      if (trailRef.current) {
        setTimeout(() => {
          if (trailRef.current) {
            trailRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`
          }
        }, 80)
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: '2px solid rgba(0, 200, 255, 0.8)',
          transition: 'transform 0.05s ease-out',
          mixBlendMode: 'difference',
        }}
      />
      <div
        ref={trailRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 200, 255, 0.15), transparent 70%)',
          transition: 'transform 0.15s ease-out',
        }}
      />
    </>
  )
}
