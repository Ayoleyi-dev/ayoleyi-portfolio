import React from 'react';
import { naira } from '../format';

const Figure = ({ title, note, children }) => (
  <figure className="m-0">
    <figcaption className="font-semibold">{title}</figcaption>
    <div className="mt-5">{children}</div>
    {note && <p className="mt-5 text-[0.95rem] text-soft">{note}</p>}
  </figure>
);

/** Labelled bars. `rows`: { label, value, note?, main? }. The main row is the one in brass. */
export const Bars = ({ rows, max }) => {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <ul className="flex flex-col gap-5">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className={r.main ? 'font-semibold' : 'text-soft'}>{r.label}{r.note && <span className="text-soft font-normal">, {r.note}</span>}</span>
            <span className={`font-display text-xl whitespace-nowrap sm:text-2xl ${r.main ? 'text-brass-text' : ''}`}>{naira(r.value)}</span>
          </div>
          <div className={`mt-1.5 h-5 transition-[width] duration-500 ${r.main ? 'bg-brass' : 'bg-haze'}`} style={{ width: `${Math.max(1, (r.value / top) * 100)}%` }} />
        </li>
      ))}
    </ul>
  );
};

export const JumiaChart = () => (
  <Figure title="Average miss for each phone" note="Shorter is better. Tested on 1,890 real listings.">
    <Bars rows={[
      { label: 'Brand’s median price', value: 275623 },
      { label: 'My model', value: 155936, main: true },
    ]} />
  </Figure>
);

// Naira per share, from the Dangote Cement repo README.
const SCALE = 1900;
const pct = (v) => `${(v / SCALE) * 100}%`;
const Range = ({ label, values, from, to, dot, main }) => (
  <li>
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <span className={main ? 'font-semibold' : 'text-soft'}>{label}</span>
      <span className={`font-display text-xl sm:text-2xl ${main ? 'text-brass-text' : ''}`}>{values}</span>
    </div>
    <div className="relative mt-1.5 h-5 bg-rule/50">
      <div className={`absolute inset-y-0 ${main ? 'bg-brass' : 'bg-haze'}`} style={{ left: pct(from), width: pct(to - from) }} />
      {dot && <div className="absolute inset-y-0 w-1 bg-ink" style={{ left: pct(dot) }} />}
    </div>
  </li>
);

export const DangoteChart = () => (
  <Figure title="Value of one share" note="The dark lines mark the two figures being compared: the base forecast and the price-to-earnings result.">
    <ul className="flex flex-col gap-5">
      <Range label="Cash-flow forecast" values="₦229 to ₦497" from={228.68} to={497.04} dot={389.64} />
      <Range label="Compared with rivals" values="₦1,472 to ₦1,793" from={1472.27} to={1792.57} dot={1472.27} />
      <Range label="The gap" values="3.8 times" from={389.64} to={1472.27} main />
    </ul>
  </Figure>
);

// Leading platform by month, October 2023 (month 0) to November 2026. No clear leader in November 2023.
const MONTHS = 38;
const spells = {
  Spotify: [[2, 11, 'Dec 2023 to Oct 2024'], [18, 3, 'Apr to Jun 2025'], [23, 10, 'Sep 2025 to Jun 2026']],
  'YouTube Music': [[0, 1, 'Oct 2023'], [13, 5, 'Nov 2024 to Mar 2025'], [21, 2, 'Jul to Aug 2025'], [33, 5, 'Jul to Nov 2026']],
};

