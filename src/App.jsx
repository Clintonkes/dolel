import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';

// Home ships in the main bundle; every other page is split into its own chunk.
const loaders = {
  About: () => import('@/pages/About'),
  Services: () => import('@/pages/Services'),
  ServiceDetail: () => import('@/pages/ServiceDetail'),
  Pricing: () => import('@/pages/Pricing'),
  Gallery: () => import('@/pages/Gallery'),
  ServiceAreas: () => import('@/pages/ServiceAreas'),
  Testimonials: () => import('@/pages/Testimonials'),
  Faq: () => import('@/pages/Faq'),
  Blog: () => import('@/pages/Blog'),
  BlogPost: () => import('@/pages/BlogPost'),
  Quote: () => import('@/pages/Quote'),
  Contact: () => import('@/pages/Contact'),
  Privacy: () => import('@/pages/Privacy'),
  Terms: () => import('@/pages/Terms'),
  NotFound: () => import('@/pages/NotFound'),
};
const About = lazy(loaders.About);
const Services = lazy(loaders.Services);
const ServiceDetail = lazy(loaders.ServiceDetail);
const Pricing = lazy(loaders.Pricing);
const Gallery = lazy(loaders.Gallery);
const ServiceAreas = lazy(loaders.ServiceAreas);
const Testimonials = lazy(loaders.Testimonials);
const Faq = lazy(loaders.Faq);
const Blog = lazy(loaders.Blog);
const BlogPost = lazy(loaders.BlogPost);
const Quote = lazy(loaders.Quote);
const Contact = lazy(loaders.Contact);
const Privacy = lazy(loaders.Privacy);
const Terms = lazy(loaders.Terms);
const NotFound = lazy(loaders.NotFound);

// Fetch every page chunk once the first page has loaded, so later
// navigation renders straight away instead of showing a loader.
if (typeof window !== 'undefined') {
  const warm = () => Object.values(loaders).forEach((load) => load().catch(() => {}));
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
  if (document.readyState === 'complete') idle(warm);
  else window.addEventListener('load', () => idle(warm), { once: true });
}

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="loader" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

const page = (el) => <Suspense fallback={<PageFallback />}>{el}</Suspense>;

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={page(<About />)} />
        <Route path="services" element={page(<Services />)} />
        <Route path="services/:slug" element={page(<ServiceDetail />)} />
        <Route path="pricing" element={page(<Pricing />)} />
        <Route path="gallery" element={page(<Gallery />)} />
        <Route path="service-areas" element={page(<ServiceAreas />)} />
        <Route path="testimonials" element={page(<Testimonials />)} />
        <Route path="faq" element={page(<Faq />)} />
        <Route path="blog" element={page(<Blog />)} />
        <Route path="blog/:slug" element={page(<BlogPost />)} />
        <Route path="quote" element={page(<Quote />)} />
        <Route path="contact" element={page(<Contact />)} />
        <Route path="privacy" element={page(<Privacy />)} />
        <Route path="terms" element={page(<Terms />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  );
}
