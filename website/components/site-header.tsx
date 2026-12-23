'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navigationGroups = [
  {
    title: 'Destinations',
    href: '/inspiration/',
    links: [
      { label: 'All travel inspiration', href: '/inspiration/' },
      { label: 'Brunei: capital & beach escape', href: '/inspiration/brunei-capital-beach-luxury-escape/' },
      { label: 'Mumbai: winter sunshine', href: '/inspiration/mumbai-winter-sunshine/' },
      { label: 'Malaysia: Kuala Lumpur, Genting & Langkawi', href: '/inspiration/kuala-lumpur-genting-langkawi/' },
      { label: 'Singapore, Batam & Johor', href: '/inspiration/singapore-batam-johor-three-country/' },
      { label: 'Jakarta & Bali', href: '/inspiration/jakarta-bali-indonesia-twin-centre/' },
      { label: 'Bangkok & Phuket', href: '/inspiration/bangkok-phuket-twin-centre/' },
      { label: 'Hanoi & Ho Chi Minh City', href: '/inspiration/hanoi-ho-chi-minh-city-twin-centre/' },
      { label: 'Cambodia: Phnom Penh & Siem Reap', href: '/inspiration/phnom-penh-siem-reap-twin-centre/' },
      { label: 'Laos: Luang Prabang & Vientiane', href: '/inspiration/luang-prabang-vientiane-twin-centre/' },
    ],
  },
  {
    title: 'Travel Advice',
    href: '/travel-advice/hand-luggage-guide/',
    links: [
      { label: 'Asia visa requirements', href: '/travel-advice/asia-visa-requirements/' },
      { label: 'Long-haul flight tips', href: '/travel-advice/long-haul-flight-tips/' },
      { label: 'Hand luggage guide', href: '/travel-advice/hand-luggage-guide/' },
      { label: 'How we find flights', href: '/travel-advice/how-we-find-flights/' },
      { label: 'Airport travel tips', href: '/travel-advice/airport-travel-tips/' },
      { label: 'Airport lounges: access & costs', href: '/travel-advice/airport-lounges-guide/' },
    ],
  },
  {
    title: 'Plan Your Trip',
    href: '/travel-planning/',
    links: [
      { label: 'Our travel planning approach', href: '/travel-planning/' },
      { label: 'Tailor-made holidays', href: '/tailor-made-holidays/' },
      { label: 'Travel insurance', href: '/travel-insurance/' },
      { label: 'Start planning your trip', href: '/plan-my-trip/' },
    ],
  },
];

export default function SiteHeader({ back = false }: { back?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={'site-header ' + (back ? 'site-header-contained ' : '') + (menuOpen ? 'mobile-menu-open' : '')}>
        <div className="site-header-inner">
          <Link className="logo" href="/" aria-label="Travel Plan It home">
            <Image className="logo-graphic" src="/images/logo-circle.png" alt="" width={64} height={64} unoptimized />
            <span className="logo-text">travel{' '}<b>plan it<span>.</span></b></span>
          </Link>
          <div className="mobile-header-actions">
            <Link className="mobile-enquiry" href="/plan-my-trip/">Enquiries</Link>
            <button className={'mobile-menu-toggle ' + (menuOpen ? 'is-open' : '')} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
              <span /><span /><span />
            </button>
          </div>
          <nav id="mobile-primary-nav" className={'primary-nav ' + (menuOpen ? 'is-open' : '')} aria-label="Primary navigation">
            <Link onClick={() => setMenuOpen(false)} href="/travel-planning/">Travel Planning</Link>
            <Link onClick={() => setMenuOpen(false)} href="/why-us/">Why Us</Link>
            <Link onClick={() => setMenuOpen(false)} href="/tailor-made-holidays/">Tailor-Made Holidays</Link>
            <Link onClick={() => setMenuOpen(false)} href="/inspiration/">Inspiration</Link>
            <Link onClick={() => setMenuOpen(false)} className="nav-enquiry" href="/plan-my-trip/">Enquiries</Link>
          </nav>
        </div>
        <nav className="secondary-nav" aria-label="Explore the website">
          {navigationGroups.map((group) => (
            <details className="secondary-nav-group" name="site-secondary-nav" key={group.title}>
              <summary>{group.title}<span aria-hidden="true">⌄</span></summary>
              <div className="secondary-nav-panel">
                <Link className="secondary-nav-heading" href={group.href}>{group.title}<span aria-hidden="true">↗</span></Link>
                <div className="secondary-nav-links">
                  {group.links.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
                </div>
              </div>
            </details>
          ))}
          <Link className="secondary-nav-all" href="/inspiration/">Explore all travel inspiration <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>
    </>
  );
}
