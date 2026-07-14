import { PortfolioItem, ServiceItem, TestimonialItem, FAQItem, InstagramPost } from './types';

// Helper to generate full Google Drive URL and its optimized thumbnail fallback
export function getDriveUrl(id: string): string {
  return `https://drive.google.com/uc?export=view&id=${id}`;
}

export function getThumbnailUrl(id: string): string {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
}

// Hero Slide Images
export const HERO_SLIDES = [
  {
    id: 'slide1',
    imageSrc: getDriveUrl('1FrYwbzPuXrf2tcUNTEgn585Q8Jdu3ElC'),
    thumbnailSrc: getThumbnailUrl('1FrYwbzPuXrf2tcUNTEgn585Q8Jdu3ElC'),
    title: 'Flawless Bridal Transformations',
    subtitle: 'NK Professional Makeup Artist by Nikita'
  },
  {
    id: 'slide2',
    imageSrc: getDriveUrl('16M84uwyUdTXFPnwI_duINn7OlxliO2aC'),
    thumbnailSrc: getThumbnailUrl('16M84uwyUdTXFPnwI_duINn7OlxliO2aC'),
    title: 'Elegance for Every Milestone',
    subtitle: 'Engagement, Reception, and Party Glam'
  },
  {
    id: 'slide3',
    imageSrc: getDriveUrl('1AkAiex4PTk1wvCBi4s0X2qM-T3p6LWvP'),
    thumbnailSrc: getThumbnailUrl('1AkAiex4PTk1wvCBi4s0X2qM-T3p6LWvP'),
    title: 'Luxury On-Site Experience',
    subtitle: 'At-Home Salon Services in Satara, Karad, Pune, and Mumbai'
  }
];

// Portfolio Database
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    imageSrc: '1OV0JOSw13jJlW4SnSSw0xfU3QJgUSzeG',
    category: 'bridal',
    title: 'Stunning Bridal Glam',
    description: 'Traditional luxury wedding glam with secure draping.'
  },
  {
    id: 'p2',
    imageSrc: '1AcBbfHAEvE_L2w6Ual2Z8h8fOufa4616',
    category: 'bridal',
    title: 'Elegance Defined',
    description: 'Flawless base matching perfectly for traditional events.'
  },
  {
    id: 'p3',
    imageSrc: '1tmr5NTNJDlfR9PDnm3HRtKkYEnijdK92',
    category: 'bridal',
    title: 'Classic Radiance',
    description: 'Bespoke glow customized for royal Maharashtrian brides.'
  },
  {
    id: 'p4',
    imageSrc: '1VQf3ynugdeYObqrNrvuuGgvnquf3u0xS',
    category: 'engagement',
    title: 'Soft Dewy Champagne Finish',
    description: 'Romantic soft-glam profile for ring ceremonies.'
  },
  {
    id: 'p5',
    imageSrc: '1zttE_lrn2Ly8QFwcpVx7rTgMZbQY2UYI',
    category: 'engagement',
    title: 'Monochromatic Elegance',
    description: 'Minimalistic dewy palette highlights natural features.'
  },
  {
    id: 'p6',
    imageSrc: '1PiMgYOO7nBQJNxMVRzMyRH-AK89wcUnZ',
    category: 'party',
    title: 'Midnight Smokey Bold Eye',
    description: 'Exquisite evening look with premium lash styling.'
  },
  {
    id: 'p7',
    imageSrc: '1-6VzaS_DzgYJdIfq0tXjQMvx3372C5f6',
    category: 'party',
    title: 'Dewy Soft-focus Profile',
    description: 'Elegant glow styling for day-time festive gatherings.'
  },
  {
    id: 'p8',
    imageSrc: '10BXZjpJanzRWYOxWx-1h4Uo_WtjkzPp1',
    category: 'reception',
    title: 'Glitz Contour & Statement Lip',
    description: 'High-contrast evening styling for grand stages.'
  },
  {
    id: 'p9',
    imageSrc: '1hbNEduMCuHH7o1cb7V9rUcbZ4wk7JhBn',
    category: 'reception',
    title: 'Hollywood Red Velvet',
    description: 'Timeless luxury matte finish for corporate or wedding receptions.'
  },
  {
    id: 'p10',
    imageSrc: '1JEEpSo_meyFmokg_8Dm_7gchazwCEXsr',
    category: 'before-after',
    title: 'Perfect Skin Correction',
    description: 'Advanced color correction and blemish softening techniques.'
  },
  {
    id: 'p11',
    imageSrc: '1F4CYel_UIOe1EXhcIsM_VpYAE1WqeAwn',
    category: 'before-after',
    title: 'Aura Softening Contour',
    description: 'Stunning transformation displaying real skin texture.'
  },
  {
    id: 'p12',
    imageSrc: '19-hEBU-YNSTCko29O__53qQ8g8Ujf9fz',
    category: 'bridal',
    title: 'Gilded Royalty Glam',
    description: 'Magnificent bridal makeup designed to sparkle under heavy lighting.'
  }
];

