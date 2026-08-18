import React from 'react';
import { ArrowUp, Heart, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <img 
              src={PERSONAL_INFO.photo} 
              alt={PERSONAL_INFO.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-brand-500" 
            />
            <div>
              <h4 className="text-sm font-bold text-white">
                G. Kalyan Chakravarthi
              </h4>
              <p className="text-xs text-slate-400">
                Assistant Professor • Ph.D. Candidate in CSE
              </p>
            </div>
          </div>

          {/* Copyright & Location */}
          <div className="text-center text-xs text-slate-400">
            <p>© {new Date().getFullYear()} G. Kalyan Chakravarthi. All rights reserved.</p>
            <p className="mt-1 text-slate-400">Gayatri Vidya Parishad College for Degree & P.G. Courses (Autonomous), Visakhapatnam</p>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-slate-800 hover:bg-brand-600 text-white transition-all shadow-md group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
