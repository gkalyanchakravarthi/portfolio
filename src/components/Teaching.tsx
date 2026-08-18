import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Sparkles, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { TEACHING_SUBJECTS, RESPONSIBILITIES } from '../data/portfolioData';

export const Teaching: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return Code;
      case 'Cpu': return Cpu;
      case 'Sparkles': return Sparkles;
      default: return Code;
    }
  };

  return (
    <section id="teaching" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Code className="w-3.5 h-3.5" />
            Curriculum & Pedagogy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Teaching Expertise & Department Leadership
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Delivering Outcome-Based Education (OBE) across undergraduate (B.Tech) and postgraduate (M.Tech) computer science programs.
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {TEACHING_SUBJECTS.map((subjectGroup, index) => {
            const Icon = getCategoryIcon(subjectGroup.icon);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card glass-card-hover p-7 rounded-3xl border border-slate-200/90 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                    {subjectGroup.category}
                  </h3>

                  <ul className="space-y-3 mb-6">
                    {subjectGroup.subjects.map((sub, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  B.Tech & M.Tech Level Courses
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Academic Responsibilities Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">
                Academic & Administrative Portfolios
              </h3>
              <p className="text-xs text-slate-400">
                Key leadership roles held at Gayatri Vidya Parishad College
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {RESPONSIBILITIES.map((role, idx) => (
              <div 
                key={idx}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 p-4 rounded-2xl text-center flex flex-col items-center justify-center transition-all hover:scale-105"
              >
                <ShieldCheck className="w-5 h-5 text-brand-400 mb-2" />
                <span className="text-xs font-bold text-slate-200 leading-snug">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
