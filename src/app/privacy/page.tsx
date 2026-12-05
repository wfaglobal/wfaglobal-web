import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from '@/components/TextPage.module.css'

export const metadata: Metadata = { title: 'Privacy | WFA Global Investments' }

export default function Privacy() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <div className={styles.bodyWrap}>
          <h1 className={styles.heading}>Privacy</h1>
          <div className={styles.body}>
            <p>When you use our contact form, we collect your name, email address, and message. We use this information only to respond to you.</p>
            <p>We do not sell your personal information or share it for marketing. We may use trusted service providers, such as our email provider, solely to deliver your message to us.</p>
            <p>We keep your information only as long as needed to respond to you and to meet our legal obligations.</p>
            <p>To ask about, correct, or delete your information, contact us at <a href="mailto:contact@wfaglobal.com">contact@wfaglobal.com</a>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
