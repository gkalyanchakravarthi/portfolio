import React, { useState, useEffect } from 'react';
import { Download, Menu, X, GraduationCap, Award, BookOpen, FileText, User, Briefcase, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'About', href: '#about', icon: User },
    { name: 'Research', href: '#research', icon: BookOpen },
    { name: 'Publications', href: '#publications', icon: FileText },
    { name: 'Patents', href: '#patents', icon: Award },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Teaching', href: '#teaching', icon: GraduationCap },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-3 glass-nav shadow-soft' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src={PERSONAL_INFO.photo} 
                alt={PERSONAL_INFO.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-brand-500 shadow-sm group-hover:scale-105 transition-transform" 
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg tracking-tight group-hover:text-brand-600 transition-colors">
                G. K. Chakravarthi
              </span>
              <span className="block text-xs font-medium text-brand-600">
                Ph.D. Candidate (CSE)
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-200/80 shadow-sm">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive 
                      ? 'bg-brand-600 text-white shadow-sm' 
                      : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action: Download CV */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={PERSONAL_INFO.cvFile}
              download="G_Kalyan_Chakravarthi_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-full shadow-sm hover:shadow-glow transition-all transform hover:-translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5 animate-bounce" />
              Download CV
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl py-4 px-6 transition-all">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                >
                  <Icon className="w-4 h-4 text-brand-600" />
                  {link.name}
                </a>
              );
            })}
            <div className="pt-3 border-t border-slate-100">
              <a
                href={PERSONAL_INFO.cvFile}
                download="G_Kalyan_Chakravarthi_CV.pdf"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 rounded-xl shadow-sm"
              >
                <Download className="w-4 h-4" />
                Download CV (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
