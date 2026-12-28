import React from 'react';
import { businessPage, email, websites } from '../content';
import Links from './Links';

const Websites = () => (
  <section id="websites" className="on-dark bg-slate text-cloud">
    <div className="wrap py-16 sm:py-24">
      <h2 className="section-head section-title">Websites I’ve built</h2>
      <div className="mt-10 grid gap-x-10 gap-y-14 sm:mt-14 lg:grid-cols-3">
        {websites.map((w) => (
          <article key={w.name}>
            <a href={w.links[0].href} target="_blank" rel="noreferrer" className="block" tabIndex={-1} aria-hidden="true">
              <picture>
                <source srcSet={w.image} type="image/webp" />
                <img src={w.image.replace('.webp', '.jpg')} alt="" width={w.size[0]} height={w.size[1]} loading="lazy" decoding="async" className="aspect-[8/5] w-full object-cover object-top" />
              </picture>
            </a>
            <h3 className="mt-5 text-[1.6rem] leading-snug">{w.name}</h3>
            <p className="mt-2 max-w-[36rem] text-powder">{w.summary}</p>
            <details className="more mt-2">
              <summary>How it works</summary>
              <p className="mt-1 mb-2 max-w-[36rem] text-powder">{w.more}</p>
            </details>
            <Links links={w.links} about={w.name} />
            {w.credit && <p className="mt-2 text-[0.95rem] text-powder">{w.credit}</p>}
          </article>
        ))}
      </div>
      <p className="mt-14 font-display text-2xl">
        Need a website? <a href={`mailto:${email}?subject=Website%20project`} className="link py-1 text-gold">Email me about it</a>
      </p>
      <p className="mt-1 text-powder">
        Own a business? <a href={businessPage} target="_blank" rel="noreferrer" className="link text-cloud">See what I can build for you</a>
      </p>
    </div>
  </section>
);

export default Websites;
