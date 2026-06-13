'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import FadeUp, { BlurIn, StaggerContainer, StaggerItem } from './components/FadeUp'
import LiveChart from './components/LiveChart'

const GalaxyBackground = dynamic(() => import('./components/GalaxyBackground'), { ssr: false })

const PROJECTS = [
  {
    title: 'RITEL COMMUNITY.ID',
    desc: 'Full-stack trading community platform with tiered VIP access, real-time market data, bandarmologi, and AI-powered analysis tools.',
    stack: ['Next.js', 'TradingView', 'AI Agent'],
    href: 'https://ritelcommunity.web.id',
    accent: '#1a5cff',
    featured: true,
  },
  {
    title: 'E-Commerce Suite',
    desc: 'High-performance product catalog and checkout system built for conversion. Sub-100ms load times across Southeast Asia CDN.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    href: '#projects',
    accent: '#a78bfa',
    featured: false,
  },
  {
    title: 'DeFi Dashboard',
    desc: 'Real-time decentralized finance portfolio tracker. Multi-chain support, live PnL, and automated rebalancing triggers.',
    stack: ['Web3.js', 'Ethers.js', 'Next.js'],
    href: '#projects',
    accent: '#00d68f',
    featured: false,
  },
  {
    title: 'SaaS Analytics Platform',
    desc: 'Business intelligence dashboard built for high-volume data teams. Handles 500M+ events per day with sub-second query response.',
    stack: ['TypeScript', 'Clickhouse', 'D3.js'],
    href: '#projects',
    accent: '#f0b429',
    featured: false,
  },
]

const SKILLS = [
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'GraphQL', 'REST API'] },
  { group: 'Trading', items: ['Technical Analysis', 'Fundamental Analysis', 'Bandarmologi', 'Forex', 'Crypto', 'IDX Stocks'] },
  { group: 'Infrastructure', items: ['Vercel', 'AWS', 'Docker', 'CI/CD', 'Git', 'Linux'] },
]

function CursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 80, damping: 18 })
  const sy = useSpring(y, { stiffness: 80, damping: 18 })

  useEffect(() => {
    const handle = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [x, y])

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: 480,
        height: 480,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(26,92,255,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 2,
        translateX: sx,
        translateY: sy,
        transform: 'translate(-50%, -50%)',
      }}
    />
  )
}

