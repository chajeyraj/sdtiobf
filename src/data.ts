import { Service, PortfolioItem, AlbumCover, TeamMember, BehindSceneItem, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Wedding Photography',
    description: 'Bespoke fine-art wedding coverage, capturing raw emotions, micro-expressions, and royal scale celebrations with dual-shooter precision.',
    iconName: 'Camera',
    category: 'photography',
  },
  {
    id: '2',
    title: 'Wedding Cinematography',
    description: 'Ultra-high-definition cinematic feature films and highlights reels with professional color grading, sound design, and custom scoring.',
    iconName: 'Video',
    category: 'production',
  },
  {
    id: '3',
    title: 'Pre-Wedding Shoots',
    description: 'Immersive storytelling sessions in exotic destinations or stylized studio backdrops, customized to reflect your personal love story.',
    iconName: 'Heart',
    category: 'photography',
  },
  {
    id: '4',
    title: 'Birthday Events',
    description: 'Vibrant, high-energy coverage of milestone birthday celebrations, focusing on the candid moments, interactions, and details.',
    iconName: 'Sparkles',
    category: 'photography',
  },
  {
    id: '5',
    title: 'Drone Photography',
    description: 'Breathtaking 4K aerial shots and sweeping cinematic reveals that add a grand, majestic perspective to your events and films.',
    iconName: 'Wind',
    category: 'photography',
  },
  {
    id: '6',
    title: 'Album Design',
    description: 'Individually crafted, premium leather-bound flush-mount albums, layout-designed by visual artists to preserve your legacy forever.',
    iconName: 'BookOpen',
    category: 'design',
  },
  {
    id: '7',
    title: 'Video Editing',
    description: 'State-of-the-art post-production including precise pacing, multi-cam syncing, advanced visual effects, and professional soundscapes.',
    iconName: 'Sliders',
    category: 'production',
  },
  {
    id: '8',
    title: 'Commercial Photography',
    description: 'High-end advertising, product, and culinary visual assets optimized for billboards, magazine spreads, and digital campaigns.',
    iconName: 'Briefcase',
    category: 'photography',
  },
  {
    id: '9',
    title: 'Branding',
    description: 'Comprehensive corporate visual guidelines, logo design, style guides, and photographic assets that express authentic brand identities.',
    iconName: 'Layers',
    category: 'design',
  },
  {
    id: '10',
    title: 'Graphic Design',
    description: 'Sophisticated event stationery, digital invitations, social media collaterals, and high-fidelity promotional graphic layouts.',
    iconName: 'Palette',
    category: 'design',
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Royal South Indian Union',
    category: 'wedding',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    client: 'Srinivas & Meenakshi',
    year: '2026',
  },
  {
    id: 'p2',
    title: 'Neo-Tokyo Neon Shoot',
    category: 'portrait',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    client: 'Rei Tanaka',
    year: '2025',
  },
  {
    id: 'p3',
    title: 'Metropolitan Fashion Gala',
    category: 'fashion',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    client: 'Vogue & Co.',
    year: '2026',
  },
  {
    id: 'p4',
    title: 'Aegean Sea Coastline',
    category: 'drone',
    imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800',
    client: 'Aegean Tourism',
    year: '2025',
  },
  {
    id: 'p5',
    title: 'Architectural Monoliths',
    category: 'commercial',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    client: 'H&M Architecture',
    year: '2026',
  },
  {
    id: 'p6',
    title: 'Symphony of Lights Festival',
    category: 'events',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    client: 'Prism Event Corp',
    year: '2026',
  }
];

export const ALBUMS: AlbumCover[] = [
  {
    id: 'a1',
    title: 'The Florence Vows',
    category: 'wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 40,
  },
  {
    id: 'a2',
    title: 'Ethereal Lakeside Romance',
    category: 'couple',
    imageUrl: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=800',
    year: '2025',
    totalPages: 30,
  },
  {
    id: 'a3',
    title: 'Metropolitan Fashion Gala',
    category: 'fashion',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 24,
  },
  {
    id: 'a4',
    title: 'Aegean Coastline Sunset',
    category: 'outdoor',
    imageUrl: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&q=80&w=800',
    year: '2025',
    totalPages: 20,
  },
  {
    id: 'a5',
    title: 'Vibrant Coastal Vows',
    category: 'wedding',
    imageUrl: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 50,
  },
  {
    id: 'a6',
    title: 'Symphony of Lights',
    category: 'couple',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 36,
  },
  {
    id: 'a7',
    title: 'Alpine Mountain Wilderness',
    category: 'outdoor',
    imageUrl: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=800',
    year: '2025',
    totalPages: 28,
  },
  {
    id: 'a8',
    title: 'Neo-Tokyo Neon Shoot',
    category: 'fashion',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    year: '2025',
    totalPages: 18,
  },
  {
    id: 'a9',
    title: 'The Royal South Indian Union',
    category: 'wedding',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 48,
  },
  {
    id: 'a10',
    title: 'Aegean Sea Coastline',
    category: 'outdoor',
    imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800',
    year: '2025',
    totalPages: 32,
  },
  {
    id: 'a11',
    title: 'Architectural Monoliths',
    category: 'outdoor',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    year: '2026',
    totalPages: 24,
  }
];

