import React from 'react';
import { moreWork } from '../content';
import Links from './Links';

const groups = [...new Set(moreWork.map((w) => w.group))];

const Row = ({ w }) => (
  <li className="grid gap-x-10 border-t border-rule py-5 lg:grid-cols-[17rem_1fr_18.5rem] lg:items-baseline">
    <h4 className="text-[1.4rem] leading-snug">{w.name}</h4>
    <div>
      <p>{w.text}</p>
      <p className="text-[0.95rem] text-soft">{w.tools}</p>
    </div>
    <Links links={w.links} about={w.name} className="lg:justify-end" />
  </li>
);

const MoreWork = () => (
  <section id="more" className="wrap pt-16 pb-6 sm:pt-24">
    <h2 className="section-head section-title">More work</h2>
    {groups.map((g) => (
      <div key={g} className="mt-11">
        <h3 className="font-sans text-[0.9375rem] font-semibold text-soft">{g}</h3>
        <ul className="mt-2">{moreWork.filter((w) => w.group === g).map((w) => <Row key={w.name} w={w} />)}</ul>
      </div>
    ))}
  </section>
);

export default MoreWork;