export const MusicChart = () => (
  <Figure title="Which app led each month" note="October 2023 to November 2026. Each app is compared with its own busiest month.">
    <div className="flex flex-col gap-5">
      {Object.entries(spells).map(([app, runs]) => (
        <div key={app}>
          <div className={app === 'Spotify' ? 'text-soft' : 'font-semibold'}>{app}</div>
          <div className="relative mt-1.5 h-9 bg-rule/50">
            {runs.map(([start, length, when]) => (
              <div key={start} title={when} className={`absolute inset-y-0 ${app === 'Spotify' ? 'bg-haze' : 'bg-brass'}`} style={{ left: `${(start / MONTHS) * 100}%`, width: `calc(${(length / MONTHS) * 100}% - 2px)` }}>
                <span className="sr-only">{when}. </span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div aria-hidden="true" className="relative -mt-3 h-6 text-[0.95rem] text-soft">
        {[[3, '2024'], [15, '2025'], [27, '2026']].map(([m, y]) => (
          <span key={y} className="absolute border-l border-soft pl-1.5 leading-5" style={{ left: `${(m / MONTHS) * 100}%` }}>{y}</span>
        ))}
      </div>
    </div>
  </Figure>
);

// One made-up week at a bakery, the same figures as the live demo. What the shop kept is in brass.
// The costs are steps of one slate, darkest first, because the order is by size.
const week = [
  { label: 'What the shop kept', value: 264300, fill: 'var(--color-brass)', text: '#fff', main: true },
  { label: 'Ingredients', value: 219000, fill: '#34414d', text: '#fff' },
  { label: 'Fuel and gas', value: 72500, fill: '#566572', text: '#fff' },
  { label: 'Staff', value: 70000, fill: '#7a8996', text: '#0b0f14' },
  { label: 'Everything else', value: 60000, fill: '#98a6b2', text: '#0b0f14' },
];
const taken = week.reduce((sum, w) => sum + w.value, 0);
const point = (turn, radius) => [100 + radius * Math.sin(turn * 2 * Math.PI), 100 - radius * Math.cos(turn * 2 * Math.PI)];
const slices = week.map((w, i) => {
  const from = week.slice(0, i).reduce((sum, x) => sum + x.value, 0) / taken;
  const share = w.value / taken;
  const [x1, y1] = point(from, 98);
  const [x2, y2] = point(from + share, 98);
  return { ...w, share: `${Math.round(share * 100)}%`, at: point(from + share / 2, 66), d: `M100 100 L${x1} ${y1} A98 98 0 ${share > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z` };
});

export const TrackerChart = () => (
  <Figure title={`Where one week’s ${naira(taken)} went`} note="Sample data. The live demo redraws this as you add sales and expenses.">
    <div className="grid items-center gap-x-8 gap-y-6 sm:grid-cols-[13rem_1fr]">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="mx-auto w-full max-w-[13rem]">
        {slices.map((s) => <path key={s.label} d={s.d} fill={s.fill} stroke="var(--color-cloud)" strokeWidth="2"><title>{`${s.label}: ${naira(s.value)}`}</title></path>)}
        {slices.map((s) => <text key={s.label} x={s.at[0]} y={s.at[1]} fill={s.text} textAnchor="middle" dominantBaseline="central" className="pointer-events-none text-[0.95rem] font-semibold">{s.share}</text>)}
      </svg>
      <ul className="flex flex-col gap-2">
        {slices.map((s) => (
          <li key={s.label} className="flex items-baseline gap-3">
            <span aria-hidden="true" className="size-3 shrink-0" style={{ background: s.fill }} />
            <span className={`flex-1 ${s.main ? 'font-semibold' : 'text-soft'}`}>{s.label}</span>
            <span className={`font-display text-xl whitespace-nowrap ${s.main ? 'text-brass-text' : ''}`}>{naira(s.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  </Figure>
);

// Predicted AutoDock Vina scores in kcal/mol, from the pose files in the Ai-Homology-Modeling repo.
const docking = [
  { label: 'Sanguinarine', value: -8.3, main: true },
  { label: 'Coptisine', value: -8.0 },
  { label: 'Ciprofloxacin', note: 'antibiotic control', value: -6.6 },
  { label: 'Ajoene', value: -4.0 },
  { label: 'Allicin', value: -3.6 },
];

/* Percentages of a real 100%, so these bars sit in a full-width rail: the
   rail is what makes "62 out of every 100 loaves" readable at a glance.
   The other charts on this page compare unbounded magnitudes (naira,
   kcal/mol), where a rail would invent a ceiling that isn't there. */
const Meter = ({ label, note, value, main }) => (
  <li>
    <div className="flex items-baseline justify-between gap-4">
      <span className={main ? 'font-semibold' : 'text-soft'}>
        {label}
        {note && <span className="font-normal text-soft">, {note}</span>}
      </span>
      <span className={`font-display text-xl whitespace-nowrap sm:text-2xl ${main ? 'text-brass-text' : ''}`}>{value}%</span>
    </div>
    <div className="mt-1.5 h-5 bg-rule/50">
      <div className={`h-full ${main ? 'bg-brass' : 'bg-haze'}`} style={{ width: `${value}%` }} />
    </div>
  </li>
);

// Bread: Table 1 of Osemwowa & Pohjanvirta (2023), 50 loaves per city.
// Noodles: the printed label of a 120 g Indomie Chicken Super Pack.
export const BromateChart = () => (
  <div>
    <Figure
      title="Loaves containing a banned additive"
      note="50 loaves per city, each tested twice. Potassium bromate has been banned in Nigeria since 2003 and in the EU since 1992."
    >
      <ul className="flex flex-col gap-5">
        <Meter label="Benin City, Nigeria" note="worst loaf over 1,000 µg/g" value={62} main />
        <Meter label="Helsinki, Finland" note="worst loaf 5.3 µg/g" value={16} />
      </ul>
    </Figure>

    <hr className="my-7 border-0 border-t border-rule" />

    <Figure
      title="A day's salt used up by one noodle pack"
      note="Share of the WHO 2,000 mg adult daily limit. The same pack declares no bromate and no TBHQ."
    >
      <ul className="flex flex-col gap-5">
        <Meter label="120 g Super Pack" note="1,888 mg sodium" value={94} main />
      </ul>
    </Figure>
  </div>
);

export const ShigellaChart = () => (
  <Figure
    title="Predicted binding score, kcal/mol"
    note="Five of the 88 compounds docked. These are AutoDock Vina predictions against an ESMFold model of the protein: more negative means a stronger predicted fit, not activity measured in a lab."
  >
    <ul className="flex flex-col gap-5">
      {docking.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className={r.main ? 'font-semibold' : 'text-soft'}>
              {r.label}
              {r.note && <span className="font-normal text-soft">, {r.note}</span>}
            </span>
            <span className={`font-display text-xl sm:text-2xl ${r.main ? 'text-brass-text' : ''}`}>&#8722;{Math.abs(r.value).toFixed(1)}</span>
          </div>
          <div className={`mt-1.5 h-5 ${r.main ? 'bg-brass' : 'bg-haze'}`} style={{ width: `${(Math.abs(r.value) / 9) * 100}%` }} />
        </li>
      ))}
    </ul>
  </Figure>
);
