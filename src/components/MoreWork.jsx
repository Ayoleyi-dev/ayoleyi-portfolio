import React from 'react';
import { moreWork } from '../content';
import Links from './Links';

const Row = ({ w }) => (
  <li className="grid gap-x-10 border-t border-rule py-5 lg:grid-cols-[17rem_1fr_18.5rem] lg:items-baseline">
    <h3 className="text-2xl leading-snug">{w.name}</h3>
    <div>
      <p>{w.text}</p>
      <p className="text-[0.95rem] text-soft">{w.tools}</p>
    </div>
    <Links links={w.links} about={w.name} className="lg:justify-end" />
  </li>
);

const MoreWork = () => (
  <section id="more" className="wrap pt-16 pb-6 sm:pt-24">
    <h2 className="section-title">More work</h2>
    <ul className="mt-8">{moreWork.slice(0, 4).map((w) => <Row key={w.name} w={w} />)}</ul>
    <details className="more border-t border-rule pt-3">
      <summary>Show {moreWork.length - 4} smaller projects</summary>
      <ul className="mt-3">{moreWork.slice(4).map((w) => <Row key={w.name} w={w} />)}</ul>
    </details>
  </section>
);

export default MoreWork;
