'use client';

import { useState } from 'react';
import type { TripIdea } from '../lib/trip-ideas';
import styles from './holiday-details.module.css';

const hotelImages: Record<string, string> = {
  'Wyndham Suites KLCC': '/images/hotels/malaysia-wyndham-suites-klcc.webp',
  'Wyndham Ion Majestic Genting Highlands': '/images/hotels/malaysia-wyndham-ion-majestic.webp',
  'Ramada by Wyndham Langkawi Marina': '/images/hotels/malaysia-ramada-langkawi-marina.webp',
  'Aerotel, KLIA': '/images/hotels/malaysia-aerotel-klia.webp',
  'Four Seasons Hotel Kuala Lumpur': '/images/hotels/malaysia-four-seasons-kuala-lumpur.webp',
  'Crockfords at Resorts World Genting': '/images/hotels/malaysia-crockfords-genting.webp',
  'The St. Regis Langkawi': '/images/hotels/malaysia-st-regis-langkawi.webp',
  'Sama-Sama Hotel KL International Airport': '/images/hotels/malaysia-sama-sama-klia.webp',
};

type Climate = {
  place: string;
  intro: string;
  low: number[];
  high: number[];
  rain: number[];
  source: string;
  sourceLabel: string;
  period: string;
};

const climates: Climate[] = [
  {
    place: 'Kuala Lumpur',
    intro: 'Hot and humid throughout the year, with daytime highs generally around 32–33°C. Showers and thunderstorms are possible in every month; October and November are typically among the wetter months.',
    low: [22.5,22.8,23.2,23.7,23.9,23.6,23.2,23.1,23.2,23.2,23.2,22.9],
    high: [32.1,32.9,33.2,33.1,32.9,32.7,32.3,32.3,32.1,32.1,31.6,31.5],
    rain: [170,165,241,259,204,125,127,156,193,253,288,246],
    source: 'https://worldweather.wmo.int/en/city.html?cityId=82',
    sourceLabel: 'World Meteorological Organization / Malaysian Meteorological Department',
    period: '1971–2000 climate averages',
  },
  {
    place: 'Genting Highlands',
    intro: 'The mountain resort is noticeably cooler than Kuala Lumpur, with typical daytime conditions around 19–22°C and nights around 12–14°C. Rain is possible year-round, and cloud can move across the hills quickly.',
    low: [12.6,12.5,13.2,13.6,14.1,13.8,13.7,13.5,13.3,13.3,13.1,12.9],
    high: [18.5,19.3,20.0,20.0,19.8,19.3,19.2,19.0,19.1,19.2,18.7,18.5],
    rain: [201,107,188,243,245,171,155,223,234,276,356,249],
    source: 'https://onlinegentingmalaysia.com/genting-highlands/weather/',
    sourceLabel: 'Genting Highlands monthly climate overview (ERA5 reanalysis)',
    period: '2015–2024 modelled averages at approximately 1,760 m',
  },
  {
    place: 'Langkawi',
    intro: 'Warm tropical conditions year-round. January and February are usually among the driest months, while rainfall increases from around April and is often highest between September and November.',
    low: [25.1,25.2,25.6,25.9,25.7,25.6,25.1,25.1,24.9,24.9,25.1,25.2],
    high: [32.2,33.3,33.0,32.4,31.7,31.5,31.1,31.0,30.7,30.9,31.5,31.5],
    rain: [40,39,75,175,279,261,244,271,392,362,207,79],
    source: 'https://www.notamet.com/climate/WMKL',
    sourceLabel: 'Langkawi International Airport climate normals (NOAA GSOD / WorldClim)',
    period: '1991–2020 temperature normals; rainfall dataset period noted by source',
  },
] as const;

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const convert = (n: number, unit: 'C' | 'F') => unit === 'C' ? n : n * 9 / 5 + 32;

