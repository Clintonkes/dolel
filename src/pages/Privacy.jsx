import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const a = site.address;

const sections = [
  {
    id: 'summary',
    title: 'The short version',
    body: (
      <>
        <p>
          {site.legalName} (“Supernova”, “we”) collects only the information you choose to send us through this website or by phone, and uses it to reply to you and to
          quote, schedule and carry out work. We do not sell your information, and this site does not use advertising or cross-site tracking cookies.
        </p>
      </>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <h3>Estimate requests</h3>
        <p>Your name, email, phone number, property address, the services you are interested in, lot size, property details, timing preferences and any notes you add.</p>
        <h3>Contact messages</h3>
        <p>Your name, email, optional phone number, the topic you choose and your message.</p>
        <h3>Technical information</h3>
        <p>
          Our hosting provider may keep standard server logs (such as IP address, browser type and pages requested) for security and reliability. Fonts are loaded from Google
          Fonts and photographs from Pexels, which receive your IP address when your browser requests those files.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>To reply to your enquiry and arrange a walk-through.</li>
        <li>To prepare estimates, schedule visits and invoice for work you approve.</li>
        <li>To send service notes about your property and confirmations of your requests.</li>
        <li>To keep records required for tax, insurance and legal purposes.</li>
      </ul>
    ),
  },
  {
    id: 'storage',
    title: 'Browser storage and cookies',
    body: (
      <p>
        This site stores a few small values in your browser’s local storage: whether you have dismissed the announcement bar and your choice on the cookie notice. These stay on your
        device and are not used to track you. You can clear them at any time in your browser settings.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We share information only with service providers who help us run the business, and only as much as they need:</p>
        <ul>
          <li>Website and form hosting, and the database that stores form submissions.</li>
          <li>An email delivery provider, to send confirmations and replies.</li>
          <li>Accounting and payment providers, if you become a client.</li>
        </ul>
        <p>We may also disclose information where the law requires it.</p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: <p>Enquiries that do not become work are deleted within 24 months. Client records are kept as long as needed for the work and for tax and legal requirements.</p>,
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <p>
        You can ask us what information we hold about you, ask us to correct it, or ask us to delete it, subject to records we must keep by law. Virginia residents may have
        additional rights under the Virginia Consumer Data Protection Act where it applies. Contact us using the details below.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>This site is intended for adults arranging services for a property. We do not knowingly collect information from children under 13.</p>,
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        {site.legalName}, {a.street}, {a.city}, {a.region} {a.postal}. Phone <a href={site.phoneHref}>{site.phoneDisplay}</a>, email{' '}
        <a href={site.emailHref}>{site.email}</a>, or use the{' '}
        <Link to="/contact">contact form</Link>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      seoTitle="Privacy Policy"
      description="How Supernova LLC collects, uses and protects information submitted through this website."
      updated="2026-12-04"
      sections={sections}
      other={{ href: '/terms', label: 'Read the terms of service' }}
    />
  );
}
