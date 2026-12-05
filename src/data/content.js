import { pexels } from '@/lib/img';

/* ── Photography ────────────────────────────────────────────────────────────
 * Representative Pexels photography, each ID checked to resolve and to show
 * what its alt text says. Replace with Supernova job photos when available.
 */
export const photos = {
  hero: { src: pexels(259588), alt: 'Stone-fronted house set back behind a broad, even lawn and a curving driveway' },
  golden: { src: pexels(6728926), alt: 'Low view of a mower crossing sunlit grass, the operator’s legs and boots in frame' },
  piedmont: { src: pexels(2042161), alt: 'Sun setting over rolling pasture and a white barn behind a wooden fence' },
  fern: { src: pexels(1072179), alt: '' },
  sod: { src: pexels(5231239), alt: 'Hand holding a small square of fresh turf over a green lawn' },
  consult: { src: pexels(7728078), alt: 'Two people talking in a back yard, one pointing out a spot across the lawn' },
  autumnHouse: { src: pexels(1029599), alt: 'White cottage with a picket fence and a lawn scattered with autumn leaves' },
};

export const galleryCategories = ['All', 'Lawns', 'Beds & planting', 'Hardscape', 'Hedges', 'Cleanups'];

export const gallery = [
  { id: 'stripes', src: pexels(280222), category: 'Lawns', title: 'Front lawn, two-direction stripe', place: 'Representative photo', alt: 'Bright, evenly striped front lawn in front of a white house under a blue sky', w: 3, h: 2 },
  { id: 'walk', src: pexels(5997993), category: 'Hardscape', title: 'Brick walk to the front door', place: 'Representative photo', alt: 'Brick paver walkway leading across a green lawn to the front door of a new home', w: 3, h: 2 },
  { id: 'hedge', src: pexels(38936349), category: 'Hedges', title: 'Hand-finished hedge face', place: 'Representative photo', alt: 'Gardener in workwear shaping a dense green hedge with long-handled shears', w: 3, h: 2 },
  { id: 'estate', src: pexels(259588), category: 'Lawns', title: 'Estate lawn and drive', place: 'Representative photo', alt: 'Stone-fronted house set back behind a broad, even lawn and a curving driveway', w: 3, h: 2 },
  { id: 'planting', src: pexels(7728082), category: 'Beds & planting', title: 'New bed, planted to plan', place: 'Representative photo', alt: 'Gloved hands firming soil around young plants set into a freshly prepared bed', w: 3, h: 2 },
  { id: 'leaves', src: pexels(9620215), category: 'Cleanups', title: 'First fall leaf pass', place: 'Representative photo', alt: 'Worker in a red jacket using a backpack blower to clear fallen leaves from a yard', w: 3, h: 2 },
  { id: 'drive', src: pexels(1974596), category: 'Hardscape', title: 'Clean drive, framed by trees', place: 'Representative photo', alt: 'Modern white house with a wide paved driveway framed by young trees and lawn', w: 2, h: 3 },
  { id: 'shears', src: pexels(38936344), category: 'Hedges', title: 'Flat-top shear', place: 'Representative photo', alt: 'Hands guiding orange-handled hedge shears across a flat-topped hedge', w: 3, h: 2 },
  { id: 'soil', src: pexels(1301856), category: 'Beds & planting', title: 'Amending heavy clay', place: 'Representative photo', alt: 'Trowel lifting a scoop of dark, crumbly soil above a planted garden bed', w: 3, h: 2 },
  { id: 'pool', src: pexels(8143675), category: 'Lawns', title: 'Poolside lawn and specimen tree', place: 'Representative photo', alt: 'Manicured lawn with a single young tree beside a swimming pool and brick house', w: 3, h: 2 },
  { id: 'trim', src: pexels(1453499), category: 'Cleanups', title: 'Fence-line trim', place: 'Representative photo', alt: 'Man trimming grass along a fence line beside flowering shrubs', w: 3, h: 2 },
  { id: 'dusk', src: pexels(186077), category: 'Beds & planting', title: 'Foundation beds at dusk', place: 'Representative photo', alt: 'Two-storey house at dusk with a lawn and planted foundation beds lit by porch lights', w: 3, h: 2 },
  { id: 'blower', src: pexels(20805905), category: 'Cleanups', title: 'Wooded-lot leaf removal', place: 'Representative photo', alt: 'Leaves flying from a blower as a worker clears a wooded garden', w: 3, h: 2 },
  { id: 'mower', src: pexels(4162011), category: 'Lawns', title: 'Sharp blade, high cut', place: 'Representative photo', alt: 'Red walk-behind mower resting on a dense, freshly cut lawn', w: 3, h: 2 },
];

