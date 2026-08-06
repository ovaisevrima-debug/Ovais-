import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, Clock, Globe, Github, Linkedin, Twitter, Figma } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Design',
    budget: '$15k — $30k',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#F9F8F6] border-b border-[#1A1A1A]/10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">
            Inquiries
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1A1A1A] tracking-tight mb-4">
            Let's build something <span className="font-serif italic font-normal">extraordinary</span> together.
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm sm:text-base font-normal">
            Have a new product idea, design system challenge, or advisory inquiry? Send a message below or email directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Card & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Box */}
            <div className="editorial-card bg-white p-8 border border-[#1A1A1A]/10">
              <h3 className="text-xl font-serif text-[#1A1A1A] mb-2">Direct Contact</h3>
              <p className="text-xs text-[#1A1A1A]/60 mb-6 font-normal">
                Prefer direct email? Click below to copy or launch your mail client.
              </p>

              <div className="flex items-center justify-between p-4 bg-[#F9F8F6] border border-[#1A1A1A]/10 mb-6">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] truncate">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 border border-[#1A1A1A]/20 bg-white hover:bg-[#1A1A1A] hover:text-white transition-colors shrink-0"
                  title="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Status Badges */}
              <div className="space-y-3 text-xs text-[#1A1A1A]/70 pt-4 border-t border-[#1A1A1A]/10">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                  <span>Response Time: Within 24 hours</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                  <span className="text-[#1A1A1A] font-bold uppercase tracking-wider text-[10px]">{PERSONAL_INFO.availability}</span>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="editorial-card bg-white p-6 border border-[#1A1A1A]/10">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-4">
                Connect on Social Networks
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                >
                  <Twitter className="w-4 h-4" /> X / Twitter
                </a>
                <a
                  href={PERSONAL_INFO.socials.figma}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 bg-[#F9F8F6] border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                >
                  <Figma className="w-4 h-4" /> Figma
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card bg-white p-8 sm:p-10 border border-[#1A1A1A]/10 relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-[#1A1A1A] text-white flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#1A1A1A]">Message Received!</h3>
                  <p className="text-[#1A1A1A]/70 text-sm max-w-md mx-auto">
                    Thank you for reaching out, <strong className="text-[#1A1A1A]">{formData.name}</strong>. I've received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Product Design', budget: '$15k — $30k', message: '' });
                    }}
                    className="mt-4 px-6 py-3 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#333] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none transition-all placeholder:text-[#1A1A1A]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none transition-all placeholder:text-[#1A1A1A]/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-2">
                        Project Scope
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none transition-all"
                      >
                        <option value="Product Design">Product Design & UX</option>
                        <option value="Design System Audit">Design System Architecture</option>
                        <option value="Frontend Engineering">Full-Stack React & TypeScript</option>
                        <option value="AI Interface">AI Copilot / SaaS UX</option>
                        <option value="Other">Other Inquiry / Advisory</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-2">
                        Estimated Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none transition-all"
                      >
                        <option value="$5k — $15k">$5k — $15k</option>
                        <option value="$15k — $30k">$15k — $30k</option>
                        <option value="$30k+">$30k+</option>
                        <option value="Hourly / Advisory">Hourly / Retainer Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-2">
                      Project Details & Timeline *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your product goals, team structure, timeline, and key requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none transition-all placeholder:text-[#1A1A1A]/40 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#333] flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Project Inquiry</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
