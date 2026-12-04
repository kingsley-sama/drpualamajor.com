/* @ds-bundle: {"format":4,"namespace":"DrPaulAmajorDesignSystem_711dea","components":[{"name":"Accordion","sourcePath":"components/content/Accordion.jsx"},{"name":"ArticleCard","sourcePath":"components/content/ArticleCard.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"LogoStrip","sourcePath":"components/content/LogoStrip.jsx"},{"name":"Photo","sourcePath":"components/content/Photo.jsx"},{"name":"PillarCard","sourcePath":"components/content/PillarCard.jsx"},{"name":"Quote","sourcePath":"components/content/Quote.jsx"},{"name":"SectionHeader","sourcePath":"components/content/SectionHeader.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"ICONS","sourcePath":"components/core/icon-data.js"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/content/Accordion.jsx":"66c95a8f7f3d","components/content/ArticleCard.jsx":"a14173e8fe7c","components/content/Card.jsx":"070c2b68edc7","components/content/LogoStrip.jsx":"a0142e6ac129","components/content/Photo.jsx":"62983626cf1c","components/content/PillarCard.jsx":"1534128b642d","components/content/Quote.jsx":"0b209e3a9e63","components/content/SectionHeader.jsx":"54f7102ecf01","components/content/ServiceCard.jsx":"b409cdcff79b","components/content/StatBlock.jsx":"bcef3f31bed9","components/core/Badge.jsx":"749e953b27e2","components/core/Button.jsx":"436191037f3c","components/core/Eyebrow.jsx":"fa6150df00e6","components/core/Icon.jsx":"14b7ecdb3e9a","components/core/IconButton.jsx":"0428c73a4089","components/core/Tag.jsx":"499b91278c8c","components/core/TextLink.jsx":"eb0ffc6d4ede","components/core/icon-data.js":"c9bb8bfc1cb6","components/feedback/Dialog.jsx":"3b3575b0747c","components/feedback/Toast.jsx":"a7285094385e","components/feedback/Tooltip.jsx":"23f916fc4b49","components/forms/Checkbox.jsx":"8a624ca1dafb","components/forms/Input.jsx":"f7671ec512c2","components/forms/Radio.jsx":"32cbf066ca77","components/forms/Select.jsx":"914d67bec7a0","components/forms/Switch.jsx":"f9116872a1bd","components/forms/Textarea.jsx":"5db80f1bee40","components/navigation/SiteFooter.jsx":"bf84e94fd6ad","components/navigation/SiteHeader.jsx":"aebe2a1a0161","components/navigation/Tabs.jsx":"a799e6b22975","ui_kits/website/About.jsx":"5538ae8bc470","ui_kits/website/Coaching.jsx":"6b91831664cc","ui_kits/website/Contact.jsx":"4d0d89ff233b","ui_kits/website/Foundation.jsx":"fe086e8c02de","ui_kits/website/Home.jsx":"31b29e8f13d3","ui_kits/website/Insights.jsx":"d23c5a5b11a1","ui_kits/website/Shared.jsx":"ca27dd793293","ui_kits/website/Speaking.jsx":"e7772daeacc2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DrPaulAmajorDesignSystem_711dea = window.DrPaulAmajorDesignSystem_711dea || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Card.jsx
try { (() => {
const {
  useState
} = React;
const V = {
  outline: ['var(--white)', '1px solid var(--border-subtle)', 'none', 'var(--shadow-2)'],
  raised: ['var(--white)', '1px solid var(--border-subtle)', 'var(--shadow-2)', 'var(--shadow-3)'],
  tint: ['var(--paper)', '1px solid transparent', 'none', 'none'],
  inverse: ['var(--navy-900)', '1px solid var(--navy-800)', 'none', 'none']
};
function Card({
  children,
  variant = 'outline',
  padding = 32,
  interactive = false,
  onClick,
  style
}) {
  const [h, setH] = useState(false);
  const v = V[variant] || V.outline;
  const lift = interactive && h;
  return React.createElement('div', {
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: v[0],
      border: v[1],
      boxShadow: lift ? v[3] : v[2],
      borderRadius: 'var(--radius-card)',
      padding,
      color: variant === 'inverse' ? 'var(--white)' : 'var(--ink)',
      transform: lift ? 'translateY(-3px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/LogoStrip.jsx
try { (() => {
function LogoStrip({
  logos = [],
  title,
  greyscale = true,
  align = 'center'
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28,
      alignItems: align === 'center' ? 'center' : 'flex-start'
    }
  }, title && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, title), React.createElement('div', {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: align === 'center' ? 'center' : 'flex-start',
      gap: '28px 56px'
    }
  }, logos.map((l, i) => l.src ? React.createElement('img', {
    key: i,
    src: l.src,
    alt: l.alt || '',
    title: l.alt,
    style: {
      height: l.height || 48,
      width: 'auto',
      filter: greyscale ? 'grayscale(1)' : 'none',
      opacity: greyscale ? .7 : 1
    }
  }) : React.createElement('span', {
    key: i,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--grey-600)',
      letterSpacing: '-0.01em'
    }
  }, l.alt))));
}
Object.assign(__ds_scope, { LogoStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/LogoStrip.jsx", error: String((e && e.message) || e) }); }

// components/content/Photo.jsx
try { (() => {
function Photo({
  src,
  alt = '',
  ratio = '4/3',
  radius = 'var(--radius-image)',
  caption,
  placeholder = 'Photo',
  position = 'center',
  style
}) {
  const box = {
    aspectRatio: ratio,
    width: '100%',
    borderRadius: radius,
    overflow: 'hidden',
    background: 'var(--stone-100)',
    ...style
  };
  return React.createElement('figure', {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, src ? React.createElement('div', {
    style: box
  }, React.createElement('img', {
    src,
    alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: position,
      display: 'block'
    }
  })) : React.createElement('div', {
    style: {
      ...box,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 11px, rgba(12,35,64,.05) 11px 12px)',
      color: 'var(--grey-500)',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '.04em'
    }
  }, placeholder), caption && React.createElement('figcaption', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--text-muted)',
      fontStyle: 'normal'
    }
  }, caption));
}
Object.assign(__ds_scope, { Photo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Photo.jsx", error: String((e && e.message) || e) }); }

// components/content/Quote.jsx
try { (() => {
function Quote({
  children,
  author,
  role,
  variant = 'feature',
  inverse = false,
  align
}) {
  const feature = variant === 'feature';
  const center = (align || (feature ? 'center' : 'left')) === 'center';
  return React.createElement('figure', {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignItems: center ? 'center' : 'flex-start',
      textAlign: center ? 'center' : 'left',
      maxWidth: feature ? 920 : 640,
      marginInline: center ? 'auto' : undefined,
      ...(variant === 'inline' ? {
        borderLeft: 0,
        paddingLeft: 0
      } : {})
    }
  }, React.createElement('span', {
    'aria-hidden': true,
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: feature ? 88 : 56,
      lineHeight: .6,
      height: feature ? 36 : 24,
      color: 'var(--gold-500)'
    }
  }, '\u201C'), React.createElement('blockquote', {
    style: {
      margin: 0,
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: feature ? 'var(--fs-quote)' : 22,
      lineHeight: feature ? 'var(--lh-quote)' : 1.45,
      letterSpacing: '-0.01em',
      color: inverse ? 'var(--white)' : 'var(--navy-900)',
      textWrap: 'balance'
    }
  }, children), author && React.createElement('figcaption', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      color: inverse ? 'var(--navy-200)' : 'var(--text-muted)'
    }
  }, author, role && React.createElement('span', {
    style: {
      color: inverse ? 'var(--gold-300)' : 'var(--gold-700)'
    }
  }, ' \u00B7 ' + role)));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Quote.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function StatBlock({
  value,
  unit,
  prefix,
  label,
  description,
  inverse = false,
  size = 'md'
}) {
  const fs = size === 'lg' ? 'clamp(56px,6vw,84px)' : 'clamp(44px,4.4vw,60px)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: fs,
      lineHeight: 1,
      fontWeight: 700,
      letterSpacing: '-0.04em',
      color: inverse ? 'var(--white)' : 'var(--navy-900)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, prefix, value, unit && React.createElement('span', {
    style: {
      color: 'var(--gold-500)'
    }
  }, unit)), label && React.createElement('div', {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: inverse ? 'var(--white)' : 'var(--navy-900)'
    }
  }, label), description && React.createElement('div', {
    style: {
      fontSize: 14,
      lineHeight: 1.55,
      color: inverse ? 'var(--navy-200)' : 'var(--text-muted)',
      maxWidth: 280
    }
  }, description));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const T = {
  neutral: ['var(--stone-100)', 'var(--grey-700)'],
  navy: ['var(--navy-900)', 'var(--white)'],
  tint: ['var(--navy-50)', 'var(--navy-800)'],
  gold: ['var(--gold-100)', 'var(--gold-700)'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  error: ['var(--status-error-bg)', 'var(--status-error)']
};
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style
}) {
  const [bg, fg] = T[tone] || T.neutral;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 24,
      padding: '0 10px',
      borderRadius: 'var(--radius-pill)',
      background: bg,
      color: fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.02em',
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && React.createElement('span', {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/ArticleCard.jsx
try { (() => {
const {
  useState
} = React;
function ArticleCard({
  image,
  category,
  title,
  excerpt,
  date,
  readTime,
  href = '#',
  onClick,
  layout = 'vertical'
}) {
  const [h, setH] = useState(false);
  const row = layout === 'horizontal';
  return React.createElement('a', {
    href,
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: row ? 'row' : 'column',
      gap: row ? 28 : 20,
      textDecoration: 'none',
      color: 'inherit',
      cursor: 'pointer'
    }
  }, React.createElement('div', {
    style: {
      aspectRatio: row ? '4/3' : '3/2',
      width: row ? '42%' : '100%',
      flex: 'none',
      borderRadius: 'var(--radius-image)',
      overflow: 'hidden',
      background: 'var(--stone-100)'
    }
  }, image && React.createElement('img', {
    src: image,
    alt: '',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: h ? 'scale(1.03)' : 'none',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  })), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      justifyContent: row ? 'center' : undefined
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, category && React.createElement(__ds_scope.Badge, {
    tone: 'tint'
  }, category), [date, readTime].filter(Boolean).join(' · ')), React.createElement('h3', {
    style: {
      fontSize: 22,
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
      fontWeight: 700,
      color: 'var(--navy-900)',
      margin: 0,
      textDecoration: h ? 'underline' : 'none',
      textDecorationColor: 'var(--gold-500)',
      textDecorationThickness: 1.5,
      textUnderlineOffset: 4
    }
  }, title), excerpt && React.createElement('p', {
    style: {
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: 0,
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, excerpt)));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  number,
  tone = 'gold',
  rule = true,
  style
}) {
  const c = tone === 'inverse' ? 'var(--gold-300)' : tone === 'navy' ? 'var(--navy-900)' : 'var(--gold-700)';
  const line = tone === 'inverse' ? 'var(--gold-400)' : 'var(--gold-500)';
  return React.createElement('div', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-eyebrow)',
      fontWeight: 600,
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: c,
      lineHeight: 1.2,
      ...style
    }
  }, rule && React.createElement('span', {
    style: {
      width: 28,
      height: 1.5,
      background: line,
      flex: 'none'
    }
  }), number && React.createElement('span', {
    style: {
      color: line
    }
  }, number + ' /'), React.createElement('span', null, children));
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeader.jsx
try { (() => {
function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  inverse = false,
  size = 'h2',
  maxWidth = 760,
  action,
  style
}) {
  const center = align === 'center';
  const fs = size === 'display' ? 'var(--fs-display-l)' : size === 'h1' ? 'var(--fs-h1)' : 'var(--fs-h2)';
  const lh = size === 'display' ? 'var(--lh-display-l)' : size === 'h1' ? 'var(--lh-h1)' : 'var(--lh-h2)';
  const ls = size === 'display' ? 'var(--ls-display-l)' : size === 'h1' ? 'var(--ls-h1)' : 'var(--ls-h2)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: action ? 'flex-end' : undefined,
      justifyContent: 'space-between',
      gap: 32,
      flexWrap: 'wrap',
      ...style
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: center ? 'center' : 'flex-start',
      textAlign: center ? 'center' : 'left',
      maxWidth,
      margin: center ? '0 auto' : undefined
    }
  }, eyebrow && React.createElement(__ds_scope.Eyebrow, {
    tone: inverse ? 'inverse' : 'gold'
  }, eyebrow), React.createElement('h2', {
    style: {
      fontSize: fs,
      lineHeight: lh,
      letterSpacing: ls,
      color: inverse ? 'var(--white)' : 'var(--navy-900)',
      fontWeight: 700,
      margin: 0,
      textWrap: 'balance'
    }
  }, title), lead && React.createElement('p', {
    style: {
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: inverse ? 'var(--navy-200)' : 'var(--text-muted)',
      margin: 0,
      maxWidth: 620,
      textWrap: 'pretty'
    }
  }, lead)), action);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
const {
  useState
} = React;
function Tag({
  children,
  selected = false,
  onClick,
  size = 'md',
  style
}) {
  const [h, setH] = useState(false);
  const hh = size === 'sm' ? 32 : 38;
  return React.createElement('button', {
    type: 'button',
    onClick,
    'aria-pressed': selected,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      height: hh,
      padding: '0 16px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + (selected ? 'var(--navy-900)' : h ? 'var(--navy-300)' : 'var(--border-default)'),
      background: selected ? 'var(--navy-900)' : 'var(--white)',
      color: selected ? 'var(--white)' : 'var(--navy-900)',
      fontFamily: 'var(--font-sans)',
      fontSize: size === 'sm' ? 13 : 14,
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all var(--dur-fast) var(--ease-out)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/icon-data.js
try { (() => {
// Copied verbatim from lucide-static@0.460.0 (ISC). Inner SVG markup, 24×24 viewBox, stroke-based.
const ICONS = {
  "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
  "arrow-up-right": "<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />",
  "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
  "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
  "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /> <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /> <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />",
  "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />",
  "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />",
  "play": "<polygon points=\"6 3 20 12 6 21 6 3\" />",
  "calendar": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" />",
  "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
  "mic": "<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />",
  "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />",
  "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
  "heart-handshake": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66\" /> <path d=\"m18 15-2-2\" /> <path d=\"m15 18-2-2\" />",
  "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />",
  "quote": "<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" /> <path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" />",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />",
  "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
  "minus": "<path d=\"M5 12h14\" />",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
  "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />",
  "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\" /> <rect width=\"4\" height=\"12\" x=\"2\" y=\"9\" /> <circle cx=\"4\" cy=\"4\" r=\"2\" />",
  "instagram": "<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\" /> <path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\" /> <line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\" />",
  "youtube": "<path d=\"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17\" /> <path d=\"m10 15 5-3-5-3z\" />",
  "facebook": "<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\" />",
  "twitter": "<path d=\"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z\" />",
  "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />",
  "book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />",
  "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />"
};
Object.assign(__ds_scope, { ICONS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/icon-data.js", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  title,
  ...rest
}) {
  const inner = __ds_scope.ICONS[name];
  if (!inner) return null;
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': title ? undefined : true,
    role: title ? 'img' : undefined,
    style: {
      flex: 'none',
      display: 'block',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: (title ? '<title>' + title + '</title>' : '') + inner
    },
    ...rest
  });
}
const ICON_NAMES = Object.keys(__ds_scope.ICONS);
Object.assign(__ds_scope, { Icon, ICON_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/Accordion.jsx
try { (() => {
const {
  useState
} = React;
function Accordion({
  items = [],
  defaultOpen = 0,
  allowMultiple = false
}) {
  const [open, setOpen] = useState(defaultOpen === null ? [] : [defaultOpen]);
  const toggle = i => setOpen(o => o.includes(i) ? o.filter(x => x !== i) : allowMultiple ? [...o, i] : [i]);
  return React.createElement('div', {
    style: {
      borderTop: '1px solid var(--border-default)'
    }
  }, items.map((it, i) => {
    const on = open.includes(i);
    return React.createElement('div', {
      key: i,
      style: {
        borderBottom: '1px solid var(--border-default)'
      }
    }, React.createElement('button', {
      type: 'button',
      'aria-expanded': on,
      onClick: () => toggle(i),
      style: {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
        padding: '24px 0',
        background: 'none',
        border: 0,
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'var(--font-sans)',
        fontSize: 19,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: 'var(--navy-900)'
      }
    }, it.question, React.createElement('span', {
      style: {
        width: 36,
        height: 36,
        flex: 'none',
        borderRadius: '50%',
        border: '1px solid ' + (on ? 'var(--navy-900)' : 'var(--border-default)'),
        background: on ? 'var(--navy-900)' : 'transparent',
        color: on ? 'var(--white)' : 'var(--navy-900)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all var(--dur-base) var(--ease-out)'
      }
    }, React.createElement(__ds_scope.Icon, {
      name: on ? 'minus' : 'plus',
      size: 16
    }))), React.createElement('div', {
      style: {
        display: 'grid',
        gridTemplateRows: on ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-slow) var(--ease-out)'
      }
    }, React.createElement('div', {
      style: {
        overflow: 'hidden'
      }
    }, React.createElement('div', {
      style: {
        paddingBottom: 24,
        paddingRight: 60,
        fontSize: 16,
        lineHeight: 1.65,
        color: 'var(--text-muted)'
      }
    }, it.answer))));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/content/PillarCard.jsx
try { (() => {
const {
  useState
} = React;
function PillarCard({
  number,
  title,
  body,
  icon = 'arrow-up-right',
  inverse = false
}) {
  const [h, setH] = useState(false);
  return React.createElement('div', {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      paddingTop: 24,
      borderTop: '1.5px solid ' + (h ? 'var(--gold-500)' : inverse ? 'rgba(255,255,255,.2)' : 'var(--navy-900)'),
      transition: 'border-color var(--dur-base) var(--ease-out)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 600,
      letterSpacing: '.08em',
      color: inverse ? 'var(--gold-300)' : 'var(--gold-700)'
    }
  }, number, React.createElement('span', {
    style: {
      color: inverse ? 'var(--white)' : 'var(--navy-900)',
      transform: h ? 'translate(2px,-2px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20
  }))), React.createElement('h3', {
    style: {
      fontSize: 22,
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
      fontWeight: 700,
      color: inverse ? 'var(--white)' : 'var(--navy-900)',
      margin: 0
    }
  }, title), body && React.createElement('p', {
    style: {
      fontSize: 15,
      lineHeight: 1.6,
      color: inverse ? 'var(--navy-200)' : 'var(--text-muted)',
      margin: 0
    }
  }, body));
}
Object.assign(__ds_scope, { PillarCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PillarCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const {
  useState
} = React;
const SIZES = {
  sm: {
    h: 38,
    px: 16,
    fs: 14,
    ic: 16,
    gap: 6
  },
  md: {
    h: 48,
    px: 24,
    fs: 15,
    ic: 18,
    gap: 8
  },
  lg: {
    h: 58,
    px: 30,
    fs: 16,
    ic: 20,
    gap: 10
  }
};
const VARIANTS = {
  primary: {
    bg: 'var(--navy-900)',
    fg: 'var(--white)',
    bd: 'var(--navy-900)',
    hbg: 'var(--navy-800)',
    hbd: 'var(--navy-800)'
  },
  accent: {
    bg: 'var(--gold-500)',
    fg: 'var(--navy-950)',
    bd: 'var(--gold-500)',
    hbg: 'var(--gold-400)',
    hbd: 'var(--gold-400)'
  },
  secondary: {
    bg: 'transparent',
    fg: 'var(--navy-900)',
    bd: 'var(--navy-900)',
    hbg: 'var(--navy-900)',
    hbd: 'var(--navy-900)',
    hfg: 'var(--white)'
  },
  ghost: {
    bg: 'transparent',
    fg: 'var(--navy-900)',
    bd: 'transparent',
    hbg: 'var(--navy-50)',
    hbd: 'transparent'
  },
  inverse: {
    bg: 'var(--white)',
    fg: 'var(--navy-900)',
    bd: 'var(--white)',
    hbg: 'var(--gold-100)',
    hbd: 'var(--gold-100)'
  },
  'inverse-outline': {
    bg: 'transparent',
    fg: 'var(--white)',
    bd: 'rgba(255,255,255,.4)',
    hbg: 'rgba(255,255,255,.08)',
    hbd: 'var(--white)'
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  href,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const on = hover && !disabled;
  const css = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.h,
    padding: '0 ' + s.px + 'px',
    borderRadius: 'var(--radius-button)',
    border: '1.5px solid ' + (on ? v.hbd : v.bd),
    background: on ? v.hbg : v.bg,
    color: on && v.hfg ? v.hfg : v.fg,
    fontFamily: 'var(--font-sans)',
    fontSize: s.fs,
    fontWeight: 600,
    letterSpacing: '-0.005em',
    lineHeight: 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transform: press && !disabled ? 'scale(.98)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
    ...style
  };
  const arrowShift = {
    transform: on ? 'translateX(3px)' : 'none',
    transition: 'transform var(--dur-base) var(--ease-out)'
  };
  const content = [iconLeft && React.createElement(__ds_scope.Icon, {
    key: 'l',
    name: iconLeft,
    size: s.ic
  }), React.createElement('span', {
    key: 'c'
  }, children), iconRight && React.createElement('span', {
    key: 'r',
    style: arrowShift
  }, React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.ic
  }))];
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onClick: disabled ? undefined : onClick
  };
  if (href && !disabled) return React.createElement('a', {
    href,
    style: css,
    ...handlers,
    ...rest
  }, content);
  return React.createElement('button', {
    type,
    disabled,
    style: css,
    ...handlers,
    ...rest
  }, content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const {
  useState
} = React;
const SZ = {
  sm: [36, 16],
  md: [44, 20],
  lg: [52, 22]
};
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  onClick,
  href,
  disabled = false,
  style,
  ...rest
}) {
  const [h, setH] = useState(false);
  const [d, i] = SZ[size] || SZ.md;
  const V = {
    ghost: ['transparent', 'var(--navy-900)', 'transparent', 'var(--navy-50)'],
    outline: ['transparent', 'var(--navy-900)', 'var(--border-default)', 'var(--navy-50)'],
    solid: ['var(--navy-900)', 'var(--white)', 'var(--navy-900)', 'var(--navy-800)'],
    inverse: ['transparent', 'var(--white)', 'rgba(255,255,255,.24)', 'rgba(255,255,255,.1)']
  }[variant];
  const css = {
    width: d,
    height: d,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    border: '1px solid ' + V[2],
    background: h && !disabled ? V[3] : V[0],
    color: V[1],
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? .4 : 1,
    padding: 0,
    transition: 'background var(--dur-fast) var(--ease-out)',
    textDecoration: 'none',
    ...style
  };
  const p = {
    'aria-label': label,
    title: label,
    style: css,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick: disabled ? undefined : onClick,
    ...rest
  };
  const ic = React.createElement(__ds_scope.Icon, {
    name: icon,
    size: i
  });
  return href ? React.createElement('a', {
    href,
    ...p
  }, ic) : React.createElement('button', {
    type: 'button',
    disabled,
    ...p
  }, ic);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/TextLink.jsx
try { (() => {
const {
  useState
} = React;
function TextLink({
  children,
  href = '#',
  icon = 'arrow-right',
  tone = 'navy',
  size = 'md',
  onClick,
  style,
  ...rest
}) {
  const [h, setH] = useState(false);
  const color = tone === 'inverse' ? 'var(--white)' : tone === 'gold' ? 'var(--gold-700)' : 'var(--navy-900)';
  const fs = size === 'sm' ? 14 : size === 'lg' ? 17 : 15;
  return React.createElement('a', {
    href,
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color,
      fontFamily: 'var(--font-sans)',
      fontSize: fs,
      fontWeight: 600,
      textDecoration: 'none',
      cursor: 'pointer',
      ...style
    },
    ...rest
  }, React.createElement('span', {
    style: {
      backgroundImage: 'linear-gradient(var(--gold-500),var(--gold-500))',
      backgroundSize: (h ? '100%' : '0%') + ' 1.5px',
      backgroundPosition: '0 100%',
      backgroundRepeat: 'no-repeat',
      paddingBottom: 3,
      transition: 'background-size var(--dur-base) var(--ease-out)'
    }
  }, children), icon && React.createElement('span', {
    style: {
      transform: h ? 'translateX(3px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)',
      display: 'inline-flex'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: fs + 1
  })));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
const {
  useState
} = React;
function ServiceCard({
  icon,
  title,
  body,
  ctaLabel,
  ctaHref = '#',
  onCta,
  tone = 'light'
}) {
  const [h, setH] = useState(false);
  const dark = tone === 'dark';
  return React.createElement('div', {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: 36,
      borderRadius: 'var(--radius-card)',
      background: dark ? 'var(--navy-900)' : 'var(--white)',
      border: '1px solid ' + (dark ? 'var(--navy-800)' : h ? 'var(--navy-200)' : 'var(--border-subtle)'),
      boxShadow: h && !dark ? 'var(--shadow-2)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      height: '100%'
    }
  }, icon && React.createElement('div', {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: dark ? 'rgba(255,255,255,.08)' : 'var(--gold-50)',
      color: dark ? 'var(--gold-300)' : 'var(--gold-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 24
  })), React.createElement('h3', {
    style: {
      fontSize: 'var(--fs-h3)',
      lineHeight: 'var(--lh-h3)',
      letterSpacing: 'var(--ls-h3)',
      fontWeight: 700,
      color: dark ? 'var(--white)' : 'var(--navy-900)',
      margin: 0
    }
  }, title), React.createElement('p', {
    style: {
      fontSize: 16,
      lineHeight: 1.65,
      color: dark ? 'var(--navy-200)' : 'var(--text-muted)',
      margin: 0,
      flex: 1
    }
  }, body), ctaLabel && React.createElement(__ds_scope.TextLink, {
    href: ctaHref,
    onClick: onCta,
    tone: dark ? 'inverse' : 'navy'
  }, ctaLabel));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
const {
  useEffect
} = React;
function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 560
}) {
  useEffect(() => {
    if (!open) return;
    const k = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return React.createElement('div', {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 'var(--z-dialog)',
      background: 'rgba(7,22,41,.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, React.createElement('div', {
    role: 'dialog',
    'aria-modal': true,
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      maxHeight: '90vh',
      overflow: 'auto',
      background: 'var(--white)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-3)',
      padding: 40,
      position: 'relative',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement('div', {
    style: {
      position: 'absolute',
      top: 16,
      right: 16
    }
  }, React.createElement(__ds_scope.IconButton, {
    icon: 'x',
    label: 'Close',
    onClick: onClose,
    size: 'sm'
  })), title && React.createElement('h3', {
    style: {
      fontSize: 'var(--fs-h3)',
      lineHeight: 1.2,
      letterSpacing: '-0.015em',
      fontWeight: 700,
      color: 'var(--navy-900)',
      margin: '0 40px 8px 0'
    }
  }, title), description && React.createElement('p', {
    style: {
      fontSize: 16,
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: '0 0 24px'
    }
  }, description), children, footer && React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 12,
      marginTop: 32
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const T = {
  success: ['circle-check', 'var(--green-100)'],
  info: ['info', 'var(--navy-200)'],
  error: ['info', '#F4B7B0']
};
function Toast({
  title,
  message,
  tone = 'success',
  onClose,
  style
}) {
  const [ic, c] = T[tone] || T.info;
  return React.createElement('div', {
    role: 'status',
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start',
      width: 380,
      maxWidth: '100%',
      padding: '16px 16px 16px 18px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--navy-900)',
      color: 'var(--white)',
      boxShadow: 'var(--shadow-3)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, React.createElement('span', {
    style: {
      color: c,
      marginTop: 1
    }
  }, React.createElement(__ds_scope.Icon, {
    name: ic,
    size: 20
  })), React.createElement('div', {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, React.createElement('div', {
    style: {
      fontSize: 15,
      fontWeight: 600
    }
  }, title), message && React.createElement('div', {
    style: {
      fontSize: 14,
      lineHeight: 1.5,
      color: 'var(--navy-200)'
    }
  }, message)), onClose && React.createElement('button', {
    onClick: onClose,
    'aria-label': 'Dismiss',
    style: {
      background: 'none',
      border: 0,
      color: 'var(--navy-200)',
      cursor: 'pointer',
      padding: 2
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
function Tooltip({
  label,
  children,
  placement = 'top'
}) {
  const [on, setOn] = useState(false);
  const top = placement === 'top';
  return React.createElement('span', {
    onMouseEnter: () => setOn(true),
    onMouseLeave: () => setOn(false),
    onFocus: () => setOn(true),
    onBlur: () => setOn(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, React.createElement('span', {
    role: 'tooltip',
    style: {
      position: 'absolute',
      left: '50%',
      [top ? 'bottom' : 'top']: 'calc(100% + 8px)',
      transform: 'translateX(-50%) translateY(' + (on ? 0 : top ? 4 : -4) + 'px)',
      opacity: on ? 1 : 0,
      pointerEvents: 'none',
      transition: 'all var(--dur-fast) var(--ease-out)',
      background: 'var(--navy-950)',
      color: 'var(--white)',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1.35,
      padding: '7px 11px',
      borderRadius: 8,
      whiteSpace: 'nowrap',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
const {
  useState
} = React;
function Checkbox({
  label,
  description,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    if (disabled) return;
    const n = !on;
    setInner(n);
    onChange && onChange(n);
  };
  return React.createElement('label', {
    onClick: e => {
      e.preventDefault();
      toggle();
    },
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement('span', {
    role: 'checkbox',
    'aria-checked': on,
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      marginTop: 1,
      borderRadius: 6,
      border: '1.5px solid ' + (on ? 'var(--navy-900)' : 'var(--grey-400)'),
      background: on ? 'var(--navy-900)' : 'var(--white)',
      color: 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, on && React.createElement(__ds_scope.Icon, {
    name: 'check',
    size: 15,
    strokeWidth: 3
  })), React.createElement('span', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, React.createElement('span', {
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--ink)'
    }
  }, label), description && React.createElement('span', {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const {
  useState,
  useId
} = React;
function Field({
  label,
  hint,
  error,
  id,
  required,
  children
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('label', {
    htmlFor: id,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, label, required && React.createElement('span', {
    style: {
      color: 'var(--gold-600)',
      marginLeft: 3
    }
  }, '*')), children, (error || hint) && React.createElement('div', {
    style: {
      fontSize: 13,
      lineHeight: 1.4,
      color: error ? 'var(--status-error)' : 'var(--text-muted)'
    }
  }, error || hint));
}
function boxStyle(focus, error, disabled) {
  return {
    width: '100%',
    border: '1px solid ' + (error ? 'var(--status-error)' : focus ? 'var(--navy-900)' : 'var(--border-default)'),
    borderRadius: 'var(--radius-input)',
    background: disabled ? 'var(--stone-100)' : 'var(--white)',
    boxShadow: focus ? '0 0 0 4px ' + (error ? 'var(--red-100)' : 'var(--navy-100)') : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    color: 'var(--ink)',
    outline: 'none'
  };
}
function Input({
  label,
  hint,
  error,
  iconLeft,
  required,
  disabled,
  id,
  style,
  ...rest
}) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return React.createElement(Field, {
    label,
    hint,
    error,
    id: fid,
    required
  }, React.createElement('div', {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, iconLeft && React.createElement('span', {
    style: {
      position: 'absolute',
      left: 14,
      color: 'var(--grey-500)',
      display: 'flex'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: 18
  })), React.createElement('input', {
    id: fid,
    required,
    disabled,
    'aria-invalid': !!error,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...boxStyle(f, error, disabled),
      height: 50,
      padding: iconLeft ? '0 16px 0 42px' : '0 16px',
      ...style
    },
    ...rest
  })));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
const {
  useState
} = React;
function Radio({
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  direction = 'column',
  variant = 'plain'
}) {
  const [inner, setInner] = useState(defaultValue);
  const cur = value ?? inner;
  const pick = v => {
    setInner(v);
    onChange && onChange(v);
  };
  return React.createElement('div', {
    role: 'radiogroup',
    style: {
      display: 'flex',
      flexDirection: direction,
      gap: variant === 'card' ? 12 : 14,
      flexWrap: 'wrap',
      fontFamily: 'var(--font-sans)'
    }
  }, options.map(o => {
    const op = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    const on = cur === op.value;
    return React.createElement('label', {
      key: op.value,
      onClick: () => pick(op.value),
      style: {
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        cursor: 'pointer',
        ...(variant === 'card' ? {
          flex: direction === 'row' ? '1 1 0' : undefined,
          padding: '16px 18px',
          borderRadius: 'var(--radius-md)',
          border: '1.5px solid ' + (on ? 'var(--navy-900)' : 'var(--border-default)'),
          background: on ? 'var(--navy-50)' : 'var(--white)',
          transition: 'all var(--dur-fast) var(--ease-out)'
        } : {})
      }
    }, React.createElement('span', {
      role: 'radio',
      'aria-checked': on,
      style: {
        width: 22,
        height: 22,
        flex: 'none',
        marginTop: 1,
        borderRadius: '50%',
        border: '1.5px solid ' + (on ? 'var(--navy-900)' : 'var(--grey-400)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--white)'
      }
    }, on && React.createElement('span', {
      style: {
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: 'var(--navy-900)'
      }
    })), React.createElement('span', {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, React.createElement('span', {
      style: {
        fontSize: 15,
        fontWeight: variant === 'card' ? 600 : 500,
        color: 'var(--ink)'
      }
    }, op.label), op.description && React.createElement('span', {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)'
      }
    }, op.description)));
  }));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {
  useState,
  useId
} = React;
function Field({
  label,
  hint,
  error,
  id,
  required,
  children
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('label', {
    htmlFor: id,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, label, required && React.createElement('span', {
    style: {
      color: 'var(--gold-600)',
      marginLeft: 3
    }
  }, '*')), children, (error || hint) && React.createElement('div', {
    style: {
      fontSize: 13,
      lineHeight: 1.4,
      color: error ? 'var(--status-error)' : 'var(--text-muted)'
    }
  }, error || hint));
}
function boxStyle(focus, error, disabled) {
  return {
    width: '100%',
    border: '1px solid ' + (error ? 'var(--status-error)' : focus ? 'var(--navy-900)' : 'var(--border-default)'),
    borderRadius: 'var(--radius-input)',
    background: disabled ? 'var(--stone-100)' : 'var(--white)',
    boxShadow: focus ? '0 0 0 4px ' + (error ? 'var(--red-100)' : 'var(--navy-100)') : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    color: 'var(--ink)',
    outline: 'none'
  };
}
function Select({
  label,
  hint,
  error,
  required,
  disabled,
  id,
  options = [],
  placeholder,
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return React.createElement(Field, {
    label,
    hint,
    error,
    id: fid,
    required
  }, React.createElement('div', {
    style: {
      position: 'relative'
    }
  }, React.createElement('select', {
    id: fid,
    required,
    disabled,
    value,
    defaultValue: value === undefined ? defaultValue ?? (placeholder ? '' : undefined) : undefined,
    onChange,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...boxStyle(f, error, disabled),
      height: 50,
      padding: '0 44px 0 16px',
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer',
      ...style
    },
    ...rest
  }, placeholder && React.createElement('option', {
    value: '',
    disabled: true
  }, placeholder), options.map(o => {
    const op = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return React.createElement('option', {
      key: op.value,
      value: op.value
    }, op.label);
  })), React.createElement('span', {
    style: {
      position: 'absolute',
      right: 14,
      top: 15,
      pointerEvents: 'none',
      color: 'var(--navy-900)'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'chevron-down',
    size: 18
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
const {
  useState
} = React;
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const t = () => {
    if (disabled) return;
    setInner(!on);
    onChange && onChange(!on);
  };
  return React.createElement('label', {
    onClick: e => {
      e.preventDefault();
      t();
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--ink)'
    }
  }, React.createElement('span', {
    role: 'switch',
    'aria-checked': on,
    tabIndex: 0,
    style: {
      width: 44,
      height: 26,
      borderRadius: 999,
      background: on ? 'var(--navy-900)' : 'var(--grey-300)',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-out)',
      flex: 'none'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 21 : 3,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: 'var(--white)',
      boxShadow: '0 1px 3px rgba(12,35,64,.25)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
const {
  useState,
  useId
} = React;
function Field({
  label,
  hint,
  error,
  id,
  required,
  children
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('label', {
    htmlFor: id,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, label, required && React.createElement('span', {
    style: {
      color: 'var(--gold-600)',
      marginLeft: 3
    }
  }, '*')), children, (error || hint) && React.createElement('div', {
    style: {
      fontSize: 13,
      lineHeight: 1.4,
      color: error ? 'var(--status-error)' : 'var(--text-muted)'
    }
  }, error || hint));
}
function boxStyle(focus, error, disabled) {
  return {
    width: '100%',
    border: '1px solid ' + (error ? 'var(--status-error)' : focus ? 'var(--navy-900)' : 'var(--border-default)'),
    borderRadius: 'var(--radius-input)',
    background: disabled ? 'var(--stone-100)' : 'var(--white)',
    boxShadow: focus ? '0 0 0 4px ' + (error ? 'var(--red-100)' : 'var(--navy-100)') : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    color: 'var(--ink)',
    outline: 'none'
  };
}
function Textarea({
  label,
  hint,
  error,
  required,
  disabled,
  id,
  rows = 5,
  style,
  ...rest
}) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return React.createElement(Field, {
    label,
    hint,
    error,
    id: fid,
    required
  }, React.createElement('textarea', {
    id: fid,
    rows,
    required,
    disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...boxStyle(f, error, disabled),
      padding: '14px 16px',
      lineHeight: 1.55,
      resize: 'vertical',
      ...style
    },
    ...rest
  }));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  logoSrc,
  tagline,
  columns = [],
  email,
  socials = [],
  legal,
  onNavigate,
  children
}) {
  const go = (e, l) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(l.id || l.href);
    }
  };
  return React.createElement('footer', {
    style: {
      background: 'var(--navy-900)',
      color: 'var(--navy-200)',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement('div', {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: 'var(--space-24) var(--gutter) var(--space-10)'
    }
  }, children, React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: 48
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      gridColumn: 'span 2',
      minWidth: 0
    }
  }, logoSrc && React.createElement('img', {
    src: logoSrc,
    alt: 'Dr. Paul Amajor',
    style: {
      height: 64,
      width: 'auto',
      alignSelf: 'flex-start'
    }
  }), tagline && React.createElement('p', {
    style: {
      fontSize: 15,
      lineHeight: 1.6,
      maxWidth: 340,
      margin: 0
    }
  }, tagline), email && React.createElement('a', {
    href: 'mailto:' + email,
    style: {
      color: 'var(--white)',
      fontSize: 17,
      fontWeight: 600,
      textDecoration: 'none',
      borderBottom: '1px solid var(--gold-500)',
      alignSelf: 'flex-start',
      paddingBottom: 2
    }
  }, email)), columns.map(c => React.createElement('div', {
    key: c.title,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, React.createElement('div', {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      color: 'var(--gold-300)',
      marginBottom: 4
    }
  }, c.title), c.links.map(l => React.createElement('a', {
    key: l.label,
    href: l.href || '#',
    onClick: e => go(e, l),
    style: {
      color: 'var(--navy-100)',
      fontSize: 15,
      textDecoration: 'none'
    }
  }, l.label))))), React.createElement('div', {
    style: {
      marginTop: 72,
      paddingTop: 28,
      borderTop: '1px solid var(--border-inverse)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 24,
      flexWrap: 'wrap',
      fontSize: 13
    }
  }, React.createElement('span', null, legal || '\u00A9 ' + new Date().getFullYear() + ' Dr. Paul Amajor. All rights reserved.'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 8
    }
  }, socials.map(s => React.createElement(__ds_scope.IconButton, {
    key: s.icon,
    icon: s.icon,
    label: s.label,
    href: s.href,
    variant: 'inverse',
    size: 'sm'
  }))))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
const {
  useState,
  useEffect
} = React;
function SiteHeader({
  logoSrc,
  brand = 'Dr. Paul Amajor',
  links = [],
  active,
  cta,
  onNavigate,
  sticky = true,
  breakpoint = 980
}) {
  const [narrow, setNarrow] = useState(false);
  const [open, setOpen] = useState(false);
  const [hov, setHov] = useState(null);
  useEffect(() => {
    const f = () => setNarrow(window.innerWidth < breakpoint);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [breakpoint]);
  const go = (e, l) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(l.id || l.href);
    }
    setOpen(false);
  };
  const link = (l, big) => {
    const on = active && (active === l.id || active === l.href);
    return React.createElement('a', {
      key: l.label,
      href: l.href || '#',
      onClick: e => go(e, l),
      onMouseEnter: () => setHov(l.label),
      onMouseLeave: () => setHov(null),
      style: {
        position: 'relative',
        fontFamily: 'var(--font-sans)',
        fontSize: big ? 28 : 15,
        fontWeight: big ? 700 : 500,
        letterSpacing: big ? '-0.02em' : 0,
        color: on || hov === l.label ? 'var(--navy-900)' : big ? 'var(--navy-900)' : 'var(--grey-600)',
        textDecoration: 'none',
        padding: big ? '10px 0' : '8px 0',
        transition: 'color var(--dur-fast) var(--ease-out)'
      }
    }, l.label, !big && React.createElement('span', {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 1.5,
        background: 'var(--gold-500)',
        transform: on ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform var(--dur-base) var(--ease-out)'
      }
    }));
  };
  const logo = React.createElement('a', {
    href: '#',
    onClick: e => go(e, {
      id: 'home',
      href: '#'
    }),
    style: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none'
    }
  }, logoSrc ? React.createElement('img', {
    src: logoSrc,
    alt: brand,
    style: {
      height: 44,
      width: 'auto'
    }
  }) : React.createElement('span', {
    style: {
      fontWeight: 800,
      fontSize: 18,
      color: 'var(--navy-900)',
      letterSpacing: '-0.02em'
    }
  }, brand));
  return React.createElement('header', {
    style: {
      position: sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 'var(--z-nav)',
      background: 'rgba(255,255,255,.86)',
      backdropFilter: 'var(--blur-nav)',
      WebkitBackdropFilter: 'var(--blur-nav)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, React.createElement('div', {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 32
    }
  }, logo, narrow ? React.createElement(__ds_scope.IconButton, {
    icon: open ? 'x' : 'menu',
    label: open ? 'Close menu' : 'Open menu',
    onClick: () => setOpen(!open)
  }) : React.createElement('nav', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, links.map(l => link(l, false)), cta && React.createElement(__ds_scope.Button, {
    size: 'sm',
    onClick: e => cta.onClick ? cta.onClick(e) : go(e, cta),
    href: cta.onClick ? undefined : cta.href,
    iconRight: 'arrow-right'
  }, cta.label))), narrow && open && React.createElement('div', {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      background: 'var(--white)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '16px var(--gutter) 32px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: 'var(--shadow-3)'
    }
  }, links.map(l => link(l, true)), cta && React.createElement('div', {
    style: {
      marginTop: 20
    }
  }, React.createElement(__ds_scope.Button, {
    fullWidth: true,
    size: 'lg',
    onClick: e => cta.onClick ? cta.onClick(e) : go(e, cta),
    iconRight: 'arrow-right'
  }, cta.label))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const {
  useState
} = React;
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline'
}) {
  const [inner, setInner] = useState(defaultValue ?? (items[0] && items[0].id));
  const cur = value ?? inner;
  const pick = id => {
    setInner(id);
    onChange && onChange(id);
  };
  if (variant === 'pill') return React.createElement('div', {
    role: 'tablist',
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      borderRadius: 999,
      background: 'var(--stone-100)'
    }
  }, items.map(t => React.createElement('button', {
    key: t.id,
    role: 'tab',
    'aria-selected': cur === t.id,
    onClick: () => pick(t.id),
    style: {
      height: 38,
      padding: '0 18px',
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 600,
      background: cur === t.id ? 'var(--white)' : 'transparent',
      color: cur === t.id ? 'var(--navy-900)' : 'var(--grey-600)',
      boxShadow: cur === t.id ? 'var(--shadow-1)' : 'none',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, t.label)));
  return React.createElement('div', {
    role: 'tablist',
    style: {
      display: 'flex',
      gap: 32,
      borderBottom: '1px solid var(--border-subtle)',
      overflowX: 'auto'
    }
  }, items.map(t => React.createElement('button', {
    key: t.id,
    role: 'tab',
    'aria-selected': cur === t.id,
    onClick: () => pick(t.id),
    style: {
      position: 'relative',
      padding: '14px 0',
      background: 'none',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      color: cur === t.id ? 'var(--navy-900)' : 'var(--grey-500)',
      transition: 'color var(--dur-fast) var(--ease-out)'
    }
  }, t.label, t.count != null && React.createElement('span', {
    style: {
      marginLeft: 8,
      fontSize: 12,
      color: 'var(--grey-500)'
    }
  }, t.count), React.createElement('span', {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: -1,
      height: 2,
      background: 'var(--navy-900)',
      transform: cur === t.id ? 'scaleX(1)' : 'scaleX(0)',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }))));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/About.jsx
try { (() => {
function AboutScreen({
  go
}) {
  const {
    Eyebrow,
    Photo,
    Quote,
    LogoStrip,
    Button,
    Badge
  } = window.DPA;
  const roles = [['Healthcare leadership', 'Physician and Fellow of the American College of Healthcare Executives (FACHE), advising on strategy and health equity.'], ['Mentorship & coaching', 'Coaching young adults and emerging leaders across the United States and Nigeria to clarify direction and act with confidence.'], ['Faith & ministry', 'Youth minister and faith-centered teacher, helping people integrate conviction with excellence at work.'], ['Philanthropy', 'Founder of Ignite Minds Foundation, investing in the education and socio-economic growth of Nigerian youth.']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "About",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Physician. Executive. ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "Mentor. Minister.")),
    lead: "A life spent helping people and organizations break through limitations \u2014 in hospitals, boardrooms, classrooms and churches."
  }), /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 100
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    ratio: "4/5",
    placeholder: "Portrait \u2014 environmental, natural light",
    caption: "Dr. Paul Amajor, MD, FACHE"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "My story"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      color: 'var(--navy-900)',
      fontWeight: 500
    }
  }, "As a healthcare leader, philanthropist, executive strategist, and faith-driven speaker, I have the privilege of empowering the next generation of emerging leaders and organizations to break through limitations and redefine their potential."), /*#__PURE__*/React.createElement("p", null, "Whether on stage, in the boardroom, or through mentorship, I thrive on sharing practical wisdom that impacts lives, careers, leadership, and faith."), /*#__PURE__*/React.createElement("p", null, "My commitment is to give you clear strategies and actionable steps to clarify your direction, overcome fear and transform challenges into opportunities \u2014 ensuring you live with excellence and integrity."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 24,
      borderTop: '1px solid var(--border-default)'
    }
  }, roles.map(([t, b]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(160px, 1fr) 2fr',
      gap: 24,
      padding: '22px 0',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--navy-900)',
      fontSize: 17
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: 'var(--text-muted)'
    }
  }, b)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Button, {
    iconRight: "arrow-right",
    onClick: () => go('speaking')
  }, "Book Dr. Paul"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => go('contact')
  }, "Get in touch"))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--navy-900)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "gold"
  }, "2023"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--white)',
      fontSize: 'var(--fs-h1)',
      lineHeight: 'var(--lh-h1)',
      letterSpacing: 'var(--ls-h1)',
      maxWidth: 760
    }
  }, "White House Lifetime Achievement Award for community service"))), /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement(LogoStrip, {
    title: "Recognition & affiliations",
    logos: PARTNERS
  })), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(Quote, {
    author: "Dr. Paul Amajor"
  }, "When young people are empowered with education and opportunity, they become the architects of a better future.")), /*#__PURE__*/React.createElement(CTABand, {
    go: go
  }));
}
window.AboutScreen = AboutScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Coaching.jsx
try { (() => {
function CoachingScreen({
  go
}) {
  const {
    PillarCard,
    SectionHeader,
    Input,
    Select,
    Textarea,
    Radio,
    Tag,
    Button,
    Eyebrow,
    Quote
  } = window.DPA;
  const [focus, setFocus] = React.useState(['Clarity on my calling']);
  const [sent, setSent] = React.useState(false);
  const toggle = t => setFocus(f => f.includes(t) ? f.filter(x => x !== t) : [...f, t]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "1:1 coaching & mentorship",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Move from potential to ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "purposeful action.")),
    lead: "Work directly with Dr. Paul to gain clarity on your calling, career, and next steps. Through structured mentoring, you\u2019ll confront fears, sharpen your focus, and develop the habits that carry you forward."
  }), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "What we work on",
    title: "Three areas, one outcome: a clear next step."
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 260,
    gap: 32,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(PillarCard, {
    number: "01",
    icon: "sparkles",
    title: "Clarity",
    body: "Defining your calling, values and direction \u2014 in career, leadership and faith."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "02",
    icon: "arrow-up-right",
    title: "Courage",
    body: "Naming the fears and limiting beliefs that hold you back, and replacing them with conviction."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "03",
    icon: "check",
    title: "Discipline",
    body: "Building the habits, systems and accountability that turn plans into progress."
  }))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Who it\u2019s for"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-h1)',
      lineHeight: 'var(--lh-h1)',
      letterSpacing: 'var(--ls-h1)'
    }
  }, "Students, young professionals and emerging leaders."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Whether you\u2019re choosing a path, navigating a transition, or stepping into leadership for the first time \u2014 in the U.S. or Nigeria \u2014 sessions are structured, practical and confidential."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Quote, {
    variant: "inline",
    align: "left",
    author: "Dr. Paul Amajor"
  }, "The greatest barriers are rarely external."))), sent ? /*#__PURE__*/React.createElement(FormSuccess, {
    title: "Request received.",
    body: "Thank you. We\u2019ll be in touch within two business days to schedule an introductory conversation.",
    onReset: () => setSent(false)
  }) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: 'clamp(24px,4vw,40px)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-2)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--fs-h3)'
    }
  }, "Request a coaching session"), /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    type: "email",
    label: "Email",
    required: true,
    iconLeft: "mail"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Where are you today?",
    placeholder: "Select one",
    options: ['Student', 'Early career', 'Mid-career professional', 'Executive / founder', 'Ministry leader']
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, "What would you like to focus on?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, ['Clarity on my calling', 'Career direction', 'Leadership', 'Overcoming fear', 'Faith & work', 'Habits & discipline'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    size: "sm",
    selected: focus.includes(t),
    onClick: () => toggle(t)
  }, t)))), /*#__PURE__*/React.createElement(Radio, {
    variant: "card",
    direction: "row",
    defaultValue: "virtual",
    options: [{
      value: 'virtual',
      label: 'Virtual'
    }, {
      value: 'person',
      label: 'In person'
    }]
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Your goals",
    rows: 3,
    placeholder: "What would make the next 90 days a success?"
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    fullWidth: true,
    iconRight: "arrow-right"
  }, "Request a session")))), /*#__PURE__*/React.createElement(CTABand, {
    go: go
  }));
}
window.CoachingScreen = CoachingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Coaching.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
function ContactScreen({
  go
}) {
  const {
    Eyebrow,
    Input,
    Textarea,
    Radio,
    Button,
    Toast,
    Icon
  } = window.DPA;
  const [toast, setToast] = React.useState(false);
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(t);
  }, [toast]);
  const channels = [['mic', 'Speaking & events', 'Book Dr. Paul for a keynote, workshop or panel.', 'speaking'], ['users', 'Coaching', 'Request a 1:1 coaching or mentorship session.', 'coaching'], ['graduation-cap', 'Ignite Minds Foundation', 'Partnerships, scholarships and donations.', 'foundation']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Contact"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-l)',
      lineHeight: 'var(--lh-display-l)',
      letterSpacing: 'var(--ls-display-l)'
    }
  }, "Let\u2019s ", /*#__PURE__*/React.createElement("em", {
    className: "serif"
  }, "talk.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      color: 'var(--text-muted)'
    }
  }, "Have an event, vision, or question? I would love to hear from you."), /*#__PURE__*/React.createElement("a", {
    href: "mailto:info.pcamajor@gmail.com",
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--navy-900)',
      textDecoration: 'none',
      borderBottom: '2px solid var(--gold-500)',
      alignSelf: 'flex-start',
      paddingBottom: 4
    }
  }, "info.pcamajor@gmail.com"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 24,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, channels.map(([ic, t, b, id]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(id);
    },
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      padding: '20px 0',
      borderBottom: '1px solid var(--border-subtle)',
      textDecoration: 'none',
      color: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: 'var(--gold-50)',
      color: 'var(--gold-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: 'var(--text-muted)'
    }
  }, b)), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18,
    color: "var(--navy-900)"
  }))))), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      e.target.reset();
      setToast(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: 'clamp(24px,4vw,40px)',
      background: 'var(--paper)',
      borderRadius: 'var(--radius-xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, "I\u2019m reaching out about"), /*#__PURE__*/React.createElement(Radio, {
    defaultValue: "general",
    options: [{
      value: 'general',
      label: 'A general question'
    }, {
      value: 'media',
      label: 'Media or interview request'
    }, {
      value: 'partner',
      label: 'Partnership'
    }]
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    type: "email",
    label: "Email",
    required: true
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Message",
    rows: 5,
    required: true
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    iconRight: "arrow-right"
  }, "Send message")))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    title: "Message sent",
    message: "Thank you \u2014 we\u2019ll reply within two business days.",
    onClose: () => setToast(false)
  })));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Foundation.jsx
