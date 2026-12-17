import { CategoryInfo } from '../types';
import communityCultureIcon from '../assets/images/community_culture_icon_1786349597100.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'science_tech',
    name: 'Science & Technology',
    icon: 'Atom',
    description: 'Space startups, quantum computing, AI, physics, semiconductors, biology & inventions.',
    color: 'from-blue-600 to-indigo-700',
    subcategories: [
      'Physics',
      'Chemistry',
      'Biology & Neuroscience',
      'Mathematics',
      'Astronomy & Space Startups',
      'Computer Science & AI',
      'Semiconductors & Electronics',
      'Robotics & Automation',
      'Renewable & Nuclear Energy',
      'Biotechnology',
      'Tech Companies & Unicorns',
      'Major Inventions & Discoveries'
    ]
  },
  {
    id: 'economics_business',
    name: 'Economics & Business',
    icon: 'TrendingUp',
    description: 'Macroeconomics, stock markets, venture capital, central banks, startups & economic history.',
    color: 'from-emerald-600 to-teal-700',
    subcategories: [
      'Micro & Macroeconomics',
      'Central Banks & Monetary Policy',
      'Stock Markets & Finance',
      'Startups & Venture Capital',
      'World Economies & Trade',
      'Economic Thinkers & Nobel Laureates',
      'Financial Crises',
      'Business Leaders & Global Companies',
      'Currencies & Banking'
    ]
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: 'Globe',
    description: 'Countries, capitals, flags, physical landscapes, oceans & specialized Nepal geography.',
    color: 'from-cyan-600 to-blue-700',
    subcategories: [
      'Countries & Capitals',
      'Flags & Borders',
      'Physical Geography & Natural Wonders',
      'Rivers, Lakes & Oceans',
      'Mountains & Peaks',
      'Nepal Geography & Himalaya',
      'Human & Political Geography',
      'Maps & Regional Geopolitics'
    ]
  },
  {
    id: 'history',
    name: 'History',
    icon: 'Landmark',
    description: 'Ancient civilizations, world revolutions, global conflicts, empires & Nepalese history.',
    color: 'from-amber-600 to-orange-700',
    subcategories: [
      'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
      'World History: Medieval, Islamic Golden Age & Silk Road',
      'World History: Renaissance, Enlightenment & Age of Revolutions',
      'World History: World Wars (WWI & WWII), Cold War & Modern Global Eras',
      'Ancient & Medieval South Asia (Indus, Maurya, Gupta, Delhi Sultanate, Mughals)',
      'History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)',
      'History of Nepal: Medieval Malla Era & Principalities (Baise/Chaubise)',
      'History of Nepal: Shah Dynasty & Unification Campaign',
      'History of Nepal: Rana Regime & Historic Parvas',
      'History of Nepal: Democratic Movements & Constitutions',
      'Global Treaties, Revolutions, Empires & Historical Luminaries'
    ]
  },
  {
    id: 'arts_culture',
    name: 'Arts & Culture',
    icon: 'Palette',
    image: communityCultureIcon,
    description: 'Visual arts, world literature, classical music, cinema (Hollywood, Bollywood, Nepali, Asian).',
    color: 'from-rose-600 to-pink-700',
    subcategories: [
      'Visual Arts & Architecture',
      'World Literature & Poetry',
      'Classical & World Music',
      'Film: Hollywood & Oscars',
      'Film: Bollywood & South Asian',
      'Film: Nepalese Cinema & Directors',
      'Film: European, Korean & Japanese Cinema',
      'World Traditions & UNESCO Heritage'
    ]
  },
  {
    id: 'additional_gk',
    name: 'Additional Knowledge',
    icon: 'Compass',
    description: 'International relations, philosophy, sports, climate science, world records & cross-cutting topics.',
    color: 'from-violet-600 to-purple-700',
    subcategories: [
      'Politics & International Relations',
      'Environment & Climate Change',
      'Philosophy & Thinkers',
      'Psychology & Human Mind',
      'Sports & World Records',
      'Nepal Cross-Cutting Knowledge',
      'General World Knowledge'
    ]
  }
];