// Service Lists
export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 's1',
    title: 'Bridal Makeup',
    description: 'Traditional luxury wedding glam featuring complete premium skin prep, false eyelashes, secure saree/dupatta draping, and customized hairdressing.',
    price: '₹8,999',
    imageSrc: '12XrOsuCX5Z6uqZMVjgqNzn_e0Ep2ZNGv',
    isPopular: true
  },
  {
    id: 's2',
    title: 'HD Bridal Makeup',
    description: 'Ultra-fine high definition makeup structured for continuous heavy-lens photography, matching skin tones cleanly under strong cinematic lights.',
    price: '₹12,999',
    imageSrc: '1f277-C3jPYUH7tuyVL2sStewaKGelkUE',
    isPremium: true
  },
  {
    id: 's3',
    title: 'Engagement Makeup',
    description: 'Soft, dewy, romantic makeover profiles configured specifically for pre-wedding functions, ring ceremonies, or intimate traditional gatherings.',
    price: '₹5,999',
    imageSrc: '1aHjTGr3kUVzN2cj_4ZlV6dNSWloz7Xdo'
  },
  {
    id: 's4',
    title: 'Party Makeup',
    description: 'Charming party makeover including light styling, premium false lashes, precise liner detail, and a light glow-boosting skin base finish.',
    price: '₹2,499',
    imageSrc: '1KpXTdjLvc8Pc_7ekTSye7mFBgp4eUMPv'
  },
  {
    id: 's5',
    title: 'Reception Makeup',
    description: 'Bold contouring, mesmerizing eye designs, glossy lip structures, and secure premium hairdressing styles perfect for evening stage reception events.',
    price: '₹4,999',
    imageSrc: '1H9ZrnJGDCcflIuVY1HdRyOew2Fo9iWYf'
  },
  {
    id: 's6',
    title: 'Photoshoot Makeup',
    description: 'Camera-optimized matte bases, perfect symmetry details, and structural touch-ups customized for modeling assignments or pre-wedding shoots.',
    price: '₹3,999',
    imageSrc: '1p2g6NftjZStoR7t9Jt3ytGzYyUkxA8GO'
  },
  {
    id: 's7',
    title: 'Simple Look Makeup',
    description: 'Minimal, hyper-natural finish designed for elegant day-time family gatherings, lightweight saree events, or intimate festivities.',
    price: '₹1,499',
    imageSrc: '1VQf3ynugdeYObqrNrvuuGgvnquf3u0xS'
  }
];

// Testimonials
export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Priya Shinde',
    rating: 5,
    text: 'Nikita did my bridal makeup and I felt absolutely beautiful. The look stayed perfect throughout the wedding and survived all the emotional moments perfectly! Highly recommend her.',
    location: 'Satara Bride',
    date: '2026-05-12'
  },
  {
    id: 't2',
    name: 'Sneha Patil',
    rating: 5,
    text: 'Professional, punctual and extremely talented. Everyone absolutely fell in love with my engagement look. The at-home service is extremely comfortable.',
    location: 'Pune Client',
    date: '2026-06-20'
  },
  {
    id: 't3',
    name: 'Aditi More',
    rating: 5,
    text: 'Best home makeup artist services. Nikita was completely organized with clean brushes, proper studio lighting, and the makeup stayed pristine all night without getting cakey.',
    location: 'Mumbai Client',
    date: '2026-07-02'
  }
];

// FAQs
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What cosmetic brands do you use for bridal makeup?',
    answer: 'Nikita integrates global luxury cosmetic lines including MAC, Huda Beauty, NARS, Charlotte Tilbury, Sephora palette layers, and specialized Kryolan bases to ensure makeup is transfer-resistant and lasts over 12 hours.'
  },
  {
    id: 'faq2',
    question: 'Do you travel to other towns or remote wedding venues?',
    answer: 'Yes! Nikita offers complete on-site home or resort makeup services. We directly cover Karad, Satara, Sangli, Kolhapur, Pune, and Mumbai. Any customized travel/outstation charges are discussed transparently upfront.'
  },
  {
    id: 'faq3',
    question: 'Is draping and hair styling included in the makeup price?',
    answer: 'Yes, our specialized Bridal, HD Bridal, and Engagement packages completely include custom hair styling, flower settings, false eyelashes integration, and comprehensive dupatta or saree draping securely.'
  },
  {
    id: 'faq4',
    question: 'How far in advance should I book my wedding date?',
    answer: 'As the wedding season bookings fill up very early, we strongly advise booking at least 2 to 6 months prior to your wedding or engagement ceremonies to lock in Nikita’s personalized availability.'
  },
  {
    id: 'faq5',
    question: 'Do you offer a trial session before the big event?',
    answer: 'Yes, professional trial sessions can be booked on request at a nominal charge. If you proceed with the actual bridal reservation, the trial fee is adjusted accordingly within the customized bridal layout.'
  }
];

// Instagram Posts
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    url: 'https://www.instagram.com/p/DZ_4LfDgu41/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1F4CYel_UIOe1EXhcIsM_VpYAE1WqeAwn'
  },
  {
    id: 'ig2',
    url: 'https://www.instagram.com/p/DZ7k9Fnk9RZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '19-hEBU-YNSTCko29O__53qQ8g8Ujf9fz'
  },
  {
    id: 'ig3',
    url: 'https://www.instagram.com/p/DZSWPIBE2qv/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '12XrOsuCX5Z6uqZMVjgqNzn_e0Ep2ZNGv'
  },
  {
    id: 'ig4',
    url: 'https://www.instagram.com/p/DY_JRUuE7E_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1f277-C3jPYUH7tuyVL2sStewaKGelkUE'
  },
  {
    id: 'ig5',
    url: 'https://www.instagram.com/p/DYv9_xJCnGx/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1aHjTGr3kUVzN2cj_4ZlV6dNSWloz7Xdo'
  },
  {
    id: 'ig6',
    url: 'https://www.instagram.com/p/DVv6RzeDMm0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1KpXTdjLvc8Pc_7ekTSye7mFBgp4eUMPv'
  },
  {
    id: 'ig7',
    url: 'https://www.instagram.com/p/DUwxnYgiIpx/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1H9ZrnJGDCcflIuVY1HdRyOew2Fo9iWYf'
  },
  {
    id: 'ig8',
    url: 'https://www.instagram.com/p/DUiaTlijDZ0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    imageSrc: '1p2g6NftjZStoR7t9Jt3ytGzYyUkxA8GO'
  }
];
