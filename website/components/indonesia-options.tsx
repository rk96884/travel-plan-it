'use client';

import { useState } from 'react';
import type { TripIdea } from '../lib/trip-ideas';
import styles from './holiday-details.module.css';

const hotelImages: Record<string,string> = {
  'ibis Amsterdam Centre': '/images/hotels/indonesia-ibis-amsterdam-city-centre.webp',
  'Mercure Convention Center Ancol': '/images/hotels/indonesia-mercure-convention-center-ancol.webp',
  'Mercure Kuta Bali': '/images/hotels/indonesia-mercure-kuta-bali.webp',
  'Kimpton De Witt Amsterdam': '/images/hotels/indonesia-kimpton-de-witt-amsterdam.webp',
  'Shangri-La Jakarta': '/images/hotels/indonesia-shangri-la-jakarta.webp',
  'Hotel Indigo Bali Seminyak Beach': '/images/hotels/indonesia-hotel-indigo-bali-seminyak.webp',
};

type Climate = { place:string; intro:string; mean:number[]; low:number[]; high:number[]; rain:number[]; source:string; sourceLabel:string; period:string };
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const climates: Climate[] = [
  {
    place:'Amsterdam',
    intro:'A temperate maritime climate with cool winters, mild springs and generally warm—not hot—summers. Rain is possible throughout the year; July and August are typically the warmest months.',
    mean:[3.9,4.1,6.5,9.8,13.3,16.0,18.1,18.0,15.1,11.3,7.4,4.6],
    low:[1.1,1.0,2.7,5.2,8.6,11.4,13.5,13.4,11.0,7.7,4.4,1.8],
    high:[6.3,7.0,10.2,14.3,17.8,20.3,22.5,22.4,19.2,14.8,10.1,6.9],
    rain:[64.3,54.1,53.3,39.8,54.0,64.8,81.3,98.4,82.6,86.0,84.4,78.9],
    source:'https://www.notamet.com/climate/EHAM',
    sourceLabel:'NOAA GSOD climate normals, Amsterdam Airport Schiphol',
    period:'1991–2020'
  },
  {
    place:'Jakarta',
    intro:'Hot and humid throughout the year, with daytime highs generally around 31–33°C and warm nights. The wetter season is generally from November to March, while rainfall is usually lower from June to September.',
    mean:[26.9,26.8,27.4,27.9,28.1,27.7,27.4,27.6,27.8,28.0,27.8,27.3],
    low:[23.7,23.6,23.9,24.1,24.1,23.6,23.1,22.9,23.2,23.7,23.9,23.8],
    high:[30.7,30.6,31.7,32.4,32.5,32.2,32.0,32.3,32.8,33.1,32.7,31.8],
    rain:[149.9,156.2,92.0,81.8,42.0,46.5,52.0,30.1,27.0,53.4,69.5,94.7],
    source:'https://www.notamet.com/climate/WIII',
    sourceLabel:'NOAA GSOD climate normals, Soekarno-Hatta International Airport',
    period:'1991–2020'
  },
  {
    place:'Bali · Denpasar',
    intro:'Warm tropical conditions throughout the year, with little variation in temperature. The drier season generally runs from May to September, while rainfall is higher from November to March.',
    mean:[28.0,28.0,28.1,28.2,27.9,27.2,26.6,26.3,26.7,27.7,28.3,28.1],
    low:[25.4,25.3,25.3,25.4,25.3,25.0,24.4,24.3,24.1,25.0,25.5,25.6],
    high:[30.4,30.6,30.9,30.9,30.4,29.6,28.8,28.7,29.6,30.8,31.4,30.7],
    rain:[320,264,194,107,92,60,55,22,62,118,165,254],
    source:'https://www.notamet.com/climate/WADD',
    sourceLabel:'NOAA GSOD temperature and WorldClim 2.1 rainfall normals, Denpasar Ngurah Rai Airport',
    period:'1991–2020 temperature; WorldClim 2.1 rainfall baseline 1970–2000'
  }
];

