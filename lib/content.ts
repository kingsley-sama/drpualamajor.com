export const A = '/assets/';

export const STOCK_SPEAKER = 'https://videos.pexels.com/video-files/7220082/7220082-uhd_2560_1440_25fps.mp4';

/**
 * Hero footage on Cloudflare R2.
 *
 * Each clip exists in three cuts — portrait 1080x1920, tablet 1440x1080 and
 * landscape 1920x1080 — so a phone is never sent a 16:9 frame to crop away.
 * Each cut ships as VP9 WebM and H.264 MP4; the WebM is listed first because
 * it is roughly half the bytes, and the MP4 is what Safari takes.
 *
 * The source files are HEVC .mov, which Firefox cannot play at all, so these
 * are transcoded rather than the originals. Masters live in media/hero/,
 * outside git.
 */
export const MEDIA_BASE = 'https://pub-dfc9eb1ee657415ba68be222630def9a.r2.dev/hero';

export type HeroCut = 'portrait' | 'tablet' | 'landscape';

/** Every cut of a clip, widest-first within each container. */
export const HERO_CLIPS = {
  church: { portrait: 'church-portrait', tablet: 'church-tablet', landscape: 'church-landscape' },
  leadership: { portrait: 'leadership-mobile', tablet: 'leadership-tablet', landscape: 'leadership-landscape' },
} as const satisfies Record<string, Record<HeroCut, string>>;

export type HeroClip = keyof typeof HERO_CLIPS;

/**
 * The still a hero shows before its first video frame decodes, and the image
 * reduced-motion and data-saving visitors get instead of the clip.
 *
 * It is frame 0 of the matching cut, so the still and the footage are the same
 * picture — nothing shifts when playback starts.
 */
export function heroPoster(clip: HeroClip, cut: HeroCut) {
  return `${MEDIA_BASE}/posters/${clip}-${cut}.jpg`;
}

/**
 * Stills from the church shoot, cropped to 16:9 for the video tiles.
 *
 * The originals are phone HEIC, which no browser decodes, and portrait, which
 * a 16:9 tile keeps less than half of — so each was cropped on its own subject
 * rather than down the middle.
 */
const MINISTRY = `${MEDIA_BASE.replace('/hero', '')}/photos/ministry`;

/**
 * The portraits behind the three "ways to grow together" cards on the home
 * page, cropped to the card's own 5:7 rather than left to crop themselves.
 *
 * The ministry card had been showing a boardroom meeting with a US flag in
 * it, which said nothing about ministry; the coaching card had a casual
 * portrait where the studio shoot had a far better one.
 */
/**
 * Images that used to be fetched from the old WordPress site.
 *
 * Serving them from there cost a third DNS, TCP and TLS handshake on every
 * page — about 270ms before a byte arrived — on an origin this project does
 * not control and that disappears whenever that site does.
 */
/**
 * Article images, cut to ArticleCard's own 3:2.
 *
 * Two of the four articles had no image at all, and a leadership piece was
 * borrowing the foundation's classroom photograph.
 */
const INSIGHTS_IMG = `${MEDIA_BASE.replace('/hero', '')}/photos/insights`;

export const INSIGHT_IMAGE = {
  /** Looking up, warm light — clarity after a season of change. */
  transition: `${INSIGHTS_IMG}/insight-transition.webp`,
  /** Scripture on the screen behind him. */
  faith: `${INSIGHTS_IMG}/insight-faith.webp`,
  /** Studio profile, considered rather than performing. */
  beliefs: `${INSIGHTS_IMG}/insight-beliefs.webp`,
} as const;

const PARTNERS = `${MEDIA_BASE.replace('/hero', '')}/photos/partners`;
const FOUNDATION_IMG = `${MEDIA_BASE.replace('/hero', '')}/photos/foundation`;

export const HOME_CARD = {
  ministry: `${MEDIA_BASE.replace('/hero', '')}/photos/cards/home-card-ministry.jpg`,
  coaching: `${MEDIA_BASE.replace('/hero', '')}/photos/cards/home-card-coaching-seated.jpg`,
} as const;

