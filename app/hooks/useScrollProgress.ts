'use client'
import { useState, useEffect } from 'react'
import { getLenis } from './useLenis'

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement
      const totalHeight = el.scrollHeight - el.clientHeight
      const current = window.scrollY
      setScrollY(current)
      setProgress(totalHeight > 0 ? current / totalHeight : 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { progress, scrollY }
}
