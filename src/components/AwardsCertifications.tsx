import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Award, CheckCircle2, Cloud, Brain, BookOpen } from 'lucide-react';
import { AWARDS, CERTIFICATIONS } from '../data/portfolioData';

export const AwardsCertifications: React.FC = () => {
  return (
    <section id="awards" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Accolades & Professional Learning
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Honors, Awards & Certifications
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Recognized by national institutions, DST, Texas Instruments, WIPRO, and IITs for research mentorship and academic excellence.
          </p>
        </div>

        {/* Honors Grid */}
        <div className="mb-20">
          <h3 className="text-xl font-extrabold text-slate-900 mb-8 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Honors & Institutional Recognitions
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AWARDS.map((award, index) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card glass-card-hover p-6 rounded-3xl border border-slate-200/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-extrabold border border-amber-200">
                      {award.year}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900 mb-2">
                    {award.title}
                  </h4>

                  <h5 className="text-xs font-bold text-brand-600 mb-3">
                    {award.organization}
                  </h5>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {award.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-amber-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified National Recognition
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 mb-8 flex items-center gap-2">
            <Award className="w-5 h-5 text-brand-600" />
            Professional Certifications & IIT FDPs
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[11px] font-bold">
                      {cert.category}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 mb-2 leading-snug">
                    {cert.title}
                  </h4>

                  <p className="text-xs font-semibold text-slate-600 mb-4">
                    Issuer: {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-brand-600">
                  <span>Professional Development</span>
                  <span>IIT / AICTE</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
