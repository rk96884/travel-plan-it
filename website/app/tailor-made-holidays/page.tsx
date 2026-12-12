import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../components/site-header';
import SiteFooter from '../../components/site-footer';
import { bangkokPhuket, cambodiaTwinCentre, vietnamTwinCentre, laosTwinCentre, singaporeBatamJohor, mumbaiWinterSunshine, bruneiCapitalBeach } from '../../lib/trip-ideas';
import { malaysiaThreeStop } from '../../lib/malaysia-trip';
import { indonesiaJakartaBali } from '../../lib/indonesia-trip';
import styles from './holidays.module.css';

export const metadata: Metadata = {
  title: 'Tailor-Made Holidays in Asia | Twin-Centre & Multi-Centre Trips',
  description: 'Explore tailor-made holidays across Asia, from Thailand and India to Cambodia, Vietnam, Laos, Singapore, Indonesia and Malaysia. Discover multi-centre ideas and make the journey your own.',
  alternates: { canonical: '/tailor-made-holidays' },
};

const journeys = [mumbaiWinterSunshine, singaporeBatamJohor, indonesiaJakartaBali, malaysiaThreeStop, bruneiCapitalBeach, bangkokPhuket, cambodiaTwinCentre, vietnamTwinCentre, laosTwinCentre];

export default function TailorMadeHolidays() {
  return <><SiteHeader/><main id="main" className={styles.page}>
    <section className={styles.intro}>
      <p className={styles.eyebrow}>TAILOR-MADE HOLIDAYS · ASIA & BEYOND</p>
      <h1>Journeys to make <em>your own.</em></h1>
      <p>Explore tailor-made holidays in India, Thailand, Cambodia, Vietnam, Laos, Singapore, Indonesia and Malaysia, with thoughtfully planned twin-centre and multi-country routes and the flexibility to make them your own. These are itinerary ideas, not fixed departures: choose your hotels, refine the route and travel in your own way.</p>
      <Link className={styles.button} href="/plan-my-trip/">Plan a tailor-made journey ↗</Link>
    </section>

    <section className={styles.intro} aria-labelledby="thailand-heading">
      <p className={styles.eyebrow}>TAILOR-MADE THAILAND HOLIDAYS</p>
      <h2 id="thailand-heading">Discover Thailand, your way.</h2>
      <p>From the energy of Bangkok to the beaches of Phuket and the quieter coastline of Khanom, Thailand offers plenty of ways to create a journey that feels entirely your own. Combine destinations, choose the places you want to stay and shape the pace around the experiences that matter to you.</p>
      <p>Our <Link href="/inspiration/bangkok-phuket-twin-centre/">Bangkok and Phuket twin-centre holiday</Link> is one place to start. It is an itinerary idea, not a fixed package: the route, accommodation and details can be discussed around your plans.</p>
      <Link className={styles.button} href="/inspiration/bangkok-phuket-twin-centre/">Explore Bangkok &amp; Phuket ↗</Link>
    </section>
    <section className={styles.collection} aria-labelledby="journeys-heading">
      <div className={styles.heading}><p className={styles.eyebrow}>OUR HOLIDAY IDEAS</p><h2 id="journeys-heading">Where will you go?</h2></div>
      <div className={styles.grid}>{journeys.map(trip=><article className={styles.card} key={trip.slug}>
        <Link href={`/inspiration/${trip.slug}/`} className={styles.photoLink}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {trip.secondImage.src ? <img src={trip.secondImage.src} alt={trip.secondImage.alt} loading="lazy" referrerPolicy="no-referrer"/> : <div className={styles.imagePending} role="img" aria-label="Destination photography to follow">{trip.secondImage.alt}</div>}
        </Link>
        <div className={styles.copy}><p className={styles.eyebrow}>{trip.eyebrow}</p><h3><Link href={`/inspiration/${trip.slug}/`}>{trip.title}</Link></h3>
          <p>{trip.summary}</p><div className={styles.meta}><span>{trip.duration} / {trip.nights}</span><span>From £{Math.min(...trip.tiers.map(t=>t.price).filter((p): p is number => p !== null)).toLocaleString('en-GB')}pp*</span></div>
          <Link className={styles.textLink} href={`/inspiration/${trip.slug}/`}>Explore this journey →</Link>
        </div>
        {trip.secondImage.credit && trip.secondImage.creditUrl && <p className={styles.credit}><a href={trip.secondImage.creditUrl} target="_blank" rel="license noreferrer">{trip.secondImage.credit}</a></p>}
      </article>)}</div>
      <p className={styles.disclaimer}>*Indicative example prices based on two adults sharing, subject to availability and a personalised quotation. These are trip ideas, not live bookable packages.</p>
    </section>
    <section className={styles.outro}><h2>Have somewhere else in mind?</h2><p>Tell us where you dream of going and we’ll build a journey around you.</p><Link className={styles.button} href="/plan-my-trip/">Start planning ↗</Link></section>
  </main><SiteFooter/></>;
}
