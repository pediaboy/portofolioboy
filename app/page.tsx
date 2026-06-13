'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useTheme } from 'next-themes'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import FadeUp, { BlurIn, Stagger, StaggerItem } from './components/FadeUp'
import LiveChart from './components/LiveChart'

import {
  SiNextdotjs, SiReact, SiJavascript, SiTailwindcss, SiThreedotjs,
  SiFramer, SiNodedotjs, SiVercel, SiGithub, SiHtml5, SiCss,
} from 'react-icons/si'

const MeshBackground = dynamic(() => import('./components/MeshBackground'), { ssr: false })

type Lang = 'EN' | 'ID' | 'JP'

/* ── Copy ────────────────────────────────────────────────── */
const COPY = {
  EN: {
    heroTag:     'Available for new projects',
    heroHead:    'Welcome To My Portfolio Website',
    heroSub:     "Hello, I'm THIRAFI THARIQ AL IDRIS",
    heroRoles:   ['Frontend Developer', 'Businessman', 'Market Trader'],
    heroCta1:    'View Projects',
    heroCta2:    'Get in Touch',
    aboutTag:    'About Me',
    aboutHead:   'Precision, performance, and consistency.',
    aboutBody1:  'I have been building web products professionally since 2018 — starting from simple client sites and scaling up to full-stack platforms that handle real traffic. Over that period, I have completed over 10,000 projects across e-commerce, SaaS, fintech, and community platforms. Each one sharpened a process that now runs with near-zero waste.',
    aboutBody2:  'In 2021, I expanded into financial markets — actively trading Indonesian equities on the IDX, major Forex pairs, and cryptocurrency markets. I bring the same analytical rigor from software engineering to reading market structure, order flow, and probabilistic setups.',
    aboutStat:   '10,000+',
    aboutStatL:  'Projects Completed',
    aboutBtn:    'Stock & Retail Community Info',
    stackTag:    'My Arsenal',
    stackHead:   'Technologies I work with.',
    projectsTag: 'Portfolio',
    projectsHead:'Selected projects.',
    contactTag:  'Contact',
    contactHead: 'Get In Touch',
    contactSub:  'Available for web development projects, trading community partnerships, and consulting.',
    formName:    'Full Name',
    formEmail:   'Email Address',
    formMsg:     'Your Message',
    formSend:    'Send Message',
    liveLabel:   'Live Activity',
    liveSub:     'Project throughput',
  },
  ID: {
    heroTag:     'Tersedia untuk proyek baru',
    heroHead:    'Selamat Datang di Website Portofolio Saya',
    heroSub:     'Halo, Saya THIRAFI THARIQ AL IDRIS',
    heroRoles:   ['Frontend Developer', 'Pengusaha', 'Trader Pasar'],
    heroCta1:    'Lihat Proyek',
    heroCta2:    'Hubungi Saya',
    aboutTag:    'Tentang Saya',
    aboutHead:   'Presisi, performa, dan konsistensi.',
    aboutBody1:  'Saya telah membangun produk web secara profesional sejak tahun 2018 — mulai dari situs klien sederhana hingga platform full-stack yang menangani traffic nyata. Selama periode tersebut, saya telah menyelesaikan lebih dari 10.000 proyek di berbagai industri: e-commerce, SaaS, fintech, dan platform komunitas.',
    aboutBody2:  'Pada tahun 2021, saya merambah ke pasar keuangan — aktif trading saham Indonesia di IDX, pasangan Forex utama, dan pasar cryptocurrency. Saya menerapkan kekakuan analitis yang sama dari rekayasa perangkat lunak untuk membaca struktur pasar dan probabilitas.',
    aboutStat:   '10.000+',
    aboutStatL:  'Proyek Selesai',
    aboutBtn:    'Info Komunitas Saham & Ritel',
    stackTag:    'Arsenal Saya',
    stackHead:   'Teknologi yang saya gunakan.',
    projectsTag: 'Portofolio',
    projectsHead:'Proyek pilihan.',
    contactTag:  'Kontak',
    contactHead: 'Hubungi Saya',
    contactSub:  'Tersedia untuk proyek pengembangan web, kemitraan komunitas trading, dan konsultasi.',
    formName:    'Nama Lengkap',
    formEmail:   'Alamat Email',
    formMsg:     'Pesan Anda',
    formSend:    'Kirim Pesan',
    liveLabel:   'Aktivitas Live',
    liveSub:     'Throughput proyek',
  },
  JP: {
    heroTag:     '新規プロジェクト受付中',
    heroHead:    'ポートフォリオサイトへようこそ',
    heroSub:     'はじめまして、THIRAFI THARIQ AL IDRISです',
    heroRoles:   ['フロントエンド開発者', 'ビジネスマン', '市場トレーダー'],
    heroCta1:    'プロジェクトを見る',
    heroCta2:    'お問い合わせ',
    aboutTag:    '私について',
    aboutHead:   '精度、パフォーマンス、一貫性。',
    aboutBody1:  '2018年からプロとしてWebプロダクトの開発に携わっており、シンプルなクライアントサイトからフルスタックプラットフォームまで、10,000件以上のプロジェクトを完成させました。e-commerce、SaaS、fintech、コミュニティプラットフォームなど多岐にわたります。',
    aboutBody2:  '2021年には金融市場に進出し、インドネシア株式市場（IDX）、主要Forexペア、暗号通貨市場を積極的にトレードしています。ソフトウェアエンジニアリングと同じ分析力を市場構造や確率的なセットアップの読み取りに活かしています。',
    aboutStat:   '10,000+',
    aboutStatL:  '完了プロジェクト',
    aboutBtn:    '株式 & リテールコミュニティ情報',
    stackTag:    '使用技術',
    stackHead:   '私が使う技術スタック。',
    projectsTag: 'ポートフォリオ',
    projectsHead:'選択したプロジェクト。',
    contactTag:  'お問い合わせ',
    contactHead: 'ご連絡ください',
    contactSub:  'Web開発プロジェクト、トレーディングコミュニティのパートナーシップ、コンサルティングのご依頼を受け付けております。',
    formName:    'フルネーム',
    formEmail:   'メールアドレス',
    formMsg:     'メッセージ',
    formSend:    '送信する',
    liveLabel:   'ライブ活動',
    liveSub:     'プロジェクトスループット',
  },
}

