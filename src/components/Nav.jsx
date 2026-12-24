import React from 'react';
import { mainCv } from '../content';

const items = [
  ['Work', '#work'],
  ['Websites', '#websites'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

const Nav = () => (
  <header className="on-dark sticky top-0 z-40 bg-night text-powder">
    <nav aria-label="Main" className="wrap flex h-14 items-center justify-between gap-3 text-[0.95rem]">
      <a href="#top" className="hidden whitespace-nowrap font-display text-xl text-cloud lg:block">Mr. Ayoleyi Gbenga-Ayodeji Marvelous</a>
      <div className="flex flex-1 items-center justify-between gap-1 lg:flex-none lg:gap-8">
        {items.map(([label, href]) => (
          <a key={href} href={href} className={`py-3 hover:text-cloud ${label === 'Contact' ? 'hidden sm:block' : ''}`}>{label}</a>
        ))}
        <a href={mainCv} download className="py-3 font-semibold text-gold hover:text-cloud"><span className="hidden sm:inline">Download </span>CV</a>
      </div>
    </nav>
  </header>
);

export default Nav;
