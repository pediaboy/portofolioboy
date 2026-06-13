'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function generatePoint(prev: number): number {
  const change = (Math.random() - 0.48) * 4
  return Math.min(95, Math.max(15, prev + change))
}

function buildPath(points: number[], width: number, height: number): string {
  if (points.length < 2) return ''
  const xStep = width / (points.length - 1)

  return points.map((p, i) => {
    const x = i * xStep
    const y = height - (p / 100) * height
    if (i === 0) return `M ${x},${y}`

    const prevX = (i - 1) * xStep
    const prevY = height - (points[i - 1] / 100) * height
    const cx = (prevX + x) / 2
    return `C ${cx},${prevY} ${cx},${y} ${x},${y}`
  }).join(' ')
}

function buildAreaPath(points: number[], width: number, height: number): string {
  const linePath = buildPath(points, width, height)
  if (!linePath) return ''
  const lastX = (points.length - 1) * (width / (points.length - 1))
  return `${linePath} L ${lastX},${height} L 0,${height} Z`
}

export default function LiveChart() {
  const [points, setPoints] = useState<number[]>(() => {
    const arr = [55]
    for (let i = 0; i < 59; i++) arr.push(generatePoint(arr[arr.length - 1]))
    return arr
  })
  const [dimensions, setDimensions] = useState({ width: 600, height: 140 })
  const containerRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        })
      }
    })
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setPoints(prev => {
        const next = [...prev.slice(1), generatePoint(prev[prev.length - 1])]
        return next
      })
    }, 800)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const { width, height } = dimensions
  const linePath  = buildPath(points, width, height)
  const areaPath  = buildAreaPath(points, width, height)
  const lastY     = height - (points[points.length - 1] / 100) * height
  const lastX     = width
  const isUp      = points[points.length - 1] >= points[points.length - 2]
  const lineColor = isUp ? '#3b7dff' : '#ff4060'
  const glowColor = isUp ? 'rgba(59,125,255,0.4)' : 'rgba(255,64,96,0.3)'

  // Horizontal grid lines
  const gridLines = [20, 40, 60, 80]

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: 140,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg
        width={width}
        height={height}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={lineColor} stopOpacity={0.18} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {gridLines.map(g => (
          <line
            key={g}
            x1={0} y1={height - (g / 100) * height}
            x2={width} y2={height - (g / 100) * height}
            stroke="rgba(26,92,255,0.08)"
            strokeWidth={1}
            strokeDasharray="4 6"
          />
        ))}

        {/* Area fill */}
        <path d={areaPath} fill="url(#areaGrad)" />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke={lineColor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* Pulsing dot at end */}
        <circle cx={lastX} cy={lastY} r={5} fill={lineColor} opacity={0.9} />
        <circle cx={lastX} cy={lastY} r={9} fill={lineColor} opacity={0.15}>
          <animate attributeName="r" values="6;12;6" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.25;0;0.25" dur="1.6s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}
