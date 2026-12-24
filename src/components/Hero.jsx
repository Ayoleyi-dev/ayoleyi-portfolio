import React from 'react';

const Hero = () => {
  return (
    // CHANGED: flex-col-reverse puts the image on top for mobile, md:flex-row puts it on the right for desktop
    <section className="min-h-[85vh] flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12 pt-6 md:pt-10">
      
      {/* Text Content */}
      <div className="flex-1 flex flex-col gap-4 md:gap-6 text-center md:text-left">
        <div>
          <h2 className="text-emerald-400 font-mono text-base md:text-lg mb-2">Hello, I'm</h2>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-100 tracking-tight mb-3 md:mb-4 leading-tight">
            Ayoleyi <br className="hidden md:block"/> Gbenga-Ayodeji.
          </h1>
          <h3 className="text-xl sm:text-2xl md:text-3xl text-slate-400 font-medium">
            Data Analyst <span className="text-emerald-400">·</span> Pipelines, validation <br className="sm:hidden"/> &amp; applied modelling.
          </h3>
        </div>

        <p className="text-emerald-300/90 font-semibold text-sm md:text-base max-w-xl mx-auto md:mx-0 flex items-center gap-2 justify-center md:justify-start">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Currently Data Analyst at She Drives
        </p>

        <p className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
          I run analytics and investor reporting for a women-focused ride-hailing startup, and previously helped set up analytics from scratch at Diams. I build data pipelines and models that hold up when someone checks them — explicit validation, honest baselines, and documented limitations. Final-year Biochemistry at the University of Lagos, with research work in computer-aided drug design.
        </p>

        <p className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
          I also build and run <a href="https://getstudytools.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 font-semibold">GetStudyTools</a>, a free site of 25 study tools for students.
        </p>

        <p className="text-slate-500 text-sm md:text-base max-w-xl leading-relaxed mx-auto md:mx-0 border-l-2 border-emerald-500/40 pl-4">
          Featured project: a price model on 1,890 phone listings I scraped and cleaned myself, validated so no handset leaks between train and test — <span className="text-slate-300">43.4% below the baseline&apos;s error</span>, with the failure cases written up rather than hidden.
        </p>

        {/* Social Links for Recruiters */}
        <div className="flex items-center gap-4 md:gap-6 mt-2 justify-center md:justify-start flex-wrap">
          <a href="mailto:ayoleyi05@gmail.com" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            <span className="text-sm font-semibold">Email</span>
          </a>
          <a href="https://www.linkedin.com/in/ayoleyi-gbenga-ayodeji-aa99b6395/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            <span className="text-sm font-semibold">LinkedIn</span>
          </a>
          <a href="https://github.com/Ayoleyi-dev" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            <span className="text-sm font-semibold">GitHub</span>
          </a>
          <a href="https://x.com/AYOLEYING" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            <span className="text-sm font-semibold">X (Twitter)</span>
          </a>
        </div>

        {/* 4 STANDARDIZED RESUME DOWNLOADS (Data Analyst first: current target role) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mt-4 md:mt-6">
          <a href="/Ayoleyi_Data_Analytics_CV.pdf" download className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3 py-2.5 md:px-4 md:py-3 rounded-lg text-center transition-colors shadow-lg shadow-emerald-500/20 text-xs sm:text-sm">
            Data Analyst CV
          </a>
          <a href="/Ayoleyi_Comprehensive_CV.pdf" download className="border border-slate-600 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 font-semibold px-3 py-2.5 md:px-4 md:py-3 rounded-lg text-center transition-all bg-slate-900/50 text-xs sm:text-sm">
            Comprehensive
          </a>
          <a href="/Ayoleyi_Bioinformatics_CADD_CV.pdf" download className="border border-slate-600 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 font-semibold px-3 py-2.5 md:px-4 md:py-3 rounded-lg text-center transition-all bg-slate-900/50 text-xs sm:text-sm">
            Bioinformatics
          </a>
          <a href="/Ayoleyi_Web_Development_CV.pdf" download className="border border-slate-600 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 font-semibold px-3 py-2.5 md:px-4 md:py-3 rounded-lg text-center transition-all bg-slate-900/50 text-xs sm:text-sm">
            Web Dev
          </a>
        </div>
      </div>

      {/* Image Content */}
      <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-80 md:h-80 relative flex-shrink-0 mb-4 md:mb-0">
        <div className="absolute inset-0 bg-emerald-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <img 
          src="/images/ayoleyi.png" 
          alt="Ayoleyi Gbenga-Ayodeji" 
          className="w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;