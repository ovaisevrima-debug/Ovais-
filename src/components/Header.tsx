import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Folder, User, Briefcase, Code, MessageSquare, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  onContactClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['projects', 'about', 'experience', 'skills', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#projects', id: 'projects', icon: Folder },
    { label: 'About', href: '#about', id: 'about', icon: User },
    { label: 'Experience', href: '#experience', id: 'experience', icon: Briefcase },
    { label: 'Skills', href: '#skills', id: 'skills', icon: Code },
    { label: 'Testimonials', href: '#testimonials', id: 'testimonials', icon: MessageSquare },
    { label: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'editorial-panel py-4 shadow-sm'
          : 'bg-[#F9F8F6]/90 backdrop-blur-md py-6 border-b border-[#1A1A1A]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#"
            className="group flex items-center gap-3 text-[#1A1A1A] hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white font-bold text-xs tracking-wider">
              JH
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight uppercase text-[#1A1A1A]">
                {PERSONAL_INFO.name}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#1A1A1A]/70">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-[#1A1A1A] border-[#1A1A1A] font-bold'
                      : 'border-transparent hover:text-[#4F46E5] hover:border-[#4F46E5]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onContactClick}
              id="header-cta-btn"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#333] transition-colors shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-btn"
              className="md:hidden p-2 rounded-none bg-transparent border border-[#1A1A1A] text-[#1A1A1A] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-[#F9F8F6] border-b border-[#1A1A1A] p-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-[#1A1A1A] hover:bg-white border border-transparent hover:border-[#1A1A1A]/20 transition-all font-bold text-xs uppercase tracking-widest"
                >
                  <Icon className="w-4 h-4 text-[#1A1A1A]" />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[#1A1A1A]/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
