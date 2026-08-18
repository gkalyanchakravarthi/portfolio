import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, Filter, ExternalLink, Award, FileText, CheckCircle2 } from 'lucide-react';
import { PUBLICATIONS, Publication, PERSONAL_INFO } from '../data/portfolioData';

export const Publications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Doctoral' | 'Journal' | 'Conference'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = PUBLICATIONS.filter(pub => {
    const matchesTab = activeTab === 'All' || pub.type === activeTab;
    const matchesSearch = searchQuery === '' || 
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (pub.indexing && pub.indexing.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesTab && matchesSearch;
  });

  return (
    <section id="publications" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            Scholarly Contributions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Research Publications & Papers
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Published 17+ peer-reviewed articles in Scopus-indexed, IEEE Xplore, Wiley, and Springer journals & international conferences.
          </p>

          {/* Quick Academic Profiles Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PERSONAL_INFO.socials.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-all"
            >
              🎓 Google Scholar (110 Citations)
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.socials.scopus}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-all"
            >
              📚 Scopus Profile
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.socials.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-all"
            >
              🆔 ORCID Profile
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.socials.webOfScience}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-all"
            >
              🔬 Web of Science Profile
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-brand-600 hover:border-brand-300 shadow-sm transition-all"
            >
              💼 LinkedIn
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {(['All', 'Doctoral', 'Journal', 'Conference'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab === 'All' ? 'All Papers (17+)' : tab === 'Doctoral' ? 'Doctoral Research' : `${tab}s`}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search title, Scopus, YOLO..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPublications.map((pub, index) => (
              <motion.div
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-card glass-card-hover p-6 sm:p-7 rounded-2xl border border-slate-200/90 relative"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    
                    {/* Badges row */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-bold">
                        {pub.year}
                      </span>

                      <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                        pub.type === 'Doctoral' 
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : pub.type === 'Journal'
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'bg-teal-100 text-teal-700 border border-teal-200'
                      }`}>
                        {pub.type} Paper
                      </span>

                      {pub.indexing && (
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold flex items-center gap-1">
                          <Award className="w-3 h-3 text-amber-500" />
                          {pub.indexing}
                        </span>
                      )}
                    </div>

                    {/* Paper Title */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug hover:text-brand-600 transition-colors">
                      {pub.title}
                    </h3>

                    {/* Venue & Authors */}
                    <div className="text-xs font-semibold text-brand-700 mb-3">
                      <span>{pub.venue}</span>
                    </div>

                    {/* Description / Abstract */}
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {pub.description}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                      <span>Authors: {pub.authors}</span>
                    </div>
                  </div>

                  {/* Actions / Info */}
                  <div className="flex md:flex-col items-center justify-end gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-400">
                      Scopus / Peer Reviewed
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredPublications.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="text-sm font-bold text-slate-700">No matching publications found</h4>
              <p className="text-xs text-slate-500 mt-1">Try clearing your search query or switching filters.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
