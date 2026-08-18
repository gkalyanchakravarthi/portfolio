import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Sparkles, FileCheck2, Cpu, CheckCircle } from 'lucide-react';
import { PATENTS } from '../data/portfolioData';

export const Patents: React.FC = () => {
  return (
    <section id="patents" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            Intellectual Property
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Published Indian Patents
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            3 Published Indian Patents with the Indian Patent Office, focusing on emotion-driven recommendation systems, intelligent traffic signals, and automated spam classification.
          </p>
        </div>

        {/* Patents Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PATENTS.map((patent, index) => (
            <motion.div
              key={patent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card glass-card-hover rounded-3xl p-7 border border-slate-200/90 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Decorative top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500" />

              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-4 pt-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-[11px] font-bold border border-emerald-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {patent.status}
                  </span>
                  <span className="text-xs font-extrabold text-slate-400">
                    {patent.year}
                  </span>
                </div>

                {/* Application Number Pill */}
                <div className="mb-4 inline-block bg-slate-100 text-slate-700 text-xs font-mono px-3 py-1 rounded-lg border border-slate-200 font-semibold">
                  App No: {patent.appNo}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 mb-3 leading-snug">
                  {patent.title}
                </h3>

                {/* Category Tag */}
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 mb-4">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Domain: {patent.category}</span>
                </div>

                {/* Abstract Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {patent.description}
                </p>
              </div>

              {/* Footer status */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Officially Published
                </span>
                <span className="text-slate-400">Indian Patent Office</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