try { (() => {
function FoundationScreen({
  go
}) {
  const {
    Eyebrow,
    Button,
    Photo,
    SectionHeader,
    PillarCard,
    StatBlock,
    Quote,
    Icon
  } = window.DPA;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 'var(--space-16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))',
      gap: 'clamp(40px,6vw,88px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Ignite Minds Foundation"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-xl)',
      lineHeight: 'var(--lh-display-xl)',
      letterSpacing: 'var(--ls-display-xl)'
    }
  }, "Igniting minds. ", /*#__PURE__*/React.createElement("em", {
    className: "serif",
    style: {
      color: 'var(--gold-600)'
    }
  }, "Empowering the next generation.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      color: 'var(--text-muted)',
      maxWidth: 520
    }
  }, "Empowering Nigerian youth through education, opportunity, and socio-economic development."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-right",
    href: "#join"
  }, "Partner with us"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "accent",
    href: "#join"
  }, "Donate to support youth"))), /*#__PURE__*/React.createElement(Photo, {
    src: A + 'photos/foundation-classroom.jpg',
    ratio: "4/5",
    alt: "A classroom of students engaged in a lesson"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'clamp(16px,4vw,48px)',
      flexWrap: 'wrap',
      marginTop: 'var(--space-16)',
      paddingTop: 28,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, ['Education', 'Opportunity', 'Socio-economic development'].map((t, i) => /*#__PURE__*/React.createElement(Eyebrow, {
    key: t,
    number: '0' + (i + 1),
    rule: false,
    tone: "navy"
  }, t)))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Who we are",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "From aspiration to ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "achievement."))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)'
    }
  }, /*#__PURE__*/React.createElement("p", null, "Ignite Minds Foundation is a Nigerian nonprofit committed to empowering young people through education, socio-economic development, and professional growth."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Founded by Dr. Paul Amajor, the foundation equips young Nigerians with the knowledge, skills, and opportunities needed to thrive \u2014 through strategic partnerships, mentorship programs, scholarships, and community initiatives."))), /*#__PURE__*/React.createElement(Grid, {
    min: 320,
    gap: 24,
    style: {
      marginTop: 'var(--space-16)'
    }
  }, [['Our mission', 'Empower potential.', 'To catalyse positive transformation in the lives of Nigerian youth through targeted empowerment and education initiatives.'], ['Our vision', 'Bridge the opportunity gap.', 'To bridge the gap between aspirations and opportunities, enabling young people to become active contributors to their communities and the nation.']].map(([e, t, b]) => /*#__PURE__*/React.createElement("div", {
    key: e,
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-card)',
      padding: 36,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, e), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--fs-h2)',
      lineHeight: 'var(--lh-h2)',
      letterSpacing: 'var(--ls-h2)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, b))))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Our focus",
    title: "How we create impact.",
    lead: "Three connected pathways. One purpose: giving young people the tools to shape their own futures."
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 260,
    gap: 32,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(PillarCard, {
    number: "01",
    title: "Education & learning",
    body: "Access to knowledge, mentorship, scholarships, and learning resources that help young people succeed academically."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "02",
    title: "Socio-economic empowerment",
    body: "Skills and opportunities that support financial independence and entrepreneurship."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "03",
    title: "Professional development",
    body: "Preparing Nigerian youth for careers and leadership through mentorship and professional exposure."
  }))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--navy-900)"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    inverse: true,
    eyebrow: "By the numbers",
    title: "Investing in people. Creating possibility."
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 200,
    gap: 40,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    inverse: true,
    prefix: "\u20A6",
    value: "\u2014",
    unit: "M+",
    label: "Cash contributions",
    description: "Toward youth empowerment & education initiatives."
  }), /*#__PURE__*/React.createElement(StatBlock, {
    inverse: true,
    value: "\u2014",
    unit: "+",
    label: "Scholarships facilitated",
    description: "Across Nigerian universities and American institutions."
  }), /*#__PURE__*/React.createElement(StatBlock, {
    inverse: true,
    value: "\u2014",
    unit: "+",
    label: "Youth empowered",
    description: "Through education, skills, and mentorship programs."
  }), /*#__PURE__*/React.createElement(StatBlock, {
    inverse: true,
    value: "\u2014",
    unit: "+",
    label: "Strategic alliances",
    description: "Partner foundations and national coalitions."
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 32,
      fontSize: 13,
      color: 'var(--navy-300)'
    }
  }, "Figures pending verification from the foundation.")), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Our approach to change",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "A spark. A pathway. ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "A ripple of change."))
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 220,
    gap: 32,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(PillarCard, {
    number: "01",
    icon: "arrow-right",
    title: "Support & resources",
    body: "Education programs, mentorship, partnerships."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "02",
    icon: "arrow-right",
    title: "Youth development",
    body: "Workshops, scholarships, and training programs."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "03",
    icon: "arrow-right",
    title: "Empowered youth",
    body: "Improved skills, leadership, and opportunities."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "04",
    icon: "arrow-right",
    title: "Community transformation",
    body: "Stronger communities and national development."
  }))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(Quote, {
    author: "Dr. Paul Amajor",
    role: "Founder"
  }, "When young people are empowered with education and opportunity, they become the architects of a better future.")), /*#__PURE__*/React.createElement(Section, {
    id: "join"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 24,
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Get involved"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-display-l)',
      lineHeight: 'var(--lh-display-l)',
      letterSpacing: 'var(--ls-display-l)'
    }
  }, "Join us in igniting the future."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-l)',
      color: 'var(--text-muted)'
    }
  }, "The future of Nigeria depends on the opportunities available to its young people. Meaningful change requires collaboration."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contact')
  }, "Partner with us"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "accent",
    onClick: () => go('contact')
  }, "Donate")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      fontSize: 15,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 18
  }), /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@ignitemindsfoundation.org"
  }, "info@ignitemindsfoundation.org")))));
}
window.FoundationScreen = FoundationScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Foundation.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function HomeScreen({
  go,
  openArticle
}) {
  const {
    Button,
    Eyebrow,
    Photo,
    LogoStrip,
    PillarCard,
    ServiceCard,
    Quote,
    SectionHeader,
    ArticleCard,
    TextLink,
    Badge
  } = window.DPA;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 'var(--space-16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px,100%), 1fr))',
      gap: 'clamp(40px,6vw,88px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "For emerging leaders & vision-driven organizations"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-xl)',
      lineHeight: 'var(--lh-display-xl)',
      letterSpacing: 'var(--ls-display-xl)'
    }
  }, "Break limitations. Build confidence. ", /*#__PURE__*/React.createElement("em", {
    className: "serif",
    style: {
      color: 'var(--gold-600)'
    }
  }, "Rise into purpose.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      color: 'var(--text-muted)',
      maxWidth: 540
    }
  }, "Keynotes, coaching and mentorship from a physician-executive who has spent his career helping people and organizations step into their potential."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('speaking')
  }, "Book Dr. Paul"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: () => go('coaching')
  }, "Request coaching"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    ratio: "4/5",
    placeholder: "Portrait \u2014 Dr. Paul Amajor"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -20,
      bottom: 32,
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-3)',
      padding: '16px 20px',
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      maxWidth: 300
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "gold"
  }, "2023"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)',
      lineHeight: 1.35
    }
  }, "White House Lifetime Achievement Award"))))), /*#__PURE__*/React.createElement(Section, {
    tight: true,
    style: {
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(LogoStrip, {
    title: "Trusted by",
    logos: PARTNERS
  })), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    src: A + 'photos/blog-busy-to-purposeful.jpg',
    ratio: "5/4",
    alt: "Dr. Paul at a leadership roundtable"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Hi, I\u2019m"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-h1)',
      lineHeight: 'var(--lh-h1)',
      letterSpacing: 'var(--ls-h1)'
    }
  }, "Dr. Paul Amajor, MD, FACHE"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)'
    }
  }, "As a healthcare leader, philanthropist, executive strategist, and faith-driven speaker, I have the privilege of empowering the next generation of emerging leaders and organizations to break through limitations and redefine their potential."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Whether on stage, in the boardroom, or through mentorship, I share practical wisdom that impacts lives, careers, leadership, and faith."), /*#__PURE__*/React.createElement(TextLink, {
    onClick: e => {
      e.preventDefault();
      go('about');
    }
  }, "Read my story"))), /*#__PURE__*/React.createElement(Grid, {
    min: 220,
    gap: 32,
    style: {
      marginTop: 'var(--space-24)'
    }
  }, /*#__PURE__*/React.createElement(PillarCard, {
    number: "01",
    icon: "award",
    title: "Lifetime Achievement Award",
    body: "2023 White House Lifetime Achievement Award for community service."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "02",
    icon: "briefcase",
    title: "Executive healthcare strategist",
    body: "Healthcare executive and health equity advocate."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "03",
    icon: "users",
    title: "Mentor and coach",
    body: "Mentor to young adults and emerging leaders in the U.S. and Nigeria."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "04",
    icon: "book-open",
    title: "Minister and teacher",
    body: "Youth minister and faith\u2011centered teacher."
  }))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Work with Dr. Paul",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Speaking, coaching & ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "ministry impact."))
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 300,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "mic",
    title: "Keynote speaking",
    body: "Messages that blend real-world leadership, faith, and practical strategy \u2014 helping audiences break limitations, build confidence, and pursue purpose with clarity and discipline.",
    ctaLabel: "Book Dr. Paul",
    onCta: e => {
      e.preventDefault();
      go('speaking');
    }
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "users",
    title: "1:1 coaching & mentorship",
    body: "Gain clarity on your calling, career, and next steps. Confront fears, sharpen your focus, and build the habits that move you from potential to purposeful action.",
    ctaLabel: "Request a session",
    onCta: e => {
      e.preventDefault();
      go('coaching');
    }
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    tone: "dark",
    icon: "graduation-cap",
    title: "Ignite Minds Foundation",
    body: "Empowering Nigerian youth through education, opportunity, and socio-economic development \u2014 scholarships, mentorship and community initiatives.",
    ctaLabel: "Explore the foundation",
    onCta: e => {
      e.preventDefault();
      go('foundation');
    }
  }))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(Quote, {
    author: "Dr. Paul Amajor"
  }, "Consider this your invitation to journey with me \u2014 to grow, to lead, and to make a lasting difference in the lives of others.")), /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Insights & perspectives",
    title: "Strategic thinking on leadership, health equity, and purpose-driven living.",
    action: /*#__PURE__*/React.createElement(TextLink, {
      onClick: e => {
        e.preventDefault();
        go('insights');
      }
    }, "View all insights")
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 300,
    gap: 32,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, ARTICLES.slice(0, 3).map(a => /*#__PURE__*/React.createElement(ArticleCard, _extends({
    key: a.id
  }, a, {
    onClick: e => {
      e.preventDefault();
      openArticle(a.id);
    }
  }))))), /*#__PURE__*/React.createElement(CTABand, {
    go: go
  }));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Insights.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function InsightsScreen({
  go,
  openArticle
}) {
  const {
    Tabs,
    ArticleCard,
    Input
  } = window.DPA;
  const [cat, setCat] = React.useState('all');
  const [q, setQ] = React.useState('');
  const cats = ['Leadership', 'Purpose', 'Faith'];
  const list = ARTICLES.filter(a => (cat === 'all' || a.category === cat) && a.title.toLowerCase().includes(q.toLowerCase()));
  const [feat, ...rest] = list;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "Insights & perspectives",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Strategic thinking for ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "purpose-driven"), " living."),
    lead: "Essays on leadership, health equity, faith and the habits that carry emerging leaders forward."
  }), /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 400px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: cat,
    onChange: setCat,
    items: [{
      id: 'all',
      label: 'All',
      count: ARTICLES.length
    }, ...cats.map(c => ({
      id: c,
      label: c,
      count: ARTICLES.filter(a => a.category === c).length
    }))]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 280
    }
  }, /*#__PURE__*/React.createElement(Input, {
    iconLeft: "search",
    placeholder: "Search insights",
    value: q,
    onChange: e => setQ(e.target.value),
    "aria-label": "Search insights"
  }))), !list.length && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 48,
      color: 'var(--text-muted)'
    }
  }, "No insights match \u201C", q, "\u201D."), feat && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(ArticleCard, _extends({
    layout: "horizontal"
  }, feat, {
    onClick: e => {
      e.preventDefault();
      openArticle(feat.id);
    }
  }))), rest.length > 0 && /*#__PURE__*/React.createElement(Grid, {
    min: 300,
    gap: 32,
    style: {
      marginTop: 'var(--space-16)',
      paddingTop: 'var(--space-12)',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, rest.map(a => /*#__PURE__*/React.createElement(ArticleCard, _extends({
    key: a.id
  }, a, {
    onClick: e => {
      e.preventDefault();
      openArticle(a.id);
    }
  }))))), /*#__PURE__*/React.createElement(CTABand, {
    go: go
  }));
}
function ArticleScreen({
  id,
  go,
  openArticle
}) {
  const {
    Badge,
    Photo,
    Quote,
    TextLink,
    ArticleCard,
    IconButton,
    Tooltip
  } = window.DPA;
  const a = ARTICLES.find(x => x.id === id) || ARTICLES[0];
  const more = ARTICLES.filter(x => x.id !== a.id).slice(0, 2);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    narrow: true,
    style: {
      paddingBottom: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    icon: "arrow-left",
    onClick: e => {
      e.preventDefault();
      go('insights');
    },
    size: "sm",
    style: {
      flexDirection: 'row-reverse'
    }
  }, "All insights"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      margin: '32px 0 20px',
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "tint"
  }, a.category), a.date, " \xB7 ", a.readTime), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-h1)',
      lineHeight: 'var(--lh-h1)',
      letterSpacing: 'var(--ls-h1)'
    }
  }, a.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 28,
      paddingTop: 20,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, "By Dr. Paul Amajor"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4
    }
  }, ['linkedin', 'facebook', 'mail'].map(i => /*#__PURE__*/React.createElement(Tooltip, {
    key: i,
    label: 'Share via ' + i
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: i,
    label: 'Share via ' + i,
    size: "sm"
  })))))), /*#__PURE__*/React.createElement(Container, {
    style: {
      maxWidth: 1040
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    src: a.image,
    ratio: "16/9",
    placeholder: "Article image"
  })), /*#__PURE__*/React.createElement(Section, {
    narrow: true,
    style: {
      paddingTop: 'var(--space-16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 1.75
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      color: 'var(--navy-900)'
    }
  }, a.excerpt), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      fontStyle: 'italic',
      fontSize: 15
    }
  }, "[Full article body \u2014 imported from the existing blog.]"), /*#__PURE__*/React.createElement(Quote, {
    variant: "inline",
    align: "left"
  }, "Clarity doesn\u2019t always come instantly \u2014 but it always comes to those who keep walking."))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-h2)',
      marginBottom: 'var(--space-10)'
    }
  }, "Keep reading"), /*#__PURE__*/React.createElement(Grid, {
    min: 300,
    gap: 32
  }, more.map(m => /*#__PURE__*/React.createElement(ArticleCard, _extends({
    key: m.id
  }, m, {
    layout: "horizontal",
    onClick: e => {
      e.preventDefault();
      openArticle(m.id);
    }
  }))))));
}
Object.assign(window, {
  InsightsScreen,
  ArticleScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Insights.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shared.jsx
try { (() => {
const A = '../../assets/';
const NAV = [{
  label: 'About',
  id: 'about'
}, {
  label: 'Speaking',
  id: 'speaking'
}, {
  label: 'Coaching',
  id: 'coaching'
}, {
  label: 'Foundation',
  id: 'foundation'
}, {
  label: 'Insights',
  id: 'insights'
}, {
  label: 'Contact',
  id: 'contact'
}];
const ARTICLES = [{
  id: 'busy',
  category: 'Leadership',
  title: 'Three mindset shifts to move from busy to purposeful',
  excerpt: 'Being busy is not the same as being effective. These three mindset shifts will help you move from reactionary living to intentional, purpose‑driven leadership.',
  date: 'Dec 2025',
  readTime: '5 min read',
  image: A + 'photos/blog-busy-to-purposeful.jpg'
}, {
  id: 'transition',
  category: 'Purpose',
  title: 'Finding clarity in seasons of transition',
  excerpt: 'Transitions can feel like standing between two doors—one closing, the other not yet open. Clarity doesn’t always come instantly, but there is a wise way to walk through it.',
  date: 'Nov 2025',
  readTime: '6 min read'
}, {
  id: 'faith',
  category: 'Faith',
  title: 'Bringing your faith into the workplace without compromise',
  excerpt: 'You don’t have to choose between being effective at work and faithful to your convictions. The real challenge is learning how to integrate both.',
  date: 'Oct 2025',
  readTime: '4 min read'
}, {
  id: 'beliefs',
  category: 'Leadership',
  title: 'Breaking limiting beliefs as a young leader',
  excerpt: 'In my work with young adults and emerging leaders, I’ve learned that the greatest barriers are rarely external. They are the quiet, constant thoughts we never question.',
  date: 'Sep 2025',
  readTime: '5 min read',
  image: A + 'photos/foundation-classroom.jpg'
}];
const PARTNERS = [{
  src: A + 'partners/fache.png',
  alt: 'American College of Healthcare Executives',
  height: 46
}, {
  src: A + 'partners/partner-images-1.png',
  alt: '100 Black Men, Inc.',
  height: 58
}, {
  alt: 'Rutgers Business School Executive Education'
}, {
  src: A + 'partners/partner-group-152.png',
  alt: 'Delphi Education Hub',
  height: 24
}, {
  alt: 'The Brydge Foundation'
}];
function Container({
  children,
  narrow,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: narrow ? 'var(--container-narrow)' : 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      ...style
    }
  }, children);
}
function Section({
  children,
  bg = 'var(--white)',
  tight,
  id,
  style,
  narrow
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      background: bg,
      padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Container, {
    narrow: narrow
  }, children));
}
function Grid({
  min = 280,
  gap = 24,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`,
      gap,
      ...style
    }
  }, children);
}
function PageHero({
  eyebrow,
  title,
  lead,
  children
}) {
  const {
    Eyebrow
  } = window.DPA;
  return /*#__PURE__*/React.createElement(Section, {
    style: {
      paddingBottom: 'var(--space-16)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      maxWidth: 900
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-l)',
      lineHeight: 'var(--lh-display-l)',
      letterSpacing: 'var(--ls-display-l)'
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      color: 'var(--text-muted)',
      maxWidth: 680
    }
  }, lead), children));
}
function CTABand({
  go
}) {
  const {
    Button,
    Eyebrow
  } = window.DPA;
  return /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Have an event, vision, or question?"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-display-l)',
      lineHeight: 'var(--lh-display-l)',
      letterSpacing: 'var(--ls-display-l)'
    }
  }, "I would love to ", /*#__PURE__*/React.createElement("em", {
    className: "serif"
  }, "hear from you."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contact')
  }, "Get in touch"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: () => go('speaking')
  }, "Book Dr. Paul"))));
}
function Footer({
  go
}) {
  const {
    SiteFooter
  } = window.DPA;
  return /*#__PURE__*/React.createElement(SiteFooter, {
    logoSrc: A + 'logo-white.png',
    onNavigate: go,
    email: "info.pcamajor@gmail.com",
    tagline: "Healthcare leader, philanthropist, executive strategist and faith-driven speaker \u2014 empowering emerging leaders to break limitations and rise into purpose.",
    columns: [{
      title: 'Explore',
      links: [{
        label: 'About',
        id: 'about'
      }, {
        label: 'Insights',
        id: 'insights'
      }, {
        label: 'Ignite Minds Foundation',
        id: 'foundation'
      }, {
        label: 'Contact',
        id: 'contact'
      }]
    }, {
      title: 'Work with Dr. Paul',
      links: [{
        label: 'Book for your event',
        id: 'speaking'
      }, {
        label: 'Request coaching',
        id: 'coaching'
      }, {
        label: 'Partner with the foundation',
        id: 'foundation'
      }]
    }],
    socials: [{
      icon: 'linkedin',
      label: 'LinkedIn',
      href: '#'
    }, {
      icon: 'instagram',
      label: 'Instagram',
      href: '#'
    }, {
      icon: 'youtube',
      label: 'YouTube',
      href: '#'
    }, {
      icon: 'facebook',
      label: 'Facebook',
      href: '#'
    }]
  });
}
function FormSuccess({
  title,
  body,
  onReset
}) {
  const {
    Icon,
    Button
  } = window.DPA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'flex-start',
      padding: 40,
      borderRadius: 'var(--radius-card)',
      background: 'var(--navy-50)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--status-success)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-check",
    size: 32
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--fs-h3)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, body), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: onReset
  }, "Send another"));
}
Object.assign(window, {
  A,
  NAV,
  ARTICLES,
  PARTNERS,
  Container,
  Section,
  Grid,
  PageHero,
  CTABand,
  Footer,
  FormSuccess
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shared.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Speaking.jsx
try { (() => {
function SpeakingScreen({
  go
}) {
  const {
    Button,
    PillarCard,
    Tag,
    Input,
    Select,
    Textarea,
    Radio,
    Checkbox,
    Accordion,
    SectionHeader,
    Dialog,
    Eyebrow,
    Icon
  } = window.DPA;
  const [sent, setSent] = React.useState(false);
  const [fmt, setFmt] = React.useState('Keynote');
  const [err, setErr] = React.useState({});
  const formRef = React.useRef(null);
  const submit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const n = {};
    if (!f.get('name')) n.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.get('email') || '')) n.email = 'Please enter a valid email.';
    setErr(n);
    if (!Object.keys(n).length) {
      setSent(true);
      e.target.reset();
    }
  };
  const scroll = () => {
    const el = formRef.current;
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 100,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "Speaking",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Book Dr. Paul for ", /*#__PURE__*/React.createElement("em", {
      className: "serif"
    }, "your event.")),
    lead: "Inspire your audience with messages that blend real-world leadership, faith, and practical strategy. Conferences, corporate offsites, universities, healthcare organizations and churches."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: "arrow-right",
    onClick: scroll
  }, "Check availability"))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Signature topics",
    title: "Messages audiences take home."
  }), /*#__PURE__*/React.createElement(Grid, {
    min: 240,
    gap: 32,
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(PillarCard, {
    number: "01",
    title: "Breaking limitations",
    body: "Confronting the quiet, constant beliefs that keep emerging leaders small."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "02",
    title: "From busy to purposeful",
    body: "Mindset shifts for intentional, purpose-driven leadership."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "03",
    title: "Faith at work, without compromise",
    body: "Integrating conviction and excellence in professional life."
  }), /*#__PURE__*/React.createElement(PillarCard, {
    number: "04",
    title: "Leading for health equity",
    body: "Executive strategy for healthcare organizations that serve every community."
  }))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement("div", {
    ref: formRef,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px,100%), 1fr))',
      gap: 'clamp(40px,6vw,96px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Booking request"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-h1)',
      lineHeight: 'var(--lh-h1)',
      letterSpacing: 'var(--ls-h1)'
    }
  }, "Tell us about your event."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Share a few details and our team will confirm availability, fee and logistics."), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '8px 0 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, [['Submit your request', 'Takes about two minutes.'], ['Discovery call', 'We align on audience, goals and message.'], ['Confirmation', 'Agreement, travel and tech details.']].map(([t, b], i) => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      flex: 'none',
      borderRadius: '50%',
      border: '1.5px solid var(--navy-900)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 14,
      color: 'var(--navy-900)'
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--text-muted)'
    }
  }, b))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      fontSize: 15,
      color: 'var(--text-muted)',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 18
  }), " Prefer email? ", /*#__PURE__*/React.createElement("a", {
    href: "mailto:info.pcamajor@gmail.com"
  }, "info.pcamajor@gmail.com"))), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    noValidate: true,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px,100%), 1fr))',
      gap: 20,
      padding: 'clamp(24px,4vw,40px)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      background: 'var(--white)',
      boxShadow: 'var(--shadow-2)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    name: "name",
    label: "Full name",
    required: true,
    error: err.name
  }), /*#__PURE__*/React.createElement(Input, {
    name: "org",
    label: "Organization"
  }), /*#__PURE__*/React.createElement(Input, {
    name: "email",
    type: "email",
    label: "Email",
    required: true,
    error: err.email
  }), /*#__PURE__*/React.createElement(Input, {
    name: "phone",
    type: "tel",
    label: "Phone"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--navy-900)'
    }
  }, "Format"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, ['Keynote', 'Workshop', 'Panel / fireside', 'Church / ministry', 'Commencement'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    selected: fmt === t,
    onClick: () => setFmt(t)
  }, t)))), /*#__PURE__*/React.createElement(Input, {
    name: "date",
    type: "date",
    label: "Event date",
    hint: "Approximate is fine."
  }), /*#__PURE__*/React.createElement(Select, {
    name: "size",
    label: "Audience size",
    placeholder: "Select",
    options: ['Under 50', '50–200', '200–1,000', '1,000+']
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "mode",
    variant: "card",
    direction: "row",
    defaultValue: "person",
    options: [{
      value: 'person',
      label: 'In person',
      description: 'U.S., Nigeria or international'
    }, {
      value: 'virtual',
      label: 'Virtual',
      description: 'Zoom, Teams, livestream'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Textarea, {
    name: "msg",
    label: "Audience & goals",
    rows: 4,
    placeholder: "Who will be in the room, and what should they leave with?"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Send me new insights from Dr. Paul",
    defaultChecked: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    fullWidth: true,
    iconRight: "arrow-right"
  }, "Send booking request"))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--paper)",
    narrow: true
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "FAQ",
    title: "Before you book"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement(Accordion, {
    items: [{
      question: 'Does Dr. Paul travel for events?',
      answer: 'Yes — across the United States, Nigeria and internationally. Virtual keynotes and workshops are also available.'
    }, {
      question: 'How far in advance should we book?',
      answer: 'We recommend 8–12 weeks for in-person events; shorter timelines are sometimes possible for virtual sessions.'
    }, {
      question: 'Can the message be tailored to our audience?',
      answer: 'Every engagement begins with a discovery call so the message fits your audience, theme and goals.'
    }, {
      question: 'Do you speak at faith-based events?',
      answer: 'Yes. Dr. Paul regularly ministers at churches, youth conferences and faith-centered gatherings.'
    }]
  }))), /*#__PURE__*/React.createElement(Dialog, {
    open: sent,
    onClose: () => setSent(false),
    title: "Thank you \u2014 request received.",
    description: `We’ve logged your ${fmt.toLowerCase()} request. Our team will reply within two business days to schedule a discovery call.`,
    footer: /*#__PURE__*/React.createElement(Button, {
      onClick: () => setSent(false)
    }, "Done")
  }));
}
window.SpeakingScreen = SpeakingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Speaking.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.LogoStrip = __ds_scope.LogoStrip;

__ds_ns.Photo = __ds_scope.Photo;

__ds_ns.PillarCard = __ds_scope.PillarCard;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.ICONS = __ds_scope.ICONS;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