export const MINISTRY_STILL = {
  /** Mid-sermon, arm out over the congregation. */
  pointing: `${MINISTRY}/ministry-pointing.jpg`,
  /** At the pulpit, the crest and flags behind him. */
  pulpit: `${MINISTRY}/ministry-pulpit.jpg`,
  /** Head bowed, hand raised in prayer. */
  prayer: `${MINISTRY}/ministry-prayer.jpg`,
  /** Chin lifted, mid-line. */
  uplifted: `${MINISTRY}/ministry-uplifted.jpg`,
  /** Looking up, warm light. */
  lookingUp: `${MINISTRY}/ministry-looking-up.jpg`,
  /** Profile, speaking into the mic. */
  profileMic: `${MINISTRY}/ministry-profile-mic.jpg`,
  /** Reading from the open Bible. */
  bible: `${MINISTRY}/ministry-bible.jpg`,
  /** Scripture on the screen behind him. */
  scripture: `${MINISTRY}/ministry-scripture.jpg`,
  /** Head bowed over the lectern. */
  bowed: `${MINISTRY}/ministry-bowed.jpg`,
  /** Close, holding the mic. */
  mic: `${MINISTRY}/ministry-mic.jpg`,
  /** Mid-sentence, smiling. */
  speaking: `${MINISTRY}/ministry-speaking.jpg`,
  /** Profile, gesturing. */
  profile: `${MINISTRY}/ministry-profile.jpg`,
  /**
   * Not from the church shoot: at a lectern with a mic, and mid-conversation
   * round a table. The keynote and interview tiles sit next to each other, and
   * two near-identical chin-up portraits from the same shoot read as one photo.
   */
  keynotePodium: `${MINISTRY}/video-keynote-podium.jpg`,
  interviewTable: `${MINISTRY}/video-interview-table.jpg`,
} as const;

/** The two encodings of one cut, in the order a browser should prefer them. */
export function heroSources(clip: HeroClip, cut: HeroCut) {
  const stem = `${MEDIA_BASE}/${HERO_CLIPS[clip][cut]}`;
  return [
    { src: `${stem}.webm`, type: 'video/webm' },
    { src: `${stem}.mp4`, type: 'video/mp4' },
  ];
}

export const R = {
  logoNavy: A + 'logo-navy.webp',
  logoWhite: A + 'logo-white.webp',
  photoBusy: A + 'photos/blog-busy-to-purposeful.webp',
  photoClass: A + 'photos/foundation-classroom.webp',
  pFache: A + 'partners/fache.webp',
  pBlackMen: A + 'partners/partner-images-1.webp',
  pDelphi: A + 'partners/partner-group-152.png',
  p179479: A + 'partners/partner-179479.webp',
  drPaul: A + 'photos/dr-paul-portrait.webp',
  /** Standing portrait, 896x1188 — used in the home page's about block. */
  drPaulStanding: A + 'photos/dr-paul-standing.webp',
  /** 2.3:1 banner — made for wide hero bands. */
  aboutBanner: A + 'photos/about-banner.webp',
  /** Office portrait, 1.73:1. */
  drPaulOffice: A + 'photos/dr-paul-office.webp',
  /** Relaxed standing portrait, 2:3. */
  drPaulRelaxed: A + 'photos/dr-paul-relaxed.webp',
  /** Formal portrait, arms folded, 2:3. */
  drPaulFormal: A + 'photos/dr-paul-formal.webp',
  /** Preaching, wide — the ministry hero. */
  ministryPreaching: A + 'photos/ministry-preaching.webp',
  /** Speaking to a room, portrait. */
  ministryRoom: A + 'photos/ministry-room.webp',
  /** On stage with a mic, portrait. */
  ministryStage: A + 'photos/ministry-stage.webp',
};

export const EMAIL = 'info.pcamajor@gmail.com';
export const FOUNDATION_EMAIL = 'info@ignitemindsfoundation.org';

export type Article = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image?: string;
};

