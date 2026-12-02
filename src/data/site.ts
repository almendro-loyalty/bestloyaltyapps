export const SITE = 'https://bestloyaltyapps.com';
export const DOMAIN = 'bestloyaltyapps.com';
export const NAME = 'Window Dressing';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=bestloyaltyapps.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/window-display-ideas/', label: 'Windows' },
  { href: '/visual-merchandising-small-store/', label: 'Merchandising' },
  { href: '/increase-foot-traffic/', label: 'Foot traffic' },
  { href: '/frequent-customer-program/', label: 'Regulars' },
];

// Signature: every guide hangs a swing tag with its number («Tag 06»). Tag 05 is the window planner on the home page.
export const GUIDES = [
  { href: '/window-display-ideas/', t: 'Window display ideas', d: 'Ideas by budget and season, and how to tell which one made people stop.', tag: '01' },
  { href: '/visual-merchandising-small-store/', t: 'Visual merchandising for small stores', d: 'Reset your floor one table at a time: zones, heights, color and price.', tag: '02' },
  { href: '/boutique-marketing-ideas/', t: 'Boutique marketing ideas', d: 'From the window to the fitting room, ideas a two-person team can keep up.', tag: '03' },
  { href: '/increase-foot-traffic/', t: 'How to increase foot traffic', d: 'Get seen, get the door open, give people a reason to come back this week.', tag: '04' },
  { href: '/frequent-customer-program/', t: 'Frequent customer program', d: 'Turn the faces you already know into regulars, with a card on their phone.', tag: '06' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NAME,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hello@${DOMAIN}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NAME,
  url: `${SITE}/`,
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