export const BEHIND_SCENES: BehindSceneItem[] = [
  {
    id: 'b1',
    title: 'High-Speed Stabilization',
    description: 'Using carbon-fiber carbon-ring gimbals and mechanical stabilizers to secure raw, blur-free captures during intense tracking motions.',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    category: 'camera',
  },
  {
    id: 'b2',
    title: 'State-of-the-Art Suites',
    description: 'Equipped with color-calibrated dual Pro-Art displays and server-linked SSD arrays to handle native 8K ProRes sequences seamlessly.',
    imageUrl: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?auto=format&fit=crop&q=80&w=800',
    category: 'editing',
  },
  {
    id: 'b3',
    title: 'Precision Flight Mapping',
    description: 'Pre-programming cinematic flight paths and orbital trajectories on custom multi-rotors to safely film in dynamic microclimates.',
    imageUrl: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=800',
    category: 'drone',
  },
  {
    id: 'b4',
    title: 'Cyc-Wall & Light Grids',
    description: 'A 2,500 sq. ft. soundproof stage featuring active smart LED ceiling fixtures to paint environments with perfect spectral color.',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800',
    category: 'studio',
  },
  {
    id: 'b5',
    title: 'The Brainstorm Sanctum',
    description: 'Our collaborative workspace where visual directors, design leads, and editorial layout artists critique each other’s drafts.',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    category: 'team',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexandra & Marcus',
    role: 'Luxury Destination Wedding',
    rating: 5,
    content: 'AURA did not just photograph our wedding; they built an artistic masterpiece. Every time we open our leather-bound custom album, we are transported back to Lake Como. The drone shots are jaw-dropping!',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 't2',
    name: 'Christopher Vance',
    role: 'Creative Director, Zenith Wear',
    rating: 5,
    content: 'We hired AURA for our Autumn campaign. Their attention to lighting, model placement, and the futuristic cybernetic overlays was spectacular. The final editorial look perfectly captured our premium brand identity.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 't3',
    name: 'Eleanor Sterling',
    role: 'Vogue & Style Contributor',
    rating: 5,
    content: 'The level of professionalism of the team is unmatched. From pre-planning with storyboard layouts to the incredible video editing pacing, they understand visual storytelling like no other modern studio.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Soren Vance',
    position: 'Founder & Principal Photographer',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    socials: {
      instagram: '#',
      twitter: '#',
      linkedin: '#',
    }
  },
  {
    id: 'tm2',
    name: 'Helena Rostov',
    position: 'Lead Cinematographer & Director',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    socials: {
      instagram: '#',
      linkedin: '#',
    }
  },
  {
    id: 'tm3',
    name: 'Zephyr Black',
    position: 'Chief Drone Aviator & VFX Artist',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    socials: {
      instagram: '#',
      twitter: '#',
    }
  },
  {
    id: 'tm4',
    name: 'Nadia El-Amin',
    position: 'Art Director & Album Designer',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    socials: {
      instagram: '#',
      linkedin: '#',
    }
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'How far in advance do we need to reserve our event date?',
    answer: 'Due to our highly curated and bespoke approach, we limit ourselves to a select number of premium projects per quarter. We highly recommend booking 8 to 12 months in advance for major wedding celebrations, and 2 to 4 months for commercial and editorial studio portraits.',
  },
  {
    id: 'f2',
    question: 'Do you cover destination weddings or international campaigns?',
    answer: 'Absolutely. AURA is a global creative studio. Our core team travels worldwide, fully equipped with active flight permissions and international carnets to transport premium cameras and heavy-duty drone machinery safely across borders.',
  },
  {
    id: 'f3',
    question: 'How long does the final film post-production process take?',
    answer: 'Quality cannot be rushed. Our intensive editorial workflow—including synchronized audio multi-mixes, precision color-grading, and personalized scoring—takes approximately 8 to 12 weeks for full-length cinematic feature films, and 4 weeks for short teaser trailers.',
  },
  {
    id: 'f4',
    question: 'What premium papers or cover options are available for the custom albums?',
    answer: 'We offer an array of ultra-premium textures, including Italian grain leathers, vegan matte buckrams, brushed metals, and acrylic plexiglass cover plates. Pages are printed on high-density archival photo papers with flush-mount lay-flat page hinges to guarantee structural longevity.',
  },
  {
    id: 'f5',
    question: 'Is aerial/drone coverage included in all cinematography packages?',
    answer: 'Yes, drone photography and 4K aerial reveals are included in all of our signature wedding and commercial productions, subject to local drone flight regulations and weather-permitting conditions.',
  }
];
