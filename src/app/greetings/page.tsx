import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import RetireAfterSeason from './RetireAfterSeason'
import styles from './greetings.module.css'

const TITLE = 'Season’s Greetings from WFA Global Investments'
const DESCRIPTION = 'Wishing you a wonderful holiday season and an inspiring 2027.'
const SHARE_IMAGE = 'https://www.wfaglobal.com/holiday/season-greetings-2027-share-v2.jpg'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Shared by link only: keep it out of search results
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.wfaglobal.com/greetings',
    siteName: 'WFA Global Investments',
    type: 'website',
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
}

// Tints the phone browser's own bars navy on this page
export const viewport: Viewport = { themeColor: '#0b1a36' }

export default function Greetings() {
  return (
    <main className={styles.page}>
      <RetireAfterSeason />
      <img
        src="/holiday/season-greetings-2027-v2.jpg"
        width={1536}
        height={1100}
        alt="Season's Greetings from WFA Global Investments. Wishing you a wonderful holiday season and an inspiring 2027."
        className={styles.card}
      />
      <p className={styles.wish}>With warm wishes for the New Year,</p>
      <p className={styles.sign}>
        <Link href="/ravi">Ravi S. Bhagavatula</Link>
      </p>
      <Link href="/" className={styles.home}>wfaglobal.com</Link>
    </main>
  )
}
