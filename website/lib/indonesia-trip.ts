import type { TripIdea } from './trip-ideas';

export const indonesiaJakartaBali: TripIdea = {
  slug: 'jakarta-bali-indonesia-twin-centre',
  country: 'Indonesia',
  title: 'Jakarta & Bali: city discovery and an island escape',
  eyebrow: 'INDONESIA · TWO-CENTRE JOURNEY',
  summary: 'Begin with a relaxed stop in Amsterdam before discovering Jakarta’s waterfront and city sights, then fly to Bali for a week on the coast with time to explore the island. Choose between two hotel collections, with an optional adventure extension to Timor-Leste.',
  duration: '16 days',
  nights: '13 nights',
  introEyebrow: 'ONE JOURNEY, TWO DISTINCTIVE SIDES OF INDONESIA',
  introTitle: 'City discovery. Island days. Room to explore.',
  introText: 'Break the journey in Amsterdam before heading to Indonesia. Spend five nights by the waterfront in Jakarta, with a private city tour and time to enjoy Ancol, then fly to Bali for seven nights in Kuta. A private excursion to Ubud introduces the island’s cultural heart, while the remaining days are yours to enjoy at your own pace.',
  journeyTitle: 'From Amsterdam to Jakarta, then Bali.',
  journeyAside: 'A long-haul journey with a European stopover, a taste of Indonesia’s capital and a full week to unwind on Bali’s coast.',
  hero: { src: '/images/excursions/indonesia-jakarta-city-highlights.webp', alt: 'Jakarta skyline and the National Monument at golden hour', credit: '', creditUrl: '' },
  secondImage: { src: '/images/excursions/indonesia-ubud-rice-terraces.webp', alt: 'Lush green rice terraces and tropical scenery in Ubud, Bali', credit: '', creditUrl: '' },
  tiers: [
    {
      id: 'classic', label: 'Classic escape', price: 1999, hotels: [
        { place: 'Amsterdam', name: 'ibis Amsterdam Centre', room: 'Small Double Room · room only', nights: 1 },
        { place: 'Jakarta', name: 'Mercure Convention Center Ancol', room: 'Grand Deluxe · balcony and ocean view · breakfast', nights: 5 },
        { place: 'Bali · Kuta', name: 'Mercure Kuta Bali', room: 'Deluxe Ocean View Double Bed · breakfast', nights: 7 },
      ], note: 'A well-located Amsterdam stopover, a waterfront Jakarta stay and a week by the beach in Kuta.'
    },
    {
      id: 'luxury', label: 'Luxury escape', price: 3199, hotels: [
        { place: 'Amsterdam', name: 'Kimpton De Witt Amsterdam', room: 'King Bed Executive · breakfast', nights: 1 },
        { place: 'Jakarta', name: 'Shangri-La Jakarta', room: 'Deluxe King Room · breakfast', nights: 5 },
        { place: 'Bali · Seminyak', name: 'Hotel Indigo Bali Seminyak Beach', room: 'Standard Room · breakfast', nights: 7 },
      ], note: 'An upgraded city stopover, an elegant Jakarta hotel and a stylish Seminyak beachside stay.'
    },
  ],
  days: [
    { heading: 'DAY 1', title: 'Travel by Eurostar to Amsterdam', description: 'Depart London St Pancras International by Eurostar and arrive at Amsterdam Centraal. Walk across to your hotel, conveniently located opposite the station and close to the city centre’s canals, attractions and public transport. Stay one night; the remainder of the day is at leisure.' },
    { heading: 'DAY 2', title: 'A little more time in Amsterdam, then fly to Indonesia', description: 'Check out by midday and leave your luggage with the hotel concierge. Enjoy the early afternoon at leisure before returning to collect your bags at approximately 16:00. Take the direct train from Amsterdam Centraal to Schiphol Airport (usually around 15–20 minutes) for your evening KLM flight to Jakarta.' },
    { heading: 'DAY 3', title: 'Arrive in Jakarta', description: 'Arrive at Jakarta Soekarno-Hatta International Airport. After immigration, baggage collection and customs, meet your driver holding a name sign and transfer by private air-conditioned vehicle to your hotel in Ancol, the coastal district of North Jakarta. Check in for five nights; the rest of the day is at leisure.' },
    { heading: 'DAY 4', title: 'A relaxed day by the waterfront', description: 'Enjoy a day at leisure in Ancol, Jakarta’s main waterfront recreation area. After the long journey, you may prefer to relax at the hotel or explore the wider Ancol Dreamland complex, which includes beaches, family attractions, water parks and entertainment venues. Entry tickets and activities can be arranged separately.' },
    { heading: 'DAY 5', title: 'Jakarta at leisure', description: 'A free day to enjoy the hotel and explore at your own pace. You could discover more of North Jakarta, enjoy local food or ask us about additional experiences.' },
    { heading: 'DAY 6', title: 'Discover Jakarta on a private city tour', description: 'Enjoy a full-day private Jakarta city tour with an English-speaking guide. Explore the capital’s landmarks and neighbourhoods, with the route and any entrance arrangements tailored to your interests.' },
    { heading: 'DAY 7', title: 'A further day to enjoy Jakarta', description: 'Enjoy another day at leisure. There is time to revisit a favourite spot, relax by the waterfront or add an optional experience.' },
    { heading: 'DAY 8', title: 'Fly from Jakarta to Bali', description: 'After breakfast, meet your driver for a private transfer to Jakarta Soekarno-Hatta International Airport. Fly with Garuda Indonesia to Denpasar, Bali. On arrival at Ngurah Rai International Airport, meet your driver for a private air-conditioned transfer to your Kuta or Kuta Beach resort. Check in for seven nights; the rest of the day is at leisure.' },
    { heading: 'DAY 9', title: 'Bali at leisure', description: 'Enjoy your first full day on the island. Relax by the pool or beach, explore Kuta’s shops and restaurants, or simply settle into the slower pace of Bali.' },
    { heading: 'DAY 10', title: 'Make the most of the coast', description: 'A day at leisure to enjoy the beach, discover nearby Seminyak or ask us about optional Bali experiences.' },
    { heading: 'DAY 11', title: 'Explore Bali your way', description: 'Enjoy another day at leisure. You could take time out at the resort or arrange an optional cultural, culinary or coastal experience.' },
    { heading: 'DAY 12', title: 'A full-day excursion to Ubud', description: 'Head inland on a full-day private excursion to Ubud, Bali’s cultural heart. Discover its lush landscapes, traditional arts and distinctive temples, with a flexible programme shaped around your interests.' },
    { heading: 'DAY 13', title: 'A day to unwind', description: 'Return to the coast for a relaxed day at leisure. Enjoy the resort, beach and local dining at your own pace.' },
    { heading: 'DAY 14', title: 'One more day in Bali', description: 'Make the most of your final full day on the island. Optional experiences can be added if you would like to see more before travelling home.' },
    { heading: 'DAY 15', title: 'A final day in Bali and overnight flight home', description: 'After breakfast, check out by midday and leave your luggage with the concierge. Enjoy the day at leisure until approximately 16:30, when your driver will meet you for a private transfer to Denpasar Ngurah Rai International Airport. Board your evening KLM flight to Amsterdam.' },
    { heading: 'DAY 16', title: 'Return to London by Eurostar', description: 'Arrive at Amsterdam Schiphol in the morning. After immigration and baggage collection, take the train to Amsterdam Centraal in time for your Eurostar departure to London St Pancras International, arriving in the early evening.' },
  ],
  included: [
    'Return Eurostar travel between London St Pancras International and Amsterdam Centraal, including two large pieces of luggage per person',
    'Return economy international flights between Amsterdam and Indonesia with KLM, including one 23 kg checked bag per person',
    'Thirteen nights’ accommodation across Amsterdam, Jakarta and Bali, based on two people sharing a twin or double room',
    'Meals as specified in the selected hotel option and itinerary',
    'Train transfers between Amsterdam Centraal and Amsterdam Schiphol Airport Station in both directions',
    'All listed Indonesian airport and sightseeing transfers in a chauffeur-driven private air-conditioned vehicle',
    'Domestic flight from Jakarta to Bali as outlined, including one 23 kg checked bag per person',
    'Services of an English-speaking tour guide',
    'Tours, excursions and entrance fees to places of interest as specified in the final itinerary',
  ],
  excluded: ['Visa fees, if applicable', 'Travel insurance', 'Tips and gratuities', 'Optional tours and excursions not listed as included', 'Personal expenses and meals not specified'],
  entryAdviceUrl: 'https://www.gov.uk/foreign-travel-advice/indonesia/entry-requirements',
  optionalExperiences: [
    { destination: 'Jakarta', name: 'Jakarta city highlights', detail: 'Discover the capital’s landmark sights, including the National Monument precinct, historic districts and lively local neighbourhoods on a privately guided day.', image: '/images/excursions/indonesia-jakarta-city-highlights.webp' },
    { destination: 'Jakarta · Ancol', name: 'Ancol waterfront and family attractions', detail: 'Explore the waterfront recreation complex, with options such as Dunia Fantasi, SeaWorld Ancol, Atlantis Water Adventure and Ocean Dream Samudra. Attraction opening days and tickets should be checked for your travel dates.', image: '/images/excursions/indonesia-ancol-waterfront.webp' },
    { destination: 'Bali · Ubud', name: 'Ubud and its rice terraces', detail: 'Spend a day among Ubud’s green landscapes, traditional villages, art spaces and temple architecture, with a private route tailored to your interests.', image: '/images/excursions/indonesia-ubud-rice-terraces.webp' },
    { destination: 'Bali', name: 'Tanah Lot at sunset', detail: 'Visit Bali’s celebrated sea temple, set on a rocky offshore formation. The best viewpoint and access depend on tides, weather and local conditions.', image: '/images/excursions/indonesia-tanah-lot-temple.webp' },
    { destination: 'Bali · Nusa Penida', name: 'Nusa Penida island escape', detail: 'Take a boat across to Nusa Penida for a day of dramatic coastal scenery, viewpoints and secluded bays. The route can be tailored around sea conditions and your preferred pace; boat crossings and road journeys can be bumpy, so this is best suited to travellers comfortable with a full day out.', image: '/images/excursions/indonesia-nusa-penida-island-escape.webp' },
    { destination: 'Bali · Mount Batur', name: 'Mount Batur sunrise experience', detail: 'Set off before dawn with a local guide to watch the sunrise over Bali’s volcanic landscape. This early-start experience involves walking on uneven volcanic terrain and is weather dependent; a less strenuous viewpoint or alternative morning excursion can be arranged if preferred.', image: '/images/excursions/indonesia-mount-batur-sunrise.webp' },
  ],
  faqs: [
    { question: 'Can I choose between the Classic and Luxury hotel options?', answer: 'Yes. The two collections are examples to help you compare styles of accommodation. We can also tailor the hotels, room categories and length of stay to your preferences.' },
    { question: 'Is the Amsterdam stopover included?', answer: 'Yes. Both example packages include one night in Amsterdam on the outbound journey, along with the Eurostar and train transfers described in the itinerary.' },
    { question: 'Is the Ubud excursion included?', answer: 'The itinerary includes a full-day private excursion to Ubud as described. Any additional activities or experiences beyond the stated programme can be quoted separately.' },
    { question: 'Can I extend the trip to Timor-Leste?', answer: 'Yes. An optional extension to Dili can be added at the end of your Bali stay. The number of nights, flights, accommodation and experiences are tailored separately and quoted in addition to the Indonesia package.' },
  ],
};
