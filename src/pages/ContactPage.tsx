import React, { useState } from 'react';
import { ChevronDown, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS } from '../data/editorial';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { addToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Styling & Sizing');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Inquiry received. A VÉLORA Atelier Concierge will reply within 4 business hours.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F6F2] text-[#242424]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="border-b border-[#E3DFD5] pb-10 mb-14 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#858585] block mb-3">
            VÉLORA Client Concierge
          </span>
          <h1 className="font-display text-4xl sm:text-6xl text-[#111111] mb-4">
            ATELIER SUPPORT & BOUTIQUES
          </h1>
          <p className="text-sm text-[#858585] leading-relaxed">
            Private appointments, bespoke tailoring inquiries, pan-India delivery support, or WhatsApp styling assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5E1D8] p-8 sm:p-10">
            <h2 className="font-display text-3xl text-[#111111] mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                >
                  <option>Private Styling & Sizing</option>
                  <option>Order Status & Delivery</option>
                  <option>Festive Edit Bespoke Draping</option>
                  <option>Returns & Exchanges</option>
                  <option>Quenoxa Enterprise Commerce Demo</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may our Atelier assist you?"
                  className="w-full bg-[#F7F6F2] border border-[#DCD8CE] px-4 py-3 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#111111] text-white px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-[#242424] cursor-pointer"
              >
                Dispatch Inquiry
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111111] text-white p-8 space-y-5">
              <h3 className="font-display text-2xl text-[#D8C7AF]">Direct Concierge</h3>
              <div className="space-y-4 text-sm text-white/85">
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D8C7AF]" />
                  <span>concierge@velora.in</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D8C7AF]" />
                  <span>+91 22 4890 7721</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D8C7AF] mt-0.5" />
                  <span>Monday – Saturday: 10:00 AM – 8:00 PM IST<br />Sunday: 11:30 AM – 6:30 PM IST</span>
                </p>
              </div>
              <a
                href="https://wa.me/919820451290"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#D8C7AF] text-[#111111] px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </a>
            </div>

            <div className="bg-white border border-[#E5E1D8] p-8 space-y-4">
              <h3 className="font-display text-2xl text-[#111111]">Flagship Boutiques</h3>
              <div className="space-y-3 text-xs leading-relaxed">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                  <span>
                    <strong>Mumbai Flagship:</strong> No. 14, Kala Ghoda Art Precinct, Fort, Mumbai 400001
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                  <span>
                    <strong>New Delhi Salon:</strong> The Chanakya, Yashwant Place, Chanakyapuri, New Delhi 110021
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                  <span>
                    <strong>Bengaluru Studio:</strong> 12th Main Road, Indiranagar, Bengaluru 560038
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <section className="max-w-4xl">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#111111] mb-8">
            Client Care & Policies
          </h2>
          <div className="bg-white border border-[#E5E1D8] divide-y divide-[#E5E1D8]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-display text-lg text-[#111111]">{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#242424]/85 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
