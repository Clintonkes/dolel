import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const sections = [
  {
    id: 'site',
    title: 'Using this website',
    body: (
      <p>
        This website gives general information about {site.legalName} and its lawn care services in and around Jacksonville, Florida. Lawn care articles
        are general guidance, not advice for a specific property. Local rules, such as watering restrictions, change; check the current rules with the
        relevant authority.
      </p>
    ),
  },
  {
    id: 'quotes',
    title: 'Quotes',
    body: (
      <>
        <p>
          Sending a quote request does not create a contract. A quote becomes an agreement only when we send you a written price after a walk-through and
          you accept it. Unless it says otherwise, a written quote is valid for 30 days.
        </p>
        <p>Prices are based on the property as seen at the walk-through. If conditions change significantly, for example after a storm, we will tell you before doing extra work.</p>
      </>
    ),
  },
  {
    id: 'service',
    title: 'Scheduled service',
    body: (
      <ul className="ticks">
        <li>We give you a regular route day. Weather or safety may move a visit; we will let you know.</li>
        <li>Please give us access on your route day: gates unlocked or a code, pets inside, and toys, hoses and objects picked up.</li>
        <li>Tell us about hidden hazards before the first visit, such as sprinkler heads at grade, invisible dog fences, low wires or septic components.</li>
        <li>Either side may end regular service with written notice. <span className="ph">Owner to confirm notice period</span></li>
      </ul>
    ),
  },
  {
    id: 'payment',
    title: 'Billing and payment',
    body: (
      <p>
        Invoices are due on the terms shown on the invoice. <span className="ph">Owner to confirm billing cycle, accepted payment methods and late fees</span>
      </p>
    ),
  },
  {
    id: 'guarantee',
    title: 'Our guarantee and your concerns',
    body: (
      <p>
        If you are not happy with a visit, tell us within 48 hours and we will come back to put it right. <span className="ph">Owner to confirm guarantee terms</span>
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Damage and liability',
    body: (
      <p>
        We take care around property and report anything we damage. We are not responsible for damage caused by hazards that were hidden or not disclosed,
        or for the health of plants and turf affected by weather, pests, disease or watering outside our control. Nothing in these terms limits rights you
        have under Florida law that cannot be limited.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of the State of Florida. Questions? <Link to="/contact" className="link-u">Contact us</Link> or call{' '}
        <a href={site.phoneHref} className="link-u">{site.phoneDisplay}</a>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      seoTitle="Terms of Service"
      description="Terms for using dolelllc.com and for Dolel LLC lawn care quotes and scheduled service in Jacksonville, Florida."
      updated="2026-12-10"
      intro="Plain-language terms for this website, our quotes and our scheduled lawn care."
      sections={sections}
      other={{ href: '/privacy', label: 'Privacy policy' }}
    />
  );
}
