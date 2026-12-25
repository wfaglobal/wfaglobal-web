import type { Metadata } from 'next'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import styles from './ravi.module.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://wfaglobal.com'),
  title: 'Ravi S. Bhagavatula, PhD, CFA — Investor, Builder, Author',
  description:
    'Managing Partner of WFA Global Investments. Three decades in quantitative finance, former Senior Managing Director at UBS and AIG, builder and incubator of AI-enabled platforms, and author of Bounded Agency.',
  openGraph: {
    title: 'Ravi S. Bhagavatula, PhD, CFA',
    description:
      'Investor, builder and author: quantitative finance, building and incubating AI-enabled platforms, and Bounded Agency in AI systems.',
    url: 'https://wfaglobal.com/ravi',
    images: ['/books/ravi-headshot.jpg'],
  },
  // Unlisted page: reachable only by direct link (LinkedIn, email, decks), not via site navigation or search engines.
  robots: { index: false, follow: false },
}

const facts = [
  { big: '30+ years', small: 'as a multi-strategy investor, across quantitative finance, risk management and applied AI' },
  { big: 'UBS · AIG', small: 'Former Senior Managing Director, specializing in quantitative methodologies' },
  { big: 'Builder', small: 'and incubator of AI-enabled platforms in finance, governance and knowledge' },
  { big: 'Author', small: 'of books on AI governance, finance and entrepreneurship' },
]

const career: { when: string; role: string; org: string; link?: string; text: string }[] = [
  {
    when: 'Today',
    role: 'Managing Partner',
    org: 'WFA Global Investments',
    text: 'Manages alternative investments across public and private markets: systematic, multi-asset and ETF strategies, and early-stage technology ventures. Builds and incubates AI-enabled decision platforms.',
  },
  {
    when: 'Today',
    role: 'Founder',
    org: 'QuantFrame, KnowGence, MechInfer, SutraGrid and other ventures',
    text: 'Builds the companies WFA Global incubates: a wealth-technology platform, an AI-governance diagnostic, a knowledge platform grounded in the Bhagavad Gita, and more in development.',
  },
  {
    when: 'Earlier',
    role: 'Senior Managing Director',
    org: 'UBS and AIG · Quantitative methodologies',
    text: 'Led quantitative strategies, analytics, risk management and investment platforms in highly regulated environments, across equity, fixed income, commodity and alternative portfolios and ETF-based strategies for multi-billion-dollar institutional portfolios.',
  },
  {
    when: 'Earlier',
    role: 'Derivatives research and financial engineering',
    org: 'Sun Life (TMG) and Morgan Stanley',
    text: 'Quantitative derivatives research and financial engineering, alongside postdoctoral work in computational finance.',
  },
  {
    when: 'Research',
    role: 'Postdoctoral researcher, computational finance',
    org: 'Pittsburgh Supercomputing Center · Carnegie Mellon University',
    text: 'Part of the inaugural computational-finance cohort, applying computational and statistical physics to financial systems.',
  },
]

const ventures = [
  {
    name: 'QuantFrame',
    tag: 'Wealth technology · built and incubated by WFA Global',
    text: 'Partner-branded platforms for wealth advisory, OCIO, alternative investment management and angel investment groups: Q-Alts for family offices, funds and angel groups, Q-Client and Q-Estate for families, and the QuantFrame Platform for advisers, all calculated by one private engine. Powers UttaraGlobal in India.',
    link: 'https://quantframe.com',
    label: 'quantframe.com',
  },
  {
    name: 'KnowGence',
    tag: 'AI governance · built and incubated by WFA Global',
    text: 'Puts Bounded Agency into practice: the BAL Score diagnostic for how much authority institutions delegate to AI, with research carried by the KnowGence Research Foundation.',
    link: 'https://knowgence.com',
    label: 'knowgence.com',
  },
  {
    name: 'SutraGrid',
    tag: 'Knowledge platform and publisher',
    text: 'Ancient wisdom for managing action under uncertainty: ask the Bhagavad Gita a question, compose verse in classical metres, and read The Entrepreneur’s Journey, which SutraGrid publishes.',
    link: 'https://sutragrid.ai',
    label: 'sutragrid.ai',
  },
  {
    name: 'MechInfer',
    tag: 'Mechanism-informed inference · drug development and more',
    text: 'Inference models built on the process that generated the data, fitted by Bayesian inference. First applied to independent evidence assessment for drug development, with further applications to follow.',
    link: 'https://mechinfer.com',
    label: 'mechinfer.com',
  },
]

