import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { EXPERIENCES, EDUCATIONS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            Career & Qualifications
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Academic Experience & Education
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Over 14 years of teaching excellence, research mentorship, institutional quality management, and academic leadership.
          </p>

          {/* Toggle Buttons */}
          <div className="mt-8 inline-flex p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'experience'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Academic Experience (14+ Yrs)
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'education'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Education & Degrees
            </button>
          </div>
        </div>

        {/* Content Section */}
        {activeTab === 'experience' ? (
          <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full border-4 border-white shadow-md ${
                  exp.current ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-slate-400'
                }`} />

                <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-slate-200/90">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-extrabold text-slate-900">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">
                            Present
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-brand-600 mt-1">
                        {exp.institution}
                      </h4>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-500" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 mt-1 text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {exp.contributions.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATIONS.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card glass-card-hover p-6 rounded-3xl border border-slate-200/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold">
                      {edu.period}
                    </span>
                    <GraduationCap className="w-5 h-5 text-brand-600" />
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    {edu.degree}
                  </h3>

                  <p className="text-xs font-semibold text-slate-600 mb-3">
                    {edu.institution}
                  </p>

                  {edu.details && (
                    <p className="text-xs text-slate-500 italic mb-4 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                      {edu.details}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Grade / Result:</span>
                  <span className="text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md">
                    {edu.grade}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