/* ── Process ─────────────────────────────────────────────────────────────── */
export const process = [
  { no: '01', title: 'Walk the grounds', text: 'We meet you on the property, measure, and listen. Twenty to forty minutes, no charge for maintenance estimates.' },
  { no: '02', title: 'Written scope', text: 'You get a written scope and price within two business days. Every bed, edge and visit spelled out.' },
  { no: '03', title: 'Same crew, set day', text: 'Your property goes on a fixed route day with the same crew, so they learn its quirks.' },
  { no: '04', title: 'Notes after every visit', text: 'A short note when something needs your attention, so small problems stay small.' },
];

/* ── FAQ (grouped) ───────────────────────────────────────────────────────── */
export const faqGroups = [
  {
    id: 'getting-started',
    title: 'Getting started',
    items: [
      { q: 'How do I get a price?', a: 'Use the estimate request form or call (571) 247-5677. For maintenance we can often price from your address and a few answers; for design, hardscape and larger cleanups we walk the property first. Estimates are free.' },
      { q: 'Which areas do you cover?', a: 'Gainesville, Haymarket, Linton Hall and Bristow are on weekly routes every weekday. Catharpin, Manassas, Nokesville and Centreville are covered on set route days, and we take projects in Warrenton and Chantilly by arrangement. See the service areas page for details.' },
      { q: 'Do I need to be home for the walk-through?', a: 'For maintenance estimates, no; leave gates unlocked and tell us about pets. For design and hardscape we would like you there, because the conversation is half the design.' },
      { q: 'Is there a contract?', a: 'Maintenance runs as a season agreement you can cancel with written notice. Projects are fixed-price proposals with a written scope. Commercial contracts are set per property.' },
    ],
  },
  {
    id: 'lawn-care',
    title: 'Lawn care',
    items: [
      { q: 'How short do you cut?', a: 'Tall fescue, the most common lawn here, is kept at three and a half to four inches through summer. Cutting higher shades the soil, holds moisture and crowds out crabgrass.' },
      { q: 'When is the best time to seed?', a: 'Late August through early October. The soil is still warm, nights are cooling and weeds are slowing down. Spring seeding works, but summer heat often kills young fescue before it roots.' },
      { q: 'Do you apply fertilizer or weed control?', a: 'Pre-emergent in beds is part of bed care. Turf fertilizer and weed-control programs depend on licensing; the owner will confirm what Supernova applies directly and what is subcontracted.' },
    ],
  },
  {
    id: 'projects',
    title: 'Design & hardscape',
    items: [
      { q: 'How far ahead should I book a patio?', a: 'Spring fills first. Booking a design in winter usually secures an April or May build. Fall is a good, quieter window for both hardscape and planting.' },
      { q: 'Who handles HOA approval?', a: 'You submit the application, since it has to come from the homeowner, and we supply the drawing, plant list and product specifications most architectural review boards ask for.' },
      { q: 'Do you call Miss Utility before digging?', a: 'Yes. Every excavation starts with a VA811 ticket, and we wait for the marks before breaking ground.' },
    ],
  },
  {
    id: 'billing',
    title: 'Scheduling & billing',
    items: [
      { q: 'How is maintenance billed?', a: 'Monthly, for the visits completed that month. Projects are billed in stages written into the proposal.' },
      { q: 'What payment methods do you take?', a: 'Payment methods are confirmed on your invoice. Ask when you book if you need a specific method.' },
      { q: 'What if I am not happy with a visit?', a: 'Tell us within 48 hours and we will come back and put it right. The workmanship guarantee terms are written into your agreement.' },
    ],
  },
];

