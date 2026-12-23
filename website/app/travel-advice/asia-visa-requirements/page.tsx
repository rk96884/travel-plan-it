import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Asia Visa Requirements for British Citizens | Travel Plan It',
  description: 'Planning a trip to Asia with a British passport? Explore visa requirements, visa-free stays, e-visas and arrival visas for popular destinations.',
  alternates: { canonical: 'https://mytravelplanit.co.uk/travel-advice/asia-visa-requirements' },
  openGraph: {
    title: 'Asia Visa Requirements for British Citizens',
    description: 'A practical guide to visas and entry requirements for British passport holders travelling around Asia.',
    url: 'https://mytravelplanit.co.uk/travel-advice/asia-visa-requirements',
    type: 'article',
  },
};

const destinations = [
  { name: 'Cambodia', status: 'Visa required', stay: 'Tourist visa: 30 days', detail: 'British visitors need a tourist visa. You can apply for an e-visa in advance or obtain a visa on arrival at eligible airports and land borders. For air arrivals at Phnom Penh, Siem Reap or Sihanoukville, an electronic arrival card is also required within 7 days before arrival.', passport: 'At least 6 months’ validity from arrival; passport must be undamaged and complete.', link: 'https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements', note: 'Allow time to apply for an e-visa and check that your chosen entry point accepts it.' },
  { name: 'India', status: 'Visa required', stay: 'Depends on visa granted', detail: 'You must obtain the appropriate visa before travelling unless you hold an OCI card. Depending on your circumstances, you may be eligible for an e-visa or need a regular visa. A separate e-arrival card must be completed online up to 72 hours before arrival.', passport: 'At least 6 months’ validity from arrival and at least 2 blank pages.', link: 'https://www.gov.uk/foreign-travel-advice/india/entry-requirements', note: 'Check the visa category, permitted entry points and conditions carefully before applying.' },
  { name: 'Indonesia', status: 'Visa on arrival / e-visa', stay: '30 days; extendable once by 30 days', detail: 'A 30-day visa on arrival is available for tourism at many main airports and seaports, or you can apply online in advance. The visa is single-entry. You need proof of onward or return travel. Complete the free All Indonesia arrival declaration within 72 hours before arrival.', passport: 'At least 6 months’ validity from arrival and at least 2 blank pages.', link: 'https://www.gov.uk/foreign-travel-advice/indonesia/entry-requirements', note: 'Use the official Indonesian immigration website for online applications and extensions. Bali also has a separate provincial tourist levy.' },
  { name: 'Laos', status: 'Visa required', stay: 'Tourist visa: 30 days', detail: 'British visitors need a visa. A single-entry e-visa can be applied for online at least 5 days ahead, or a visa on arrival is available at many entry points. A digital Lao Digital Immigration Form is also required at participating checkpoints within 3 days before arrival and departure.', passport: 'At least 6 months’ validity from arrival and at least 2 blank pages.', link: 'https://www.gov.uk/foreign-travel-advice/laos/entry-requirements', note: 'Check that your chosen border crossing accepts your visa type.' },
  { name: 'Malaysia', status: 'Visa-free', stay: 'Normally up to 90 days', detail: 'British citizens can visit Malaysia without a visa for tourism and are normally permitted to stay for up to 90 days. Longer stays and non-tourist purposes require the appropriate visa.', passport: 'At least 6 months’ validity from arrival; passport must be undamaged and complete.', link: 'https://www.gov.uk/foreign-travel-advice/malaysia/entry-requirements', note: 'Check the latest arrival-card and entry procedures before departure.' },
  { name: 'Singapore', status: 'Visa-free', stay: 'Normally 30 to 90 days', detail: 'British citizens can visit Singapore without a visa for tourism or business. The immigration officer decides the permitted period of stay, normally between 30 and 90 days. You must submit the free electronic SG Arrival Card within the 3 days before arrival.', passport: 'At least 6 months’ validity from arrival.', link: 'https://www.gov.uk/foreign-travel-advice/singapore/entry-requirements', note: 'The SG Arrival Card is an arrival declaration, not a visa.' },
  { name: 'Thailand', status: 'Visa-exempt tourism', stay: 'Up to 30 days', detail: 'From 15 September 2026, British visitors entering under the visa exemption scheme can stay for up to 30 days for tourism. A Thailand Digital Arrival Card must be completed online within 3 days before arrival. Different rules apply to business, work, study and longer stays.', passport: 'At least 6 months’ validity from arrival and at least 1 blank page.', link: 'https://www.gov.uk/foreign-travel-advice/thailand/entry-requirements', note: 'Land-border visa-exempt entries are normally limited to 2 per calendar year. Check the latest rules if you plan to cross borders more than once.' },
  { name: 'Timor-Leste', status: 'Visa on arrival', stay: 'Up to 30 days', detail: 'A single-entry tourist visa is issued on arrival at Presidente Nicolau Lobato International Airport in Dili or Dili seaport. The fee is 30 US dollars, payable in cash. Different arrangements apply at some land border crossings.', passport: 'At least 6 months’ validity from arrival and at least 2 blank pages.', link: 'https://www.gov.uk/foreign-travel-advice/timor-leste/entry-requirements', note: 'If combining Timor-Leste with Indonesia, check the entry requirements for the specific land or air route.' },
  { name: 'Vietnam', status: 'Visa-free', stay: 'Up to 45 days', detail: 'British citizens can visit Vietnam without a visa for tourism or business for up to 45 days. For a longer stay, an e-visa allowing up to 90 days and multiple entries may be available. E-visas are tied to the entry and exit points selected in the application.', passport: 'At least 6 months’ validity from arrival, at least 2 blank pages and no damage.', link: 'https://www.gov.uk/foreign-travel-advice/vietnam/entry-requirements', note: 'Enter and leave Vietnam using the same passport, and check the permitted departure date stamped at immigration.' },
];

