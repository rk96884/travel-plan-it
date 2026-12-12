import type { Metadata } from 'next';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import TripIdeaPage from '../../../components/trip-idea-page';
import { bruneiCapitalBeach } from '../../../lib/trip-ideas';

export const metadata: Metadata = {
  title: 'Brunei Capital & Beach Luxury Escape | Travel Plan It',
  description: 'A 12-day Brunei escape with three nights in Bandar Seri Begawan and six nights at The Empire Brunei. From £1,999 per person, based on two sharing.',
  alternates: { canonical: '/inspiration/brunei-capital-beach-luxury-escape' },
  openGraph: {
    title: 'Brunei: capital discovery and beachfront luxury',
    description: 'Discover Bandar Seri Begawan before unwinding with six nights at The Empire Brunei.',
    url: '/inspiration/brunei-capital-beach-luxury-escape',
    type: 'article',
  },
};

export default function BruneiCapitalBeachPage() {
  return <><SiteHeader /><TripIdeaPage trip={bruneiCapitalBeach} /><SiteFooter /></>;
}
