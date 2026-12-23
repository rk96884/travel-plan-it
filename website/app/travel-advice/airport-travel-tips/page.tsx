import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import AirportChecklist from './airport-checklist';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: '15 Airport Travel Tips for a Smoother Journey | Travel Plan It',
  description: 'Make airport time easier with practical tips for UK travellers. Plan your arrival, save time at security, stay comfortable and prepare for long-haul flights.',
  alternates: { canonical: '/travel-advice/airport-travel-tips' },
  openGraph: {
    title: '15 Airport Travel Tips for a Smoother Journey',
    description: 'Practical ways to make your time at the airport calmer, more comfortable and better prepared.',
    url: '/travel-advice/airport-travel-tips',
    type: 'article',
  },
};

const tips = [
  { number: '01', title: 'Check in before you leave home', text: 'If your airline offers online check-in, use it when it opens and save your boarding pass to your phone. Keep an offline copy or a printed backup if that suits your journey. Check whether your airline requires a document check or airport desk visit, even when you have checked in online.' },
  { number: '02', title: 'Work backwards from your departure time', text: 'Allow time for the journey to the airport, bag drop, security and the walk to your gate. Many airlines recommend arriving around two to three hours before departure, but the right time depends on your airport, destination, airline and travel date. Follow the advice on your booking and allow extra time during busy periods.' },
  { number: '03', title: 'Check drop-off and parking before setting off', text: 'Airport forecourts can have strict stopping limits and paid drop-off zones. Check the airport’s official website for current charges, payment methods, free or lower-cost alternatives and any shuttle-bus journey involved. Pre-book parking where appropriate and allow time to get from the car park to the terminal.' },
  { number: '04', title: 'Keep documents and essentials together', text: 'Keep passports, visas where required, travel insurance details, boarding passes and any essential medication somewhere easy to reach. Check passport validity and entry requirements for every destination and transit point before departure. Do not rely on being able to get online to retrieve important documents.' },
  { number: '05', title: 'Know the security rules at every airport', text: 'Do not assume the rules are identical at every airport on your route. UK liquid rules can vary by airport and terminal, and connecting airports may apply different requirements. Check the departure airport and every airport where you pass through security, including on your return journey.' },
  { number: '06', title: 'Pack your cabin bag for the journey, not just the flight', text: 'Put items you may need during the airport journey near the top: medication, glasses, a layer, headphones, a snack if permitted and a change of clothes for longer trips. Keep valuables and essential items with you. Make sure your bag meets the airline’s size and weight limits, not just the airport security rules.' },
  { number: '07', title: 'Request assistance in advance if you need it', text: 'If you or someone travelling with you has a disability, reduced mobility or another assistance requirement, tell the airline or travel agent when booking if possible, or at least 48 hours before departure. Keep confirmation of the request and allow time to use the assistance point at the airport.' },
  { number: '08', title: 'Consider whether lounge access is worthwhile', text: 'Paid lounge access can offer a quieter place to sit, refreshments, work space and facilities such as showers at some airports. Compare the price, opening hours, location and access conditions before booking. A lounge may not be good value for a short wait or if it is far from your departure gate.' },
  { number: '09', title: 'Bring an empty reusable water bottle', text: 'An empty bottle is usually a practical way to avoid buying bottled water after security. Refill facilities vary by terminal, so check what is available at your airport. Remember that liquids rules apply at security and may differ at connecting airports.' },
  { number: '10', title: 'Download what you need before you travel', text: 'Save boarding passes, maps, hotel details, transfer instructions, entertainment and useful travel documents for offline access. Airport Wi-Fi can be busy or require registration, and mobile data may not work reliably abroad. A little preparation can prevent a last-minute scramble for signal.' },
  { number: '11', title: 'Plan your charging carefully', text: 'Charge your devices before leaving home and pack the correct cables. Airport sockets may be limited or incompatible with your plug. If you carry a power bank, keep it in your cabin baggage, protect it from damage and check the latest airline rules: current UK CAA guidance limits passengers to two power banks, prohibits recharging them on board and advises against using them to charge other devices during the flight.' },
  { number: '12', title: 'Eat and move at a pace that suits you', text: 'If you have a long wait, plan time for a proper meal, a short walk and a comfortable rest rather than rushing from one shop to another. If you have a connection, keep an eye on the time and the route to your next gate. Follow airport and airline instructions if your gate changes or boarding begins early.' },
  { number: '13', title: 'Make connections less stressful', text: 'Before booking, understand whether your connection is on one ticket or separate tickets, whether you need to collect baggage, pass immigration or change terminals, and how much time is available. On the day, follow flight connection signs and check the airport map. If the first flight is delayed, contact the airline promptly.' },
  { number: '14', title: 'Prepare for a long-haul departure', text: 'Wear comfortable layers, keep a few personal essentials accessible and avoid filling the hours before boarding with unnecessary rushing. Think about the time at your destination when deciding whether to eat, rest or stay awake. Leave your first day after an overnight flight reasonably flexible if you can.' },
  { number: '15', title: 'Keep an eye on updates, not just the departure board', text: 'Turn on airline notifications and check your flight status before leaving for the airport and while you are there. Gate and boarding information can change. If there is disruption, keep receipts and records, speak to the airline and understand what assistance or options may apply to your situation.' },
];

