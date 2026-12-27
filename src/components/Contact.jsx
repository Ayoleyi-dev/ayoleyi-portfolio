import React from 'react';
import { businessPage, cvs, email, profiles } from '../content';

const Contact = () => (
  <footer id="contact" className="on-dark bg-night text-cloud">
    <div className="wrap grid gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-[7fr_5fr]">
      <div>
        <h2 className="section-title">Let’s talk</h2>
        <p className="mt-4 max-w-[32rem] text-powder">I’m open to data analyst roles, and happy to talk about websites or bioinformatics research.</p>
        <a href={`mailto:${email}`} className="button mt-7 bg-gold text-night hover:bg-cloud">Email me</a>
        <p className="mt-4 flex flex-wrap gap-x-6 text-powder">
          {profiles.map((p) => <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="link">{p.label}</a>)}
          <a href={businessPage} target="_blank" rel="noreferrer" className="link">My page for business owners</a>
        </p>
      </div>
      <div>
        <h3 className="text-2xl">Download a CV</h3>
        <ul className="mt-2">
          {cvs.map((c) => <li key={c.href}><a href={c.href} download className="link text-powder">{c.label}</a></li>)}
        </ul>
      </div>
    </div>
  </footer>
);

export default Contact;
