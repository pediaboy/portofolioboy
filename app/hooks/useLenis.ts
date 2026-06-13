'use client'
import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

let globalLenis: Lenis | null = null
export const getLenis = () => globalLenis

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
    })
    globalLenis = lenis

    let raf: number
    function frame(time: number) {
      lenis.raf(time)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      globalLenis = null
    }
  }, [])
}