const faqs = [
  { q: 'How early should I arrive at a UK airport?', a: 'Many airlines recommend arriving around two to three hours before departure, but there is no single time that suits every flight. Check your airline’s advice and allow for the airport, destination, bag drop, security, season and any assistance you need.' },
  { q: 'Can I take an empty water bottle through airport security?', a: 'An empty reusable bottle is generally a practical choice because it contains no liquid when you pass through security. Refill facilities vary by airport. Check the rules at your departure and transit airports before travelling.' },
  { q: 'Are airport liquid rules the same everywhere in the UK?', a: 'No. The rules can vary by airport and terminal as security equipment is updated. Check the latest instructions from the airport you are departing from and any airport where you will pass through security during a connection.' },
  { q: 'How far in advance should I request airport assistance?', a: 'The UK Civil Aviation Authority advises requesting assistance when booking if possible, or at least 48 hours before departure. Contact your airline or travel agent, explain the support you need and keep confirmation.' },
  { q: 'Can I use a power bank on a flight?', a: 'Power banks must be carried in cabin baggage and must not be recharged on board. Current UK CAA guidance limits passengers to two power banks and advises against using them to charge other portable electronic devices during the flight. Check your airline’s current requirements before travelling.' },
  { q: 'Is airport lounge access worth paying for?', a: 'It depends on the length of your wait, the lounge location, facilities and price. Compare access conditions and opening hours, and consider whether you will have enough time to enjoy the facilities before boarding.' },
  { q: 'What should I keep in my personal item?', a: 'Keep essentials you may need during the journey close at hand, such as travel documents, medication, valuables, phone, charging cable, glasses and a light layer. Follow your airline’s cabin baggage rules and any security restrictions.' },
  { q: 'What should I do if my flight is delayed?', a: 'Check the airline’s app and airport updates, follow instructions from airline staff and keep records of messages and reasonable expenses. Your options and entitlements depend on the circumstances, route and applicable passenger-rights rules.' },
];

