'use client'
import { useEffect, useState } from 'react'
import styles from './BackToTop.module.css'

// Floating round "back to top" button, bottom right; appears after scrolling down.
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      aria-label="Back to top"
      className={`${styles.btn} ${show ? styles.show : ''}`}
      onClick={() => {
        // One tap always reaches the top: smooth scroll, then finish it if the phone cut it short.
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setTimeout(() => {
          if (window.scrollY > 0) {
            window.scrollTo(0, 0)
            document.documentElement.scrollTop = 0
            document.body.scrollTop = 0
          }
        }, 700)
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}
