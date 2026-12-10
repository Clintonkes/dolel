/**
 * Dolel LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings all
 * live here. tailwind.config.js and vite.config.js import this file too, so a
 * change here flows through the whole site (plus sitemap and JSON-LD) on the
 * next build. Keep this file free of imports: Node loads it at build time.
 *
 * Anything marked `placeholder: true` or written in [brackets] must be
 * confirmed by the owner before launch.
 */

export const site = {
  name: 'Dolel LLC',
  shortName: 'Dolel',
  legalName: 'Dolel LLC',
  industry: 'Lawn care',
  tagline: 'Lawn care for Jacksonville’s Westside',
  promise: 'Sharp edges, clean beds and the same crew on your lawn every visit.',
  description:
    'Dolel LLC is a lawn care company on Harlow Blvd in Jacksonville, Florida: mowing and edging, shrub and hedge trimming, mulch and bed care, sod installation, yard and storm cleanup and irrigation checks for homes and small commercial properties across the Westside and nearby neighborhoods.',

  phone: '+1 (904) 520-1018',
  phoneDisplay: '(904) 520-1018',
  phoneHref: 'tel:+19045201018',

  email: 'dolelllc@proton.me',
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '4817 Harlow Blvd',
    city: 'Jacksonville',
    region: 'FL',
    postal: '32210',
    country: 'US',
    county: 'Duval County',
  },
  // Approximate position of Harlow Blvd, Jacksonville 32210. JSON-LD only.
  geo: { lat: 30.2697, lng: -81.7564 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4817+Harlow+Blvd+Jacksonville+FL+32210',
  timeZone: 'America/New_York',

  /** Office and phone hours. Placeholder schedule: owner to confirm. */
  hours: [
    { label: 'Monday – Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '07:00', close: '18:00', value: '7:00 am – 6:00 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '08:00', close: '13:00', value: '8:00 am – 1:00 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],
  hoursPlaceholder: true,

  /**
   * Service area. Miles are approximate road miles from Harlow Blvd.
   * ring 1 = weekly routes every weekday, ring 2 = set route days,
   * ring 3 = projects and cleanups by arrangement.
   */
  serviceArea: [
    { name: 'Cedar Hills', slug: 'cedar-hills', miles: 1, ring: 1, note: 'Our own streets. Crews pass through every working day.' },
    { name: 'Lakeshore', slug: 'lakeshore', miles: 3, ring: 1, note: 'Weekly mowing, edging and hedge work on mature lots.' },
    { name: 'Venetia', slug: 'venetia', miles: 4, ring: 1, note: 'Riverfront yards, big oaks and shaded St. Augustine.' },
    { name: 'Ortega', slug: 'ortega', miles: 4, ring: 1, note: 'Full-grounds care for larger historic properties.' },
    { name: 'Murray Hill', slug: 'murray-hill', miles: 5, ring: 2, note: 'Compact lots, tight gates and careful bed work.' },
    { name: 'Avondale', slug: 'avondale', miles: 6, ring: 2, note: 'Hedges, boxwood borders and weekly maintenance.' },
    { name: 'Argyle Forest', slug: 'argyle-forest', miles: 7, ring: 2, note: 'HOA-standard mowing and seasonal mulch.' },
    { name: 'Riverside', slug: 'riverside', miles: 7, ring: 2, note: 'Small yards, alley access and shrub shaping.' },
    { name: 'Orange Park', slug: 'orange-park', miles: 9, ring: 3, note: 'Sod installs, cleanups and set-day routes by arrangement.' },
    { name: 'San Marco', slug: 'san-marco', miles: 9, ring: 3, note: 'Bed renovations, sod and one-time cleanups.' },
    { name: 'Oakleaf Plantation', slug: 'oakleaf-plantation', miles: 12, ring: 3, note: 'Sod, mulch refreshes and storm cleanup projects.' },
    { name: 'Mandarin', slug: 'mandarin', miles: 13, ring: 3, note: 'Projects and cleanups booked in advance.' },
  ],

  announcement: {
    id: 'routes-open-v1',
    text: 'Now booking weekly and every-other-week mowing routes across the Westside.',
    linkLabel: 'Get a quote',
    href: '/quote',
  },

  /** Brand palette. Tailwind utilities use these names (bg-oak, text-flare…). */
  colors: {
    oak: '#101814', // night oak: page background, dark panels
    fern: '#1E2B24', // raised dark surface
    shell: '#F2ECE1', // coquina shell: light sections and text on dark
    sage: '#9DA894', // muted text on dark (AA on oak and fern)
    flare: '#FF6B2C', // the bold accent: late Florida sun
  },

  fonts: {
    display: 'Bricolage Grotesque',
    body: 'Instrument Sans',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:wght@400..700&display=swap',
  },

  /** Main links shown inside the floating pill on desktop. */
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Our work', href: '/gallery' },
    { label: 'Areas', href: '/service-areas' },
    { label: 'About', href: '/about' },
  ],
  /** Secondary links, under "More" on desktop and listed in the mobile menu. */
  navMore: [
    { label: 'Reviews', href: '/testimonials' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Lawn notes', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  footerNav: [
    {
      heading: 'Lawn care',
      links: [
        { label: 'All services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Service areas', href: '/service-areas' },
        { label: 'Get a quote', href: '/quote' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About Dolel', href: '/about' },
        { label: 'Our work', href: '/gallery' },
        { label: 'Reviews', href: '/testimonials' },
        { label: 'Lawn notes', href: '/blog' },
      ],
    },
    {
      heading: 'Help',
      links: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ],
    },
  ],

  /** Social profiles. Leave url empty until the profile exists. */
  socials: [
    { label: 'Facebook', icon: 'facebook', url: '' },
    { label: 'Instagram', icon: 'instagram', url: '' },
    { label: 'Nextdoor', icon: 'home', url: '' },
  ],

  formSettings: {
    /**
     * Optional backend base URL. VITE_API_URL at build time takes precedence.
     * When neither is set, submitForm() is a placeholder that waits briefly
     * and resolves, so visitors always see the success screen.
     */
    apiUrl: '',
    endpoints: { quote: '/api/bookings', contact: '/api/contacts' },
    timeoutMs: 60000,
    slowNoticeMs: 6000,
    minMessageLength: 15,
    referencePrefix: 'DLL',
    replyPromise: 'A real person at Dolel reads every message and replies within one business day.',
    quoteReplyPromise: 'We call or text within one business day to set up a free walk-through.',
  },

  /** Trust signals. Every item is a placeholder until the owner confirms it. */
  trust: [
    { key: 'insured', label: 'Licensed & insured', detail: '[Owner to confirm policy and license numbers]', placeholder: true },
    { key: 'guarantee', label: 'Re-cut guarantee', detail: '[Owner to confirm terms]', placeholder: true },
    { key: 'years', label: '[X] years on the Westside', detail: '[Owner to confirm]', placeholder: true },
    { key: 'stars', label: '[X.X] ★ average rating', detail: '[Link verified reviews]', placeholder: true },
  ],

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works at https://clintonkes.github.io/dolel/ and at the root
    // of the custom domain.
    repoBase: 'dolel',
    githubUrl: 'https://clintonkes.github.io/dolel',
    // Canonical URLs, Open Graph, sitemap and CNAME use this; the
    // CUSTOM_DOMAIN repo variable overrides it at build.
    domain: 'https://dolelllc.com',
  },
};

/** Service slugs, shared with src/data/services.js and the sitemap. */
export const serviceSlugs = [
  'mowing-edging',
  'shrub-hedge-trimming',
  'mulch-bed-care',
  'sod-installation',
  'yard-storm-cleanup',
  'irrigation-checks',
];

/** Blog post slugs, shared with src/data/content.js and the sitemap. */
export const postSlugs = ['mowing-height-jacksonville-grass-types', 'watering-days-jacksonville-lawns'];

/** Every public route, used by the sitemap generator in vite.config.js. */
export const routes = [
  '/',
  '/about',
  '/services',
  ...serviceSlugs.map((s) => `/services/${s}`),
  '/pricing',
  '/gallery',
  '/service-areas',
  '/testimonials',
  '/faq',
  '/blog',
  ...postSlugs.map((s) => `/blog/${s}`),
  '/quote',
  '/contact',
  '/privacy',
  '/terms',
];
