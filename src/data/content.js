import { pexels } from '@/lib/img';

/**
 * Photography. Every ID below was checked to load and to show what its alt
 * text describes. These are representative stock photos from Pexels: swap
 * them for Dolel's own job photos as they come in.
 */
export const photos = {
  heroHouse: { src: pexels(12558961), alt: 'Single-storey Florida home behind clipped hedges and a mown lawn, framed by tall palms' },
  aerialStripes: { src: pexels(37408992), alt: 'Aerial view of a mower cutting a wide green field into neat stripes' },
  riderMower: { src: pexels(13630739), alt: 'Groundskeeper on a red riding mower cutting a bright green lawn under trees' },
  slopeMower: { src: pexels(20727438), alt: 'Worker in a sun hat pushing a mower across a sloped, freshly striped lawn' },
  trimmerClose: { src: pexels(11400235), alt: 'Close view of a string trimmer head cutting grass along a road edge' },
  trimmerSpray: { src: pexels(11364122), alt: 'String trimmer throwing grass clippings as it edges a lawn beside the pavement' },
  leafTrimmer: { src: pexels(9029162), alt: 'Groundskeeper in orange work gear trimming a wide lawn beside tall trees' },
  hedgeTrimmer: { src: pexels(24595771), alt: 'Man shaping a tall green hedge with a pole hedge trimmer' },
  hedgeTall: { src: pexels(24595772), alt: 'Man trimming the top of a tall hedge wall on a narrow lawn' },
  hedgeShears: { src: pexels(38936334), alt: 'Hands using hedge shears to square off the top of a clipped hedge, dark background' },
  shrubShears: { src: pexels(5231138), alt: 'Gardener cutting a low green shrub with long-handled shears' },
  bambooShears: { src: pexels(5231048), alt: 'Gardener reaching up with loppers to cut back tall green stems' },
  mulchHands: { src: pexels(11573798), alt: 'Hands spreading dark mulch around a new planting on a green lawn' },
  mulchTexture: { src: pexels(9890699), alt: 'Close view of fresh pine bark mulch in warm light' },
  gardenerFlowers: { src: pexels(40582861), alt: 'Gardener in a hat tending a bed of pink flowering shrubs beside a tiled roof' },
  sodRoll: { src: pexels(5231236), alt: 'Landscaper kneeling to unroll a strip of fresh sod onto prepared soil' },
  stripedBackyard: { src: pexels(29052548), alt: 'Backyard lawn mown in light and dark stripes behind a white two-storey house' },
  sprinklerLow: { src: pexels(25283561), alt: 'Pop-up sprinkler head spraying a fan of water across low green grass' },
  sprinklerPost: { src: pexels(31335543), alt: 'Garden sprinkler throwing a spray of water over a trimmed lawn and hedge' },
  keyWestHouse: { src: pexels(18326885), alt: 'Two-storey white house with green shutters behind palms and tropical shrubs' },
  porchPalms: { src: pexels(18326877), alt: 'White wooden porch and front door framed by palm trunks and fronds' },
  modernPalms: { src: pexels(35361402), alt: 'Modern home with a wide lawn and a row of tall palms along the boundary' },
  whiteHouseBeds: { src: pexels(8031890), alt: 'White ranch house with mulched beds and a broad lawn under mature trees' },
  grayHouse: { src: pexels(5502214), alt: 'Grey two-storey house with a new lawn and concrete walk' },
  gardenEstate: { src: pexels(7174107), alt: 'Large house above layered garden beds, clipped shrubs and a green lawn' },
  stuccoHouse: { src: pexels(816198), alt: 'Cream stucco house above a stone wall and a smooth front lawn, palm at the edge' },
  walkPath: { src: pexels(37885541), alt: 'Stepping-stone path winding between planted beds under a large shade tree' },
  tropicalPath: { src: pexels(33686579), alt: 'Brick path curving between dense tropical plants and palms' },
  dewGrass: { src: pexels(2331196), alt: 'Close-up of broad grass blades covered in morning dew' },
  grassBlades: { src: pexels(16645548), alt: 'Dark, close view of a few long grass blades' },
  grassLow: { src: pexels(212324), alt: 'Ground-level view across a lawn of dewy grass with a soft background' },
};

/** Gallery entries. category must be one of galleryCategories (except 'All'). */
export const galleryCategories = ['All', 'Mowing', 'Hedges', 'Beds', 'Sod & water', 'Properties'];

