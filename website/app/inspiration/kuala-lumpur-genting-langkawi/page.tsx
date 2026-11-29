import type { Metadata } from 'next';
import SiteHeader from '../../../components/site-header';
import SiteFooter from '../../../components/site-footer';
import TripIdeaPage from '../../../components/trip-idea-page';
import { malaysiaThreeStop } from '../../../lib/malaysia-trip';

export const metadata: Metadata = {
  title: 'Tailor-Made Malaysia Holiday | Kuala Lumpur, Genting Highlands & Langkawi',
  description: 'Explore a tailor-made 14-day Malaysia holiday combining Kuala Lumpur, Genting Highlands and Langkawi, with classic and luxury hotel options from £2,799pp.',
  alternates: { canonical: '/inspiration/kuala-lumpur-genting-langkawi' },
  openGraph: {
    title: 'Kuala Lumpur, Genting Highlands & Langkawi: Malaysia Three-Stop Holiday',
    description: 'A tailor-made 14-day Malaysia itinerary with private transfers, guided sightseeing and classic or luxury accommodation.',
    url: '/inspiration/kuala-lumpur-genting-langkawi',
    type: 'article',
  },
};

export default function MalaysiaThreeStopPage() {
  return <><SiteHeader /><TripIdeaPage trip={malaysiaThreeStop} /><SiteFooter /></>;
}
