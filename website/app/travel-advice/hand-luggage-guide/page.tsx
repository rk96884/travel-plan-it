import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import HandLuggageTools from './hand-luggage-tools';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'UK Hand Luggage Rules: Cabin Bag Sizes, Liquids & Airline Allowances',
  description: 'Flying from the UK? Check cabin bag sizes, airline allowances, airport liquid rules, power bank restrictions, medicines and what you can take on board.',
  alternates: { canonical: 'https://mytravelplanit.co.uk/travel-advice/hand-luggage-guide' },
  openGraph: {
    title: 'The UK Hand Luggage Guide: What Can You Take on a Plane?',
    description: 'Check cabin bag allowances, airport liquid rules and what you can pack in your hand luggage before you fly.',
    url: 'https://mytravelplanit.co.uk/travel-advice/hand-luggage-guide',
    type: 'article',
  },
};

const airlineRows = [
  { airline: 'British Airways', small: '40 × 30 × 15 cm', cabin: '56 × 45 × 25 cm', weight: 'No stated cabin-bag weight limit; you must lift it unaided', note: 'One small handbag/backpack plus one cabin bag', url: 'https://www.britishairways.com/content/information/baggage-essentials' },
  { airline: 'easyJet', small: '45 × 36 × 20 cm', cabin: '56 × 45 × 25 cm', weight: '15 kg per bag', note: 'Small bag included; large bag must be included in fare, membership or added', url: 'https://www.easyjet.com/en/help/baggage/cabin-bags' },
  { airline: 'Wizz Air', small: '40 × 30 × 20 cm', cabin: '55 × 40 × 23 cm', weight: '10 kg per bag', note: 'Small under-seat bag included; larger trolley bag requires WIZZ Priority', url: 'https://www.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance/cabin-baggage' },
  { airline: 'Ryanair', small: '40 × 30 × 20 cm', cabin: '55 × 40 × 20 cm', weight: '10 kg for the larger cabin bag', note: 'Small personal bag included; larger cabin bag with Priority & 2 Cabin Bags', url: 'https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy' },
  { airline: 'Jet2', small: '40 × 30 × 20 cm', cabin: '56 × 45 × 25 cm', weight: '10 kg for the larger cabin bag', note: 'Both an under-seat bag and 10 kg cabin bag are included', url: 'https://www.jet2.com/en/baggage' },
  { airline: 'Virgin Atlantic', small: '40 × 30 × 15 cm', cabin: '56 × 36 × 23 cm', weight: '10 kg in Economy and Premium; Upper Class allowance differs', note: 'One under-seat bag plus cabin baggage', url: 'https://www.virginatlantic.com/gb/en/travel-information/baggage-allowance.html' },
  { airline: 'Emirates', small: 'Check route and cabin conditions', cabin: '55 × 38 × 22 cm', weight: '7 kg in Economy; other cabins differ', note: 'Economy allowance shown; check your ticket for your exact allowance', url: 'https://www.emirates.com/uk/english/before-you-fly/baggage/cabin-baggage-rules/' },
  { airline: 'Qatar Airways', small: 'Check route and cabin conditions', cabin: '50 × 37 × 25 cm', weight: '7 kg in Economy; other cabins differ', note: 'Economy allowance shown; route and cabin class affect allowance', url: 'https://www.qatarairways.com/en/baggage/allowance.html' },
];

const faqs = [
  { q: 'Is the 100ml liquids rule still in force in the UK?', a: 'At most UK airports, liquids must still be in containers of no more than 100ml, but some airports have approved scanners that allow containers up to 2 litres. The rules depend on the airport and can differ on your return or connecting journey. Check every airport on your itinerary before packing.' },
  { q: 'Does my airline decide what liquids I can take through security?', a: 'No. Airport security rules govern what can pass through the security checkpoint. Your airline separately decides the size, number and weight of bags you may take into the cabin. You need to meet both sets of rules.' },
  { q: 'Can I take a power bank in hand luggage?', a: 'Power banks must be carried in the cabin, not checked baggage. Current UK CAA guidance limits passengers to two power banks. Those up to 100Wh do not need operator approval; power banks over 100Wh and up to 160Wh need airline approval. They must not be recharged on board, and the CAA advises against using them to charge other devices during the flight. Check your airline’s current policy before travelling.' },
  { q: 'Can I use a power bank to charge my phone during a flight?', a: 'You must not recharge the power bank itself on board. The UK CAA also advises passengers not to use power banks to recharge phones or other portable electronic devices during the flight. Follow your airline’s instructions, as individual carriers may apply stricter rules.' },
  { q: 'Can I take prescription medication and medical liquids?', a: 'Essential medicines and liquids for special dietary requirements can be carried in containers up to 2 litres through UK airport security. Keep medicines accessible and carry supporting documentation where appropriate. Contact your airline and airport in advance if you have medical equipment, sharps or unusual requirements.' },
  { q: 'Can I take a laptop in my hand luggage?', a: 'Laptops and tablets are generally permitted in cabin baggage. Whether you need to remove them at security depends on the airport and the screening equipment in use. Follow the instructions at the checkpoint and check your airline’s cabin-bag allowance.' },
  { q: 'Are cabin bag dimensions measured including wheels and handles?', a: 'Airlines commonly include wheels, handles and external pockets in their published dimensions. Measure the bag at its fullest points and leave room for it to fit in the airline’s bag sizer.' },
];

