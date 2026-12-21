import type { EditorialStory } from '../types';

export const EDITORIAL_STORIES: EditorialStory[] = [
  {
    id: 'monochrome-architecture',
    tag: 'STYLE JOURNAL · ISSUE 09',
    title: 'The Quiet Power of Architectural Tailoring',
    excerpt:
      'How relaxed shoulder geometry, unbleached linen, and disciplined monochrome layers redefine modern Indian luxury.',
    readTime: '4 MIN READ',
    date: 'DECEMBER 2026',
    image: '/images/pexels-suit.jpg',
    stylingTips: [
      'Anchor oversized wool outerwear with crisp poplin collars and tonal leather accents.',
      'Balance wide-leg pleated trousers with tucked heavyweight Supima jersey.',
      'Let texture—raw silk, brushed twill, and matte calfskin—replace loud ornamentation.',
    ],
    featuredProductIds: ['vlr-001', 'vlr-003', 'vlr-010'],
  },
  {
    id: 'modern-heritage-drape',
    tag: 'CULTURE & CRAFT · ISSUE 08',
    title: 'Reimagining Handloom Silk for the Contemporary Wardrobe',
    excerpt:
      'From Varanasi looms to minimalist evening salons—pairing heritage Banarasi weaves with sculptural modern blouses.',
    readTime: '5 MIN READ',
    date: 'NOVEMBER 2026',
    image: '/images/saree-banarasi.jpg',
    stylingTips: [
      'Swap ornate traditional blouses for a sharply tailored velvet or raw-silk mock neck.',
      'Keep jewellery architectural: oxidized silver or sculptural gold cuffs.',
      'Drape sheer organza and chanderi overlays over tonal monochrome separates.',
    ],
    featuredProductIds: ['vlr-013', 'vlr-014', 'vlr-015'],
  },
  {
    id: 'street-atelier-dialogue',
    tag: 'SEASONAL TRENDS · ISSUE 07',
    title: 'When Streetwear Meets Savile-Inspired Discipline',
    excerpt:
      'Exploring the intersection of 420 GSM French terry, selvedge indigo, and structured outerwear across Mumbai and Bengaluru.',
    readTime: '3 MIN READ',
    date: 'OCTOBER 2026',
    image: '/images/editorial-1.jpg',
    stylingTips: [
      'Layer a cropped leather moto jacket over a heavyweight bone-white crewneck.',
      'Cuff raw selvedge denim cleanly above minimalist tonal footwear.',
      'Contrast fluid high-waisted culottes with structured cropped tops.',
    ],
    featuredProductIds: ['vlr-004', 'vlr-005', 'vlr-008'],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is VÉLORA’s shipping timeline across India?',
    answer:
      'All orders placed before 2:00 PM IST are dispatched the same business day from our Mumbai atelier. Metro cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai) receive delivery within 2–3 business days; rest of India within 4–6 business days. Orders above ₹4,999 enjoy complimentary express shipping.',
  },
  {
    question: 'How do returns and size exchanges work?',
    answer:
      'We offer a seamless 15-day complimentary return and instant size-exchange policy on all unworn garments with original tags intact. Handloom Festive Edit pieces can be exchanged for size or store credit within 10 days.',
  },
  {
    question: 'Are VÉLORA fabrics sustainably sourced?',
    answer:
      'Yes. Over 85% of our core collection uses GOTS-certified organic Indian cotton, European flax linen, Tencel™ lyocell, and ethically woven Banarasi & Chanderi textiles crafted in partnership with master weaver clusters.',
  },
  {
    question: 'How do I find my exact size?',
    answer:
      'Every product detail page includes an interactive Size Guide with garment measurements in inches and centimeters, plus model height and fit notes. Our Atelier Stylists are also available on WhatsApp for tailored sizing advice.',
  },
  {
    question: 'Which payment methods are accepted?',
    answer:
      'We support UPI (GPay, PhonePe, Paytm), all major Visa/Mastercard/RuPay Credit & Debit Cards, NetBanking, and Cash on Delivery (COD) across 18,000+ Indian PIN codes.',
  },
];
