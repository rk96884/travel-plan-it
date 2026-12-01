import type { Metadata } from 'next';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import TripIdeaPage from '../../../components/trip-idea-page';
import { indonesiaJakartaBali } from '../../../lib/indonesia-trip';

export const metadata: Metadata = {
  title: 'Tailor-Made Indonesia Holiday | Jakarta & Bali',
  description: 'Explore a tailor-made 16-day Indonesia holiday with an Amsterdam stopover, five nights in Jakarta and seven nights in Bali. Classic and Luxury options from £1,999pp, with an optional Timor-Leste extension.',
  alternates: { canonical: '/inspiration/jakarta-bali-indonesia-twin-centre' },
  openGraph: {
    title: 'Jakarta & Bali: Indonesia City and Island Escape',
    description: 'A tailor-made Indonesia holiday combining Jakarta, Bali and an optional adventure extension to Timor-Leste.',
    url: '/inspiration/jakarta-bali-indonesia-twin-centre',
    type: 'article',
  },
};

export default function IndonesiaJakartaBaliPage() {
  return <><SiteHeader /><TripIdeaPage trip={indonesiaJakartaBali} /><SiteFooter /></>;
}