const books = [
  {
    role: 'The framework',
    title: 'Bounded Agency',
    subtitle: 'Who Is in Control in the Age of AI?',
    cover: '/books/bounded-agency-cover.jpg',
    w: 372,
    h: 558,
    alt: 'Cover of Bounded Agency by Ravi S. Bhagavatula',
    text: 'How do we govern what we cannot see or slow down? The book introduces the Bounded Agency Limit and, through the archetypes TARZ (bounded by design) and VIKKY (unbounded), traces the silent migration of authority from people to systems.',
    link: 'https://readerdepot.com/books/bounded-agency/',
  },
  {
    role: 'Applied to finance',
    title: 'AI in Finance: Agentic Financial Organizations',
    subtitle: 'With P. K. Prasanna Kumar',
    cover: '/books/ai-in-finance.jpg',
    w: 760,
    h: 1170,
    alt: 'Cover of AI in Finance: Agentic Financial Organizations by Ravi S. Bhagavatula and P. K. Prasanna Kumar',
    text: 'For boards, senior management, risk and technology teams: an architectural framework for adopting bounded agentic AI, scaling intelligence without surrendering accountability.',
    link: 'https://www.amazon.com/dp/B0GWZWQ9WY',
  },
  {
    role: 'The leader’s discipline',
    title: 'The Entrepreneur’s Journey',
    subtitle: '18-Stage Framework from Inner Conflict to Scalable Leadership',
    cover: '/books/entrepreneurs-journey.jpg',
    w: 376,
    h: 564,
    alt: 'Cover of The Entrepreneur’s Journey by Ravi S. Bhagavatula',
    text: 'Eighteen stages of responsible action, read through the Bhagavad Gita as a structural map and grounded in MAG7 and Global25 companies. Published by SutraGrid.',
    link: 'https://sutragrid.ai/books/entrepreneurs-journey',
  },
]

const principles = [
  { n: '01', title: 'Authority Boundary', text: 'Explicit limits on what the system may decide, enforced in the system.' },
  { n: '02', title: 'Intervention Rights', text: 'Protected override: a human can act before the outcome is fixed.' },
  { n: '03', title: 'Tempo Matching', text: 'Governance that works at execution speed, not committee pace.' },
  { n: '04', title: 'Reauthorization Cycle', text: 'Authority expires and must be renewed, so it cannot drift.' },
  { n: '05', title: 'Safe Mode & Rollback', text: 'Degraded states between full operation and shutdown, with a way back.' },
  { n: '06', title: 'Accountability Mapping', text: 'Responsibility matched to the actual capacity to intervene.' },
]

// Shown only if the Substack feed cannot be reached.
const substackFallback = [
  { date: 'Dec 2026', title: 'The Man Who Knew Where His Edge Was', slug: 'the-man-who-knew-where-his-edge-was' },
  { date: 'Nov 2026', title: 'When AI Proves What Humans Couldn’t: Verification Is Not the Same as Control', slug: 'when-ai-proves-the-unprovable-verification' },
  { date: 'Nov 2026', title: 'When the Cloud Goes Down, Who Is in Control?', slug: 'when-the-cloud-goes-down-who-is-in' },
  { date: 'Nov 2026', title: 'Governing the Frontier', slug: 'governing-the-frontier' },
  { date: 'Oct 2026', title: 'Trust AI to Help, Keep the Authority to Decide', slug: 'trust-ai-to-help-keep-the-authority' },
  { date: 'Oct 2026', title: 'When AI Agents Expand Their Own Authority', slug: 'when-ai-agents-expand-their-own-authority' },
]

type Essay = { date: string; title: string; url: string }

const SUBSTACK = 'https://ravisbhagavatula.substack.com'

function decode(t: string) {
  return t
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, '’')
    .replace(/'/g, '’')
    .trim()
}

// The six newest essays from the Substack feed, checked about once a day.
async function latestEssays(): Promise<Essay[]> {
  const fallback = substackFallback.map((a) => ({ date: a.date, title: a.title, url: `${SUBSTACK}/p/${a.slug}` }))
  try {
    const res = await fetch(`${SUBSTACK}/feed`, { next: { revalidate: 86400 } })
    if (!res.ok) return fallback
    const xml = await res.text()
    const items = xml.split('<item>').slice(1, 7)
    const essays = items
      .map((it) => {
        const title = it.match(/<title>([\s\S]*?)<\/title>/)?.[1]
        const url = it.match(/<link>([\s\S]*?)<\/link>/)?.[1]
        const when = it.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]
        if (!title || !url || !when) return null
        const d = new Date(when)
        if (isNaN(d.getTime())) return null
        const date = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
        return { date, title: decode(title), url: decode(url) }
      })
      .filter((e): e is Essay => e !== null && e.url.startsWith(SUBSTACK))
    return essays.length >= 3 ? essays : fallback
  } catch {
    return fallback
  }
}