export default function HandLuggageGuidePage() {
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
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/travel-planning/">Travel planning</Link><span aria-hidden="true"> / </span><span>Hand luggage guide</span>
              </nav>
              <p className={styles.eyebrow}>TRAVEL SMARTER · BEFORE YOU FLY</p>
              <h1>The UK hand luggage <em>guide.</em></h1>
              <p className={styles.lede}>What can you take on a plane? From cabin bag sizes and liquids to power banks, medication and everyday essentials, here is what to check before you fly.</p>
              <p className={styles.reviewed}>Reviewed 12 December 2026 · Always confirm the latest rules before departure.</p>
              <a className={styles.jump} href="#airline-allowances">Compare airline cabin bag allowances ↓</a>
            </div>
            <figure className={styles.heroImage}>
              <Image src="/images/hand-luggage-guide.webp" alt="Open cabin suitcase packed with travel essentials, toiletries and a UK passport" fill sizes="(max-width: 900px) 100vw, 43vw" priority />
            </figure>
          </header>

          <div className={styles.article}>
            <section className={styles.intro}>
              <p className={styles.eyebrow}>START WITH TWO DIFFERENT RULEBOOKS</p>
              <div>
                <h2>Airport security and airline baggage allowances are not the same thing.</h2>
                <p>Airport security decides which items can pass through the checkpoint. Your airline decides how many bags you can take on board, and their permitted dimensions and weight. A bag can meet security requirements but still be too large for your ticket.</p>
                <p>For a smoother departure, check the airport rules for every leg of your journey and the baggage allowance shown on your airline booking. Our <Link href="/travel-advice/airport-travel-tips/">airport travel guide</Link> also covers arrival times, security preparation, airport drop-off charges and making connections less stressful.</p>
              </div>
            </section>

            <section className={styles.liquids} id="liquids">
              <div className={styles.sectionHeading}>
                <p className={styles.eyebrow}>LIQUIDS, AEROSOLS & GELS</p>
                <h2>Is the 100ml rule still in place?</h2>
              </div>
              <div className={styles.liquidGrid}>
                <article><span className={styles.stat}>100ml</span><h3>At most UK airports</h3><p>Use containers of 100ml or less. At airports that require a separate liquids bag, containers must fit in one transparent, resealable bag of up to one litre.</p></article>
                <article><span className={styles.stat}>Up to 2L</span><h3>At some upgraded airports</h3><p>Some airports allow larger liquid containers through security. The permitted limit and whether liquids must stay in your bag depend on the airport.</p></article>
                <article><span className={styles.stat}>Check each leg</span><h3>Connections & return flights</h3><p>Do not assume the rules at your departure airport apply everywhere. Check transfer airports and the airport you will fly home from.</p></article>
              </div>
              <p className={styles.note}>Liquids include drinks, creams, lotions, perfume, mascara, toothpaste, gels, pastes, sprays and similar-consistency products. Essential medicines, special-diet liquids and baby food or milk have separate exemptions under UK rules.</p>
              <p className={styles.source}>Official guidance: <a href="https://www.gov.uk/hand-luggage-restrictions/liquids" target="_blank" rel="noreferrer">GOV.UK – liquids in hand luggage</a> · <a href="https://www.heathrow.com/at-the-airport/security-and-baggage/hand-baggage-and-liquids" target="_blank" rel="noreferrer">Heathrow security and liquids</a>.</p>
            </section>

            <section className={styles.airlines} id="airline-allowances">
              <div className={styles.sectionHeading}>
                <p className={styles.eyebrow}>AIRLINE CABIN BAG ALLOWANCES</p>
                <h2>Compare popular airlines.</h2>
              </div>
              <p className={styles.sectionLead}>A quick reference to commonly used cabin-bag allowances, including what is included with a basic fare and what requires an upgrade or add-on. Dimensions are shown as length × width × depth. The Wizz Air entry was checked on 12 December 2026; allowances can vary by route, fare, cabin, aircraft and booking conditions.</p>
              <div className={styles.tableWrap}>
                <table>
                  <thead><tr><th>Airline</th><th>Small / under-seat bag</th><th>Cabin bag</th><th>Weight</th><th>What’s included</th></tr></thead>
                  <tbody>{airlineRows.map(row => <tr key={row.airline}><th scope="row"><a href={row.url} target="_blank" rel="noreferrer">{row.airline} ↗</a></th><td>{row.small}</td><td>{row.cabin}</td><td>{row.weight}</td><td>{row.note}</td></tr>)}</tbody>
                </table>
              </div>
              <p className={styles.note}>This is a guide, not a substitute for your booking. “Included” refers to the standard allowance described by the airline; larger overhead cabin bags may require a paid add-on or a qualifying fare. The table is a starting point, not a live validation of every carrier’s current policy. Check the airline’s live baggage page and your exact booking before travelling. Partner-operated flights may have different rules, and some airlines may place cabin bags in the hold if space is limited.</p>
            </section>

            <section className={styles.checkerSection} id="item-checker">
              <div className={styles.sectionHeading}>
                <p className={styles.eyebrow}>A QUICK PACKING CHECK</p>
                <h2>Can I take it in my hand luggage?</h2>
              </div>
              <p className={styles.sectionLead}>Search for everyday travel items to see a quick guide to UK airport security rules. Always check the linked official guidance for the full conditions.</p>
              <HandLuggageTools />
            </section>

            <section className={styles.section}>
              <p className={styles.eyebrow}>DON’T GET CAUGHT OUT</p>
              <h2>Items that need a little extra thought.</h2>
              <div className={styles.adviceGrid}>
                <article><h3>Power banks & spare batteries</h3><p>Carry power banks and spare lithium batteries in your cabin baggage, protect them from damage or short circuit, and check the watt-hour rating. Current CAA guidance limits passengers to two power banks. They must not be recharged on board, and the CAA advises against using them to charge other devices during the flight. Power banks over 100Wh and up to 160Wh need airline approval.</p><a href="https://www.caa.co.uk/air-passengers/about-your-trip/baggage/safety-advice-on-what-to-pack/" target="_blank" rel="noreferrer">CAA battery and packing advice ↗</a></article>
                <article><h3>Medication & medical equipment</h3><p>Keep essential medication accessible during the journey. Liquid medicines, medical devices and sharps may need additional checks or supporting documents. Contact your airline in advance if you need to carry specialist equipment.</p><a href="https://www.gov.uk/hand-luggage-restrictions/essential-medicines-and-medical-equipment" target="_blank" rel="noreferrer">GOV.UK medical items guidance ↗</a></article>
                <article><h3>Baby milk & food</h3><p>Baby food and milk are exempt from the usual 100ml container limit at UK security, but you may be asked to present them for screening. Check the rules at your departure and transfer airports.</p><a href="https://www.gov.uk/hand-luggage-restrictions/baby-food-and-baby-milk" target="_blank" rel="noreferrer">GOV.UK baby food and milk ↗</a></article>
                <article><h3>Sharp and pointed objects</h3><p>Some small everyday items, such as scissors with blades no longer than 6cm, may be allowed. Knives with sharp or pointed blades and/or blades longer than 6cm are not permitted in hand luggage. Security staff make the final decision.</p><a href="https://www.gov.uk/hand-luggage-restrictions/personal-items" target="_blank" rel="noreferrer">GOV.UK personal items list ↗</a></article>
                <article><h3>Vapes & e-cigarettes</h3><p>These must be carried in the cabin, not in checked baggage. Protect them against accidental activation and follow the airline’s rules on use and charging, which are generally prohibited on board.</p><a href="https://www.caa.co.uk/air-passengers/about-your-trip/baggage/safety-advice-on-what-to-pack/" target="_blank" rel="noreferrer">CAA safe packing advice ↗</a></article>
                <article><h3>Food, powders & duty-free</h3><p>Food and powders may need extra screening. Duty-free liquids should remain in the sealed security bag with the receipt visible; destination and transit rules can still apply.</p><a href="https://www.gov.uk/hand-luggage-restrictions" target="_blank" rel="noreferrer">GOV.UK hand luggage overview ↗</a></article>
              </div>
            </section>

            <section className={styles.checklistSection}>
              <div className={styles.sectionHeading}>
                <p className={styles.eyebrow}>BEFORE YOU LEAVE HOME</p>
                <h2>Your pre-flight hand luggage checklist.</h2>
              </div>
              <HandLuggageTools checklistOnly />
            </section>

            <section className={styles.faqSection}>
              <div className={styles.sectionHeading}><p className={styles.eyebrow}>COMMON QUESTIONS</p><h2>Hand luggage questions, answered.</h2></div>
              <div className={styles.faqs}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
            </section>

            <aside className={styles.next}>
              <p className={styles.eyebrow}>PLAN THE WHOLE JOURNEY</p>
              <h2>Good preparation makes room for a better holiday.</h2>
              <p>From flight routes and baggage considerations to hotels, transfers and experiences, Travel Plan It can help bring the moving parts of a tailor-made trip together.</p>
              <div className={styles.actions}><Link className={styles.button} href="/plan-my-trip/">Start planning your trip ↗</Link><Link className={styles.secondary} href="/travel-advice/how-we-find-flights/">How we research flights</Link></div>
              <small>Check your airline and airport’s latest rules before every journey.</small>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