/* ── Tech stack ─────────────────────────────────────────── */
const STACK = [
  { name: 'Next.js',       Icon: SiNextdotjs,   color: '#e4edff' },
  { name: 'React',         Icon: SiReact,        color: '#61dafb' },
  { name: 'JavaScript',    Icon: SiJavascript,   color: '#f7df1e' },
  { name: 'Tailwind CSS',  Icon: SiTailwindcss,  color: '#38bdf8' },
  { name: 'Three.js',      Icon: SiThreedotjs,   color: '#e4edff' },
  { name: 'Framer Motion', Icon: SiFramer,        color: '#e4edff' },
  { name: 'Node.js',       Icon: SiNodedotjs,    color: '#3fb950' },
  { name: 'Vercel',        Icon: SiVercel,        color: '#e4edff' },
  { name: 'GitHub',        Icon: SiGithub,        color: '#e4edff' },
  { name: 'HTML5',         Icon: SiHtml5,         color: '#e9572b' },
  { name: 'CSS3',          Icon: SiCss,          color: '#2965f1' },
]

/* ── Projects ────────────────────────────────────────────── */
const PROJECTS = [
  {
    title: 'Ritel Community.ID',
    desc:  'Indonesia\'s premier retail trading community — VIP-tiered analysis, bandarmologi, AI-powered stock screening, and real-time market data.',
    tags:  ['Next.js', 'TradingView', 'AI Agent'],
    href:  'https://ritelcommunity.web.id',
    live:  true,
  },
  {
    title: 'E-Commerce Platform',
    desc:  'High-conversion product catalog and checkout infrastructure. Sub-100ms load times across Southeast Asian CDN nodes.',
    tags:  ['React', 'Node.js', 'PostgreSQL'],
    href:  '#projects',
    live:  false,
  },
  {
    title: 'DeFi Portfolio Dashboard',
    desc:  'Multi-chain decentralized finance tracker with live PnL, automated rebalancing alerts, and on-chain data feeds.',
    tags:  ['Web3.js', 'Ethers.js', 'Next.js'],
    href:  '#projects',
    live:  false,
  },
  {
    title: 'SaaS Analytics Engine',
    desc:  'Business intelligence platform built for high-volume data teams. Processes 500M+ events per day with sub-second query response.',
    tags:  ['TypeScript', 'ClickHouse', 'D3.js'],
    href:  '#projects',
    live:  false,
  },
]

