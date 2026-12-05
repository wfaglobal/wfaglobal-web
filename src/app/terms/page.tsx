import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from '@/components/TextPage.module.css'

export const metadata: Metadata = { title: 'Terms | WFA Global Investments' }

export default function Terms() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <div className={styles.bodyWrap}>
          <h1 className={styles.heading}>Terms</h1>
          <div className={styles.body}>
            <p>WFA Global Investments LLC (&ldquo;WFA Global&rdquo;) provides the information on this website for general purposes only.</p>
            <p>Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security or investment product. Any offer will be made only through definitive offering documents, and only to qualified investors where permitted by law.</p>
            <p>Nothing here is investment, legal, or tax advice. Past performance is not indicative of future results. All investments carry risk, including the possible loss of capital.</p>
            <p>The information may change without notice and may not be complete or current. WFA Global makes no warranty as to its accuracy and accepts no liability for reliance on it.</p>
            <p>All content on this website is the property of WFA Global and may not be reproduced without permission.</p>
            <p>&copy; WFA Global&reg;. All rights reserved.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
