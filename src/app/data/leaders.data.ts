import type { IconName } from '../shared/ui/icon/icon';

/**
 * The leadership roster.
 *
 * One record per person, read by both the homepage section and the profile
 * pages, so nothing about a leader is written down twice. Every block on a
 * profile page is optional: a leader with no quote, no information blocks or no
 * expertise simply does not render those parts, rather than rendering an empty
 * heading.
 *
 * The copy here was supplied by BWG. Adel Eskander and Sarah Hassan follow their
 * profile references word for word.
 */

/** One of the information blocks down the side of a profile page. */
export interface LeaderBlock {
  readonly icon: IconName;
  readonly heading: string;
  readonly body: string;
}

/** One item in a profile's Core Areas of Expertise. */
export interface ExpertiseItem {
  readonly icon: IconName;
  readonly label: string;
}

export interface Leader {
  /** URL segment: /leaders/<slug>. */
  readonly slug: string;
  readonly name: string;
  readonly title: string;
  /** The organisation under the title, where the title alone is not enough. */
  readonly org: string;
  /** Portrait, in `src/assets/images/`. */
  readonly photo: string;
  /**
   * A photo with its own background, shown in a gold frame. Left out for a
   * cut-out on transparency, which stands on the page unframed.
   */
  readonly framed?: boolean;
  readonly width: number;
  readonly height: number;
  /** The mark on the leader's card in the homepage section. */
  readonly cardIcon: IconName;
  /** One line on the card. Kept short so four cards stay the same height. */
  readonly cardSummary: string;
  /** Lines of the pull quote. Empty for a leader who has not given one. */
  readonly quote: readonly string[];
  /** The opening line of the profile, set larger than the body. */
  readonly intro: string;
  readonly bio: readonly string[];
  readonly blocks: readonly LeaderBlock[];
  readonly expertise: readonly ExpertiseItem[];
}

