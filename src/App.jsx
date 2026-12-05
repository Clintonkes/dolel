import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';

// Home ships in the main bundle; every other page is split into its own chunk.
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const ServiceAreas = lazy(() => import('@/pages/ServiceAreas'));
const Faq = lazy(() => import('@/pages/Faq'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Quote = lazy(() => import('@/pages/Quote'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="sn-loader" aria-hidden="true" />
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