export const ARTICLES: Article[] = [
  {
    id: 'busy',
    category: 'Leadership',
    title: 'Three mindset shifts to move from busy to purposeful',
    excerpt:
      'Being busy is not the same as being effective. These three mindset shifts will help you move from reactionary living to intentional, purpose-driven leadership.',
    date: 'Dec 2025',
    readTime: '5 min read',
    image: R.photoBusy,
  },
  {
    id: 'transition',
    category: 'Purpose',
    image: INSIGHT_IMAGE.transition,
    title: 'Finding clarity in seasons of transition',
    excerpt:
      'Transitions can feel like standing between two doors — one closing, the other not yet open. Clarity doesn’t always come instantly, but there is a wise way to walk through it.',
    date: 'Nov 2025',
    readTime: '6 min read',
  },
  {
    id: 'faith',
    category: 'Faith',
    image: INSIGHT_IMAGE.faith,
    title: 'Bringing your faith into the workplace without compromise',
    excerpt:
      'You don’t have to choose between being effective at work and faithful to your convictions. The real challenge is learning how to integrate both.',
    date: 'Oct 2025',
    readTime: '4 min read',
  },
  {
    id: 'beliefs',
    category: 'Leadership',
    title: 'Breaking limiting beliefs as a young leader',
    excerpt:
      'In my work with young adults and emerging leaders, I’ve learned that the greatest barriers are rarely external. They are the quiet, constant thoughts we never question.',
    date: 'Sep 2025',
    readTime: '5 min read',
    image: INSIGHT_IMAGE.beliefs,
  },
];

export type Video = {
  id: string;
  title: string;
  category: string;
  image?: string;
  placeholder?: string;
  summary: string;
  youtubeId?: string;
};

export const VIDEOS: Video[] = [
  {
    id: 'reel',
    title: 'Showreel: on stage, in the boardroom, in the classroom',
    category: 'Keynotes',
    image: MINISTRY_STILL.pointing,
    summary: 'Highlights from Dr. Amajor’s keynotes, panels and leadership roundtables.',
  },
  {
    id: 'limits',
    title: 'Breaking limitations as an emerging leader',
    category: 'Keynotes',
    image: MINISTRY_STILL.keynotePodium,
    placeholder: 'Keynote still',
    summary: 'On the quiet beliefs that keep capable people small — and how to replace them.',
  },
  {
    id: 'ignite',
    title: 'Inside an Ignite Minds classroom',
    category: 'Foundation',
    image: R.photoClass,
    summary: 'How the foundation equips young Nigerians with knowledge, mentorship and opportunity.',
  },
  {
    id: 'busy',
    title: 'From busy to purposeful',
    category: 'Interviews',
    image: MINISTRY_STILL.interviewTable,
    placeholder: 'Interview still',
    summary: 'A conversation on intentional, purpose-driven leadership.',
  },
  {
    id: 'faith',
    title: 'Faith at work, without compromise',
    category: 'Ministry',
    image: MINISTRY_STILL.prayer,
    placeholder: 'Sermon still',
    summary: 'Integrating conviction and excellence in professional life.',
  },
  {
    id: 'equity',
    title: 'Leading for health equity',
    category: 'Panels',
    image: MINISTRY_STILL.profileMic,
    placeholder: 'Panel still',
    summary: 'Executive strategy for healthcare organizations that serve every community.',
  },
  {
    id: 'clarity',
    title: 'Finding clarity in seasons of transition',
    category: 'Ministry',
    image: MINISTRY_STILL.pulpit,
    placeholder: 'Sermon still',
    summary: 'Walking wisely between one door closing and the next opening.',
  },
];

export const MEDIA_CATEGORIES = ['Keynotes', 'Interviews', 'Panels', 'Ministry', 'Foundation'];
export const INSIGHT_CATEGORIES = ['Leadership', 'Purpose', 'Faith'];
export const ENQUIRIES = ['Speaking', 'Coaching', 'Foundation', 'Media', 'Other'];

/**
 * `k` is the square root of each mark's aspect ratio. The cell caps its width at
 * band-height x k, which gives every logo roughly equal optical area — a wide
 * wordmark gets more width and less height, a round seal the reverse.
 */
export const TRUSTED_LOGOS = [
  { src: `${PARTNERS}/partner-1.webp`, alt: 'Partner organization', k: 1.47 },
  {
    src: `${PARTNERS}/partner-2.webp`,
    alt: 'Partner organization',
    k: 1.03,
  },
  {
    src: `${PARTNERS}/partner-rutgers.webp`,
    alt: 'Rutgers Business School Executive Education',
    k: 1.5,
  },
  { src: R.pBlackMen, alt: '100 Black Men, Inc.', k: 1.0 },
  { src: R.pFache, alt: 'American College of Healthcare Executives', k: 1.49 },
  {
    src: `${PARTNERS}/partner-3.webp`,
    alt: 'Partner organization',
    k: 1.0,
  },
  { src: `${PARTNERS}/partner-4.svg`, alt: 'Partner organization', k: 2.72 },
  { src: R.pDelphi, alt: 'Delphi Education Hub', k: 3.06 },
  { src: R.p179479, alt: 'Partner organization', k: 2.04 },
];