export const gallery = [
  { ...photos.stripedBackyard, category: 'Mowing', caption: 'Stripes on a backyard lawn', tall: true },
  { ...photos.hedgeTrimmer, category: 'Hedges', caption: 'Pole trimmer on a privacy hedge' },
  { ...photos.mulchHands, category: 'Beds', caption: 'Fresh mulch around a new planting' },
  { ...photos.heroHouse, category: 'Properties', caption: 'Palms, hedges and lawn in balance' },
  { ...photos.slopeMower, category: 'Mowing', caption: 'Mowing a sloped lawn', tall: true },
  { ...photos.sodRoll, category: 'Sod & water', caption: 'Laying new sod tight' },
  { ...photos.hedgeShears, category: 'Hedges', caption: 'Squaring a hedge top by hand' },
  { ...photos.whiteHouseBeds, category: 'Properties', caption: 'Clean beds along a ranch home' },
  { ...photos.sprinklerLow, category: 'Sod & water', caption: 'Spray head aimed onto the turf, not the walk' },
  { ...photos.trimmerSpray, category: 'Mowing', caption: 'Edging along the pavement' },
  { ...photos.gardenerFlowers, category: 'Beds', caption: 'Tending a flowering shrub bed', tall: true },
  { ...photos.keyWestHouse, category: 'Properties', caption: 'Tropical planting around a two-storey home' },
  { ...photos.shrubShears, category: 'Hedges', caption: 'Shaping a low shrub border' },
  { ...photos.mulchTexture, category: 'Beds', caption: 'Pine bark mulch, two to three inches deep' },
  { ...photos.sprinklerPost, category: 'Sod & water', caption: 'Checking coverage zone by zone' },
  { ...photos.riderMower, category: 'Mowing', caption: 'Wide-area mowing on a larger lot' },
  { ...photos.gardenEstate, category: 'Properties', caption: 'Layered beds and a clipped lawn' },
  { ...photos.tropicalPath, category: 'Beds', caption: 'Planting along a brick path' },
];

/** How a new client gets started. */
export const process = [
  { step: '01', title: 'Tell us about the yard', body: 'Fill in the quote form or call. Grass type, lot size and gate width are enough to start.', time: '3 minutes' },
  { step: '02', title: 'Free walk-through', body: 'We walk the property with you, measure, note problem spots and agree what “done” looks like.', time: '20 minutes on site' },
  { step: '03', title: 'A written price', body: 'A flat per-visit or per-project price in writing, with what is included and what is not.', time: 'Within 1 business day' },
  { step: '04', title: 'Your route day', body: 'You get a fixed day, a text the evening before, and the same crew lead on your lawn.', time: 'Every visit' },
];

export const values = [
  { title: 'Same crew, same day', body: 'Routes are fixed. The people who learn where your sprinkler heads hide are the people who come back next week.' },
  { title: 'Cut for the grass you have', body: 'St. Augustine, Zoysia, Bahia and Centipede each need their own height and care. We set the deck for your lawn, not the last one.' },
  { title: 'Leave it cleaner', body: 'Clippings off the drive, gates latched, debris hauled. If we made the mess, it leaves with us.' },
  { title: 'Straight answers', body: 'If a job needs an arborist, an irrigation contractor or nothing at all, we say so instead of selling it.' },
];

/** Team placeholders. Names, photos and roles to be supplied by the owner. */
export const team = [
  { initials: 'DL', name: '[Owner name]', role: 'Founder & owner', body: '[A sentence about the owner: how they came to lawn care and what they check on every property.]' },
  { initials: 'CL', name: '[Crew lead name]', role: 'Route crew lead', body: '[A sentence about the crew lead: the routes they run and what clients ask for them by name.]' },
  { initials: 'OF', name: '[Office contact name]', role: 'Scheduling & quotes', body: '[A sentence about who answers the phone, books walk-throughs and sends invoices.]' },
];

/** Credentials. All placeholders until the owner supplies numbers and documents. */
export const credentials = [
  { label: 'Business registration', detail: 'Dolel LLC, Florida', status: '[Owner to confirm registration number]' },
  { label: 'Local business tax receipt', detail: 'City of Jacksonville / Duval County', status: '[Owner to confirm]' },
  { label: 'General liability insurance', detail: 'Certificate available on request', status: '[Owner to confirm carrier and limits]' },
  { label: 'Workers’ compensation', detail: 'Coverage or exemption', status: '[Owner to confirm]' },
];

