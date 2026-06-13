'use client'
import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'

function genNext(prev: number) {
  return Math.min(94, Math.max(12, prev + (Math.random() - 0.47) * 5))
}

function buildPath(pts: number[], W: number, H: number): string {
  if (pts.length < 2) return ''
  const xStep = W / (pts.length - 1)
  return pts.map((p, i) => {
    const x = i * xStep
    const y = H - (p / 100) * H
    if (i === 0) return `M ${x},${y}`
    const px = (i - 1) * xStep
    const py = H - (pts[i - 1] / 100) * H
    const cx = (px + x) / 2
    return `C ${cx},${py} ${cx},${y} ${x},${y}`
  }).join(' ')
}

function buildArea(pts: number[], W: number, H: number): string {
  const line = buildPath(pts, W, H)
  if (!line) return ''
  const lastX = (pts.length - 1) * (W / (pts.length - 1))
  return `${line} L ${lastX},${H} L 0,${H} Z`
}

export default function LiveChart() {
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === 'dark'

  const [pts, setPts] = useState<number[]>(() => {
    const a = [52]
    for (let i = 0; i < 59; i++) a.push(genNext(a[a.length - 1]))
    return a
  })
  const [dim, setDim] = useState({ w: 500, h: 120 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (ref.current) setDim({ w: ref.current.clientWidth, h: ref.current.clientHeight })
    })
    if (ref.current) ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setPts(p => [...p.slice(1), genNext(p[p.length - 1])])
    }, 750)
    return () => clearInterval(id)
  }, [])

  const { w, h } = dim
  const isUp = pts[pts.length - 1] >= pts[pts.length - 2]
  const lineC = isUp
    ? (dark ? '#3b7dff' : '#1a5cff')
    : (dark ? '#ff4060' : '#d63050')
  const lastX = (pts.length - 1) * (w / (pts.length - 1))
  const lastY = h - (pts[pts.length - 1] / 100) * h

  return (
    <div ref={ref} style={{ width: '100%', height: 120, position: 'relative', overflow: 'hidden' }}>
      <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="lcGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineC} stopOpacity={dark ? 0.22 : 0.14} />
            <stop offset="100%" stopColor={lineC} stopOpacity={0} />
          </linearGradient>
          <filter id="lcGlow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {[20, 40, 60, 80].map(g => (
          <line key={g} x1={0} y1={h - (g / 100) * h} x2={w} y2={h - (g / 100) * h}
            stroke={dark ? 'rgba(59,125,255,0.07)' : 'rgba(26,92,255,0.07)'}
            strokeWidth={1} strokeDasharray="4 6"
          />
        ))}
        <path d={buildArea(pts, w, h)} fill="url(#lcGrad)" />
        <path d={buildPath(pts, w, h)} fill="none" stroke={lineC} strokeWidth={2}
          strokeLinecap="round" strokeLinejoin="round" filter="url(#lcGlow)"
        />
        <circle cx={lastX} cy={lastY} r={4} fill={lineC} opacity={0.9} />
        <circle cx={lastX} cy={lastY} r={8} fill={lineC} opacity={0.15}>
          <animate attributeName="r" values="5;11;5" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0;0.2" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}