// SSRN working papers, grouped by theme, newest first. URL: https://ssrn.com/abstract=<id>
const paperGroups = [
  {
    theme: 'Bounded Agency in AI Systems',
    papers: [
      { id: '6916678', date: 'Jun 2026', title: 'Bounded Agency in the Age of AI', subtitle: 'Institutional Foundations and Domain Applications' },
      { id: '6912758', date: 'Jun 2026', title: 'Six Failure Modes of AI Delegation', subtitle: 'Deriving the Bounded Agency Primitives from a Feasibility Constraint for Intervention' },
      { id: '6352698', date: 'Mar 2026', title: 'Bounded Agency: An Ethical and Institutional Limit for Autonomous AI Systems' },
      { id: '6328579', date: 'Mar 2026', title: 'Institutions, Organizations, and the Bounded Agency Imperative', subtitle: 'Rethinking Governance Design in the Age of Agentic AI' },
      { id: '6067968', date: 'Jan 2026', title: 'Bounded Agency in the Age of AI', subtitle: 'Decision Rights, Responsibility, and Governance Under Automation' },
    ],
  },
  {
    theme: 'Inference Models',
    papers: [
      { id: '7296798', date: 'Aug 2026', title: 'Mechanism-informed Inference Models', subtitle: 'A Category, and Its Scope Conditions' },
    ],
  },
  {
    theme: 'Human Agency and Its Implications',
    papers: [
      { id: '6463438', date: 'Mar 2026', title: 'Development Resilience as a Missing State Variable for the Age of AI', subtitle: 'Empirical Evidence and Implications for GDP and Sovereign Risk' },
      { id: '6061414', date: 'Jan 2026', title: 'The Human Development Spread (HDS)', subtitle: 'Why Economic Growth Can Coexist with Rising Human Fragility in the Age of AI' },
      { id: '6026234', date: 'Jan 2026', title: 'Gross Domestic Human Progress (GDHP)', subtitle: 'A Beyond-GDP Framework for Measuring Human Development in the Age of AI' },
    ],
  },
]

const education: { what: string; where: string; note?: string; side: 'physics' | 'management' }[] = [
  { what: 'Integrated BS and MS in Physics', where: 'Indian Institute of Technology (IIT) Kanpur', note: 'Best Project Award', side: 'physics' },
  { what: 'PhD and postdoctoral research in Physics', where: 'The Ohio State University · Pittsburgh Supercomputing Center (University of Pittsburgh and Carnegie Mellon University)', note: 'Spatially extended dynamical systems, in the department led by the 1982 Nobel laureate in Physics. Worked with researchers and faculty across institutions, including IBM T. J. Watson Research Center and Wolfram Research.', side: 'physics' },
  { what: 'Advanced Management Program', where: 'The Wharton School, University of Pennsylvania', note: 'Sponsored Fellow', side: 'management' },
  { what: 'TRIUM Global Executive MBA', where: 'NYU Stern, London School of Economics and HEC Paris', side: 'management' },
  { what: 'CFA charterholder', where: 'CFA Institute', side: 'management' },
]

