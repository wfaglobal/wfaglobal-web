'use client'

import { useEffect, useState } from 'react'
import styles from './HolidayGreeting.module.css'

// Shown from December 25, 2026 through January 8, 2027 (Eastern time), once per browser session.
const SHOW_FROM = Date.parse('2026-12-25T00:00:00-05:00')
const HIDE_FROM = Date.parse('2027-01-09T00:00:00-05:00')
const DELAY_MS = 900 // pause after the page loads
const HOLD_MS = 7000 // time fully visible before it closes itself
const FADE_MS = 2600 // must match the transition in the CSS
const SEEN_KEY = 'wfa-holiday-2027-seen'

type Phase = 'off' | 'enter' | 'shown' | 'leave'

export default function HolidayGreeting() {
  const [phase, setPhase] = useState<Phase>('off')
  const [top, setTop] = useState(0)
  const [padTop, setPadTop] = useState<number | undefined>(undefined)
  const [cardW, setCardW] = useState<number | undefined>(undefined)

  useEffect(() => {
    const now = Date.now()
    if (now < SHOW_FROM || now >= HIDE_FROM) return
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {}
    const t1 = setTimeout(() => {
      // Keep the site header uncovered: start the greeting below whatever part of it is on screen
      const h = document.querySelector('header')
      const hb = h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0
      setTop(hb)
      // Center the card in the whole window when that keeps it close to full size; when centering would
      // shrink it a lot (short windows), center it in the space below the header at the larger size
      const ratio = 1536 / 1100
      const vmin = Math.min(innerWidth, innerHeight) / 100
      // On phones the card takes 88% of the width, so it clearly floats with space on both sides
      const maxW = innerWidth < 600 ? innerWidth * 0.88 : innerWidth - 8 * vmin
      const wCentered = Math.min(884, maxW, (innerHeight - 2 * (hb + 16)) * ratio)
      const wBelow = Math.min(884, maxW, (innerHeight - hb - 32) * ratio)
      if (wCentered >= 0.85 * wBelow) {
        setCardW(Math.floor(wCentered))
        setPadTop(Math.round((innerHeight - wCentered / ratio) / 2 - hb))
      } else {
        setCardW(Math.floor(wBelow))
        setPadTop(undefined)
      }
      setPhase('enter')
    }, DELAY_MS)
    const t2 = setTimeout(() => setPhase('shown'), DELAY_MS + 40)
    const t3 = setTimeout(() => setPhase('leave'), DELAY_MS + 40 + FADE_MS + HOLD_MS)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (phase === 'leave') {
      const t = setTimeout(() => setPhase('off'), FADE_MS)
      return () => clearTimeout(t)
    }
    if (phase !== 'shown') return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPhase('leave')
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase])

  if (phase === 'off') return null
  const close = () => setPhase('leave')

  return (
    <div className={`${styles.overlay} ${phase === 'shown' ? styles.visible : ''}`}
      style={{ top, paddingTop: padTop, alignItems: padTop === undefined ? undefined : 'flex-start', ['--top' as string]: `${top}px` }}
      onClick={close}
      role="presentation"
    >
      <figure className={styles.card} style={cardW ? { width: cardW } : undefined} role="dialog" aria-label="Season's greetings from WFA Global" onClick={(e) => e.stopPropagation()}>
        <img
          src="/holiday/season-greetings-2027-v2.jpg"
          width={1536}
          height={1100}
          alt="Season's Greetings from WFA Global Investments. Wishing you a wonderful holiday season and an inspiring 2027."
          className={styles.img}
        />
        <button type="button" className={styles.close} onClick={close} aria-label="Close greeting">
          ×
        </button>
      </figure>
    </div>
  )
}