function CountUp({ to, duration = 2.5, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = Date.now()
        const tick = () => {
          const elapsed = (Date.now() - start) / 1000
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * to))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [to, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

export default function HomePage() {
  useLenis()

  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        overflowX: 'hidden',
        background: 'transparent',
        minHeight: '100vh',
      }}
    >
      <GalaxyBackground />
      <CursorGlow />
      <Navbar />

      {/* Radial ambient light */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '80vw', height: '60vh',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(26,92,255,0.07) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          position: 'relative',
          zIndex: 10,
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 24px',
          paddingBottom: 80,
        }}
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 18px',
            borderRadius: 999,
            background: 'rgba(26,92,255,0.08)',
            border: '1px solid rgba(26,92,255,0.25)',
            marginBottom: 32,
            fontSize: 12,
            color: '#6fa3ff',
            fontWeight: 600,
            letterSpacing: 0.8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d68f', display: 'inline-block', boxShadow: '0 0 8px #00d68f' }} />
          AVAILABLE FOR PROJECTS
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 style={{
            fontSize: 'clamp(38px, 8vw, 96px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: '#e8f0ff',
            marginBottom: 0,
          }}>
            THIRAFI THARIQ
          </h1>
          <h1 style={{
            fontSize: 'clamp(38px, 8vw, 96px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            marginBottom: 24,
          }}>
            <span className="gradient-text">AL IDRIS</span>
          </h1>
        </motion.div>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 28,
          }}
        >
          {['Businessman', 'Expert Web Developer', 'Market Trader'].map((role, i) => (
            <span key={role} style={{
              padding: '8px 20px',
              borderRadius: 999,
              background: i === 1 ? 'rgba(26,92,255,0.15)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${i === 1 ? 'rgba(26,92,255,0.35)' : 'rgba(255,255,255,0.08)'}`,
              fontSize: 13,
              fontWeight: 600,
              color: i === 1 ? '#6fa3ff' : '#7a9cc8',
              letterSpacing: 0.3,
            }}>
              {role}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          style={{
            maxWidth: 520,
            fontSize: 16,
            lineHeight: 1.75,
            color: '#5a7898',
            marginBottom: 44,
          }}
        >
          Building digital products that perform at the highest level — from web infrastructure
          to trading systems. Over 10,000 completed projects since 2018.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a href="#projects" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(26,92,255,0.5)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #1a5cff, #3b7dff)',
                border: 'none',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: 0.3,
                boxShadow: '0 4px 24px rgba(26,92,255,0.35)',
              }}
            >
              View Projects
            </motion.button>
          </a>
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#7a9cc8',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: 0.3,
              }}
            >
              Get In Touch
            </motion.button>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, rgba(26,92,255,0.6), transparent)', margin: '0 auto' }}
          />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section style={{ position: 'relative', zIndex: 10, padding: '0 24px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {[
              { value: 10000, suffix: '+', label: 'Projects Completed', accent: '#1a5cff' },
              { value: 7,     suffix: '+', label: 'Years in Web Dev',    accent: '#a78bfa' },
              { value: 4,     suffix: '+', label: 'Years in Trading',    accent: '#00d68f' },
              { value: 500,   suffix: '+', label: 'Clients Served',      accent: '#f0b429' },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div style={{
                  padding: '28px 24px',
                  borderRadius: 20,
                  background: 'rgba(7,20,40,0.5)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${stat.accent}22`,
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontSize: 42,
                    fontWeight: 800,
                    letterSpacing: -1,
                    color: stat.accent,
                    lineHeight: 1,
                    marginBottom: 8,
                  }}>
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontSize: 12, color: '#3a5070', fontWeight: 600, letterSpacing: 0.5 }}>
                    {stat.label.toUpperCase()}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ position: 'relative', zIndex: 10, padding: '60px 24px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>
              About
            </div>
          </FadeUp>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <BlurIn delay={0.1}>
                <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: -1, marginBottom: 20 }}>
                  Three domains.<br />
                  <span className="gradient-text">One operator.</span>
                </h2>
              </BlurIn>
              <FadeUp delay={0.2}>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: '#4a6878', marginBottom: 20 }}>
                  I started building for the web in 2018 — long before it was fashionable to call yourself a developer.
                  Over the years, I have shipped over 10,000 projects ranging from micro landing pages to complex SaaS
                  platforms and trading infrastructure.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: '#4a6878' }}>
                  In parallel, I have been actively trading the IDX stock market, Forex, and Crypto since 2021 — applying
                  the same systems thinking I use in code to reading market structure, flow, and probability.
                </p>
              </FadeUp>
            </div>
            <FadeUp delay={0.15}>
              {/* Live Chart Card */}
              <div style={{
                borderRadius: 24,
                padding: '24px 24px 16px',
                background: 'rgba(7,20,40,0.65)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(26,92,255,0.18)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#e8f0ff' }}>Live Activity</div>
                    <div style={{ fontSize: 11, color: '#3a5070', marginTop: 2 }}>Project throughput</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#00d68f', fontWeight: 600 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d68f', display: 'inline-block', boxShadow: '0 0 8px #00d68f' }} />
                    LIVE
                  </div>
                </div>
                <LiveChart />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                    <div key={d} style={{ fontSize: 10, color: '#3a5070' }}>{d}</div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ position: 'relative', zIndex: 10, padding: '60px 24px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>Experience</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: -1, marginBottom: 48 }}>
              The long game.
            </h2>
          </FadeUp>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                period: '2018 — Present',
                title: 'Web Developer & Digital Builder',
                company: 'Independent / Multiple Clients',
                desc: 'Built and delivered over 10,000 web projects across industries: e-commerce, fintech, SaaS, community platforms, and marketing sites. Specializing in high-performance frontend architecture with Next.js and building production-grade backend systems.',
                accent: '#1a5cff',
                tags: ['Next.js', 'React', 'Node.js', 'TypeScript'],
                years: '7+ yrs',
              },
              {
                period: '2021 — Present',
                title: 'Stock, Crypto & Forex Trader',
                company: 'IDX — BEI, Binance, Forex Markets',
                desc: 'Active trader across Indonesian equities (IDX), major cryptocurrency pairs, and Forex instruments. Developed proprietary screening systems using bandarmologi and technical confluence methods. Founded Ritel Community.ID to share insights and empower retail investors.',
                accent: '#f0b429',
                tags: ['Bandarmologi', 'Technical Analysis', 'IDX', 'Crypto'],
                years: '4+ yrs',
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.1}>
                <div style={{
                  padding: '28px 32px',
                  borderRadius: 20,
                  background: 'rgba(7,20,40,0.5)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${item.accent}20`,
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, width: 3, height: '100%',
                    background: `linear-gradient(to bottom, ${item.accent}, transparent)`,
                  }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 11, color: item.accent, fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>{item.period}</div>
                      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: '#e8f0ff', marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: '#3a5070' }}>{item.company}</div>
                    </div>
                    <div style={{
                      padding: '6px 14px', borderRadius: 999,
                      background: `${item.accent}15`,
                      border: `1px solid ${item.accent}30`,
                      fontSize: 12, fontWeight: 700, color: item.accent,
                      flexShrink: 0,
                    }}>{item.years}</div>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: '#4a6878', marginBottom: 18 }}>{item.desc}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {item.tags.map(tag => (
                      <span key={tag} style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', fontSize: 11, color: '#3a5070', fontWeight: 500 }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section style={{ position: 'relative', zIndex: 10, padding: '0 24px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>Skills</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: -1, marginBottom: 48 }}>
              Full-stack. Full-market.
            </h2>
          </FadeUp>
          <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {SKILLS.map((group, i) => (
              <StaggerItem key={group.group}>
                <div style={{ padding: '24px', borderRadius: 18, background: 'rgba(7,20,40,0.45)', border: '1px solid rgba(26,92,255,0.1)', height: '100%' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>{group.group}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {group.items.map(skill => (
                      <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(26,92,255,0.5)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: '#7a9cc8', fontWeight: 500 }}>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ position: 'relative', zIndex: 10, padding: '60px 24px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>Projects</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: -1, marginBottom: 48 }}>
              Selected work.
            </h2>
          </FadeUp>

          {/* Featured project — RITEL COMMUNITY */}
          <FadeUp delay={0.1}>
            <motion.a
              href="https://ritelcommunity.web.id"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', display: 'block', marginBottom: 16 }}
              whileHover="hover"
            >
              <motion.div
                variants={{ hover: { scale: 1.008, boxShadow: '0 32px 100px rgba(26,92,255,0.25), 0 0 0 1px rgba(26,92,255,0.35)' } }}
                transition={{ duration: 0.3 }}
                style={{
                  padding: '36px 36px 32px',
                  borderRadius: 24,
                  background: 'linear-gradient(135deg, rgba(10,25,60,0.8), rgba(7,14,30,0.9))',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(26,92,255,0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Glow orb */}
                <div style={{
                  position: 'absolute', top: -60, right: -60,
                  width: 240, height: 240,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(26,92,255,0.2) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(26,92,255,0.2)', border: '1px solid rgba(26,92,255,0.4)', fontSize: 10, fontWeight: 700, color: '#6fa3ff', letterSpacing: 1 }}>FEATURED</span>
                      <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(0,214,143,0.1)', border: '1px solid rgba(0,214,143,0.3)', fontSize: 10, fontWeight: 700, color: '#00d68f', letterSpacing: 1 }}>LIVE</span>
                    </div>
                    <h3 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, color: '#e8f0ff', marginBottom: 6 }}>
                      Ritel Community.ID
                    </h3>
                    <div style={{ fontSize: 13, color: '#3a5070', marginBottom: 0 }}>ritelcommunity.web.id</div>
                  </div>
                  <motion.div
                    variants={{ hover: { x: 4, y: -4 } }}
                    style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: 'rgba(26,92,255,0.15)',
                      border: '1px solid rgba(26,92,255,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6fa3ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </motion.div>
                </div>

                {/* Description */}
                <p style={{ fontSize: 15, lineHeight: 1.75, color: '#4a6878', marginBottom: 24, maxWidth: 560 }}>
                  Indonesia&apos;s premier retail trading community platform. Features real-time market data, VIP-tiered bandarmologi analysis,
                  AI-powered stock screening, and an exclusive signal group — serving thousands of active retail investors across IDX.
                </p>

                {/* Live chart inside card */}
                <div style={{ marginBottom: 24, borderRadius: 14, overflow: 'hidden', background: 'rgba(3,8,20,0.5)', border: '1px solid rgba(26,92,255,0.12)', padding: '16px 16px 8px' }}>
                  <div style={{ fontSize: 10, color: '#3a5070', fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>LIVE TRAFFIC</div>
                  <LiveChart />
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Next.js', 'TradingView', 'AI Agent', 'TypeScript', 'Vercel'].map(tag => (
                    <span key={tag} style={{ padding: '5px 14px', borderRadius: 999, background: 'rgba(26,92,255,0.1)', border: '1px solid rgba(26,92,255,0.2)', fontSize: 11, color: '#4a7aaa', fontWeight: 600 }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </motion.a>
          </FadeUp>

          {/* Other projects grid */}
          <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {PROJECTS.slice(1).map((project) => (
              <StaggerItem key={project.title}>
                <motion.a
                  href={project.href}
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div style={{
                    padding: '24px',
                    borderRadius: 20,
                    background: 'rgba(7,20,40,0.5)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${project.accent}15`,
                    height: '100%',
                    display: 'flex', flexDirection: 'column',
                    transition: 'border-color 0.2s',
                  }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: 17, fontWeight: 800, color: '#e8f0ff', marginBottom: 10, letterSpacing: -0.3 }}>{project.title}</h3>
                      <p style={{ fontSize: 13, lineHeight: 1.7, color: '#3a5070', marginBottom: 20 }}>{project.desc}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {project.stack.map(s => (
                        <span key={s} style={{ padding: '3px 10px', borderRadius: 999, background: `${project.accent}10`, border: `1px solid ${project.accent}20`, fontSize: 10, color: project.accent, fontWeight: 600 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ position: 'relative', zIndex: 10, padding: '60px 24px 160px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <FadeUp>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: '#1a5cff', marginBottom: 16, textTransform: 'uppercase' }}>Contact</div>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: -1.5, marginBottom: 20 }}>
              Let&apos;s build something<br />
              <span className="gradient-text">remarkable.</span>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: '#4a6878', marginBottom: 40 }}>
              Available for web development projects, trading community partnerships, and consulting engagements.
              Response within 24 hours.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <motion.a
                href="https://wa.me/6282218723401"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', width: '100%', maxWidth: 320 }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 48px rgba(26,92,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                <div style={{
                  padding: '16px 32px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #1a5cff, #3b7dff)',
                  color: '#ffffff',
                  fontSize: 14, fontWeight: 700,
                  boxShadow: '0 4px 28px rgba(26,92,255,0.35)',
                  textAlign: 'center',
                }}>
                  WhatsApp — Start a Project
                </div>
              </motion.a>
              <motion.a
                href="https://ritelcommunity.web.id"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', width: '100%', maxWidth: 320 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div style={{
                  padding: '16px 32px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#7a9cc8',
                  fontSize: 14, fontWeight: 600,
                  textAlign: 'center',
                }}>
                  Visit Ritel Community.ID
                </div>
              </motion.a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ position: 'relative', zIndex: 10, padding: '24px', borderTop: '1px solid rgba(26,92,255,0.08)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: -0.3 }}>
            <span style={{ color: '#e8f0ff' }}>THIRAFI THARIQ</span>
            <span style={{ color: '#1a5070' }}> — </span>
            <span className="gradient-text">AL IDRIS</span>
          </div>
          <div style={{ fontSize: 11, color: '#1a3050' }}>
            &copy; {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
