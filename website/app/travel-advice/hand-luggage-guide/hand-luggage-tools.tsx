'use client';

import { useMemo, useState } from 'react';
import styles from './page.module.css';

type ItemRule = {
  name: string;
  keywords: string[];
  status: 'Usually allowed' | 'Not allowed' | 'Conditions apply';
  detail: string;
  source: string;
  sourceLabel: string;
};

const itemRules: ItemRule[] = [
  { name: 'Toothpaste', keywords: ['toothpaste', 'tooth paste'], status: 'Conditions apply', detail: 'Treated as a liquid, paste or gel. At most UK airports, use a container of 100ml or less; some airports allow larger containers. Check the airport you are departing from and any transfer airport.', source: 'https://www.gov.uk/hand-luggage-restrictions/liquids', sourceLabel: 'GOV.UK liquids guidance' },
  { name: 'Perfume or aftershave', keywords: ['perfume', 'aftershave', 'fragrance'], status: 'Conditions apply', detail: 'Treated as a liquid. At most UK airports, the container must be 100ml or less. Some airports allow larger containers through security. Duty-free purchases should remain sealed in the security bag with the receipt.', source: 'https://www.gov.uk/hand-luggage-restrictions/liquids', sourceLabel: 'GOV.UK liquids guidance' },
  { name: 'Deodorant', keywords: ['deodorant', 'aerosol', 'spray deodorant', 'roll on'], status: 'Conditions apply', detail: 'Aerosol and roll-on deodorants are treated as liquids. At most UK airports, containers must be 100ml or less. Solid stick deodorant is not normally treated as a liquid.', source: 'https://www.gov.uk/hand-luggage-restrictions/liquids', sourceLabel: 'GOV.UK liquids guidance' },
  { name: 'Shampoo, conditioner or shower gel', keywords: ['shampoo', 'conditioner', 'shower gel', 'body wash'], status: 'Conditions apply', detail: 'These are liquids or gels. At most UK airports, containers must be 100ml or less. Some airports allow larger containers, so check your departure and transfer airports.', source: 'https://www.gov.uk/hand-luggage-restrictions/liquids', sourceLabel: 'GOV.UK liquids guidance' },
  { name: 'Laptop, tablet or mobile phone', keywords: ['laptop', 'tablet', 'ipad', 'phone', 'mobile', 'camera', 'electronics'], status: 'Usually allowed', detail: 'These devices are generally allowed in cabin baggage. Security may ask you to remove some devices for screening, depending on the airport. Keep devices charged in case you are asked to switch them on.', source: 'https://www.gov.uk/hand-luggage-restrictions/electronic-devices-and-electrical-items', sourceLabel: 'GOV.UK electronic devices' },
  { name: 'Power bank', keywords: ['power bank', 'portable charger', 'battery pack', 'charger battery'], status: 'Conditions apply', detail: 'Carry power banks in the cabin, never in checked baggage. Current CAA guidance limits passengers to two per person: up to 100Wh without operator approval; over 100Wh and up to 160Wh with airline approval. They must not be recharged on board, and the CAA advises against using them to charge other devices during the flight.', source: 'https://www.caa.co.uk/air-passengers/about-your-trip/baggage/safety-advice-on-what-to-pack/', sourceLabel: 'CAA battery guidance' },
  { name: 'Prescription medicine', keywords: ['medicine', 'medication', 'prescription', 'tablets', 'pills'], status: 'Usually allowed', detail: 'Essential medicines can be carried in hand luggage. Liquid medicines for essential medical purposes are exempt from the usual 100ml limit at UK security, but may need screening or supporting documentation. Check controlled medicines and destination rules separately.', source: 'https://www.gov.uk/hand-luggage-restrictions/essential-medicines-and-medical-equipment', sourceLabel: 'GOV.UK medicines guidance' },
  { name: 'Baby milk or baby food', keywords: ['baby milk', 'formula', 'breast milk', 'baby food'], status: 'Usually allowed', detail: 'Baby food and milk can be carried in quantities needed for the journey and are exempt from the usual 100ml limit at UK security. You may be asked to open containers for screening.', source: 'https://www.gov.uk/hand-luggage-restrictions/baby-food-and-baby-milk', sourceLabel: 'GOV.UK baby food and milk' },
  { name: 'Small scissors (blade 6cm or less)', keywords: ['small scissors', 'scissors under 6cm', 'nail scissors'], status: 'Usually allowed', detail: 'Scissors with blades no longer than 6cm are listed as allowed in UK hand luggage. Security staff retain the final decision and other countries may apply different rules.', source: 'https://www.gov.uk/hand-luggage-restrictions/personal-items', sourceLabel: 'GOV.UK personal items' },
  { name: 'Large scissors (blade over 6cm)', keywords: ['large scissors', 'scissors over 6cm'], status: 'Not allowed', detail: 'Scissors with blades longer than 6cm are not allowed in UK hand luggage. They may be allowed in hold baggage, subject to airline rules.', source: 'https://www.gov.uk/hand-luggage-restrictions/personal-items', sourceLabel: 'GOV.UK personal items' },
  { name: 'Knife or corkscrew', keywords: ['knife', 'penknife', 'pocket knife', 'corkscrew'], status: 'Not allowed', detail: 'Knives with sharp or pointed blades and corkscrews are not allowed in UK hand luggage. Check airline rules before packing them in hold baggage.', source: 'https://www.gov.uk/hand-luggage-restrictions/personal-items', sourceLabel: 'GOV.UK personal items' },
  { name: 'Nail clippers or tweezers', keywords: ['nail clippers', 'tweezers', 'nail file'], status: 'Usually allowed', detail: 'These everyday grooming items are listed as allowed in UK hand luggage. Security staff may still inspect an item if they consider it unsafe.', source: 'https://www.gov.uk/hand-luggage-restrictions/personal-items', sourceLabel: 'GOV.UK personal items' },
  { name: 'Vape or e-cigarette', keywords: ['vape', 'e-cigarette', 'ecig', 'electronic cigarette'], status: 'Conditions apply', detail: 'Vapes must be carried in the cabin and must not be packed in checked baggage. Protect against accidental activation and follow the airline’s restrictions on use and charging on board.', source: 'https://www.gov.uk/hand-luggage-restrictions/electronic-devices-and-electrical-items', sourceLabel: 'GOV.UK electronic devices' },
  { name: 'Umbrella', keywords: ['umbrella'], status: 'Usually allowed', detail: 'Umbrellas are listed as allowed in UK hand luggage, but unusually large or pointed designs may be assessed by security and must fit your airline’s cabin baggage allowance.', source: 'https://www.gov.uk/hand-luggage-restrictions/personal-items', sourceLabel: 'GOV.UK personal items' },
  { name: 'Lighter', keywords: ['lighter', 'cigarette lighter'], status: 'Conditions apply', detail: 'UK guidance permits one lighter carried on your person in a resealable plastic bag. It must not be packed in checked baggage or placed in hand luggage after screening. Check the airline’s rules.', source: 'https://www.gov.uk/hand-luggage-restrictions', sourceLabel: 'GOV.UK hand luggage overview' },
];