/** Shown in the homepage section, in this order, left to right. */
export const LEADERS: readonly Leader[] = [
  {
    slug: 'adel-eskander',
    name: 'Adel Eskander',
    title: 'Group Marketing Director',
    org: 'BWG (Business World Group)',
    photo: '/assets/images/profile-adel.jpg',
    framed: true,
    width: 520,
    height: 682,
    cardIcon: 'megaphone',
    cardSummary:
      'Driving growth through strategic partnerships, market expansion, and business development excellence',
    quote: ['BWG —', 'Because We Generate Value'],
    intro:
      'Adel Eskander is a seasoned marketing, branding, and business development professional with more than 25 years of experience across strategic marketing, corporate branding, business development, advertising, communications, and commercial growth',
    bio: [
      "As Group Marketing Director at BWG (Business World Group), Adel leads the Group's marketing and brand strategy, driving corporate positioning, business development initiatives, strategic partnerships, and market expansion across BWG's diverse business divisions",
      'Throughout his career, Adel has worked with leading organizations and brands across Egypt and the MENA region, developing integrated ATL, BTL, digital marketing, events, activations, corporate communications, and brand development strategies. His experience combines creative thinking with commercial strategy, enabling organizations to transform strong ideas and brands into measurable business value',
    ],
    // In the order of his profile reference.
    blocks: [
      {
        icon: 'compass',
        heading: 'Strategic Marketing Leadership',
        body: 'Leading marketing and brand strategy, corporate positioning, and business development across multiple sectors and markets',
      },
      {
        icon: 'megaphone',
        heading: 'Branding & Communications',
        body: 'Expertise in brand management, corporate identity, advertising, digital marketing, communications, and integrated marketing strategies',
      },
      {
        icon: 'handshake',
        heading: 'Business Development',
        body: 'Driving strategic partnerships, market expansion, trade & commercial development, and new business growth initiatives',
      },
      {
        icon: 'spark',
        heading: 'Events & Activations',
        body: 'Designing and executing impactful events, experiences, and activation campaigns that build brands and drive engagement',
      },
      {
        icon: 'screen',
        heading: 'Digital Transformation',
        body: 'Leveraging digital platforms, data-driven marketing, and technology solutions to create measurable impact and business value',
      },
      {
        icon: 'bulb',
        heading: 'Innovation & New Business',
        body: 'Developing innovative business platforms and ventures in loyalty, digital commerce, fintech, precious metals, and emerging business models',
      },
    ],
    expertise: [
      { icon: 'compass', label: 'Marketing Strategy' },
      { icon: 'tag', label: 'Brand Management' },
      { icon: 'diamond', label: 'Corporate Identity' },
      { icon: 'briefcase', label: 'Business Development' },
      { icon: 'handshake', label: 'Strategic Partnerships' },
      { icon: 'globe', label: 'Market Expansion' },
      { icon: 'coins', label: 'Trade & Commercial Development' },
      { icon: 'spark', label: 'Events & Activations' },
      { icon: 'screen', label: 'Digital Marketing' },
      { icon: 'growth', label: 'Business Growth & Performance' },
    ],
  },

  {
    slug: 'sarah-hassan',
    name: 'Sarah Hassan',
    title: 'General Manager',
    org: 'BWG',
    photo: '/assets/images/profile-sarah.jpg',
    framed: true,
    width: 480,
    height: 629,
    cardIcon: 'briefcase',
    cardSummary:
      'Leading operations with excellence, ensuring efficiency, collaboration, and sustainable business success',
    quote: ['Driving Excellence', 'Building Brands', 'Creating Value'],
    intro:
      'Sarah Hassan is a seasoned management professional and General Manager at BWG, bringing more than 20 years of experience in management, business operations, international trading, fashion, and brand development',
    bio: [
      'She has held senior management positions with international trading companies and leading fashion and lifestyle brands, where she was responsible for business operations, team leadership, brand management, commercial development, and strategic execution',
      "As General Manager of BWG, Sarah plays a key role in driving operational excellence, managing business activities, developing strategic partnerships, and supporting the growth of BWG's diverse portfolio of brands and business divisions",
    ],
    // In the order of her profile reference.
    blocks: [
      {
        icon: 'briefcase',
        heading: 'Seasoned Management Professional',
        body: 'More than 20 years of experience in management, business operations, international trading, fashion, and brand development',
      },
      {
        icon: 'cap',
        heading: 'Education & Specialized Studies',
        body: 'Academic background from Modern Academy with professional diplomas and specialized studies in Management, Fashion, Skincare, Natural Beauty, and Cosmetics',
      },
      {
        icon: 'users',
        heading: 'Extensive Industry Experience',
        body: 'Held senior management positions with international trading companies and leading fashion and lifestyle brands, managing operations, teams, brands, and commercial development',
      },
      {
        icon: 'growth',
        heading: 'Driving Growth & Excellence',
        body: "At BWG, she leads operational excellence, strategic partnerships, and supports the growth of BWG's diverse portfolio of brands and business divisions",
      },
      {
        icon: 'spark',
        heading: 'Leadership Approach',
        body: 'Combines strategic thinking, commercial awareness, operational discipline, and a strong understanding of brands and consumer markets',
      },
    ],
    expertise: [
      { icon: 'briefcase', label: 'Business Management' },
      { icon: 'gear', label: 'Business Operations' },
      { icon: 'globe', label: 'International Trading' },
      { icon: 'tag', label: 'Fashion & Lifestyle Management' },
      { icon: 'diamond', label: 'Brand Development' },
      { icon: 'handshake', label: 'Strategic Partnerships' },
      { icon: 'users', label: 'Team Leadership & People Development' },
      { icon: 'growth', label: 'Commercial Development' },
      { icon: 'compass', label: 'Consumer Products & Market Insight' },
    ],
  },

  {
    slug: 'dr-ahmed-bayoumy-elgabry',
    name: 'Dr. Ahmed Bayoumy ElGabry',
    title: 'Business Development Director',
    org: 'BWG (Business World Group)',
    photo: '/assets/images/team-ahmed.jpg',
    framed: true,
    width: 296,
    height: 388,
    cardIcon: 'pulse',
    cardSummary:
      'Building strong brands and impactful marketing strategies that connect businesses with markets and create lasting value',
    quote: [],
    intro: 'More than 30 years of multidisciplinary experience',
    bio: [
      'Dr. Ahmed Bayoumy ElGabry is a distinguished executive and strategic professional whose experience spans healthcare, business development, strategic management, corporate communications, marketing, media, and philanthropy',
      'He has held senior leadership positions across Egypt and Saudi Arabia, contributing to organizational development, healthcare management, business growth, strategic partnerships, and leadership',
    ],
    blocks: [
      {
        icon: 'compass',
        heading: 'Distinguished Executive and Strategic Professional',
        body: 'More than 30 years of multidisciplinary experience spanning healthcare, business development, strategic management, corporate communications, marketing, media, and philanthropy',
      },
      {
        icon: 'pulse',
        heading: 'Medical Education & Qualifications',
        body: 'MBBS from Cairo University (1994), the Egyptian Fellowship in Family Medicine, and Membership of the Royal College of General Practitioners',
      },
      {
        icon: 'users',
        heading: 'Senior Leadership Experience',
        body: 'Senior leadership positions across Egypt and Saudi Arabia, contributing to organizational development, healthcare management, business growth, strategic partnerships, and leadership',
      },
      {
        icon: 'book',
        heading: 'Author & Knowledge Creator',
        body: 'An author and knowledge creator who has developed studies, books, and training programs',
      },
      {
        icon: 'handshake',
        heading: 'BWG Leadership Contribution',
        body: 'His extensive expertise contributes to Business World Group (BWG), supporting organizational strategy, business expansion, partnerships, and new investment opportunities',
      },
    ],
    expertise: [
      { icon: 'clock', label: '30+ Years of Experience' },
      { icon: 'pulse', label: 'Healthcare' },
      { icon: 'compass', label: 'Strategy' },
      { icon: 'growth', label: 'Business Development' },
      { icon: 'coins', label: 'Investment' },
      { icon: 'handshake', label: 'Partnerships' },
    ],
  },

  {
    slug: 'eng-saleh-hashaad',
    name: 'Eng. Saleh Hashaad',
    title: 'Chief Technology Officer',
    org: 'BWG Tech',
    photo: '/assets/images/team-saleh.jpg',
    framed: true,
    width: 296,
    height: 388,
    cardIcon: 'chip',
    cardSummary:
      'Innovating and implementing technology solutions that drive digital transformation and business growth',
    quote: ['Driving Technology', 'Enabling Innovation', 'Creating Value'],
    intro: "Leading BWG Tech's technology vision, technology strategy, and digital transformation",
    bio: [
      'Eng. Saleh Hashaad leads the development of innovative technology solutions and scalable, high-performing digital platforms, keeping business and technology aligned behind one long-term technology strategy',
      'His approach combines strong leadership and problem-solving with a focus on innovation, security, agility, and excellence',
    ],
    blocks: [
      {
        icon: 'bulb',
        heading: 'Technology Visionary',
        body: 'Leading technology strategy, digital transformation, and innovation across BWG',
      },
      {
        icon: 'layers',
        heading: 'Innovation & Solutions',
        body: 'Developing scalable, secure, and high-performance technology solutions',
      },
      {
        icon: 'compass',
        heading: 'Strategic Leadership',
        body: 'Building technology ecosystems that combine innovation, business value, scalability, and user experience',
      },
    ],
    expertise: [
      { icon: 'compass', label: 'Technology Strategy & Leadership' },
      { icon: 'layers', label: 'Digital Platforms & Product Development' },
      { icon: 'screen', label: 'Digital Transformation' },
      { icon: 'shield', label: 'Cybersecurity & Data Protection' },
      { icon: 'gear', label: 'Automation & Smart Solutions' },
      { icon: 'growth', label: 'Scalability & Performance Optimization' },
      { icon: 'bulb', label: 'User Experience & Innovation' },
      { icon: 'handshake', label: 'Investment & Strategic Partnerships' },
    ],
  },
];