export default async function Ravi() {
  const essays = await latestEssays()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div>
              <p className={styles.eyebrow}>Managing Partner · WFA Global Investments</p>
              <h1 className={styles.heroName}>
                <span className={styles.nb}>Ravi S. Bhagavatula,</span> <span className={styles.nb}>PhD, CFA</span>
              </h1>
              <p className={styles.heroLead}>
                Investor, builder and author working where quantitative finance, artificial intelligence and human
                agency meet. Drawing on decades of institutional investment, risk management, model governance and scientific research,
                he invests in, builds and incubates technology ventures, and explores a fundamental question: how can rapidly
                evolving agentic AI systems expand human capability without diminishing human accountability?
              </p>
              <div className={styles.ctas}>
                <a href="#background" className={styles.btnPrimary}>Background</a>
                <a href="#ventures" className={styles.btnGhost}>Ventures</a>
                <a href="#contact" className={styles.btnGhost}>Get in touch</a>
              </div>
            </div>
            <Image
              src="/books/ravi-headshot.jpg"
              alt="Ravi S. Bhagavatula"
              width={320}
              height={320}
              className={styles.heroPhoto}
              priority
            />
          </div>
          <div className={`${styles.wrap} ${styles.facts}`}>
            {facts.map((f) => (
              <div key={f.big} className={styles.fact}>
                <p className={styles.factBig}>{f.big}</p>
                <p className={styles.factSmall}>{f.small}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bio */}
        <section id="background" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.split}>
              <div className={styles.splitHead}>
                <p className={styles.eyebrow}>Profile</p>
                <h2 className={styles.h2}>From physics to markets to AI governance</h2>
              </div>
              <div className={styles.splitBody}>
                <p>
                  Ravi S. Bhagavatula is a multi-strategy investor and strategic advisor with more than three decades of
                  experience at the intersection of financial strategy, quantitative trading, risk quantification and
                  applied artificial intelligence. His experience spans alpha research, systematic trading platforms,
                  portfolio construction and risk management.
                </p>
                <p>
                  Trained as a theoretical physicist, he began his career in quantitative finance and rose to Senior
                  Managing Director at UBS and AIG, where he helped build and run large-scale analytical and risk
                  platforms in highly regulated environments.
                </p>
                <p>
                  As Managing Partner of WFA Global Investments, he manages alternative investments across public and
                  private markets. He builds and incubates AI-enabled platforms, among them QuantFrame, KnowGence,
                  MechInfer and SutraGrid. He also personally seed-funded ideaForge, now publicly listed, and remains a shareholder.
                </p>
                <p>
                  He coined the concept of Bounded Agency for AI Systems, a framework for defining where autonomous
                  action may be permitted and where human responsibility must hold, and continues to develop it through
                  three books, a series of research papers and his writing on Substack.
                </p>
              </div>
            </div>

            <div className={styles.bioBox}>
              <p className={styles.eyebrow}>Short bio, for introductions</p>
              <p className={styles.bioText}>
                Ravi S. Bhagavatula, PhD, CFA, is Managing Partner of WFA Global Investments and a former
                Senior Managing Director at UBS and AIG. A theoretical physicist by training, he invests across public
                and private markets, builds and incubates AI-enabled platforms including QuantFrame, KnowGence and MechInfer, and is the
                author of <em>Bounded Agency: Who Is in Control in the Age of AI?</em>
              </p>
            </div>
          </div>
        </section>

        {/* Career */}
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Career</p>
            <h2 className={styles.h2}>Three decades across markets and technology</h2>
            <ol className={styles.timeline}>
              {career.map((c) => (
                <li key={c.role + c.org} className={styles.tlItem}>
                  <span className={styles.tlWhen}>{c.when}</span>
                  <div>
                    <h3 className={styles.tlRole}>{c.role}</h3>
                    <p className={styles.tlOrg}>
                      {c.link ? (
                        <a href={c.link} target="_blank" rel="noopener noreferrer" className={styles.orgLink}>
                          {c.org}
                        </a>
                      ) : (
                        c.org
                      )}
                    </p>
                    <p className={styles.tlText}>{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ventures */}
        <section id="ventures" className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Ventures and incubation</p>
            <h2 className={styles.h2}>Built and backed through WFA Global and more</h2>
            <p className={styles.sectionLead}>
              WFA Global is a research-driven investment firm that invests in public and private markets, builds
              and incubates technology companies, and has deep roots in the Indo-US corridor. A selection of its incubations, with more in
              development:
            </p>
            <div className={styles.ventureGrid}>
              {ventures.map((v) => (
                <article key={v.name} className={styles.venture}>
                  <p className={styles.role}>
                    {v.tag.split(' · ').map((part, i) => (
                      <span key={part}>
                        {i > 0 && ' · '}
                        <span className={styles.nb}>{part}</span>
                      </span>
                    ))}
                  </p>
                  <h3 className={styles.ventureName}>{v.name}</h3>
                  <p className={styles.ventureText}>{v.text}</p>
                  {v.link && (
                    <a href={v.link} target="_blank" rel="noopener noreferrer" className={styles.ventureLink}>
                      {v.label} →
                    </a>
                  )}
                </article>
              ))}
            </div>
            <p className={styles.writeText}>
              Ravi also personally seed-funded ideaForge, the Indian drone maker now publicly listed, and continues to
              support its innovation as a shareholder.
            </p>
            <p className={styles.writeText}>
              He has also seed-funded other companies and made several angel investments. He wrote about
              the thinking behind building an angel portfolio in{' '}
              <a
                href="https://rpc.cfainstitute.org/blogs/enterprising-investor/2024/from-sandpiles-to-angel-investments"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.orgLink}
              >
                From Sandpiles to Angel Investments
              </a>
              , published by CFA Institute in 2024, which uses the physics of sandpiles to explain how a few investments
              drive most of the returns.
            </p>
          </div>
        </section>

        {/* Idea */}
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <div className={styles.split}>
              <div className={styles.splitHead}>
                <p className={styles.eyebrow}>The idea</p>
                <h2 className={styles.h2}>Bounded Agency in AI systems</h2>
              </div>
              <div className={styles.splitBody}>
                <p>
                  As AI takes on more decisions, execution can stay flawless while authority quietly moves from people
                  to systems. A policy can say who should decide; only design decides whether a human still can.
                </p>
                <p>
                  Bounded Agency sets out the minimum a system needs for people to stay able to see, slow down and
                  intervene, and the test of whether they truly can: reclaimability, the ability to take delegated
                  authority back before harm becomes irreversible.
                </p>
              </div>
            </div>
            <div className={styles.principles}>
              {principles.map((p) => (
                <div key={p.n} className={styles.principle}>
                  <div className={styles.pNum}>{p.n}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
            <p className={styles.motto}>Bounded agency does not emerge. It must be designed.</p>
          </div>
        </section>

        {/* Books */}
        <section id="books" className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Books</p>
            <h2 className={styles.h2}>One argument across three books</h2>
            <p className={styles.sectionLead}>
              AI governance is much more than policies and PDFs. It has to be designed. The framework, its application to financial institutions, and the human discipline of responsible action
              that sits underneath both.
            </p>
            <div className={styles.bookGrid}>
              {books.map((b) => (
                <article key={b.title} className={styles.book}>
                  <p className={styles.role}>{b.role}</p>
                  <Image src={b.cover} alt={b.alt} width={b.w} height={b.h} className={styles.cover} />
                  <h3 className={styles.bookTitle}>{b.title}</h3>
                  <p className={styles.bookSub}>{b.subtitle}</p>
                  <p className={styles.bookText}>{b.text}</p>
                  <a href={b.link} target="_blank" rel="noopener noreferrer" className={styles.bookLink}>
                    About the book
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Writing</p>
            <h2 className={styles.h2}>Essays and readings</h2>
            <div className={styles.writeGrid}>
              <div className={styles.writeCol}>
                <h3 className={styles.paperTheme}>On Substack · AI, finance and agency</h3>
                <p className={styles.writeText}>
                  From markets to civilization:{' '}
                  <a
                    href={`${SUBSTACK}/p/how-this-substack-is-organized`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.orgLink}
                  >
                    how this Substack is organized
                  </a>
                </p>
                <ul className={styles.paperList}>
                  {essays.map((a) => (
                    <li key={a.url} className={styles.articleRow}>
                      <span className={styles.paperDate}>{a.date}</span>
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.articleLink}
                      >
                        {a.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://ravisbhagavatula.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ventureLink}
                >
                  All essays and subscribe →
                </a>
              </div>
              <div className={styles.writeCol}>
                <h3 className={styles.paperTheme}>On SutraGrid · Wisdom for action under uncertainty</h3>
                <p className={styles.writeText}>
                  Companies and lives, from <em>The Entrepreneur’s Journey</em>
                </p>
                <ul className={styles.paperList}>
                  <li className={styles.articleRow}>
                    <span className={styles.paperDate}>Reading</span>
                    <a
                      href="https://sutragrid.ai/yatras/anthropic-in-eighteen-stages"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.articleLink}
                    >
                      Anthropic in eighteen stages
                    </a>
                  </li>
                  <li className={styles.articleRow}>
                    <span className={styles.paperDate}>Reading</span>
                    <a
                      href="https://sutragrid.ai/yatras/warren-buffett-in-eighteen-stages"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.articleLink}
                    >
                      Warren Buffett in eighteen stages
                    </a>
                  </li>
                  <li className={styles.articleRow}>
                    <span className={styles.paperDate}>Reading</span>
                    <a
                      href="https://sutragrid.ai/yatras/google-in-eighteen-stages"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.articleLink}
                    >
                      Google in eighteen stages
                    </a>
                  </li>
                </ul>
                <a href="https://sutragrid.ai/yatras" target="_blank" rel="noopener noreferrer" className={styles.ventureLink}>
                  All readings on SutraGrid →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Research */}
        <section id="research" className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Research</p>
            <h2 className={styles.h2}>Selected research</h2>
            <p className={styles.sectionLead}>
              Working papers on SSRN and the ŚlokaSutra composition method, building on earlier peer-reviewed physics
              research published in journals including <em>Physical Review Letters</em> and <em>Physical Review</em>.
            </p>
            {paperGroups.map((g) => (
              <div key={g.theme} className={styles.paperGroup}>
                <h3 className={styles.paperTheme}>{g.theme}</h3>
                <ul className={styles.paperList}>
                  {g.papers.map((p) => (
                    <li key={p.id} className={styles.paperRow}>
                      <span className={styles.paperDate}>{p.date}</span>
                      <span className={styles.paperText}>
                        <span className={styles.paperTitle}>{p.title}</span>
                        {p.subtitle && <span className={styles.paperSub}>{p.subtitle}</span>}
                      </span>
                      <a
                        href={`https://ssrn.com/abstract=${p.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.paperLink}
                        aria-label={`Read “${p.title}” on SSRN`}
                      >
                        Read on SSRN →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.paperGroup}>
              <h3 className={styles.paperTheme}>Computational Poetics</h3>
              <ul className={styles.paperList}>
                <li className={styles.paperRow}>
                  <span className={styles.paperDate}>Method</span>
                  <span className={styles.paperText}>
                    <span className={styles.paperTitle}>ŚlokaSutra</span>
                    <span className={styles.paperSub}>
                      A seven-step method for composing verse in classical metres, from theme and tone to a metre-first
                      draft, grammatical correction and verification. Developed for Sanskrit, and applicable to poetic
                      composition in other languages.
                    </span>
                  </span>
                  <a
                    href="https://sutragrid.ai/modules/slokasutra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.paperLink}
                    aria-label="ŚlokaSutra on SutraGrid"
                  >
                    On SutraGrid →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Education and credentials</p>
            <h2 className={styles.h2}>Physics, finance and management</h2>
            {/* Two rows: IIT beside Wharton, PhD beside TRIUM and CFA, so the dividers line up across columns */}
            <div className={styles.eduList}>
              {[
                { cls: styles.eduP1, items: [education[0]] },
                { cls: styles.eduM1, items: [education[2]] },
                { cls: styles.eduP2, items: [education[1]] },
                { cls: styles.eduM2, items: [education[3], education[4]] },
              ].map((cell, i) => (
                <ul key={i} className={`${styles.eduCol} ${cell.cls}`}>
                  {cell.items.map((e) => (
                    <li key={e.what} className={styles.eduItem}>
                      <h3 className={styles.tlRole}>{e.what}</h3>
                      <p className={styles.tlOrg}>
                        {e.where.split(/ · | (?=\(University)/).map((w) => (
                          <span key={w} className={styles.eduOrg}>{w}</span>
                        ))}
                      </p>
                      {e.note && <p className={styles.tlText}>{e.note}</p>}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            <p className={styles.links}>
              <a href="https://www.linkedin.com/in/rbhagavatula" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://ravisbhagavatula.substack.com" target="_blank" rel="noopener noreferrer">Substack</a>
              <a href="https://www.sutragrid.ai/yatras" target="_blank" rel="noopener noreferrer">SutraGrid</a>
              <a href="mailto:ravi@wfaglobal.com">ravi@wfaglobal.com</a>
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={styles.contact}>
          <div className={`${styles.wrap} ${styles.contactGrid}`}>
            <div>
              <p className={styles.eyebrowLight}>Get in touch</p>
              <h2 className={styles.h2Light}>Contact</h2>
              <p className={styles.contactLead}>
                For partnerships, investment conversations, board and executive advisory, research collaboration or
                speaking, please get in touch.
              </p>
              <ul className={styles.contactList}>
                <li>Partnerships</li>
                <li>Investment and co-investment</li>
                <li>Board and executive advisory on AI governance</li>
                <li>Research collaboration</li>
                <li>Speaking, events and book orders</li>
              </ul>
            </div>
            <div className={styles.formCard}>
              <ContactForm
                source="books"
                topics={[
                  'General inquiry',
                  'Partnership',
                  'Investment or co-investment',
                  'Board or executive advisory',
                  'Research collaboration',
                  'Speaking, events and book orders',
                ]}
                fallbackEmail="ravi@wfaglobal.com"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