const checklistItems = [
  'Check the cabin bag size and weight on my booking',
  'Measure my bag, including wheels, handles and pockets',
  'Check liquid rules at departure, transfer and return airports',
  'Pack liquids in line with the airport’s current rules',
  'Keep medication, travel documents and valuables accessible',
  'Check power bank capacity and airline battery rules',
  'Make sure electronic devices are charged',
  'Check destination rules for food, medicines and restricted items',
];

export default function HandLuggageTools({ checklistOnly = false }: { checklistOnly?: boolean }) {
  const [query, setQuery] = useState('');
  const [checked, setChecked] = useState<string[]>([]);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return itemRules.filter(item => item.name.toLowerCase().includes(term) || item.keywords.some(keyword => keyword.includes(term) || term.includes(keyword)));
  }, [query]);

  if (checklistOnly) {
    return (
      <div className={styles.checklist}>
        <div className={styles.checklistItems}>
          {checklistItems.map(item => <label key={item}><input type="checkbox" checked={checked.includes(item)} onChange={event => setChecked(current => event.target.checked ? [...current, item] : current.filter(value => value !== item))} /><span>{item}</span></label>)}
        </div>
        <p className={styles.checklistProgress}>{checked.length} of {checklistItems.length} checks complete</p>
        <button className={styles.printButton} type="button" onClick={() => window.print()}>Print this checklist</button>
      </div>
    );
  }

  return (
    <div className={styles.itemChecker}>
      <label htmlFor="hand-luggage-search">Search for an item</label>
      <input id="hand-luggage-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try toothpaste, power bank or scissors…" />
      {!query.trim() ? <p className={styles.checkerHint}>Try: toothpaste, perfume, laptop, power bank, medicine, scissors or vape.</p> : results.length ? (
        <div className={styles.results}>{results.map(item => <article key={item.name}><div className={styles.resultHeading}><h3>{item.name}</h3><span className={item.status === 'Usually allowed' ? styles.allowed : item.status === 'Not allowed' ? styles.restricted : styles.conditional}>{item.status}</span></div><p>{item.detail}</p><a href={item.source} target="_blank" rel="noreferrer">{item.sourceLabel} ↗</a></article>)}</div>
      ) : <p className={styles.noResult}>We do not have a checked entry for that item. Search GOV.UK’s full hand luggage guidance and confirm with your airline.</p>}
      <p className={styles.disclaimer}>This checker is a quick guide, not a security decision or permission to travel with an item. Airport security staff make the final decision. Rules outside the UK may differ.</p>
      <a className={styles.officialLink} href="https://www.gov.uk/hand-luggage-restrictions" target="_blank" rel="noreferrer">Search the full GOV.UK hand luggage list ↗</a>
    </div>
  );
}