function ClimateChart({ climate, unit }: { climate:Climate; unit:'C'|'F' }) {
  const temp = (v:number) => unit==='C' ? v : v*9/5+32;
  const min = unit==='C' ? (climate.place==='Amsterdam' ? -2 : 20) : (climate.place==='Amsterdam' ? 28 : 65);
  const max = unit==='C' ? (climate.place==='Amsterdam' ? 25 : 36) : (climate.place==='Amsterdam' ? 77 : 97);
  const x=(i:number)=>55+690*(i+.5)/12;
  const y=(v:number)=>250-(temp(v)-min)/(max-min)*205;
  const rainY=(v:number)=>250-v/400*150;
  const series = [
    { name:'Minimum', values:climate.low, color:'#1555b5' },
    { name:'Average', values:climate.mean, color:'#e5a10a' },
    { name:'Maximum', values:climate.high, color:'#c42a25' },
  ];
  const ticks = unit==='C'
    ? (climate.place==='Amsterdam' ? [0,5,10,15,20,25] : [20,25,30,35])
    : (climate.place==='Amsterdam' ? [32,41,50,59,68,77] : [68,77,86,95]);
  return <div className={styles.climateChart}>
    <div className={styles.chartLegend}>
      {series.map(item=><span key={item.name}><i style={{background:item.color}}/>{item.name} temp</span>)}
      <span><i style={{background:'#9dd9e8'}}/>Rainfall (mm)</span>
    </div>
    <svg viewBox="0 0 820 320" role="img" aria-label={`Monthly minimum, average and maximum temperatures in degrees ${unit==='C'?'Celsius':'Fahrenheit'}, with rainfall in millimetres for ${climate.place}`} className={styles.climateSvg}>
      {ticks.map(v=>{const yy=250-(v-min)/(max-min)*205;return <g key={v}><line x1="55" x2="745" y1={yy} y2={yy} stroke="#d4ded9"/><text x="43" y={yy+4} textAnchor="end" fontSize="12" fill="#526b63">{v}°</text></g>})}
      {climate.rain.map((v,i)=><g key={months[i]}><rect x={x(i)-13} y={rainY(v)} width="26" height={250-rainY(v)} fill="#9dd9e8" opacity=".8"/><text x={x(i)} y="276" textAnchor="middle" fontSize="12" fill="#526b63">{months[i]}</text></g>)}
      {series.map(item=><g key={item.name}><polyline points={item.values.map((v,i)=>`${x(i)},${y(v)}`).join(' ')} fill="none" stroke={item.color} strokeWidth="3" strokeLinejoin="round"/>{item.values.map((v,i)=><circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={item.color}/>)}</g>)}
      <text x="14" y="150" transform="rotate(-90 14 150)" fontSize="12" fill="#526b63">Temperature (°{unit})</text>
      <text x="790" y="150" transform="rotate(90 790 150)" textAnchor="middle" fontSize="12" fill="#526b63">Rainfall (mm)</text>
      {[0,100,200,300,400].map(v=><text key={v} x="752" y={rainY(v)+4} fontSize="11" fill="#526b63">{v}</text>)}
    </svg>
    <div className={styles.chartTableScroll}><table className={styles.chartTable}><caption>Monthly climate averages for {climate.place}</caption><thead><tr><th>Month</th><th>Minimum</th><th>Average</th><th>Maximum</th><th>Rainfall</th></tr></thead><tbody>{months.map((m,i)=><tr key={m}><th>{m}</th><td>{temp(climate.low[i]).toFixed(1)}°{unit}</td><td>{temp(climate.mean[i]).toFixed(1)}°{unit}</td><td>{temp(climate.high[i]).toFixed(1)}°{unit}</td><td>{Math.round(climate.rain[i])} mm</td></tr>)}</tbody></table></div>
  </div>;
}

