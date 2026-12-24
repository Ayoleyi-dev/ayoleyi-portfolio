import React from 'react';
import { motion } from 'framer-motion';

const roles = [
  {
    role: 'Data Analyst',
    org: 'She Drives',
    meta: 'Women-focused ride-hailing · Full-time, remote',
    dates: 'Aug 2026 – Present',
    current: true,
    points: [
      'Run end-to-end analytics for the company, preparing, cleaning and reporting operational data.',
      'Prepare growth metrics and financial summaries for investor updates.',
      'Track daily rider activity and new-rider acquisition to monitor growth and retention.',
      "Designed and maintain the company's data storage structure across Google Drive and Sheets.",
    ],
    tools: ['SQL', 'Python', 'Power BI', 'Excel', 'Google Sheets'],
  },
  {
    role: 'Data Analyst',
    org: 'Diams',
    dates: 'Aug 2026 – Oct 2026',
    points: [
      "Helped set up the platform's analytics function from the ground up.",
      "Analysed marketing performance; the findings were used to optimise the company's marketing strategy.",
    ],
    tools: ['SQL', 'Power BI', 'Google Sheets'],
  },
  {
    role: 'Assistant Tutor & Community Manager (Data Analysis)',
    org: 'ULSSA Skill Up Programme, University of Lagos',
    dates: 'Apr 2026 – Aug 2026',
    points: [
      'Mentored a cohort of 45 students through a 10-week Excel, SQL and Power BI curriculum, with a 92% completion rate.',
      'Managed community engagement and tracked student performance to support at-risk learners.',
    ],
    tools: ['Excel', 'SQL', 'Power BI'],
  },
  {
    role: 'Data Analyst Consultant',
    org: 'Silver Lue',
    meta: 'Project-based',
    dates: '2025 – 2026',
    points: [
      'Analysed marketing campaigns and strategy performance, turning campaign metrics into recommendations for more effective strategies.',
    ],
  },
  {
    role: 'Full-Stack Developer & Data Analyst',
    org: 'Sonofiam (sonofiam.com)',
    meta: 'Project-based',
    dates: '2025 – 2026',
    points: [
      "Built and deployed the brand's custom e-commerce website, including a Paystack checkout with server-side payment verification.",
      'Ran marketing, user-behaviour and financial analysis, and used it to set product pricing ranges on the site.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="flex flex-col gap-8">
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-slate-100 border-b border-slate-800 pb-4"
      >
        Experience
      </motion.h3>

      <ol className="relative border-l border-slate-800 ml-2 flex flex-col gap-8">
        {roles.map((r, i) => (
          <motion.li
            key={`${r.org}-${r.role}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.08, 0.3) }}
            className="relative pl-6 md:pl-8"
          >
            <span
              className={`absolute -left-[7px] top-2 w-3 h-3 rounded-full border-2 border-slate-950 ${
                r.current ? 'bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400/60' : 'bg-slate-600'
              }`}
            />
            <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-xl font-bold text-slate-100">
                  {r.role} <span className="text-emerald-400">· {r.org}</span>
                </h4>
                {r.dates && (
                  <span className="text-emerald-400 font-mono text-sm whitespace-nowrap">{r.dates}</span>
                )}
              </div>
              {r.meta && <div className="text-slate-500 text-sm mb-2">{r.meta}</div>}
              <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-400 text-sm leading-relaxed">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {r.tools && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {r.tools.map((t) => (
                    <span key={t} className="px-3 py-1 bg-slate-800 text-emerald-400 text-xs font-mono rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