export const FOUNDATION_PHOTOS = {
  group: `${FOUNDATION_IMG}/foundation-group.webp`,
  classroom: `${FOUNDATION_IMG}/foundation-classroom-wide.webp`,
  outdoors: `${FOUNDATION_IMG}/foundation-outdoors.webp`,
  mentorship: `${FOUNDATION_IMG}/foundation-mentorship.webp`,
  outreach: `${FOUNDATION_IMG}/foundation-outreach.webp`,
  scholarship: `${FOUNDATION_IMG}/foundation-scholarship.webp`,
  who: `${FOUNDATION_IMG}/foundation-who.webp`,
};

export const ROLES = [
  {
    n: '01',
    title: 'Healthcare leadership',
    body: 'Physician and Fellow of the American College of Healthcare Executives, advising on strategy and health equity.',
  },
  {
    n: '02',
    title: 'Mentorship & coaching',
    body: 'Coaching young adults and emerging leaders across the United States and Nigeria to clarify direction and act with confidence.',
  },
  {
    n: '03',
    title: 'Faith & ministry',
    body: 'Youth minister and faith-centered teacher, helping people integrate conviction with excellence at work.',
  },
  {
    n: '04',
    title: 'Philanthropy',
    body: 'Founder of Ignite Minds Foundation, investing in the education and socio-economic growth of Nigerian youth.',
  },
];

export const TOPICS = [
  { n: '01', title: 'Breaking limitations', body: 'Confronting the quiet, constant beliefs that keep emerging leaders small.' },
  { n: '02', title: 'From busy to purposeful', body: 'Mindset shifts for intentional, purpose-driven leadership.' },
  { n: '03', title: 'Faith at work, without compromise', body: 'Integrating conviction and excellence in professional life.' },
  { n: '04', title: 'Leading for health equity', body: 'Executive strategy for healthcare organizations that serve every community.' },
];

export const BOOKING_STEPS = [
  { n: 1, title: 'Submit your request', body: 'Takes about two minutes.' },
  { n: 2, title: 'Discovery call', body: 'We align on audience, goals and message.' },
  { n: 3, title: 'Confirmation', body: 'Agreement, travel and tech details.' },
];

export const BOOKING_FORMATS = ['Keynote', 'Workshop', 'Panel / fireside', 'Church / ministry', 'Commencement'];
export const AUDIENCE_SIZES = ['Under 50', '50–200', '200–1,000', '1,000+'];
export const MODE_OPTIONS = [
  { value: 'person', label: 'In person', description: 'U.S., Nigeria or international' },
  { value: 'virtual', label: 'Virtual', description: 'Zoom, Teams, livestream' },
];

export const SPEAKING_FAQ = [
  {
    question: 'Does Dr. Amajor travel for events?',
    answer:
      'Yes — across the United States, Nigeria and internationally. Virtual keynotes and workshops are also available.',
  },
  {
    question: 'How far in advance should we book?',
    answer:
      'We recommend 8–12 weeks for in-person events; shorter timelines are sometimes possible for virtual sessions.',
  },
  {
    question: 'Can the message be tailored to our audience?',
    answer: 'Every engagement begins with a discovery call so the message fits your audience, theme and goals.',
  },
  {
    question: 'Do you speak at faith-based events?',
    answer: 'Yes. Dr. Amajor regularly ministers at churches, youth conferences and faith-centered gatherings.',
  },
];

export const COACH_PILLARS = [
  { n: '01', icon: 'sparkles', title: 'Clarity', body: 'Defining your calling, values and direction — in career, leadership and faith.' },
  {
    n: '02',
    icon: 'arrow-up-right',
    title: 'Courage',
    body: 'Naming the fears and limiting beliefs that hold you back, and replacing them with conviction.',
  },
  { n: '03', icon: 'check', title: 'Discipline', body: 'Building the habits, systems and accountability that turn plans into progress.' },
];

