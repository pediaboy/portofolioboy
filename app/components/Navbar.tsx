'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'

type Lang = 'EN' | 'ID' | 'JP'

const NAV: Record<Lang, { label: string; href: string }[]> = {
  EN: [
    { label: 'Home',       href: '#hero' },
    { label: 'About',      href: '#about' },
    { label: 'Stack',      href: '#stack' },
    { label: 'Projects',   href: '#projects' },
    { label: 'Contact',    href: '#contact' },
  ],
  ID: [
    { label: 'Beranda',    href: '#hero' },
    { label: 'Tentang',    href: '#about' },
    { label: 'Keahlian',   href: '#stack' },
    { label: 'Proyek',     href: '#projects' },
    { label: 'Kontak',     href: '#contact' },
  ],
  JP: [
    { label: 'ホーム',       href: '#hero' },
    { label: '概要',         href: '#about' },
    { label: 'スタック',      href: '#stack' },
    { label: 'プロジェクト',  href: '#projects' },
    { label: 'お問い合わせ', href: '#contact' },
  ],
}

interface NavbarProps {
  lang: Lang
  setLang: (l: Lang) => void
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [active, setActive] = useState('Home')
  const [visible, setVisible] = useState(true)
  const [lastY, setLastY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [showLang, setShowLang] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setVisible(y < lastY || y < 100)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const dark = resolvedTheme === 'dark'
  const items = NAV[lang]

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={{
            position: 'fixed',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          {/* Nav pills */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            padding: '7px 8px',
            borderRadius: 999,
            background: dark ? 'rgba(4,10,24,0.82)' : 'rgba(255,255,255,0.82)',
            backdropFilter: 'blur(32px) saturate(200%)',
            WebkitBackdropFilter: 'blur(32px) saturate(200%)',
            border: `1px solid ${dark ? 'rgba(59,125,255,0.2)' : 'rgba(26,92,255,0.14)'}`,
            boxShadow: dark
              ? '0 8px 48px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)'
              : '0 8px 48px rgba(30,60,120,0.14), inset 0 1px 0 rgba(255,255,255,0.9)',
          }}>
            {items.map(item => {
              const isActive = active === item.label
              return (
                <motion.button key={item.label}
                  onClick={() => { setActive(item.label); scrollTo(item.href) }}
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
                  style={{
                    position: 'relative',
                    padding: '8px 16px',
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'pointer',
                    background: 'transparent',
                    color: isActive
                      ? '#fff'
                      : dark ? 'rgba(140,180,240,0.65)' : 'rgba(30,60,120,0.55)',
                    fontSize: 12,
                    fontWeight: isActive ? 700 : 500,
                    fontFamily: 'inherit',
                    letterSpacing: 0.2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isActive && (
                    <motion.div layoutId="nav-active"
                      style={{
                        position: 'absolute', inset: 0, borderRadius: 999,
                        background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                        boxShadow: '0 0 18px var(--accent-glow)',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </motion.button>
              )
            })}
          </div>

          {/* Controls row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {/* Theme toggle */}
            {mounted && (
              <motion.button
                onClick={() => setTheme(dark ? 'light' : 'dark')}
                whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                title={dark ? 'Switch to light' : 'Switch to dark'}
                style={{
                  width: 38, height: 38, borderRadius: 999,
                  border: `1px solid ${dark ? 'rgba(59,125,255,0.2)' : 'rgba(26,92,255,0.14)'}`,
                  background: dark ? 'rgba(4,10,24,0.82)' : 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(32px)',
                  WebkitBackdropFilter: 'blur(32px)',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: dark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(30,60,120,0.12)',
                  flexShrink: 0,
                }}
              >
                {dark ? (
                  // Sun icon
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(200,220,255,0.9)" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  // Moon icon
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(20,50,120,0.8)" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </motion.button>
            )}

            {/* Language toggle */}
            <div style={{ position: 'relative' }}>
              <motion.button
                onClick={() => setShowLang(p => !p)}
                whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                style={{
                  height: 38, padding: '0 12px', borderRadius: 999,
                  border: `1px solid ${dark ? 'rgba(59,125,255,0.2)' : 'rgba(26,92,255,0.14)'}`,
                  background: dark ? 'rgba(4,10,24,0.82)' : 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(32px)',
                  WebkitBackdropFilter: 'blur(32px)',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 5,
                  boxShadow: dark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(30,60,120,0.12)',
                  color: dark ? 'rgba(140,180,240,0.9)' : 'rgba(30,60,120,0.75)',
                  fontSize: 11, fontWeight: 700, letterSpacing: 0.8,
                  fontFamily: 'inherit', flexShrink: 0,
                }}
              >
                {lang}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </motion.button>

              <AnimatePresence>
                {showLang && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.92 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: 'absolute', bottom: '110%', right: 0,
                      padding: '6px',
                      borderRadius: 14,
                      background: dark ? 'rgba(4,10,24,0.95)' : 'rgba(255,255,255,0.95)',
                      border: `1px solid ${dark ? 'rgba(59,125,255,0.2)' : 'rgba(26,92,255,0.14)'}`,
                      backdropFilter: 'blur(32px)',
                      boxShadow: dark ? '0 12px 40px rgba(0,0,0,0.5)' : '0 12px 40px rgba(30,60,120,0.12)',
                      minWidth: 80,
                    }}
                  >
                    {(['EN', 'ID', 'JP'] as Lang[]).map(l => (
                      <button key={l} onClick={() => { setLang(l); setShowLang(false) }}
                        style={{
                          display: 'block', width: '100%', padding: '8px 12px',
                          borderRadius: 10, border: 'none', cursor: 'pointer',
                          background: lang === l
                            ? 'linear-gradient(135deg, var(--accent), var(--accent-2))'
                            : 'transparent',
                          color: lang === l ? '#fff' : dark ? 'rgba(140,180,240,0.8)' : 'rgba(30,60,120,0.7)',
                          fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
                          fontFamily: 'inherit', textAlign: 'left',
                          marginBottom: l !== 'JP' ? 2 : 0,
                        }}
                      >
                        {l === 'EN' ? 'English' : l === 'ID' ? 'Indonesia' : '日本語'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
