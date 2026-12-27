import React, { Suspense, lazy, useState } from 'react';
import { projects } from '../content';
import { BromateChart, DangoteChart, JumiaChart, MusicChart, ShigellaChart, TrackerChart } from './Charts';
import Links from './Links';

const charts = { shigella: ShigellaChart, bromate: BromateChart, jumia: JumiaChart, dangote: DangoteChart, music: MusicChart, tracker: TrackerChart };
const groups = [...new Set(projects.map((p) => p.group))];
const GuessPrice = lazy(() => import('./GuessPrice'));

const Project = ({ p }) => {
  const [playing, setPlaying] = useState(false);
  const Chart = charts[p.chart];
  return (
    <article aria-labelledby={p.id} className="grid gap-x-14 gap-y-6 lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr]">
      <div>
        <h3 id={p.id} className="text-[clamp(1.55rem,2.9vw,2.1rem)] leading-[1.18]">{p.finding}</h3>
        <p className="mt-3 text-soft">{p.name}</p>
        <p className="mt-4 max-w-[36rem]">{p.summary}</p>
      </div>
      <div className="self-start bg-cloud p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        {playing ? (
          <Suspense fallback={<p>Loading the phones</p>}><GuessPrice onClose={() => setPlaying(false)} /></Suspense>
        ) : (
          <>
            <Chart />
            {p.chart === 'jumia' && (
              <button type="button" onClick={() => setPlaying(true)} className="button mt-6 w-full bg-night text-cloud hover:bg-slate-lift sm:w-auto">Guess a phone’s price</button>
            )}
          </>
        )}
      </div>
      <div className="max-w-[36rem] self-start">
        <p className="font-display text-xl leading-snug">{p.limit}</p>
        <details className="more mt-3">
          <summary>How I checked it</summary>
          <p className="mt-1 mb-2 text-soft">{p.checked}</p>
        </details>
        <Links links={p.links} about={p.name} className="mt-1" />
      </div>
    </article>
  );
};

const Work = () => (
  <section id="work" className="wrap py-16 sm:py-24">
    {groups.map((g, i) => (
      <div key={g} className={i ? 'mt-20 sm:mt-28' : ''}>
        <h2 className="section-head section-title">{g}</h2>
        <div className="mt-10 flex flex-col gap-20 sm:mt-14 sm:gap-28">
          {projects.filter((p) => p.group === g).map((p) => <Project key={p.id} p={p} />)}
        </div>
      </div>
    ))}
  </section>
);

export default Work;
