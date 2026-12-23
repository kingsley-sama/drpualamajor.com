/**
 * Ignite Minds Foundation palette: a dark hero, a light page, and three
 * accents — coral, amber and teal — taken from the hero's rule and buttons.
 */
export const FDN = {
  /** The hero and other dark surfaces. */
  dark: '#0B0B0C',

  /** Primary accent: actions, links, highlighted words. */
  coral: '#F2654F',
  coralDark: '#D94E38',
  coralSoft: '#FDEAE6',

  /** Secondary accent. */
  amber: '#F2A33C',
  amberSoft: '#FDF1E0',

  /** Third accent. */
  teal: '#3FB389',
  tealBright: '#5BC9A0',
  tealSoft: '#E3F6EE',
  /** Deep green, for text sitting on tealSoft. */
  tealInk: '#246B51',

  /** Page surfaces. */
  page: '#F6F7F8',
  white: '#FFFFFF',

  /** Type. */
  ink: '#22262B',
  inkMuted: '#6B7280',
  onDark: '#FFFFFF',
  onDarkMuted: 'rgba(255,255,255,.76)',

  /** Hairlines. */
  line: 'rgba(34,38,43,.12)',
} as const;

/** Button and link labels: uppercase and letter-spaced, as in the hero. */
export const actionLabel = {
  fontFamily: 'var(--font-sans)',
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: '.08em',
  textTransform: 'uppercase' as const,
};

/** The hero's square action button. */
export const actionButton = {
  ...actionLabel,
  height: 48,
  padding: '0 22px',
  display: 'inline-flex' as const,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  border: 0,
  borderRadius: 2,
  textDecoration: 'none' as const,
  cursor: 'pointer' as const,
  transition: 'filter 140ms',
};

/** The three-bar rule that sits above the hero headline and section titles. */
export const RULE_BARS = [
  { width: 62, colour: FDN.coral },
  { width: 22, colour: FDN.amber },
  { width: 22, colour: FDN.tealBright },
];