/* ── CountUp ────────────────────────────────────────────── */
function CountUp({ to, duration = 2.2, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const done = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        const t0 = Date.now()
        const tick = () => {
          const p = Math.min((Date.now() - t0) / 1000 / duration, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setN(Math.floor(ease * to))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [to, duration])
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>
}

/* ── Cursor glow ─────────────────────────────────────────── */
function CursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 70, damping: 16 })
  const sy = useSpring(y, { stiffness: 70, damping: 16 })
  useEffect(() => {
    const h = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', h)
    return () => window.removeEventListener('mousemove', h)
  }, [x, y])
  return (
    <motion.div style={{
      position: 'fixed', top: 0, left: 0, width: 440, height: 440,
      borderRadius: '50%', pointerEvents: 'none', zIndex: 2,
      translateX: sx, translateY: sy, transform: 'translate(-50%,-50%)',
      background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
    }} />
  )
}

/* ── Section label ───────────────────────────────────────── */
function SLabel({ text }: { text: string }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 800, letterSpacing: 2.5,
      color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14,
    }}>{text}</div>
  )
}

/* ── Input ───────────────────────────────────────────────── */
function FormInput({ label, type = 'text', multiline }: { label: string; type?: string; multiline?: boolean }) {
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === 'dark'
  const base: React.CSSProperties = {
    width: '100%', padding: '13px 16px', borderRadius: 12,
    background: dark ? 'rgba(6,14,30,0.65)' : 'rgba(240,242,248,0.8)',
    border: `1px solid ${dark ? 'rgba(59,125,255,0.18)' : 'rgba(26,92,255,0.14)'}`,
    color: 'var(--text-1)', fontSize: 13, fontFamily: 'inherit',
    outline: 'none', resize: 'none',
    backdropFilter: 'blur(12px)',
  }
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: 0.8,
        color: 'var(--text-3)', textTransform: 'uppercase', marginBottom: 6 }}>{label}</label>
      {multiline
        ? <textarea rows={4} style={base} />
        : <input type={type} style={base} />
      }
    </div>
  )
}