/**
 * Dr. Basem Hashaad, kept whole.
 *
 * His profile was the entire Our Leaders section until that section became the
 * four-up roster above, and his biography and areas of expertise are real client
 * copy. He keeps his own page at /leaders/dr-basem-hashaad, and is not in
 * LEADERS because the brief asked for exactly four cards and he has the CEO
 * Spotlight on the home page.
 */
export const FEATURED_LEADER: Leader = {
  slug: 'dr-basem-hashaad',
  name: 'Dr. Basem Hashaad',
  title: 'Chief Executive Officer',
  org: 'Business World Group (BWG)',
  photo: '/assets/images/profile-basem.jpg',
  framed: true,
  width: 1024,
  height: 1536,
  cardIcon: 'compass',
  cardSummary:
    'Chief Executive Officer, with more than 25 years in international trade and business development',
  quote: [
    'Transforming strategic opportunities into sustainable growth and building connections that create value across markets',
  ],
  intro:
    'A distinguished international trade and business development executive with more than 25 years of experience in trade policy, compliance, facilitation and strategic development across Egypt, the MENA region and the GCC',
  bio: [
    'Dr. Basem Hashaad is a distinguished international trade and business development executive with more than 25 years of experience in trade policy, trade compliance, trade facilitation, economic analysis, international negotiations, and strategic development across Egypt, the MENA region, and the GCC',
    'As Chief Executive Officer of Business World Group (BWG), Dr. Hashaad brings extensive governmental, institutional, and private-sector experience to the Group, with a strong focus on transforming strategic opportunities into sustainable business growth, developing international partnerships, and creating value across markets',
    "Prior to joining BWG, Dr. Hashaad spent more than 15 years within Egypt's Ministry of Trade and Industry, where he held senior responsibilities within the Foreign Trade Sector. Throughout his tenure, he played a key role in international trade negotiations and trade-policy development, with particular expertise in Rules of Origin and the technical preparation of bilateral and multilateral trade protocols and agreements",
    "His professional experience includes engagement with prominent international and regional organizations and trade institutions, including the World Trade Organization (WTO), World Customs Organization (WCO), European Union (EU), European Free Trade Association (EFTA), Common Market for Eastern and Southern Africa (COMESA), Organisation of Islamic Cooperation's Standing Committee for Economic and Commercial Cooperation (COMCEC), and MERCOSUR",
    'Dr. Hashaad is recognized for his strategic thinking, analytical capabilities, negotiation expertise, and strong stakeholder-management skills. His career has involved working closely with government institutions, international organizations, corporate stakeholders, funding partners, and senior decision-makers, enabling him to navigate complex economic, operational, regulatory, and organizational environments effectively',
    'In addition to his expertise in international trade, he has significant experience in economic research, trade facilitation, institutional development, change management, crisis communication, sustainability, and community development. He is also an accomplished presenter and communicator, with the ability to translate complex economic and trade issues into practical strategic directions',
    "At BWG, Dr. Basem Hashaad leads the Group's strategic vision and growth agenda, leveraging his extensive international trade expertise, institutional relationships, and entrepreneurial mindset to expand BWG's regional and international presence and develop high-value business opportunities and strategic partnerships",
  ],
  blocks: [],
  expertise: [
    { icon: 'globe', label: 'International Trade & Trade Policy' },
    { icon: 'shield', label: 'Trade Compliance' },
    { icon: 'handshake', label: 'Trade Facilitation' },
    { icon: 'growth', label: 'Economic Analysis' },
    { icon: 'users', label: 'International Negotiations' },
    { icon: 'compass', label: 'Strategic Business Development' },
    { icon: 'briefcase', label: 'Stakeholder & Institutional Relations' },
    { icon: 'tag', label: 'Market Development' },
    { icon: 'spark', label: 'Sustainability & Community Development' },
    { icon: 'layers', label: 'Strategic Planning' },
  ],
};

/** Everyone with a profile page. This is what the prerender enumerates. */
export const ALL_LEADERS: readonly Leader[] = [...LEADERS, FEATURED_LEADER];

export const findLeader = (slug: string): Leader | undefined =>
  ALL_LEADERS.find((leader) => leader.slug === slug);

/**
 * The BWG logo, keyed off the white ground the supplied artwork is drawn on.
 *
 * Two files: bwg-logo.png is the artwork in its own navy and gold, for the
 * light theme — the default. Its navy wordmark would vanish on the dark theme,
 * so the stylesheets swap in bwg-logo-dark.png there: the same file with only
 * that wordmark lifted to ivory. The gold mark is identical in both.
 */
export const BWG_LOCKUP = {
  src: '/assets/bwg-logo.png',
  width: 815,
  height: 889,
  alt: 'BWG — Business World Group',
} as const;
