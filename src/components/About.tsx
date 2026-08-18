import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Eye, MessageSquareCode, Cloud, GraduationCap, CheckCircle2, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, RESEARCH_DOMAINS } from '../data/portfolioData';

export const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return Sparkles;
      case 'Brain': return Brain;
      case 'Eye': return Eye;
      case 'MessageSquareCode': return MessageSquareCode;
      case 'Cloud': return Cloud;
      default: return Sparkles;
    }
  };

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Profile & Research Focus
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Advancing AI & Intelligent Recommender Systems
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Bridging foundational Computer Science concepts with cutting-edge artificial intelligence, computer vision, and scalable cloud architectures.
          </p>
        </div>

        {/* Ph.D. Spotlight Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 bg-gradient-to-br from-slate-900 via-slate-850 to-brand-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden"
        >
          {/* Subtle background graphic */}
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Doctoral Thesis Spotlight
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                "{PERSONAL_INFO.phdInfo.title}"
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Submitted at <strong className="text-white font-semibold">{PERSONAL_INFO.phdInfo.university}</strong>. This thesis explores lightweight visual attention architectures, Canonical Correlation Analysis (CCA) embeddings, and multimodal fusion techniques to discover complementary product pairs in large-scale E-Commerce catalogs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Multimodal Textual & Visual Feature Fusion</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Attention-Enhanced Lightweight Architectures</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Scopus Q2 & Wiley Journal Publications</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>High-Efficiency E-Commerce Recommendations</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center w-full max-w-xs">
                <span className="text-xs uppercase font-bold text-brand-300 tracking-wider block mb-1">
                  Research Status
                </span>
                <span className="text-2xl font-extrabold text-white block mb-2">
                  Thesis Submitted
                </span>
                <span className="text-xs text-slate-300 block mb-4">
                  Target Evaluation Year: 2026
                </span>
                <a
                  href="#publications"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  View Doctoral Papers
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Research Domains Grid */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            <Brain className="w-5 h-5 text-brand-600" />
            Core Research Domains & Technical Pillars
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESEARCH_DOMAINS.map((domain, index) => {
              const Icon = getIcon(domain.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${domain.gradient} text-white flex items-center justify-center shadow-md mb-5`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {domain.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {domain.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-brand-600">
                    <span>Applied Research Focus</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