/* ── Main ────────────────────────────────────────────────── */
export default function Page() {
  useLenis()
  const [lang, setLang] = useState<Lang>('EN')
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === 'dark'
  const c = COPY[lang]

  const sec: React.CSSProperties = {
    position: 'relative', zIndex: 10,
    padding: '80px 24px',
    maxWidth: 1040, margin: '0 auto',
  }

  return (
    <main style={{ position: 'relative', width: '100%', overflowX: 'hidden', minHeight: '100vh' }}>
      <MeshBackground />
      <CursorGlow />
      <Navbar lang={lang} setLang={setLang} />

      {/* Ambient top glow */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '70vw', height: '50vh', pointerEvents: 'none', zIndex: 1,
        background: 'radial-gradient(ellipse at 50% -10%, var(--accent-glow) 0%, transparent 65%)',
      }} />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section id="hero" style={{
        position: 'relative', zIndex: 10,
        minHeight: '100svh',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        textAlign: 'center', padding: '0 24px 100px',
      }}>
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '7px 18px', borderRadius: 999, marginBottom: 36,
            background: dark ? 'rgba(26,92,255,0.1)' : 'rgba(26,92,255,0.07)',
            border: '1px solid var(--border-2)',
            fontSize: 11, color: 'var(--accent-2)', fontWeight: 700, letterSpacing: 0.8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d68f',
            display: 'inline-block', boxShadow: '0 0 8px #00d68f' }} />
          {c.heroTag.toUpperCase()}
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(32px, 7vw, 82px)',
            fontWeight: 800, lineHeight: 1.08,
            letterSpacing: -2, marginBottom: 20,
            color: 'var(--text-1)',
          }}
        >
          {c.heroHead}
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(15px, 2.5vw, 22px)', fontWeight: 600,
            color: 'var(--accent)', marginBottom: 24, letterSpacing: -0.3,
          }}
        >
          {c.heroSub}
        </motion.p>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 44 }}
        >
          {c.heroRoles.map((r, i) => (
            <span key={r} style={{
              padding: '8px 20px', borderRadius: 999,
              background: i === 0 ? 'linear-gradient(135deg, var(--accent), var(--accent-2))' : 'var(--surface)',
              border: i === 0 ? 'none' : '1px solid var(--border)',
              color: i === 0 ? '#fff' : 'var(--text-2)',
              fontSize: 12, fontWeight: 700, letterSpacing: 0.3,
              boxShadow: i === 0 ? '0 4px 20px var(--accent-glow)' : 'none',
            }}>{r}</span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <motion.a href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ textDecoration: 'none' }}>
            <div style={{
              padding: '14px 32px', borderRadius: 999, cursor: 'pointer',
              background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
              color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: 0.3,
              boxShadow: '0 4px 28px var(--accent-glow)',
            }}>{c.heroCta1}</div>
          </motion.a>
          <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ textDecoration: 'none' }}>
            <div className="glass" style={{
              padding: '14px 32px', borderRadius: 999, cursor: 'pointer',
              color: 'var(--text-2)', fontSize: 13, fontWeight: 600, letterSpacing: 0.3,
            }}>{c.heroCta2}</div>
          </motion.a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 1, height: 50, background: 'linear-gradient(to bottom, var(--accent), transparent)', margin: '0 auto' }}
          />
        </motion.div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 10, padding: '0 24px 80px' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <Stagger style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {[
              { val: 10000, suf: '+', label: lang === 'EN' ? 'Projects Completed' : lang === 'ID' ? 'Proyek Selesai' : '完了プロジェクト', accent: 'var(--accent)' },
              { val: 7,     suf: '+', label: lang === 'EN' ? 'Years in Web Dev'   : lang === 'ID' ? 'Tahun Web Dev'   : 'Web開発年数',       accent: '#a78bfa' },
              { val: 4,     suf: '+', label: lang === 'EN' ? 'Years Trading'      : lang === 'ID' ? 'Tahun Trading'   : 'トレード年数',       accent: '#00d68f' },
              { val: 500,   suf: '+', label: lang === 'EN' ? 'Clients Served'     : lang === 'ID' ? 'Klien Dilayani'  : 'クライアント数',     accent: '#f0b429' },
            ].map(s => (
              <StaggerItem key={s.label}>
                <div className="glass" style={{ padding: '22px 20px', borderRadius: 18, textAlign: 'center' }}>
                  <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1, color: s.accent, lineHeight: 1 }}>
                    <CountUp to={s.val} suffix={s.suf} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 700, letterSpacing: 1, marginTop: 8, textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* ── ABOUT ─────────────────────────────────────────── */}
      <section id="about" style={sec}>
        <FadeUp><SLabel text={c.aboutTag} /></FadeUp>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'start' }}>
          <div>
            <BlurIn delay={0.05}>
              <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, letterSpacing: -1, lineHeight: 1.15, marginBottom: 22, color: 'var(--text-1)' }}>
                {c.aboutHead}
              </h2>
            </BlurIn>
            <FadeUp delay={0.12}>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: 'var(--text-2)', marginBottom: 18 }}>{c.aboutBody1}</p>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: 'var(--text-2)', marginBottom: 28 }}>{c.aboutBody2}</p>
            </FadeUp>

            {/* Big stat */}
            <FadeUp delay={0.18}>
              <div className="glass" style={{ display: 'inline-flex', alignItems: 'center', gap: 18, padding: '18px 24px', borderRadius: 18, marginBottom: 28 }}>
                <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: -2, color: 'var(--accent)', lineHeight: 1 }}>{c.aboutStat}</div>
                <div style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 600, maxWidth: 100, lineHeight: 1.4 }}>{c.aboutStatL}</div>
              </div>
            </FadeUp>

            {/* Community link */}
            <FadeUp delay={0.22}>
              <motion.a
                href="https://ritelcommunity.web.id" target="_blank" rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'inline-block' }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              >
                <div className="glass glow-ring" style={{
                  padding: '14px 24px', borderRadius: 14, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', background: '#00d68f',
                    boxShadow: '0 0 8px #00d68f', flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-2)' }}>{c.aboutBtn}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--text-3)', marginLeft: 2 }}>
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </div>
              </motion.a>
            </FadeUp>
          </div>

          {/* Chart card */}
          <FadeUp delay={0.1}>
            <div className="glass glow-ring" style={{ borderRadius: 22, padding: '22px 22px 14px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)' }}>{c.liveLabel}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{c.liveSub}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#00d68f', fontWeight: 700 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d68f', display: 'inline-block', boxShadow: '0 0 8px #00d68f' }} />
                  LIVE
                </div>
              </div>
              <LiveChart />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                  <div key={d} style={{ fontSize: 9, color: 'var(--text-3)', fontWeight: 600 }}>{d}</div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── TECH STACK ────────────────────────────────────── */}
      <section id="stack" style={sec}>
        <FadeUp><SLabel text={c.stackTag} /></FadeUp>
        <FadeUp delay={0.06}>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, letterSpacing: -1, marginBottom: 48, color: 'var(--text-1)' }}>
            {c.stackHead}
          </h2>
        </FadeUp>
        <Stagger style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 12,
        }}>
          {STACK.map(({ name, Icon, color }) => (
            <StaggerItem key={name}>
              <motion.div
                className="glass"
                whileHover={{ scale: 1.05, boxShadow: '0 8px 32px var(--accent-glow)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  borderRadius: 18, padding: '22px 16px',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 12, cursor: 'default',
                  transition: 'border-color 0.2s',
                }}
              >
                <Icon size={32} color={color} style={{ filter: `drop-shadow(0 0 8px ${color}44)` }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)', letterSpacing: 0.3, textAlign: 'center' }}>
                  {name}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── PROJECTS ──────────────────────────────────────── */}
      <section id="projects" style={sec}>
        <FadeUp><SLabel text={c.projectsTag} /></FadeUp>
        <FadeUp delay={0.06}>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, letterSpacing: -1, marginBottom: 48, color: 'var(--text-1)' }}>
            {c.projectsHead}
          </h2>
        </FadeUp>

        {/* Featured */}
        <FadeUp delay={0.1}>
          <motion.a
            href="https://ritelcommunity.web.id" target="_blank" rel="noopener noreferrer"
            style={{ textDecoration: 'none', display: 'block', marginBottom: 14 }}
            whileHover={{ scale: 1.008 }} whileTap={{ scale: 0.99 }}
          >
            <div className="glass glow-ring" style={{
              borderRadius: 24, padding: '30px 30px 24px', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -80, right: -80, width: 260, height: 260,
                borderRadius: '50%',
                background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
                pointerEvents: 'none',
              }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                    <span style={{ padding: '3px 11px', borderRadius: 999, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>FEATURED</span>
                    <span style={{ padding: '3px 11px', borderRadius: 999, background: 'rgba(0,214,143,0.12)', border: '1px solid rgba(0,214,143,0.3)', color: '#00d68f', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>LIVE</span>
                  </div>
                  <h3 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: 'var(--text-1)', marginBottom: 4 }}>Ritel Community.ID</h3>
                  <div style={{ fontSize: 12, color: 'var(--text-3)' }}>ritelcommunity.web.id</div>
                </div>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--text-2)', marginBottom: 22, maxWidth: 560 }}>
                Indonesia&apos;s premier retail trading community platform. Real-time market data, VIP-tiered bandarmologi analysis, AI-powered stock screening, and an exclusive signal group serving thousands of active retail investors across IDX.
              </p>
              <div style={{ marginBottom: 20, borderRadius: 14, overflow: 'hidden', background: dark ? 'rgba(3,8,20,0.5)' : 'rgba(240,242,248,0.7)', border: '1px solid var(--border)', padding: '14px 14px 6px' }}>
                <div style={{ fontSize: 9, color: 'var(--text-3)', fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>LIVE TRAFFIC</div>
                <LiveChart />
              </div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {['Next.js','TradingView','AI Agent','TypeScript','Vercel'].map(t => (
                  <span key={t} style={{ padding: '4px 12px', borderRadius: 999, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 10, color: 'var(--text-2)', fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.a>
        </FadeUp>

        {/* Grid */}
        <Stagger style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14, marginTop: 14 }}>
          {PROJECTS.slice(1).map(p => (
            <StaggerItem key={p.title}>
              <motion.a href={p.href} style={{ textDecoration: 'none', display: 'block', height: '100%' }} whileHover={{ scale: 1.02 }}>
                <div className="glass" style={{ borderRadius: 20, padding: '22px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  {/* Placeholder image */}
                  <div style={{
                    height: 120, borderRadius: 12, marginBottom: 16, overflow: 'hidden',
                    background: dark
                      ? 'linear-gradient(135deg, rgba(26,60,160,0.25), rgba(80,20,180,0.15))'
                      : 'linear-gradient(135deg, rgba(26,92,255,0.1), rgba(100,80,255,0.06))',
                    border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--border-2)" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-1)', marginBottom: 8, letterSpacing: -0.3 }}>{p.title}</h3>
                  <p style={{ fontSize: 12, lineHeight: 1.7, color: 'var(--text-3)', marginBottom: 18, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ padding: '3px 10px', borderRadius: 999, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 9, color: 'var(--accent)', fontWeight: 700 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── CONTACT ───────────────────────────────────────── */}
      <section id="contact" style={{ ...sec, paddingBottom: 160 }}>
        <FadeUp><SLabel text={c.contactTag} /></FadeUp>
        <FadeUp delay={0.06}>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, letterSpacing: -1, marginBottom: 14, color: 'var(--text-1)' }}>
            {c.contactHead}
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-3)', marginBottom: 48, maxWidth: 480 }}>{c.contactSub}</p>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
          {/* Form */}
          <FadeUp delay={0.1}>
            <div className="glass" style={{ borderRadius: 22, padding: '28px' }}>
              <FormInput label={c.formName} />
              <FormInput label={c.formEmail} type="email" />
              <FormInput label={c.formMsg} multiline />
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 32px var(--accent-glow)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  width: '100%', padding: '14px', borderRadius: 12, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                  color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: 'inherit', letterSpacing: 0.3,
                  boxShadow: '0 4px 20px var(--accent-glow)',
                }}
              >{c.formSend}</motion.button>
            </div>
          </FadeUp>

          {/* Info */}
          <FadeUp delay={0.15}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'thoriqpedia@gmail.com',
                  href: 'mailto:thoriqpedia@gmail.com',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012.18 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  ),
                  label: 'WhatsApp',
                  value: '082218723401',
                  href: 'https://wa.me/6282218723401',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="var(--accent)" stroke="none" />
                    </svg>
                  ),
                  label: 'Instagram',
                  value: '@elthoriqqqq_',
                  href: 'https://instagram.com/elthoriqqqq_',
                },
              ].map(item => (
                <motion.a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }} whileHover={{ scale: 1.02 }}
                >
                  <div className="glass" style={{
                    borderRadius: 16, padding: '16px 20px',
                    display: 'flex', alignItems: 'center', gap: 14,
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                      background: 'var(--surface-2)', border: '1px solid var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 700, letterSpacing: 1, marginBottom: 3, textTransform: 'uppercase' }}>{item.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-2)' }}>{item.value}</div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2.5">
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </div>
                  </div>
                </motion.a>
              ))}

              {/* Map-like block */}
              <div className="glass" style={{
                borderRadius: 16, padding: '20px',
                background: dark
                  ? 'linear-gradient(135deg, rgba(26,60,160,0.18), rgba(80,20,180,0.12))'
                  : 'linear-gradient(135deg, rgba(26,92,255,0.07), rgba(100,80,255,0.04))',
              }}>
                <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 700, letterSpacing: 1, marginBottom: 8, textTransform: 'uppercase' }}>Base</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-1)' }}>Indonesia</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>Remote — Worldwide</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer style={{
        position: 'relative', zIndex: 10, padding: '22px 24px',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--accent)', letterSpacing: -0.3 }}>
            THIRAFI THARIQ AL IDRIS
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
            &copy; {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
