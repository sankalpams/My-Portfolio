import React from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            CAREER &amp; INDUSTRY EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-zinc-900 dark:text-white tracking-tight uppercase">
            EXPERIENCE
          </h2>
          <div className="w-12 h-1 bg-rose-500 rounded-full mt-3" />
          <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Hands-on industry experience applying artificial intelligence, machine learning, and data engineering practices in real-world environments.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Spine */}
          <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-rose-500 via-rose-500/40 to-transparent" />

          <div className="space-y-8">
            {experienceTimeline.map((exp) => (
              <div key={exp.id} className="relative sm:pl-20 group">

                {/* Timeline Node Icon */}
                <div className="hidden sm:flex absolute left-8 -translate-x-1/2 top-7 w-11 h-11 rounded-2xl bg-white dark:bg-[#0c0d14] border-2 border-rose-500 shadow-lg shadow-rose-500/20 items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110">
                  <Briefcase className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                  {exp.current && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-black animate-pulse" />
                  )}
                </div>

                {/* Experience Card */}
                <article className="rounded-3xl bg-white/95 dark:bg-[#09090c] backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 card-3d relative overflow-hidden group-hover:border-rose-500/40 transition-colors">

                  {/* Subtle Ambient Accent */}
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-rose-500/5 dark:bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

                  {/* Top Strip: Status, Period, Type */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-zinc-200 dark:border-zinc-800/80">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/20 pill-3d">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 pill-3d">
                        {exp.type}
                      </span>
                    </div>

                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-bold pill-3d">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Current Role
                      </span>
                    )}
                  </div>

                  {/* Role & Company Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
                    {exp.logo ? (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 aspect-square p-1.5 rounded-2xl bg-white border border-zinc-200 dark:border-zinc-700/80 flex items-center justify-center shrink-0 shadow-sm pill-3d overflow-hidden">
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-sky-500/15 via-cyan-500/10 to-emerald-500/15 border border-sky-500/30 dark:border-sky-400/25 flex flex-col items-center justify-center shrink-0 pill-3d">
                        <span className="font-display font-black text-xs sm:text-sm tracking-wider text-sky-700 dark:text-sky-300">
                          {exp.companyShort || 'CO'}
                        </span>
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-display font-bold text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors">
                        {exp.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold">
                          <Building2 className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 shrink-0" />
                          {exp.company}
                        </span>
                        <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">•</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                          {exp.location}
                        </span>
                        <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">•</span>
                        <span className="text-sky-600 dark:text-sky-400 font-medium">
                          {exp.workMode}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  {/* Key Focus / Highlights */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 space-y-2.5 mb-5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-bold">
                      <Sparkles className="w-3 h-3 text-rose-500 dark:text-rose-400" />
                      Key Responsibilities &amp; Focus
                    </span>
                    {exp.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 dark:text-rose-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800/80">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono font-medium text-zinc-700 dark:text-zinc-300 pill-3d"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </article>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
