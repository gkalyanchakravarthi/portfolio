import React from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Award, BookOpen, ArrowRight, ExternalLink, GraduationCap, MapPin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/60 via-slate-50 to-white">
      {/* Decorative ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-sky-200/40 via-blue-200/30 to-indigo-200/40 blur-3xl rounded-full pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-100/50 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Ph.D. Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/80 text-brand-700 text-xs font-bold tracking-wide uppercase shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Ph.D. Thesis Submitted • GIET University (2026)</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4">
              Hi, I'm <span className="text-gradient">G. Kalyan Chakravarthi</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 mb-6 flex flex-wrap items-center gap-2">
              <span>Assistant Professor</span>
              <span className="text-slate-300">•</span>
              <span className="text-brand-600">AI & Recommender Systems Researcher</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 max-w-2xl">
              Over <strong className="text-slate-900 font-semibold">14+ years</strong> of dedicated academic experience in Computer Science & Engineering. Specializing in <span className="text-brand-700 font-medium">Recommender Systems</span>, <span className="text-brand-700 font-medium">Deep Learning</span>, <span className="text-brand-700 font-medium">Computer Vision</span>, and <span className="text-brand-700 font-medium">NLP</span> at Gayatri Vidya Parishad College for Degree & P.G. Courses (Autonomous), Visakhapatnam.
            </p>

            {/* Quick Details Badges */}
            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 mb-8">
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>Visakhapatnam, AP, India</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <Mail className="w-4 h-4 text-brand-600" />
                <span>chakrigogula@gmail.com</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                <Phone className="w-4 h-4 text-brand-600" />
                <span>+91 8019794766</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#publications"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-xl shadow-md hover:shadow-glow transition-all transform hover:-translate-y-0.5"
              >
                <BookOpen className="w-4 h-4" />
                Explore 17+ Publications
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#patents"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-sm hover:border-brand-300 transition-all transform hover:-translate-y-0.5"
              >
                <Award className="w-4 h-4 text-brand-600" />
                View 3 Patents
              </a>

              <a
                href={PERSONAL_INFO.cvFile}
                download="G_Kalyan_Chakravarthi_CV.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl shadow-sm transition-all"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right Column: Portrait Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
              
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500 via-cyan-400 to-indigo-500 rounded-3xl rotate-6 blur-lg opacity-40 animate-pulse-slow" />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-blue-500 to-teal-400 rounded-3xl -rotate-3 blur-md opacity-30" />

              {/* Main Photo Card */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white p-3 shadow-2xl border border-white/80">
                <img
                  src={PERSONAL_INFO.photo}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top rounded-2xl shadow-inner transform hover:scale-105 transition-transform duration-500"
                />
                
                {/* Photo overlay badge: Best Faculty Award */}
                <div className="absolute bottom-6 left-6 right-6 glass-card p-3 rounded-2xl border border-white/80 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold shrink-0">
                    <Sparkles className="w-5 h-5 fill-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Best Faculty Award Winner</h4>
                    <p className="text-[11px] text-slate-600">GVP College for Degree & P.G. Courses (2023)</p>
                  </div>
                </div>
              </div>

              {/* Floating Stat Pill: Scopus Q2 */}
              <div className="absolute -top-4 -right-4 glass-card px-4 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center gap-2 animate-float">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                <span className="text-xs font-bold text-slate-800">Scopus Q2 Researcher</span>
              </div>

              {/* Floating Stat Pill: 3 Patents */}
              <div className="absolute top-1/2 -left-6 -translate-y-1/2 glass-card px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-slate-800">3 Indian Patents</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-4"
        >
          {PERSONAL_INFO.metrics.map((metric, idx) => (
            <div 
              key={idx}
              className="glass-card glass-card-hover p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-slate-200/80"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient mb-1">
                {metric.value}
              </span>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
                {metric.label}
              </h3>
              <p className="text-[11px] font-medium text-slate-500">
                {metric.sub}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