export default function AirportTravelTipsPage() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return <>
    <SiteHeader />
    <main id="main" className={styles.page}>
      <article>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/travel-planning/">Travel planning</Link><span aria-hidden="true"> / </span><span>Airport travel tips</span></nav>
            <p className={styles.eyebrow}>TRAVEL SMARTER · BEFORE YOU FLY</p>
            <h1>Make the airport part of the <em>holiday, not the hassle.</em></h1>
            <p className={styles.lede}>Fifteen practical airport tips for UK travellers — from planning your arrival and getting through security to making connections and preparing for a long-haul flight.</p>
            <a className={styles.jump} href="#airport-tips">Explore the airport tips ↓</a>
          </div>
          <figure className={styles.heroImage}><Image src="/images/airport-travel-tips-hero.webp" alt="Sunlit airport terminal with passengers waiting near the departure gates and an aircraft visible outside" fill sizes="(max-width: 900px) 100vw, 43vw" priority /></figure>
        </header>

        <div className={styles.article}>
          <section className={styles.intro}>
            <p className={styles.eyebrow}>A CALMER START TO YOUR TRIP</p>
            <div><h2>A little preparation goes a long way.</h2><p>Airports can be exciting, but they can also mean queues, unfamiliar terminals, changing gate information and a long stretch of time before you finally board. A few small decisions made before you leave home can make the experience calmer and help you avoid unnecessary costs or last-minute stress.</p><p>These tips are written with UK departures in mind, including long-haul journeys and multi-stop holidays. Airport procedures, airline policies and security rules can change, so use the official links throughout this guide to check the details for your own journey.</p></div>
          </section>

          <section className={styles.section} id="airport-tips">
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>BEFORE YOU LEAVE HOME</p><h2>15 ways to make airport time easier.</h2></div>
            <div className={styles.tipGrid}>{tips.map(item => <article key={item.number}><span>{item.number} /</span><h3>{item.title}</h3><p>{item.text}</p>{item.number === '04' && <p><Link href="/travel-advice/asia-visa-requirements/">Check our Asia visa requirements guide</Link> for passport and entry-preparation advice.</p>}{item.number === '05' && <p>For a practical breakdown of liquid limits and security restrictions, read our <Link href="/travel-advice/hand-luggage-guide/">UK hand luggage guide</Link>.</p>}{item.number === '06' && <p>Our <Link href="/travel-advice/hand-luggage-guide/">hand luggage guide</Link> also covers cabin-bag dimensions and what you can pack.</p>}{item.number === '13' && <p>See <Link href="/travel-advice/how-we-find-flights/">how we research flights and connections</Link> before choosing an itinerary.</p>}{item.number === '14' && <p>For more advice on rest, comfort and adjusting to a new time zone, read our <Link href="/travel-advice/long-haul-flight-tips/">long-haul flight guide</Link>.</p>}</article>)}</div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>SAVE THIS FOR DEPARTURE DAY</p><h2>Your airport-ready checklist.</h2></div>
            <p className={styles.sectionLead}>Tick off the essentials as you prepare. Your progress stays on this page while it is open; it is not saved to an account.</p>
            <AirportChecklist />
          </section>

          <section className={`${styles.section} ${styles.dropOffSection}`} id="uk-airport-drop-off-charges">
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>UK AIRPORT DROP-OFF CHARGES</p><h2>How much does it cost to drop someone off?</h2></div>
            <p className={styles.sectionLead}>Many UK airports now charge for using the drop-off area directly outside the terminal. Here are the published standard charges and free alternatives at eleven major UK airports. Figures were checked against airport information available on 23 December 2026; tariffs and conditions can change, so always confirm the latest details before setting off.</p>
            <div className={styles.resourceGrid}>
              <div className={styles.airportGroup}><h3>London airports</h3><p>Drop-off charges at the capital’s five main airports.</p></div>
              <article><h3>Heathrow</h3><p><strong>£7 per visit</strong> to enter a terminal drop-off zone. Payment is due by midnight the following day if not paid in advance. Free drop-off is available at Park &amp; Ride car parks, with a free bus to the terminal.</p><a href="https://www.heathrow.com/transport-and-directions/terminal-drop-off-charge" target="_blank" rel="noreferrer">Heathrow charges and payment ↗</a></article>
              <article><h3>Gatwick</h3><p><strong>£10 for up to 10 minutes</strong>, then £1 per additional minute up to 20 minutes. The maximum charge is £30 and the maximum stay is 30 minutes. Long Stay car parks offer up to two hours free, with a shuttle bus to the terminals.</p><a href="https://www.gatwickairport.com/transport-options/drop-off.html" target="_blank" rel="noreferrer">Gatwick drop-off information ↗</a></article>
              <article><h3>Stansted</h3><p><strong>£10 for up to 15 minutes</strong>; stays over 15 minutes are charged at £28. Free drop-off is available in the Mid Stay car park for up to 60 minutes, with a shuttle bus to the terminal.</p><a href="https://www.stanstedairport.com/transport-and-directions/parking/pick-up-and-drop-off/" target="_blank" rel="noreferrer">Stansted drop-off information ↗</a></article>
              <article><h3>Luton</h3><p><strong>£9 for up to 12 minutes</strong>, then £1 per additional minute, with a 30-minute maximum stay. The Long Stay car park offers up to two hours free, followed by a shuttle bus to the terminal.</p><a href="https://www.london-luton.co.uk/to-and-from-lla/dropping-off" target="_blank" rel="noreferrer">Luton drop-off information ↗</a></article>
              <article><h3>London City</h3><p><strong>£8 for up to 5 minutes</strong>, then £1 per additional minute, with a maximum stay of 10 minutes. Blue Badge holders can register for a free allowance; check the airport's process in advance.</p><a href="https://www.londoncityairport.com/parking/drop-off" target="_blank" rel="noreferrer">London City drop-off information ↗</a></article>
              <div className={styles.airportGroup}><h3>Other UK airports</h3><p>Charges and free alternatives outside the London area.</p></div>
              <article><h3>Manchester</h3><p><strong>£5.50 for 5 minutes, £6.50 for 10 minutes</strong> and £25 for up to 30 minutes at the terminal forecourts. Free drop-off is available at JetParks 1, with a free shuttle bus to the terminals.</p><a href="https://www.manchesterairport.co.uk/getting-to-and-from/pick-up-and-drop-off/" target="_blank" rel="noreferrer">Manchester drop-off information ↗</a></article>
              <article><h3>Birmingham</h3><p><strong>Free for the first 10 minutes</strong> in the Drop Off car park; then £7 for 10–15 minutes and higher rates for longer stays. Premium Set Down costs £8 for the first 15 minutes.</p><a href="https://www.birminghamairport.co.uk/parking/drop-off-and-pick-up/" target="_blank" rel="noreferrer">Birmingham drop-off information ↗</a></article>
              <article><h3>Glasgow</h3><p><strong>£7 for up to 15 minutes</strong> in the Express Drop Off area, with additional charges for longer stays. The Long Stay car park offers up to one hour free, with a shuttle bus to the terminal.</p><a href="https://www.glasgowairport.com/parking/drop-off-and-pick-up/" target="_blank" rel="noreferrer">Glasgow drop-off information ↗</a></article>
              <article><h3>Edinburgh</h3><p><strong>£8.50 for up to 10 minutes</strong>, then £1 per additional minute. Blue Badge holders can access airport car parks free for up to one hour, subject to the airport's process.</p><a href="https://www.edinburghairport.com/edinburgh-airport-parking/drop-off-and-pick-up" target="_blank" rel="noreferrer">Edinburgh drop-off information ↗</a></article>
              <article><h3>Bristol</h3><p><strong>£8.50 for up to 10 minutes</strong>, then £10.50 for 10–20 minutes and £13 for 20–40 minutes. The Waiting Zone offers up to one hour free, with a shuttle bus to the terminal.</p><a href="https://www.bristolairport.co.uk/parking/drop-off-and-pick-up" target="_blank" rel="noreferrer">Bristol drop-off information ↗</a></article>
              <article><h3>Belfast International</h3><p><strong>£5 for up to 10 minutes</strong>, £8 for 10–20 minutes and £13 for 20–60 minutes. The Long Stay car park provides a short free drop-off option; check current conditions before travelling.</p><a href="https://www.belfastairport.com/parking/drop-off-and-pick-up" target="_blank" rel="noreferrer">Belfast International drop-off information ↗</a></article>
            </div>
            <p className={styles.source}>A few things to remember: terminal drop-off zones are not the same as pick-up areas or short-stay car parks. Payment deadlines, maximum stays, exemptions and free alternatives vary. At barrier-free airports, cameras may record your number plate and payment may be due after you leave. Check the airport's own instructions, including any Blue Badge or accessibility arrangements, before travelling.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>UK AIRPORT ESSENTIALS</p><h2>Check the details that can change.</h2></div>
            <div className={styles.resourceGrid}>
              <article><h3>Airport charges and transport</h3><p>Drop-off zones, parking prices, shuttle buses and payment rules vary. Check the official website for the airport you are using rather than relying on an old price list.</p><a href="https://www.heathrow.com/transport-and-directions/heathrow-parking/drop-off" target="_blank" rel="noreferrer">Heathrow drop-off information ↗</a></article>
              <article><h3>Security and liquids</h3><p>Rules can differ between airports and terminals. Check the requirements for your departure airport and any airport where you pass through security during a connection. Our <Link href="/travel-advice/hand-luggage-guide/">UK hand luggage guide</Link> explains liquid limits, cabin-bag sizes, medicines and restricted items.</p><a href="https://www.gov.uk/hand-luggage-restrictions" target="_blank" rel="noreferrer">GOV.UK hand luggage restrictions ↗</a></article>
              <article><h3>Accessibility and assistance</h3><p>Airport assistance can include help from the terminal entrance through security and boarding. Tell your airline or travel agent about your requirements in advance.</p><a href="https://www.caa.co.uk/air-passengers/assisted-travel/how-to-access-help-and-support/" target="_blank" rel="noreferrer">CAA assisted travel guidance ↗</a></article>
              <article><h3>Power banks and batteries</h3><p>Battery rules are safety requirements, not just airline preferences. Check the current limits and how to carry power banks before packing them.</p><a href="https://www.caa.co.uk/air-passengers/about-your-trip/baggage/safety-advice-on-what-to-pack/" target="_blank" rel="noreferrer">CAA advice on what to pack ↗</a></article>
            </div>
            <p className={styles.source}>Official guidance: <a href="https://www.caa.co.uk/air-passengers/about-your-trip/at-the-airport/" target="_blank" rel="noreferrer">UK CAA – At the airport</a> · <a href="https://www.caa.co.uk/air-passengers/about-your-trip/planning-your-trip/" target="_blank" rel="noreferrer">UK CAA – Planning your trip</a>.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>MAKE THE JOURNEY WORK AS A WHOLE</p><h2>Especially useful when you are flying long-haul.</h2></div>
            <p>For a long-haul holiday, the airport is only the first part of a much bigger travel day. Think about arrival times, overnight connections, onward transfers and how much energy you will have when you reach your destination. A route with a slightly longer connection may be more comfortable if it avoids a stressful terminal change; equally, an unnecessarily long wait can make the journey tiring.</p>
            <p>Our <Link href="/travel-advice/how-we-find-flights/">guide to how we research flights</Link> explains why we look beyond the headline fare, while our <Link href="/travel-advice/long-haul-flight-tips/">long-haul flight guide</Link> covers comfort, rest and adjusting to a new time zone. For cabin bag dimensions, liquids and restricted items, see the <Link href="/travel-advice/hand-luggage-guide/">UK hand luggage guide</Link>.</p>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}><p className={styles.eyebrow}>QUESTIONS WE OFTEN HEAR</p><h2>Airport travel questions, answered.</h2></div>
            <div className={styles.faqs}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
          </section>

          <aside className={styles.next}>
            <p className={styles.eyebrow}>PLAN BEYOND THE AIRPORT</p>
            <h2>A smoother journey starts with a thoughtful plan.</h2>
            <p>From choosing flight times and sensible connections to arranging hotels, transfers and experiences, we help bring the moving parts of a tailor-made holiday together.</p>
            <div className={styles.actions}><Link className={styles.button} href="/plan-my-trip/">Start planning your trip ↗</Link><Link className={styles.secondary} href="/travel-advice/how-we-find-flights/">How we research flights</Link></div>
            <small>Personal travel planning · Tailor-made long-haul holidays · Asia specialists</small>
          </aside>
        </div>
      </article>
    </main>
    <SiteFooter />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  </>;
}