export default function IndonesiaOptions({ trip }: { trip:TripIdea }) {
  const [tab,setTab]=useState<'hotels'|'weather'|'experiences'>('hotels');
  const [place,setPlace]=useState(0);
  const [unit,setUnit]=useState<'C'|'F'>('C');
  const climate=climates[place];
  return <>
    <section className={styles.section}>
      <div className={styles.heading}><p className={styles.eyebrow}>EXPLORE YOUR OPTIONS</p><h2>Make the journey your own.</h2><p>Compare the two hotel collections, explore the climate across all three stops and discover experiences to add to your journey.</p></div>
      <div className={styles.tabs} role="tablist" aria-label="Indonesia itinerary details">
        <button type="button" role="tab" aria-selected={tab==='hotels'} className={tab==='hotels'?styles.active:''} onClick={()=>setTab('hotels')}>Your hotels</button>
        <button type="button" role="tab" aria-selected={tab==='weather'} className={tab==='weather'?styles.active:''} onClick={()=>setTab('weather')}>Year-round weather</button>
        <button type="button" role="tab" aria-selected={tab==='experiences'} className={tab==='experiences'?styles.active:''} onClick={()=>setTab('experiences')}>Optional experiences</button>
      </div>
      <div className={styles.panel}>
        {tab==='hotels' && <>
          <p className={styles.note}>The room photographs are illustrative of the named hotels; the exact quoted room category and availability will be reconfirmed with your personalised quotation.</p>
          <div className={styles.hotelTierColumns}>
            {trip.tiers.map(tier => <section className={styles.hotelTierGroup} key={tier.id} aria-label={tier.label}>
              <h3 className={styles.hotelTierHeading}>{tier.label} · £{tier.price?.toLocaleString('en-GB')} pp</h3>
              <div className={styles.hotels}>
                {tier.hotels.map(hotel => <article className={styles.hotel} key={tier.id+hotel.name}>
                  <div className={styles.hotelText}>
                    <span className={styles.tag}>{hotel.place} · {hotel.nights} {hotel.nights===1?'night':'nights'}</span>
                    <h3>{hotel.name}</h3>
                    <p>{hotel.name==='ibis Amsterdam Centre'?'A convenient central stopover opposite Amsterdam Centraal, with the city close at hand.':hotel.name==='Kimpton De Witt Amsterdam'?'A stylish Amsterdam base near the station and the historic city centre.':hotel.name==='Mercure Convention Center Ancol'?'A waterfront hotel in Ancol, offering a relaxed base for exploring North Jakarta.':hotel.name==='Shangri-La Jakarta'?'An elegant city hotel and comfortable base for discovering Jakarta.':hotel.name==='Mercure Kuta Bali'?'A Kuta beach-area stay for your week on the island.':'A contemporary Seminyak beachfront hotel for the Bali portion of the journey.'}</p>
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
          <p className={styles.note}>Historical monthly climate averages, not a forecast. Amsterdam and Jakarta use NOAA GSOD station normals for 1991–2020. Bali uses NOAA GSOD temperature normals for Ngurah Rai and WorldClim 2.1 rainfall data (1970–2000 baseline). Conditions can vary locally.</p>
          <div className={styles.citySwitch}>{climates.map((item,i)=><button type="button" key={item.place} className={place===i?styles.selected:''} aria-pressed={place===i} onClick={()=>setPlace(i)}>{item.place}</button>)}</div>
          <h3>{climate.place} throughout the year</h3><p className={styles.weatherIntro}>{climate.intro}</p>
          <div className={styles.unitSwitch} role="group" aria-label="Temperature unit"><button type="button" className={unit==='C'?styles.selected:''} aria-pressed={unit==='C'} onClick={()=>setUnit('C')}>°C Celsius</button><button type="button" className={unit==='F'?styles.selected:''} aria-pressed={unit==='F'} onClick={()=>setUnit('F')}>°F Fahrenheit</button></div>
          <ClimateChart climate={climate} unit={unit}/>
          <p className={styles.note}>Sources: <a href={climate.source} target="_blank" rel="noreferrer">{climate.sourceLabel}</a> ({climate.period}). Minimum and maximum temperatures are monthly mean daily extremes; average temperature is the monthly mean. Bali rainfall uses a separate gridded climate dataset, as noted above. Averages are indicative and not a forecast.</p>
        </>}
        {tab==='experiences' && <>
          <p className={styles.note}>These optional ideas are not included in the example package prices unless specifically stated in your personalised quotation. Availability, tickets, guides and transport will be confirmed before booking.</p>
          <div className={styles.excursions}>{(trip.optionalExperiences||[]).map(item=><article key={item.name}>{item.image ? <div className={styles.excursionVisual}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={item.image} alt={`Illustrative image representing ${item.name} in ${item.destination}`} loading="lazy"/></div> : <div className={styles.excursionVisual}><div className={styles.excursionPlaceholder}>{item.destination}</div></div>}<div className={styles.excursionBody}>{item.destination&&<span className={styles.tag}>{item.destination}</span>}<h3>{item.name}</h3><p>{item.detail}</p></div></article>)}</div>
        </>}
      </div>
    </section>
    <section className={styles.section} aria-labelledby="timor-extension-heading">
      <div className={styles.heading}><p className={styles.eyebrow}>OPTIONAL ADVENTURE EXTENSION</p><h2 id="timor-extension-heading">Go further. Discover Timor-Leste.</h2><p>Feeling exceptionally adventurous? Add another country to your Indonesia journey with a tailor-made stay in Dili, the capital of Timor-Leste.</p></div>
      <div className={styles.timorFeature}>
        <div className={styles.timorImage}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/excursions/timor-leste-cristo-rei-dili.webp" alt="Cristo Rei statue overlooking Dili Bay and the Timor-Leste coastline" loading="lazy"/></div>
        <div className={styles.timorCopy}><p className={styles.eyebrow}>BALI · DILI · BALI</p><h3>An extra country. A different kind of adventure.</h3><p>Fly from Bali to Dili on a proposed direct Citilink service, subject to operating schedules and availability. Choose how many nights you would like to spend discovering Timor-Leste, from the capital’s Portuguese-influenced heritage and coastal scenery to optional excursions further afield.</p><p>We can arrange your return flight to Bali, accommodation, private transfers and experiences around your interests. For a longer adventure, ask about the beautiful marine environment around Atauro Island.</p><p className={styles.extensionPrice}>Individually tailored · Price on request</p><p className={styles.note}>The extension is optional and is not included in the Classic or Luxury package prices. Flights, hotel stays and excursions are subject to confirmation. UK passport holders require a visa for Timor-Leste; check the latest <a href="https://www.gov.uk/foreign-travel-advice/timor-leste/entry-requirements" target="_blank" rel="noreferrer">FCDO entry requirements</a> before travel. Read the <a href="https://www.gov.uk/foreign-travel-advice/timor-leste" target="_blank" rel="noreferrer">FCDO travel advice</a> and ensure suitable insurance covers the extension and planned activities.</p><a className={styles.extensionLink} href="/plan-my-trip/?trip=jakarta-bali-indonesia-twin-centre&amp;tier=timor-leste">Enquire about the Indonesia &amp; Timor-Leste extension ↗</a></div>
      </div>
      <div className={styles.timorMiniGrid}><article><img src="/images/excursions/timor-leste-atauro-island.webp" alt="Clear turquoise water and green island coastline near Atauro Island" loading="lazy"/><div><h4>Atauro Island</h4><p>Ask about a coastal escape and marine experiences, subject to local conditions.</p></div></article><article><img src="/images/excursions/timor-leste-cristo-rei-dili.webp" alt="The Cristo Rei statue above Dili Bay" loading="lazy"/><div><h4>Dili and Cristo Rei</h4><p>Discover the capital, its waterfront and the iconic hilltop statue.</p></div></article><article><img src="/images/excursions/indonesia-maubisse-mountain-highlands.webp" alt="Mountain scenery, coffee plants and a traditional house in the Maubisse highlands of Timor-Leste" loading="lazy"/><div><h4>Maubisse mountain highlands</h4><p>Venture inland for cooler mountain scenery, traditional villages and opportunities to discover Timor-Leste’s Arabica coffee-growing communities. A full-day private excursion, subject to road and weather conditions.</p></div></article></div>
    </section>
  </>;
}
