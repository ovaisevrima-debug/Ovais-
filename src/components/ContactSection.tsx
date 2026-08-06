import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { PRIMARY_AGENT } from '../data/mockProperties';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Buying Luxury Residence');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitted(true);
    onShowToast("Consultation inquiry sent directly to Jordan Hayes!");
  };

  return (
    <section id="contact-section" className="py-24 bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-block px-3 py-1 border border-[#D4AF37] text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
                Private Advisory
              </div>

              <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mb-4">
                Initiate A Confidential <br />
                <span className="font-serif italic font-normal text-[#D4AF37]">Conversation</span>
              </h2>

              <p className="text-white/70 text-sm leading-relaxed font-normal">
                Whether seeking to acquire a landmark estate, market a high-value residence, or access off-market pocket listings, contact Jordan Hayes directly.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              
              <div className="p-4 bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">Direct Line</div>
                  <a href={`tel:${PRIMARY_AGENT.phone}`} className="text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors">
                    {PRIMARY_AGENT.phone}
                  </a>
                </div>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">Private Email</div>
                  <a href={`mailto:${PRIMARY_AGENT.email}`} className="text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors">
                    {PRIMARY_AGENT.email}
                  </a>
                </div>
              </div>

            </div>

            {/* Office Locations */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                Flagship Office Locations
              </h4>
              
              <div className="grid grid-cols-2 gap-4 text-xs text-white/70">
                <div>
                  <strong className="text-white block">San Francisco</strong>
                  <span>2800 Pacific Avenue, SF, CA 94115</span>
                </div>
                <div>
                  <strong className="text-white block">New York</strong>
                  <span>160 Hudson Street, NYC, NY 10013</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white text-[#121212] p-8 sm:p-10 border border-[#D4AF37] shadow-2xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 bg-[#121212] text-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-[#121212]">
                  Message Transmitted
                </h3>
                <p className="text-xs text-[#121212]/70 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#121212]">{name}</strong>. Your message regarding <strong>{interest}</strong> has been routed directly to Jordan Hayes' personal mailbox. Expect a response within 30 minutes.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#121212] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-serif text-[#121212] mb-1">
                    Brokerage Inquiry Form
                  </h3>
                  <p className="text-xs text-[#121212]/60">
                    Complete the details below to receive tailored property options or scheduling.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Victoria Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="victoria@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(415) 890-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                      Area of Interest
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                    >
                      <option value="Buying Luxury Residence">Buying Luxury Residence</option>
                      <option value="Selling / Homeowner Listing">Selling / Homeowner Listing</option>
                      <option value="Off-Market Pocket Inquiry">Off-Market Pocket Inquiry</option>
                      <option value="Investment & Portfolio Advisory">Investment & Portfolio Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#121212]/70 mb-1">
                    Your Message / Specific Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide desired locations, price range, or target timeline..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#F9F8F6] border border-[#121212]/20 p-3 text-xs font-semibold focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#121212] hover:bg-[#D4AF37] text-white hover:text-[#121212] font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry To Jordan Hayes</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
