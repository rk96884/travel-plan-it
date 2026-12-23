'use client';

import { useState } from 'react';
import styles from './checklist.module.css';

const groups = [
  { title: 'Documents and check-in', items: ['Passport and any required visas checked', 'Online check-in completed and boarding pass saved', 'Travel insurance and booking details accessible', 'Airline baggage allowance checked'] },
  { title: 'Getting to the airport', items: ['Airport route and journey time checked', 'Parking or drop-off arrangements confirmed', 'Arrival time checked against airline guidance', 'Assistance requested and confirmed, if needed'] },
  { title: 'Cabin bag and essentials', items: ['Medication and valuables packed in cabin baggage', 'Liquids and restricted items checked for each airport', 'Devices charged and cables packed', 'Power bank packed in cabin baggage within current rules'] },
  { title: 'Ready for the journey', items: ['Offline copies of key documents and entertainment saved', 'Connection and onward transfer details checked', 'Flight notifications switched on', 'Water bottle empty and ready to refill after security'] },
];

export default function AirportChecklist() {
  const [checked, setChecked] = useState<string[]>([]);
  const allItems = groups.flatMap(group => group.items);
  const progress = Math.round((checked.length / allItems.length) * 100);
  function toggle(item: string) {
    setChecked(current => current.includes(item) ? current.filter(value => value !== item) : [...current, item]);
  }
  return <div className={styles.checklist}>
    <div className={styles.heading}><div><p>DEPARTURE DAY</p><h3>Ready when you are.</h3></div><strong>{checked.length}/{allItems.length}</strong></div>
    <div className={styles.progress} role="progressbar" aria-label="Checklist completion" aria-valuemin={0} aria-valuemax={allItems.length} aria-valuenow={checked.length}><span style={{ width: progress + '%' }} /></div>
    <div className={styles.groups}>{groups.map(group => <section key={group.title}><h4>{group.title}</h4>{group.items.map(item => <label key={item}><input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} /><span>{item}</span></label>)}</section>)}</div>
    <div className={styles.footer}><span aria-live="polite">{progress === 100 ? 'You’re all set for departure.' : progress + '% complete'}</span><button type="button" onClick={() => setChecked([])}>Reset checklist</button></div>
  </div>;
}
