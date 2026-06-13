'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [visible, setVisible] = useState(true)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setVisible(currentY < lastY || currentY < 80)
      setLastY(currentY)

      // Update active based on scroll position
      const sections = NAV_ITEMS.map(item => item.href.replace('#', ''))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(NAV_ITEMS.find(n => n.href === `#${id}`)?.label || 'Home')
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastY])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{
            position: 'fixed',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '8px 10px',
              borderRadius: 999,
              background: 'rgba(5,14,31,0.75)',
              backdropFilter: 'blur(32px) saturate(200%)',
              WebkitBackdropFilter: 'blur(32px) saturate(200%)',
              border: '1px solid rgba(26,92,255,0.25)',
              boxShadow: '0 8px 48px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(26,92,255,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.label
              return (
                <motion.button
                  key={item.label}
                  onClick={() => { setActive(item.label); scrollTo(item.href) }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    position: 'relative',
                    padding: '9px 18px',
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'pointer',
                    background: 'transparent',
                    color: isActive ? '#ffffff' : 'rgba(120,160,220,0.7)',
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    fontFamily: 'inherit',
                    letterSpacing: 0.2,
                    transition: 'color 0.2s',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 999,
                        background: 'linear-gradient(135deg, rgba(26,92,255,0.9), rgba(59,125,255,0.8))',
                        boxShadow: '0 0 20px rgba(26,92,255,0.5)',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </motion.button>
              )
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
