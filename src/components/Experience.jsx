import React from 'react';
import { education, roles } from '../content';

const Experience = () => (
  <section id="experience" className="wrap py-16 sm:py-24">
    <h2 className="section-head section-title">Experience</h2>
    <ol className="mt-8">
      {roles.map((r) => (
        <li key={r.org} className="grid gap-x-10 gap-y-1 border-t border-rule py-5 lg:grid-cols-[17rem_1fr] lg:items-baseline">
          <p className="text-soft">{r.dates}</p>
          <div>
            <h3 className="text-2xl leading-snug">{r.role}, {r.org}</h3>
            <p className="mt-1 max-w-[42rem]">{r.text}</p>
          </div>
        </li>
      ))}
      <li className="grid gap-x-10 gap-y-1 border-t border-rule py-5 lg:grid-cols-[17rem_1fr] lg:items-baseline">
        <h3 className="font-sans text-base font-normal tracking-normal text-soft">Education</h3>
        <ul>{education.map((e) => <li key={e}>{e}</li>)}</ul>
      </li>
    </ol>
  </section>
);

export default Experience;
