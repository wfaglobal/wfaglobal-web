import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.css'
import BackToTop from './BackToTop'
import CurrentYear from './CurrentYear'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.fl}>
          <Image src="/logo.png" alt="WFA Global" width={36} height={36} />
          <span className={styles.flRule} aria-hidden="true" />
          <div className={styles.flName}>
            <span className={styles.flMark}>WFA GLOBAL</span>{' '}
            <span className={styles.flSub}>INVESTMENTS</span>
          </div>
        </div>
        <div className={styles.fd}>
          <p className={styles.tagline}>Systematic Investing · Private Markets · Technology&nbsp;Incubation</p>
          The content provided on this website is for informational purposes only and does not constitute investment advice, a solicitation, or a recommendation to buy or sell any securities. <span style={{ whiteSpace: "nowrap" }}>© <CurrentYear initial={year} /> WFA Global®. All rights reserved.</span>
        </div>
        <nav className={styles.fr}>
          <Link href="/">Home</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
      <BackToTop />
    </footer>
  )
}
