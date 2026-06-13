'use client'
import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { useScrollProgress } from '../hooks/useScrollProgress'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const rafRef = useRef<number>(0)
  const { resolvedTheme } = useTheme()
  const { progress } = useScrollProgress()
  const progressRef = useRef(progress)

  useEffect(() => { progressRef.current = progress }, [progress])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Init nodes
    const COUNT = 38
    nodesRef.current = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 2 + Math.random() * 2.5,
    }))

    const isDark = () => resolvedTheme === 'dark'

    const draw = () => {
      const W = canvas.width
      const H = canvas.height
      const dark = isDark()
      const scroll = progressRef.current

      ctx.clearRect(0, 0, W, H)

      // Mesh gradient blobs
      const blobs = [
        { x: W * 0.15 + scroll * W * 0.12, y: H * 0.2,  r: W * 0.42, c1: dark ? 'rgba(26,60,160,0.13)' : 'rgba(26,92,255,0.07)' },
        { x: W * 0.85 - scroll * W * 0.08, y: H * 0.55, r: W * 0.38, c1: dark ? 'rgba(80,20,180,0.1)'  : 'rgba(100,80,255,0.05)' },
        { x: W * 0.5,                       y: H * 0.85, r: W * 0.32, c1: dark ? 'rgba(10,80,200,0.09)' : 'rgba(30,100,255,0.05)' },
      ]

      blobs.forEach(b => {
        const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        grd.addColorStop(0, b.c1)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.fillRect(0, 0, W, H)
      })

      // Update + draw nodes
      const nodeColor  = dark ? 'rgba(90,140,255,0.55)' : 'rgba(26,92,255,0.35)'
      const lineColor  = dark ? 'rgba(80,130,255,0.12)' : 'rgba(26,92,255,0.09)'
      const DIST = 160

      nodesRef.current.forEach(n => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > W) n.vx *= -1
        if (n.y < 0 || n.y > H) n.vy *= -1

        // Draw node
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = nodeColor
        ctx.fill()
      })

      // Draw lines between close nodes
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const a = nodesRef.current[i]
          const b = nodesRef.current[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < DIST) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = lineColor
            ctx.lineWidth = (1 - d / DIST) * 1.2
            ctx.stroke()
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [resolvedTheme])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 1,
      }}
    />
  )
}