/* ── About ───────────────────────────────────────────────────────────────── */
export const values = [
  { title: 'Cut high, edge hard', text: 'The small technical habits, like blade height and a true edge, are what make a property look kept. We do not skip them to fit another stop in.' },
  { title: 'The same faces', text: 'Your property gets a regular crew on a regular day. People who know which gate sticks and where the dog likes to dig.' },
  { title: 'Plant for here', text: 'Clay soil, humid summers, hard frosts and deer. We plant and prune for Northern Virginia, not for a catalogue.' },
  { title: 'Say it in writing', text: 'Scopes, prices and schedules are written down before work starts, so expectations are the same on both sides.' },
];

/** PLACEHOLDER team: names, roles and bios to be supplied by the owner. */
export const team = [
  { initials: 'SN', name: '[Owner name]', role: 'Founder & owner', bio: 'Owner to supply a short bio: background, how Supernova started and what they still do on site every week.', placeholder: true },
  { initials: 'CL', name: '[Crew lead name]', role: 'Maintenance crew lead', bio: 'Crew lead bio placeholder: years on the tools, the routes they run, a detail clients will recognise.', placeholder: true },
  { initials: 'PL', name: '[Project lead name]', role: 'Design & hardscape lead', bio: 'Project lead bio placeholder: training, the kind of builds they enjoy, any certifications held.', placeholder: true },
];

/** PLACEHOLDER credentials: confirm each before launch. */
export const credentials = [
  { title: 'Virginia business registration', text: 'Supernova LLC. Registration details to be confirmed by the owner.', placeholder: true },
  { title: 'General liability insurance', text: 'Certificate of insurance available on request. Carrier and limits to be confirmed.', placeholder: true },
  { title: 'Hardscape installer training', text: 'Manufacturer or industry installer certification, if held. Owner to confirm.', placeholder: true },
  { title: 'Pesticide applicator certification', text: 'Virginia certified applicator status, if held. Owner to confirm.', placeholder: true },
];

/* ── Pricing ─────────────────────────────────────────────────────────────── */
export const pricingFactors = [
  { title: 'Turf area & terrain', text: 'Square footage matters, but so do slopes, ditches and how many obstacles there are to trim around.' },
  { title: 'Bed length & detail', text: 'Linear feet of bed edge, the number of shrubs, and how much hand work the planting needs.' },
  { title: 'Visit frequency', text: 'Weekly visits cost less per visit than every other week, because the grass is never overgrown.' },
  { title: 'Access & haul-away', text: 'Gate widths, steep drives and how much debris has to be hauled off site.' },
  { title: 'Materials', text: 'For projects: mulch type and volume, plant sizes, paver line and base depth.' },
];

/** Plan comparison. Prices are deliberately not published: each property is quoted after a walk-through. */
export const plans = [
  { id: 'kept', name: 'Kept', blurb: 'The lawn, handled weekly.', best: 'Smaller lots and townhomes' },
  { id: 'estate', name: 'Estate', blurb: 'Lawn and beds on one schedule.', best: 'Most single-family homes', featured: true },
  { id: 'grounds', name: 'Grounds', blurb: 'The whole property, all year.', best: 'Large lots, acreage, HOAs' },
];

