import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Inspiration | Asia and Beyond',
  description: 'Explore tailor-made travel inspiration, from Thailand’s quieter coast to the islands of the Philippines and Indonesia.',
  alternates: { canonical: '/inspiration' },
};

import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../../components/site-header';
import SiteFooter from '../../components/site-footer';
import styles from './inspiration.module.css';

const stories = [
  { href: '/inspiration/khanom/', image: '/images/inspiration/khanom-pink-dolphin.webp', label: 'THAILAND · BEYOND THE OBVIOUS', title: 'Khanom: Thailand at a gentler pace', text: 'Quiet beaches, local fishing communities and the chance to see Khanom’s distinctive pink dolphins.' },
  { href: '/inspiration/palawan/', image: '/images/inspiration/palawan-lagoon.webp', label: 'PHILIPPINES · ISLAND ADVENTURE', title: 'Palawan: beyond the beach', text: 'Limestone lagoons, island-hopping and jungle landscapes shaped into a journey at your own pace.' },
  { href: '/inspiration/nihi-sumba/', image: '/images/inspiration/nihi-sumba-horse-beach.webp', label: 'INDONESIA · EXTRAORDINARY ESCAPE', title: 'Nihi Sumba: wild luxury', text: 'A remote Indonesian escape where dramatic coastline, horses and considered luxury come together.' },\n  { href: '/inspiration/brunei-capital-beach-luxury-escape/', image: '/images/hotels/theempirebrunei-superior.webp', label: 'BRUNEI · CAPITAL & BEACH ESCAPE', title: 'Brunei: capital discovery and beachfront luxury', text: 'Discover Bandar Seri Begawan before unwinding with six nights at The Empire Brunei.' },
];

export default function InspirationPage() {
  return <><SiteHeader /><main id="main" className={styles.page}>
    <section className={styles.intro}><div><p className={styles.eyebrow}>TRAVEL INSPIRATION</p><h1>Ideas to make your own.</h1></div><p>These aren’t off-the-shelf packages. They’re starting points — places, experiences and combinations that show what a tailor-made journey could become when it’s built around you.</p></section>
    <p style={{ marginBottom: 28 }}><Link href="/tailor-made-holidays/">Explore our tailor-made twin-centre and multi-centre holidays →</Link></p>
    <section className={styles.grid} aria-label="Travel inspiration">
      {stories.map((story) => <Link className={styles.card} href={story.href} key={story.href}><div className={styles.cardImage}><Image src={story.image} alt="" fill sizes="(max-width: 800px) 90vw, 30vw" /></div><div className={styles.cardCopy}><span>{story.label}</span><h2>{story.title}</h2><p>{story.text}</p></div></Link>)}
    </section>
    <p style={{ marginTop: 28 }}>Thinking about combining cities and coast? Explore our <Link href="/inspiration/bangkok-phuket-twin-centre/">tailor-made Bangkok and Phuket holiday</Link>, or browse <Link href="/tailor-made-holidays/">all tailor-made holiday ideas</Link>.</p>
  </main><SiteFooter /></>;
}
