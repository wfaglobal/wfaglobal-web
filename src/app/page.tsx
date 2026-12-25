import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HexGrid from '@/components/HexGrid'
import HolidayGreeting from '@/components/HolidayGreeting'
import styles from './page.module.css'

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <div className={styles.bodyWrap}>
          <h1 className={styles.heading}>Co-Creating the Future with Global Connectivity</h1>
          <div className={styles.bodyText}>
            <p>WFA Global Investments is a privately held firm active in systematic investing, private markets and building technology ventures.</p>
            <p>Our investment philosophy is anchored in three core pillars—<strong className={styles.nowrap}>Wisdom, Foresight, and Action</strong>. These principles guide how we identify, evaluate, and support opportunities across a rapidly evolving global investment landscape.</p>
            <blockquote className={styles.pullQuote}>
              <p>We approach alternative investing with an entrepreneurial mindset, systematically constructing diversified multi-asset strategies that span both public and private markets.</p>
            </blockquote>
            <p>In public markets, we apply systematic quantitative strategies across equities, fixed income, commodities, digital assets, and volatility.</p>
            <p>In private markets, we make long-term investments and co-investments in visionary early-stage companies, alongside their founders.</p>
            <p>We also build and incubate technology ventures, developing proprietary platforms within WFA Global and shaping the next generation of intelligent systems.</p>
            <blockquote className={styles.pullQuote}>
              <p>Through selective co-investments in frontier technologies and the application of systematic quantitative strategies—including AI, fintech, deeptech, quantum computing, cybersecurity, and sustainability—we aim to catalyze sustainable growth, build resilience, and generate long-term value across market cycles.</p>
            </blockquote>
            <p className={styles.principle}>
              <span>Technology should serve human wellbeing;</span>{' '}
              <span>accountability cannot be delegated to AI.</span>
            </p>
            <p className={styles.closing}>Investing in ideas. Building for the future.</p>
          </div>
        </div>
        <HexGrid />
      </main>
      <Footer />
      <HolidayGreeting />
    </div>
  )
}