/**
 * Testimonials. Placeholders only: paste real, verified client reviews in
 * place of these, with the client's permission. Do not invent reviews.
 */
export const testimonials = [
  { placeholder: true, quote: '[Verified client review about weekly mowing and edging goes here, in the client’s own words.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Mowing & Edging' },
  { placeholder: true, quote: '[Verified client review about a hedge or shrub job goes here.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Shrub & Hedge Trimming' },
  { placeholder: true, quote: '[Verified client review about a sod install or bed refresh goes here.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Sod Installation' },
  { placeholder: true, quote: '[Verified client review about a storm or one-time cleanup goes here.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Yard & Storm Cleanup' },
  { placeholder: true, quote: '[Verified client review about reliability, communication or the crew goes here.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Full grounds plan' },
  { placeholder: true, quote: '[Verified client review about an irrigation check goes here.]', name: '[Client first name]', area: '[Neighborhood]', service: 'Irrigation Checks' },
];

/** FAQ, grouped. The first item of each group also appears on the home page teaser. */
export const faqGroups = [
  {
    id: 'scheduling',
    title: 'Scheduling & visits',
    items: [
      { q: 'Do I need to be home when you come?', a: 'No. Most clients are at work. We need the gate unlocked or a code, pets inside, and anything you do not want mowed over picked up. We text the evening before each visit.' },
      { q: 'What happens when it rains on my route day?', a: 'Light rain, we mow. Storms or standing water, we shift the whole route by a day and text you. Cutting a soaked lawn tears the grass and ruts the soil.' },
      { q: 'How often should my lawn be cut in Jacksonville?', a: 'Weekly during the warm growing months, roughly March to November, and every other week through the cooler months when warm-season grasses slow down.' },
      { q: 'Can I pause service while I travel?', a: 'Yes. Tell us a few days ahead and we will skip or keep going, whichever you prefer. Skipping more than two weeks in summer usually means an extra-long first cut afterwards.' },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing & billing',
    items: [
      { q: 'How much does lawn care cost?', a: 'It depends on mowable area, grass type, obstacles, gate access and how often we visit. We give a flat per-visit price after a free walk-through, so the number does not change week to week.' },
      { q: 'Is there a contract?', a: '[Owner to confirm terms.] We recommend stating plainly how much notice either side gives to stop service.' },
      { q: 'How do I pay?', a: '[Owner to confirm accepted payment methods and billing schedule, for example monthly invoice by email.]' },
      { q: 'Is the walk-through really free?', a: 'Yes. A walk-through takes about twenty minutes and there is no charge or obligation.' },
    ],
  },
  {
    id: 'lawn',
    title: 'Your lawn',
    items: [
      { q: 'What grass do I have?', a: 'Most Jacksonville lawns are St. Augustine: wide, flat blades and runners on top of the soil. Zoysia is finer and denser, Bahia has tall Y-shaped seed heads, and Centipede is light green and low. We will identify it at the walk-through.' },
      { q: 'Why is my St. Augustine turning yellow or brown in patches?', a: 'Common causes are chinch bugs in sunny, dry spots, fungus in wet weather, mower scalping and uneven sprinkler coverage. We point out what we see and tell you who treats it if it is outside our work.' },
      { q: 'Do you fertilize or treat weeds and insects?', a: 'Fertilizer and pesticide applications in Florida fall under state applicator licensing. [Owner to confirm whether Dolel offers treatments.] We can refer you to a licensed provider if not.' },
      { q: 'Should clippings be bagged?', a: 'Usually not. Short clippings return nutrients to the soil. We bag on request, or after a long, wet cut that would leave clumps.' },
    ],
  },
  {
    id: 'policies',
    title: 'Policies & safety',
    items: [
      { q: 'Are you licensed and insured?', a: '[Owner to confirm license and insurance details.] We send a certificate of insurance to any client or HOA that asks.' },
      { q: 'What if I am not happy with a cut?', a: '[Owner to confirm guarantee terms.] Tell us within a day or two and we come back to fix the area.' },
      { q: 'What do you do after a hurricane or tropical storm?', a: 'Once roads are safe we work through current clients first, clearing debris and checking for damage, then take new cleanup calls in order.' },
      { q: 'Do you work for HOAs and businesses?', a: 'Yes, for small commercial properties, HOA common areas and rentals. Larger contracts are quoted after a site visit.' },
    ],
  },
];
