import React from 'react';
import { email, mainCv, profiles } from '../content';

const Hero = () => (
  <section id="top" className="hero on-dark relative overflow-hidden text-cloud">
    <div className="relative mx-auto max-w-[100rem]">
      {/* The JPG is for iPhones before iOS 14, which can't show WebP. */}
      <picture>
        <source srcSet="/images/portrait.webp" type="image/webp" />
        <img
          src="/images/portrait.jpg"
          alt="Mr. Ayoleyi Gbenga-Ayodeji Marvelous"
          width="842"
          height="772"
          fetchPriority="high"
          className="portrait mx-auto h-[17.5rem] w-full object-cover object-top sm:h-[28rem] lg:absolute lg:right-0 lg:bottom-0 lg:h-full lg:w-[54%]"
        />
      </picture>
      <div className="wrap relative -mt-5 pb-12 lg:mt-0 lg:flex lg:min-h-[min(44rem,calc(100svh-3.5rem))] lg:items-center lg:py-16">
        <div className="lg:w-[56%]">
          <h1>
            <span className="block font-sans text-lg font-semibold tracking-normal text-powder md:sr-only">Mr. Ayoleyi Gbenga-Ayodeji Marvelous</span>
            <span className="mt-1 block text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.08]">Turning biological and business data into tools and numbers you can trust.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-powder">
            I’m a Lagos-based bioinformatics analyst and developer. I build Python pipelines for computational drug screening and analysis, work in data analytics and engineering with SQL and Power BI, and ship full-stack web apps. From molecular screening to dashboards.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={mainCv} download className="button bg-gold text-night hover:bg-cloud">Download CV</a>
            <a href="#work" className="button border border-powder/50 hover:border-cloud">See my work</a>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-6 text-powder">
            <a href={`mailto:${email}`} className="link">Email</a>
            {profiles.slice(0, 2).map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="link">{p.label}</a>
            ))}
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
