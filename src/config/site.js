/**
 * Supernova LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings all
 * live here. tailwind.config.js and vite.config.js import this file as well,
 * so a change here flows through the whole site (plus sitemap and JSON-LD) on
 * the next build. Keep this file free of imports: Node loads it at build time.
 */

export const site = {
  name: 'Supernova LLC',
  shortName: 'Supernova',
  legalName: 'Supernova LLC',
  industry: 'Lawn care & landscaping',
  tagline: 'Grounds kept to an estate standard',
  promise: 'Lawns, beds and stonework kept with the care of a private estate.',
  description:
    'Supernova LLC is a lawn care and landscaping company in Gainesville, Virginia: weekly lawn maintenance, landscape design and installation, bed care and mulching, hardscape and paver work, hedge shaping, seasonal cleanups and commercial grounds care across western Prince William County.',

  phone: '+1 (571) 247-5677',
  phoneDisplay: '(571) 247-5677',
  phoneHref: 'tel:+15712475677',
  /** PLACEHOLDER email: no address was supplied. Owner to confirm before launch. */
  email: 'hello@supernovallc.com',
  emailPlaceholder: true,
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '7501 Godfrey St Apt 301',
    city: 'Gainesville',
    region: 'VA',
    postal: '20155-4804',
    country: 'US',
    county: 'Prince William County',
  },
  // Approximate centre of Gainesville, VA 20155. Used for JSON-LD geo only.
  geo: { lat: 38.7957, lng: -77.6139 },
  timeZone: 'America/New_York',

  hours: [
    { label: 'Monday – Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '08:00', close: '18:00', value: '8:00 am – 6:00 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '09:00', close: '14:00', value: '9:00 am – 2:00 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],

  /**
   * Service area. Distances are approximate road miles from Gainesville.
   * ring 1 = weekly routes, ring 2 = weekly routes on set days, ring 3 = projects.
   */
  serviceArea: [
    { name: 'Gainesville', slug: 'gainesville', miles: 0, ring: 1, note: 'Home base. Maintenance crews are on Gainesville streets every weekday.' },
    { name: 'Haymarket', slug: 'haymarket', miles: 4, ring: 1, note: 'Weekly routes, HOA communities and larger lots off Route 15.' },
    { name: 'Linton Hall', slug: 'linton-hall', miles: 5, ring: 1, note: 'Weekly maintenance, bed care and paver patios.' },
    { name: 'Bristow', slug: 'bristow', miles: 7, ring: 1, note: 'Weekly maintenance and landscape installs in newer neighborhoods.' },
    { name: 'Catharpin', slug: 'catharpin', miles: 6, ring: 2, note: 'Acreage mowing, fence-line trimming and seasonal cleanups.' },
    { name: 'Manassas', slug: 'manassas', miles: 9, ring: 2, note: 'Residential and commercial grounds on scheduled route days.' },
    { name: 'Nokesville', slug: 'nokesville', miles: 11, ring: 2, note: 'Larger properties, hedges and fall leaf removal.' },
    { name: 'Centreville', slug: 'centreville', miles: 12, ring: 2, note: 'Maintenance routes and commercial frontages.' },
    { name: 'Warrenton', slug: 'warrenton', miles: 14, ring: 3, note: 'Design-build projects, hardscape and estate cleanups by arrangement.' },
    { name: 'Chantilly', slug: 'chantilly', miles: 17, ring: 3, note: 'Commercial grounds contracts and landscape projects.' },
  ],

  announcement: {
    text: 'Fall aeration, overseeding and leaf removal routes are filling for Gainesville and Haymarket.',
    linkLabel: 'Reserve a slot',
    href: '/quote',
  },

  /** Brand palette: white, ash, graphite and lemon. Tailwind utilities use these names. */
  colors: {
    paper: '#FFFFFF', // white canvas
    ash: '#ECEBE6', // warm ash surface
    graphite: '#2C2D2A', // charcoal ash: text and dark panels
    stone: '#6B6A64', // muted ash text (AA on white and ash)
    lemon: '#F5E04A', // the bold accent
  },

  fonts: {
    display: 'Fraunces',
    body: 'Plus Jakarta Sans',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  },

  /** Primary navigation (overlay menu, numbered). */
  nav: [
    { label: 'Services', href: '/services', note: 'Seven disciplines, one crew' },
    { label: 'Our work', href: '/gallery', note: 'Lawns, beds and stone' },
    { label: 'Pricing', href: '/pricing', note: 'How quotes are built' },
    { label: 'Service areas', href: '/service-areas', note: 'Western Prince William and beyond' },
    { label: 'About', href: '/about', note: 'Who looks after your grounds' },
    { label: 'Journal', href: '/blog', note: 'Seasonal notes for Virginia yards' },
    { label: 'Contact', href: '/contact', note: 'Ask a question' },
  ],

  footerNav: [
    {
      heading: 'Company',
      links: [
        { label: 'About Supernova', href: '/about' },
        { label: 'Our work', href: '/gallery' },
        { label: 'Journal', href: '/blog' },
      ],
    },
    {
      heading: 'Grounds care',
      links: [
        { label: 'All services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Service areas', href: '/service-areas' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      heading: 'Start here',
      links: [
        { label: 'Request an estimate', href: '/quote' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ],
    },
  ],

  formSettings: {
    /**
     * Base URL of the FastAPI backend in backend/. Leave empty here and set
     * VITE_API_URL at build time; that value takes precedence. When neither
     * is set, submitForm() runs as a placeholder and resolves successfully.
     */
    apiUrl: '',
    endpoints: { quote: '/api/bookings', contact: '/api/contacts' },
    timeoutMs: 75000,
    // Render's free tier can take a while to wake; tell the visitor after this long.
    slowNoticeMs: 6000,
    minMessageLength: 15,
    referencePrefix: 'SNV',
    replyPromise: 'Every message is read by a person at Supernova and answered within one business day.',
  },

  /** Trust signals. Everything marked placeholder must be confirmed by the owner. */
  trust: [
    { key: 'insured', label: 'Licensed & insured', detail: 'Certificate of insurance on request', placeholder: true },
    { key: 'guarantee', label: 'Workmanship guarantee', detail: 'Owner to confirm terms', placeholder: true },
    { key: 'years', label: '[X] years in Prince William', detail: 'Owner to confirm', placeholder: true },
    { key: 'stars', label: '[X.X] ★ client rating', detail: 'Link verified reviews', placeholder: true },
  ],

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works on https://clintonkes.github.io/supernova/ and at the
    // root of a custom domain.
    repoBase: 'supernova',
    githubUrl: 'https://clintonkes.github.io/supernova',
    // Custom domain (e.g. 'https://supernovallc.com'). Leave empty until the
    // domain is live; the CUSTOM_DOMAIN repo variable overrides it at build.
    domain: '',
  },
};

/** Every public route, used by the sitemap generator in vite.config.js. */
export const routes = [
  '/',
  '/about',
  '/services',
  '/services/weekly-lawn-maintenance',
  '/services/landscape-design-installation',
  '/services/bed-care-mulching',
  '/services/hardscape-pavers',
  '/services/hedge-shrub-shaping',
  '/services/seasonal-cleanups',
  '/services/commercial-grounds',
  '/pricing',
  '/gallery',
  '/service-areas',
  '/faq',
  '/blog',
  '/blog/aerate-overseed-tall-fescue-northern-virginia',
  '/blog/mulch-depth-timing-volcano-problem',
  '/quote',
  '/contact',
  '/privacy',
  '/terms',
];
