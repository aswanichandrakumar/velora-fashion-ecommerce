import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const WhatsAppFloat: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');

  const whatsappUrl = (text: string) =>
    `https://wa.me/919820451290?text=${encodeURIComponent(
      text || 'Hello VÉLORA Atelier Concierge, I would like styling & sizing assistance.'
    )}`;

  return (
    <div className="fixed bottom-6 left-6 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="mb-3 w-72 sm:w-80 bg-white border border-[#DCD8CE] shadow-2xl overflow-hidden"
          >
            <div className="bg-[#111111] text-white px-4 py-3.5 flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#D8C7AF] block">
                  Atelier Concierge
                </span>
                <p className="font-display text-base">WhatsApp Personal Stylist</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white cursor-pointer"
                aria-label="Close WhatsApp concierge"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F6F2] space-y-3">
              <div className="bg-white p-3 border border-[#E5E1D8] text-xs text-[#242424] leading-relaxed">
                Namaste. Need help with garment sizing, custom Festive Edit draping, or express Mumbai/Pan-India delivery?
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ask our stylist..."
                  className="flex-1 bg-white border border-[#DCD8CE] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
                <a
                  href={whatsappUrl(note)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#111111] text-white px-3 flex items-center justify-center hover:bg-[#242424] transition-colors"
                  aria-label="Send WhatsApp message"
                >
                  <Send className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp customer support"
        className="w-12 h-12 bg-[#111111] text-[#D8C7AF] border border-[#D8C7AF]/40 shadow-xl flex items-center justify-center hover:bg-[#242424] transition-colors cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
};