export const planRows = [
  { label: 'Weekly mowing, trimming, edging, blow-off', values: [true, true, true] },
  { label: 'Visit notes on problems spotted', values: [true, true, true] },
  { label: 'Spring cleanup', values: [false, true, true] },
  { label: 'Spring bed refresh with mulch', values: [false, true, true] },
  { label: 'Monthly bed weeding', values: [false, true, true] },
  { label: 'Hedge & shrub shaping', values: ['Add-on', '1 visit', '2–3 visits'] },
  { label: 'Fall leaf removal', values: ['Add-on', '1 pass', '2–3 passes'] },
  { label: 'Fall bed refresh', values: [false, false, true] },
  { label: 'Winter property checks', values: [false, false, true] },
  { label: 'Priority scheduling for projects', values: [false, false, true] },
];

export const projectPricing = [
  { title: 'Landscape design & installation', text: 'Design fee quoted separately; installation priced as a fixed proposal once the plan is approved.' },
  { title: 'Hardscape & pavers', text: 'Fixed-price proposal with drawing and written scope. Staged payments tied to milestones.' },
  { title: 'One-off cleanups', text: 'Priced per job after a look at the property, or from photos for straightforward work.' },
  { title: 'Commercial grounds', text: 'Monthly contract priced to a written scope and site map; bid packages welcome.' },
];