const faqs = [
  { q: 'Do British citizens need a visa to travel around Asia?', a: 'It depends on the country, length of stay and purpose of travel. Some destinations, including Malaysia, Singapore and Vietnam for stays of up to 45 days, allow visa-free visits. Others, such as Cambodia, India and Laos, require a visa for tourism. Indonesia and Timor-Leste offer visa-on-arrival options, subject to conditions.' },
  { q: 'How long does my British passport need to be valid for travel to Asia?', a: 'Many destinations in this guide require at least 6 months of passport validity from the date you arrive. Some also require a minimum number of blank pages. Requirements differ by country, so check every destination and any transit country on your itinerary.' },
  { q: 'Is an e-visa the same as an arrival card?', a: 'No. An e-visa grants permission to travel under specific visa conditions. An arrival card or declaration collects information for border, immigration, customs or health purposes. Completing an arrival card does not replace a visa when one is required.' },
  { q: 'Do I need a visa if I am only changing planes in Asia?', a: 'Possibly not, but it depends on the airport, airline, ticket arrangement, baggage collection, terminal change and whether you pass through immigration. If you need to enter the country during a connection, normal entry rules may apply. Check the transit rules for every airport on your route.' },
  { q: 'Do these rules apply to every British passport?', a: 'This guide is for travellers holding a full British citizen passport. Holders of other British nationality or travel document types may have different requirements and should check directly with the destination country’s embassy or immigration authority.' },
  { q: 'When should I check visa requirements?', a: 'Check before booking, again before applying for any visa, and once more shortly before departure. Rules, fees, permitted stays and online arrival procedures can change, sometimes at short notice.' },
];

