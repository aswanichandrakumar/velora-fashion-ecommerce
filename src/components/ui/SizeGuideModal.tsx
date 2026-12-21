import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ruler, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const SIZE_CHART_IN = [
  { size: 'XS', chest: '34–35', waist: '26–27', hip: '35–36', length: '26.5' },
  { size: 'S', chest: '36–37', waist: '28–29', hip: '37–38', length: '27.5' },
  { size: 'M', chest: '38–40', waist: '30–32', hip: '39–41', length: '28.5' },
  { size: 'L', chest: '41–43', waist: '33–35', hip: '42–44', length: '29.5' },
  { size: 'XL', chest: '44–46', waist: '36–38', hip: '45–47', length: '30.5' },
  { size: 'XXL', chest: '47–49', waist: '39–41', hip: '48–50', length: '31.5' },
];

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore();
  const [unit, setUnit] = useState<'IN' | 'CM'>('IN');

  const convert = (val: string) => {
    if (unit === 'IN') return val;
    return val
      .split('–')
      .map((n) => Math.round(parseFloat(n) * 2.54))
      .join('–');
  };

  return (
    <AnimatePresence>
      {isSizeGuideOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#242424] w-full max-w-2xl p-6 sm:p-10 shadow-2xl border border-[#D8C7AF]/40"
          >
            <div className="flex items-start justify-between border-b border-[#E7E4DC] pb-5 mb-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#858585] mb-1">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Atelier Sizing Standards</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#111111]">
                  Garment Size Guide
                </h3>
              </div>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="p-2 text-[#858585] hover:text-[#111111] transition-colors"
                aria-label="Close size guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between mb-5">
              <p className="text-xs text-[#858585]">
                Measurements correspond to body dimensions. Tailored silhouettes follow standard Indian & European grading.
              </p>
              <div className="inline-flex border border-[#111111] shrink-0 ml-4">
                <button
                  onClick={() => setUnit('IN')}
                  className={`px-3 py-1 text-[11px] tracking-widest uppercase transition-colors ${
                    unit === 'IN' ? 'bg-[#111111] text-white' : 'text-[#242424]'
                  }`}
                >
                  IN
                </button>
                <button
                  onClick={() => setUnit('CM')}
                  className={`px-3 py-1 text-[11px] tracking-widest uppercase transition-colors ${
                    unit === 'CM' ? 'bg-[#111111] text-white' : 'text-[#242424]'
                  }`}
                >
                  CM
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#111111] text-[10px] uppercase tracking-[0.18em] text-[#858585]">
                    <th className="py-3 pr-4">Size</th>
                    <th className="py-3 px-4">Chest / Bust ({unit})</th>
                    <th className="py-3 px-4">Waist ({unit})</th>
                    <th className="py-3 px-4">Hip ({unit})</th>
                    <th className="py-3 pl-4">Length ({unit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE4]">
                  {SIZE_CHART_IN.map((row) => (
                    <tr key={row.size} className="hover:bg-[#F7F6F2] transition-colors">
                      <td className="py-3 pr-4 font-semibold text-[#111111]">{row.size}</td>
                      <td className="py-3 px-4">{convert(row.chest)}</td>
                      <td className="py-3 px-4">{convert(row.waist)}</td>
                      <td className="py-3 px-4">{convert(row.hip)}</td>
                      <td className="py-3 pl-4">{convert(row.length)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 bg-[#F7F6F2] p-4 text-xs text-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>Between two sizes? Choose the larger size for an effortless editorial drape.</span>
              <span className="text-[11px] uppercase tracking-widest text-[#858585]">
                VÉLORA FIT CONCIERGE
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