function YearRoundClimate({ climate, unit }: { climate: Climate; unit: 'C'|'F' }) {
  const left = 55;
  const right = 760;
  const top = 24;
  const bottom = 280;
  const toDisplay = (value: number) => convert(value, unit);
  const domainMin = unit === 'C' ? 10 : 50;
  const domainMax = unit === 'C' ? 40 : 105;
  const y = (value: number) => bottom - (toDisplay(value) - domainMin) / (domainMax - domainMin) * (bottom - top);
  const x = (index: number) => left + (right-left) * (index + .5) / 12;
  const rainHeight = (value: number) => value / 400 * (bottom-top);
  const average = climate.low.map((low,index) => (low + climate.high[index]) / 2);
  const series = [
    { name: 'Minimum', values: climate.low, color: '#1555b5' },
    { name: 'Average', values: average, color: '#e5a10a' },
    { name: 'Maximum', values: climate.high, color: '#c42a25' },
  ];
  const ticks = unit === 'C' ? [10,15,20,25,30,35,40] : [50,60,70,80,90,100];
  return <div className={styles.climateChart}>
    <div className={styles.chartLegend} aria-hidden="true">
      {series.map(item => <span key={item.name}><i style={{backgroundColor:item.color}}/>{item.name} temp</span>)}
      <span><i style={{backgroundColor:'#9dd9e8'}}/>Rainfall (mm)</span>
    </div>
    <svg viewBox="0 0 845 350" role="img" aria-label={`Monthly minimum, midpoint average and maximum temperature in degrees ${unit === 'C' ? 'Celsius' : 'Fahrenheit'}, with monthly rainfall in millimetres for ${climate.place}`} className={styles.climateSvg}>
      {ticks.map(v => { const yy = bottom - (v-domainMin)/(domainMax-domainMin)*(bottom-top); return <g key={v}><line x1={left} x2={right} y1={yy} y2={yy} stroke="#d4ded9"/><text x={left-10} y={yy+4} textAnchor="end" fontSize="12" fill="#526b63">{v}°</text></g>; })}
      {climate.rain.map((v,i) => <g key={months[i]}><rect x={x(i)-15} y={bottom-rainHeight(v)} width="30" height={rainHeight(v)} fill="#9dd9e8" opacity=".78"/><text x={x(i)} y="303" textAnchor="middle" fontSize="12" fill="#526b63">{months[i]}</text></g>)}
      {series.map(item => <g key={item.name}><polyline points={item.values.map((v,i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={item.color} strokeWidth="3" strokeLinejoin="round"/>{item.values.map((v,i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={item.color}/>)}</g>)}
      <text x="15" y="152" transform="rotate(-90 15 152)" fontSize="12" fill="#526b63">Temperature (°{unit})</text>
      <text x="813" y="152" transform="rotate(90 813 152)" fontSize="12" textAnchor="middle" fill="#526b63">Rainfall (mm)</text>
      {[0,100,200,300,400].map(v => <text key={v} x="770" y={bottom-rainHeight(v)+4} fontSize="11" fill="#526b63">{v}</text>)}
    </svg>
    <div className={styles.chartTableScroll}>
      <table className={styles.chartTable}><caption>Monthly climate averages for {climate.place}</caption>
        <thead><tr><th>Month</th><th>Min</th><th>Average*</th><th>Max</th><th>Rainfall</th></tr></thead>
        <tbody>{months.map((month,i) => <tr key={month}><th>{month}</th><td>{Math.round(toDisplay(climate.low[i]))}°</td><td>{Math.round(toDisplay(average[i]))}°</td><td>{Math.round(toDisplay(climate.high[i]))}°</td><td>{Math.round(climate.rain[i])} mm</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export default function MalaysiaOptions({ trip }: { trip: TripIdea }) {
  const [tab, setTab] = useState<'hotels'|'weather'|'experiences'>('hotels');
  const [place, setPlace] = useState(0);
  const [unit, setUnit] = useState<'C'|'F'>('C');
  const climate = climates[place];

  return <section className={styles.section} aria-labelledby="malaysia-options-heading">
    <div className={styles.heading}>
      <p className={styles.eyebrow}>EXPLORE YOUR OPTIONS</p>
      <h2 id="malaysia-options-heading">More to discover, your way.</h2>
      <p>Compare the two hotel collections, explore the climate across all three destinations and discover experiences to add to your journey.</p>
    </div>
    <div className={styles.tabs} role="tablist" aria-label="Malaysia itinerary details">
      {([['hotels','Your hotels'],['weather','Year-round weather'],['experiences','Optional experiences']] as const).map(([id,label]) =>
        <button key={id} id={`malaysia-tab-${id}`} type="button" role="tab" aria-selected={tab===id} aria-controls="malaysia-panel" className={tab===id?styles.active:''} onClick={()=>setTab(id)}>{label}</button>
      )}
    </div>
    <div id="malaysia-panel" role="tabpanel" aria-labelledby={`malaysia-tab-${tab}`} className={styles.panel}>
      {tab==='hotels' && <>
        <p className={styles.note}>The hotels and room categories below are proposed examples, not confirmed reservations. Prices are illustrative per person, based on two people sharing. Photographs are supplied for illustration; the room pictured may differ from the quoted category.</p>
        <div className={styles.hotelTierColumns}>
          {trip.tiers.map(tier => <section className={styles.hotelTierGroup} key={tier.id} aria-label={tier.label}>
            <h3 className={styles.hotelTierHeading}>{tier.label} · £{tier.price?.toLocaleString('en-GB')} pp</h3>
            <div className={styles.hotels}>
              {tier.hotels.map(hotel => <article className={styles.hotel} key={tier.id+hotel.name}>
                <div className={styles.hotelText}>
                  <span className={styles.tag}>{hotel.place} · {hotel.nights} {hotel.nights===1?'night':'nights'}</span>
                  <h3>{hotel.name}</h3>
                  <p>{hotel.name==='The St. Regis Langkawi' ? 'An island resort stay, with a sea-view room and half board proposed.' : hotel.name==='Four Seasons Hotel Kuala Lumpur' ? 'A luxury city stay in Kuala Lumpur, with a Premier Park-View Room proposed.' : hotel.name==='Crockfords at Resorts World Genting' ? 'An upscale resort stay in the cooler Genting Highlands.' : hotel.name==='Sama-Sama Hotel KL International Airport' ? 'An airport hotel stay for a convenient final night before the flight home.' : hotel.name==='Wyndham Suites KLCC' ? 'A city-centre suite stay, with the KLCC-view option selected for the example.' : hotel.name==='Wyndham Ion Majestic Genting Highlands' ? 'A mountain resort base for the Genting Highlands stay.' : hotel.name==='Ramada by Wyndham Langkawi Marina' ? 'A Langkawi marina-side stay for the island portion of the journey.' : 'An airport-area hotel for the final overnight stay.'}</p>
                  <p className={styles.room}>{hotel.room}</p>
                </div>
                <div className={styles.hotelVisual}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hotelImages[hotel.name]} alt={`Supplied hotel photograph for ${hotel.name}; the room pictured may differ from the quoted category`} loading="lazy"/>
                  <span>Room category and availability subject to confirmation</span>
                </div>
              </article>)}
            </div>
          </section>)}
        </div>
      </>}
      {tab==='weather' && <>
        <p className={styles.note}>Historical monthly climate averages, not a forecast. Conditions can vary between the city, mountain resort and coast.</p>
        <div className={styles.citySwitch}>
          {climates.map((item,index)=><button type="button" key={item.place} className={place===index?styles.selected:''} aria-pressed={place===index} onClick={()=>setPlace(index)}>{item.place}</button>)}
        </div>
        <h3>{climate.place} throughout the year</h3>
        <p className={styles.weatherIntro}>{climate.intro}</p>
        <div className={styles.unitSwitch} role="group" aria-label="Temperature unit">
          <button type="button" className={unit==='C'?styles.selected:''} aria-pressed={unit==='C'} onClick={()=>setUnit('C')}>°C Celsius</button>
          <button type="button" className={unit==='F'?styles.selected:''} aria-pressed={unit==='F'} onClick={()=>setUnit('F')}>°F Fahrenheit</button>
        </div>
        <YearRoundClimate climate={climate} unit={unit}/>
        <p className={styles.note}>Sources: <a href={climate.source} target="_blank" rel="noreferrer">{climate.sourceLabel}</a> ({climate.period}). The Genting Highlands series is modelled at resort elevation rather than a local weather-station normal; the Langkawi rainfall series uses the source's published climate dataset. Averages are indicative and not a forecast.</p>
      </>}
      {tab==='experiences' && <>
        <p className={styles.note}>These are optional ideas and are not included in the example package prices unless specifically stated in your personalised quotation. Availability, tickets, guides and transport will be confirmed before booking.</p>
        <div className={styles.excursions}>
          {(trip.optionalExperiences||[]).map(item=><article key={item.name}>
            {item.image && <div className={styles.excursionVisual}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={`Illustrative generated image representing ${item.name} in ${item.destination}`} loading="lazy"/>
            </div>}
            <div className={styles.excursionBody}>
              {item.destination && <span className={styles.tag}>{item.destination}</span>}
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </div>
          </article>)}
        </div>
      </>}
    </div>
  </section>;
}