export default function AsiaVisaRequirementsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <article>
          <header className={styles.hero}>
            <div className={styles.heroCopy}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/travel-planning/">Travel planning</Link><span aria-hidden="true"> / </span><span>Asia visa guide</span></nav>
              <p className={styles.eyebrow}>TRAVEL SMARTER · BEFORE YOU GO</p>
              <h1>Asia visa requirements <em>explained.</em></h1>
              <p className={styles.lede}>Planning a long-haul adventure with a British passport? Understand where you can travel visa-free, where you need to apply and what to check before you set off.</p>
              <p className={styles.reviewed}>Reviewed 1 December 2026 · For full British citizen passport holders travelling as visitors.</p>
              <a className={styles.jump} href="#country-guide">Explore visa requirements by country ↓</a>
            </div>
            <figure className={styles.heroImage}><Image src="/images/asia-visa-requirements-british-passport.webp" alt="Navy British passport with gold crest beside travel documents and a map of Southeast Asia" fill sizes="(max-width: 900px) 100vw, 43vw" priority /></figure>
          </header>

          <div className={styles.article}>
            <section className={styles.intro}>
              <p className={styles.eyebrow}>A LITTLE PREPARATION GOES A LONG WAY</p>
              <div><h2>One trip, several countries — and different entry rules.</h2>
                <p>Asia is ideal for multi-centre travel. You might combine Singapore with Malaysia, add Cambodia to a Vietnam itinerary or travel from Indonesia to Timor-Leste. Each border has its own requirements, even when the destinations are close together.</p>
                <p>This guide is a starting point for British citizens planning a holiday. It summarises common tourist entry arrangements for destinations in our Asia travel collection, but it is not a visa decision or a guarantee of entry. The final decision rests with the relevant immigration authorities.</p>
              </div>
            </section>

            <section className={styles.section} id="country-guide">
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>COUNTRY-BY-COUNTRY GUIDE</p><h2>Do you need a visa for these Asian destinations?</h2></div>
              <p className={styles.sectionLead}>Use this quick guide to understand the usual tourist entry route for a full British citizen passport. Select the official GOV.UK guidance for the latest conditions before you travel.</p>
              <div className={styles.countryGrid}>
                {destinations.map(country => <article className={styles.country} key={country.name}>
                  <div className={styles.countryTop}><h3>{country.name}</h3><span>{country.status}</span></div>
                  <p className={styles.stay}>{country.stay}</p>
                  <p>{country.detail}</p>
                  <p className={styles.passport}><strong>Passport:</strong> {country.passport}</p>
                  <p className={styles.note}>{country.note}</p>
                  <a href={country.link} target="_blank" rel="noreferrer">Official GOV.UK entry requirements ↗</a>
                </article>)}
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>DON’T CONFUSE THE DOCUMENTS</p><h2>A visa, an e-visa and an arrival card are not the same thing.</h2></div>
              <div className={styles.documentGrid}>
                <article><h3>Visa-free entry</h3><p>You do not normally need to apply for a visitor visa in advance for an eligible short stay. Immigration officers can still ask questions and decide whether to admit you and for how long.</p></article>
                <article><h3>Visa on arrival</h3><p>You obtain the visa at an approved airport, seaport or land border. Check the entry point, fee, payment method, required documents and permitted stay before you travel.</p></article>
                <article><h3>e-Visa</h3><p>You apply online before departure. Use the official government portal, allow enough processing time and check that your visa matches your itinerary and chosen entry point.</p></article>
                <article><h3>Arrival card or declaration</h3><p>This is a separate online or paper form used by border authorities. It does not replace a visa where one is required, and it may only be available within a set period before arrival.</p></article>
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>MULTI-COUNTRY ITINERARIES</p><h2>Planning to visit more than one country?</h2></div>
              <p>When a holiday includes several destinations, check the entry rules for every country in the order you will visit them. A visa or visa exemption for one country does not carry over to the next.</p>
              <ul className={styles.checklist}>
                <li>Check passport validity and blank-page requirements for every destination.</li>
                <li>Confirm how many days you are allowed to stay in each country.</li>
                <li>Check whether a visa is single-entry or allows multiple entries — especially if you plan to leave and return.</li>
                <li>Make sure your visa covers the border crossing or airport you intend to use.</li>
                <li>Keep onward or return travel details and accommodation information accessible.</li>
                <li>Check transit rules if you change airports, collect baggage or pass through immigration during a connection. Our <Link href="/travel-advice/airport-travel-tips/">airport travel guide</Link> covers connections and transfers, while the <Link href="/travel-advice/hand-luggage-guide/">hand luggage guide</Link> explains cabin-bag and security rules.</li>
                <li>Use official government websites for applications and arrival declarations, and be cautious of unofficial sites charging extra fees.</li>
              </ul>
              <p>For more help planning the journey between destinations, read our <Link href="/travel-advice/how-we-find-flights/">guide to researching long-haul flights</Link> and our <Link href="/travel-advice/long-haul-flight-tips/">long-haul flight guide</Link>.</p>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>CHECK BEFORE DEPARTURE</p><h2>Where to find reliable, up-to-date advice.</h2></div>
              <p>Visa rules can change, and requirements may differ for work, study, volunteering, business, extended stays or travel on a non-standard passport. Before you travel, read the destination’s full Foreign, Commonwealth & Development Office (FCDO) advice, including entry requirements, safety and health information.</p>
              <p className={styles.source}><a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer">GOV.UK – Foreign travel advice and entry requirements ↗</a></p>
              <p className={styles.disclaimer}>Important: This page is general travel information, not immigration or legal advice. It is based on the rules published on 1 December 2026 for full British citizen passport holders travelling for tourism. Always verify the latest requirements with GOV.UK and the destination country’s official immigration authority before booking or travelling. Airlines may also check your documents before boarding.</p>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>QUESTIONS WE OFTEN HEAR</p><h2>Asia visa questions, answered.</h2></div>
              <div className={styles.faqs}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
            </section>

            <aside className={styles.next}>
              <p className={styles.eyebrow}>MAKE THE WHOLE JOURNEY WORK</p>
              <h2>Thinking about a multi-country trip to Asia?</h2>
              <p>From the first flight to the final border crossing, we can help shape a tailor-made itinerary with the practical details considered along the way.</p>
              <div className={styles.actions}><Link className={styles.button} href="/plan-my-trip/">Start planning your trip ↗</Link><Link className={styles.secondary} href="/inspiration/">Explore Asia travel inspiration</Link></div>
              <small>Complimentary initial consultation · No obligation · Enquiry only</small>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
