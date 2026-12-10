import { photos } from './content';
import { MowingHeightPost, WateringPost } from './postBodies';

/**
 * Lawn notes (blog). Slugs must match postSlugs in src/config/site.js.
 * Bodies live in postBodies.jsx as JSX, so posts can use real tables and links.
 */
export const posts = [
  {
    slug: 'mowing-height-jacksonville-grass-types',
    title: 'How high to mow each Jacksonville grass, and why it matters more than fertilizer',
    excerpt: 'Most brown, thin and weedy lawns on the First Coast are cut too short. Here are the heights that keep St. Augustine, Zoysia, Bahia, Centipede and Bermuda thick.',
    date: '2026-11-18',
    readTime: '6 min read',
    category: 'Mowing',
    photo: photos.slopeMower,
    Body: MowingHeightPost,
  },
  {
    slug: 'watering-days-jacksonville-lawns',
    title: 'Watering a Jacksonville lawn: your allowed days, how much, and how to tell if it is enough',
    excerpt: 'Northeast Florida limits lawn watering to set days that change with daylight saving time. How to set the timer, how much to put down, and the signs your lawn actually wants water.',
    date: '2026-12-02',
    readTime: '7 min read',
    category: 'Irrigation',
    photo: photos.sprinklerLow,
    Body: WateringPost,
  },
];

export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
