import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ExternalLink, CheckCircle2, GraduationCap, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            Academic Contact & Collaboration
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Open for research collaborations, academic inquiries, keynote sessions, and research mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards & Links */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl border border-slate-200/90 shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 mb-6">
                Direct Contact Information
              </h3>

              <div className="space-y-5">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Email Address</span>
                    <span className="text-sm font-extrabold text-slate-900 group-hover:text-brand-600 transition-colors">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Phone Contact</span>
                    <span className="text-sm font-extrabold text-slate-900 group-hover:text-brand-600 transition-colors">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Institutional Campus</span>
                    <span className="text-xs font-semibold text-slate-800 leading-relaxed block mt-0.5">
                      {PERSONAL_INFO.department}<br />
                      {PERSONAL_INFO.institution}<br />
                      Visakhapatnam, Andhra Pradesh, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Profiles Grid */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-4">
                  Academic Profiles & Citations
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                  <a
                    href={PERSONAL_INFO.socials.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 text-xs font-bold transition-all"
                  >
                    <GraduationCap className="w-4 h-4 text-brand-600 shrink-0" />
                    <span>Google Scholar</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 shrink-0" />
                  </a>

                  <a
                    href={PERSONAL_INFO.socials.scopus}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 text-xs font-bold transition-all"
                  >
                    <Globe className="w-4 h-4 text-brand-600 shrink-0" />
                    <span>Scopus Author</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 shrink-0" />
                  </a>

                  <a
                    href={PERSONAL_INFO.socials.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 text-xs font-bold transition-all"
                  >
                    <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ORCID Profile</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 shrink-0" />
                  </a>

                  <a
                    href={PERSONAL_INFO.socials.webOfScience}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 text-xs font-bold transition-all"
                  >
                    <Globe className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Web of Science</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 shrink-0" />
                  </a>

                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 text-xs font-bold transition-all col-span-2 sm:col-span-1 lg:col-span-2"
                  >
                    <Globe className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-slate-400 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-sm relative">
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-slate-600 mb-8">
                Fill out the form below to reach out regarding research inquiries, thesis mentoring, or academic projects.
              </p>

              {submitted ? (
                <div className="py-12 text-center bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3 animate-bounce" />
                  <h4 className="text-base font-bold text-emerald-900">Message Sent Successfully!</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Thank you for contacting Dr.(Cand.) G. Kalyan Chakravarthi. I will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="jane.doe@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Subject / Topic</label>
                    <input
                      type="text"
                      placeholder="Research Collaboration / Thesis Guidance"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-xl shadow-md hover:shadow-glow transition-all"
                  >
                    <Send className="w-4 h-4" />
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