export const COACH_STAGES = ['Student', 'Early career', 'Mid-career professional', 'Executive / founder', 'Ministry leader'];
export const FOCUS_TAGS = [
  'Clarity on my calling',
  'Career direction',
  'Leadership',
  'Overcoming fear',
  'Faith & work',
  'Habits & discipline',
];
export const COACH_MODES = [
  { value: 'virtual', label: 'Virtual' },
  { value: 'person', label: 'In person' },
];

export const CONTACT_LINES = [
  { icon: 'mail', label: 'General & speaking', value: EMAIL, href: 'mailto:' + EMAIL },
  { icon: 'heart-handshake', label: 'Ignite Minds Foundation', value: FOUNDATION_EMAIL, href: 'mailto:' + FOUNDATION_EMAIL },
  { icon: 'linkedin', label: 'Connect', value: 'LinkedIn', href: '#' },
];

export const CONTACT_PLACEHOLDERS: Record<string, string> = {
  Speaking: 'Event name, date, location and audience…',
  Coaching: 'Where are you today, and where do you want to be?',
  Foundation: 'How would you like to partner or support?',
  Media: 'Publication or show, topic and deadline…',
  Other: 'How can we help?',
};

export const HOME_QUOTES = [
  '“Consider this your invitation to journey with me — to grow, to lead, and to make a lasting difference in the lives of others.”',
  '“The greatest barriers are rarely external.”',
  '“Clarity doesn’t always come instantly — but it always comes to those who keep walking.”',
  '“When young people are empowered with education and opportunity, they become the architects of a better future.”',
];

export const SOCIALS = [
  { icon: 'linkedin', label: 'LinkedIn', href: '#' },
  { icon: 'instagram', label: 'Instagram', href: '#' },
  { icon: 'youtube', label: 'YouTube', href: '#' },
  { icon: 'facebook', label: 'Facebook', href: '#' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Media', href: '/media' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Work with Dr. Amajor',
    links: [
      { label: 'Speaking enquiries', href: '/speaking' },
      { label: 'Request coaching', href: '/coaching' },
      { label: 'Ignite Minds Foundation', href: '/foundation' },
    ],
  },
];

export const NAV_DRAWER_LINKS = [
  { label: 'Home', href: '/', desc: 'Back to the start' },
  { label: 'Ministry', href: '/media', desc: 'Sermons, conversations and talks' },
  { label: 'About', href: '/about', desc: 'Story, credentials and recognition' },
  { label: 'Ignite Minds Foundation', href: '/foundation', desc: 'Donate or partner with us' },
  { label: 'Contact', href: '/contact', desc: 'Media, partnerships and questions' },
];

/** Drawer links for the foundation page — its own sections, not the main site's. */
export const FOUNDATION_DRAWER_LINKS = [
  { label: 'Who we are', href: '/foundation#fdn-who', desc: 'From aspiration to achievement' },
  { label: 'What we do', href: '/foundation#fdn-approach', desc: 'The four steps of our work' },
  { label: 'Our projects', href: '/foundation#fdn-focus', desc: 'Education, empowerment, careers' },
  { label: 'Mission & vision', href: '/foundation#fdn-mission', desc: 'Why the foundation exists' },
  { label: 'Our moments', href: '/foundation#fdn-moments', desc: 'Photographs from the programmes' },
  { label: 'Get involved', href: '/foundation#fdn-involved', desc: 'Donate or partner with us' },
  { label: 'Dr. Paul Amajor', href: '/', desc: 'Back to the main site' },
];

export const SECTION_TABS: Record<string, [string, string][]> = {
  about: [
    ['about-story', 'My story'],
    ['about-roles', 'What I do'],
    ['about-award', 'Recognition'],
    ['about-foundation', 'Foundation'],
    ['about-affiliations', 'Affiliations'],
  ],
  speaking: [
    ['speak-overview', 'Overview'],
    ['speak-topics', 'Signature topics'],
    ['booking', 'Invite Dr. Amajor'],
    ['speak-faq', 'FAQ'],
  ],
  coaching: [
    ['coach-areas', 'Focus areas'],
    ['coach-who', 'Who it’s for'],
    ['coach-request', 'Request a session'],
  ],
  foundation: [
    ['fdn-stats', 'Our impact'],
    ['fdn-who', 'Who we are'],
    ['fdn-mission', 'Mission & vision'],
    ['fdn-approach', 'Our approach'],
    ['fdn-involved', 'Get involved'],
  ],
};