/* ── Journal ─────────────────────────────────────────────────────────────── */
export const posts = [
  {
    slug: 'aerate-overseed-tall-fescue-northern-virginia',
    title: 'Aerating and overseeding tall fescue in Northern Virginia',
    dek: 'Why late summer is the window, what the machine actually does, and the four weeks after seeding that decide whether it works.',
    date: '2026-08-18',
    read: '6 min read',
    tag: 'Lawn care',
    image: pexels(5231239),
    alt: 'Hand holding a small square of fresh turf over a green lawn',
    body: [
      { t: 'p', text: 'Most lawns in Gainesville, Haymarket and Bristow are tall fescue. It is a cool-season grass: it grows hardest in spring and fall and sulks through July and August. It also does not spread much on its own, so thin patches stay thin unless you add seed. That is why the late-summer aerate-and-overseed is the single most useful thing you can do for a fescue lawn here.' },
      { t: 'h2', text: 'Why late August to early October' },
      { t: 'p', text: 'New fescue needs warm soil to germinate and cool air to grow. Late summer gives you both. Seed sown in this window has two full months to root before frost and another cool spring to thicken before its first summer. Spring seeding can work, but young grass often meets July heat before its roots are deep enough to survive it.' },
      { t: 'p', text: 'Crabgrass is also slowing down by September, so the new seed is not competing with it for light and water.' },
      { t: 'h2', text: 'What core aeration actually does' },
      { t: 'p', text: 'Our clay soils compact under foot traffic, mowers and summer storms. A core aerator pulls finger-sized plugs out of the soil, which opens room for air, water and roots and gives new seed a protected pocket to land in. Leave the plugs on the lawn. They break down within a couple of weeks and return soil to the surface.' },
      { t: 'ul', items: ['Aerate when the soil is moist, a day or two after rain or a deep watering. Dry clay will not let the tines in.', 'Mark irrigation heads, invisible fence lines and shallow cables before the machine goes over them.', 'Make two passes in different directions on compacted areas.'] },
      { t: 'h2', text: 'Seed: what and how much' },
      { t: 'p', text: 'Use a blend of turf-type tall fescue cultivars rather than a single variety, so one disease does not take the whole lawn. Check the label for weed seed and "other crop" content; good seed lists both near zero. As a rough guide:' },
      { t: 'table', head: ['Lawn condition', 'Typical rate'], rows: [['Thin but mostly covered', 'About 3–4 lb per 1,000 sq ft'], ['Patchy, 30–50% bare', 'About 5–6 lb per 1,000 sq ft'], ['Bare soil, new lawn', 'Follow the label for new seeding, often 6–8 lb']] },
      { t: 'p', text: 'Spread half the seed in one direction and half at right angles so you do not end up with stripes of bare soil.' },
      { t: 'h2', text: 'The four weeks that decide it' },
      { t: 'ol', items: ['Keep the top half-inch of soil damp. That usually means short, light waterings once or twice a day for the first two to three weeks, not one long soak.', 'Hold off mowing until the new grass is about four inches tall, then cut with a sharp blade at the high setting.', 'Keep leaves off. A single wet layer of oak leaves can smother seedlings in a few days, so plan your first leaf pass early.', 'Do not apply a standard crabgrass pre-emergent in fall over new seed; it stops grass seed germinating too.'] },
      { t: 'blockquote', text: 'Seed is cheap compared to the water and patience it needs. Most failed overseeding jobs fail because the seedbed dried out in week two.' },
      { t: 'h2', text: 'When to call someone' },
      { t: 'p', text: 'If more than half the lawn is bare, if there is standing water after rain, or if the same patches die back every summer, the fix may be grading, drainage or a soil problem rather than more seed. That is worth a look before you spend money on another bag.' },
    ],
  },
  {
    slug: 'mulch-depth-timing-volcano-problem',
    title: 'Mulch done right: depth, timing and the volcano problem',
    dek: 'How much mulch your beds really need, when to put it down, and why the mounds around so many local trees do more harm than good.',
    date: '2026-03-09',
    read: '5 min read',
    tag: 'Beds & planting',
    image: pexels(1301856),
    alt: 'Trowel lifting a scoop of dark, crumbly soil above a planted garden bed',
    body: [
      { t: 'p', text: 'Every spring the same scene plays out across Prince William County: trucks of fresh mulch, beds topped up for the season, and tree trunks buried in brown cones a foot high. Mulch is one of the best things you can do for a planting bed. Too much of it, in the wrong place, is one of the worst.' },
      { t: 'h2', text: 'What mulch is for' },
      { t: 'ul', items: ['Holding moisture in the soil through hot, dry spells.', 'Keeping soil temperature steadier through freeze and thaw.', 'Shading out weed seeds so fewer germinate.', 'Slowly adding organic matter to heavy clay as it breaks down.'] },
      { t: 'h2', text: 'The right depth is two to three inches' },
      { t: 'p', text: 'That is total depth, including whatever is left from last year. Below two inches, weeds push through. Above three or four, water and air struggle to reach the roots, and many shrubs start rooting up into the mulch itself, where they dry out in summer.' },
      { t: 'p', text: 'Before you add anything, push a finger down into the bed. If there are already two inches of mulch, rake it to loosen and refresh the colour, and only top up the thin spots.' },
      { t: 'h2', text: 'The volcano problem' },
      { t: 'p', text: 'Mulch piled against a trunk holds moisture against bark that is not built to stay wet. Over time that invites rot, insects and rodents, and can encourage girdling roots that circle and strangle the tree. Keep mulch pulled back a few inches from the trunk so the root flare, where the trunk widens at the base, stays visible.' },
      { t: 'blockquote', text: 'Mulch should look like a donut around a tree, not a volcano.' },
      { t: 'h2', text: 'When to mulch' },
      { t: 'table', head: ['Timing', 'Why'], rows: [['Late March to April', 'Soil has started to warm; mulch then holds moisture into summer and blocks early weeds.'], ['October', 'A light top-up insulates roots before winter and tidies beds after the leaves are cleared.'], ['Avoid mid-summer', 'Heavy new layers on dry soil can shed water instead of letting it soak in.']] },
      { t: 'h2', text: 'Which mulch' },
      { t: 'p', text: 'Double-shredded hardwood knits together and stays put on slopes. Dyed mulches hold their colour longer through the season. Pine fines and pine bark suit acid-loving plants like azaleas and rhododendrons. Whatever you choose, cut a clean edge first so the mulch has a lip to sit behind and does not wash onto the lawn in the first storm.' },
      { t: 'h2', text: 'If your beds are already too deep' },
      { t: 'p', text: 'Pull some off. Removing old layers is real labour, but it is the only fix for beds that have been topped up every year for a decade. Do it before adding anything new, and you will likely need less fresh mulch than you expect.' },
    ],
  },
];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
