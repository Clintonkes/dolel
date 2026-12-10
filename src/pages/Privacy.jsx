import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const a = site.address;

const sections = [
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <h3>Quote requests</h3>
        <p>
          Your name, email, phone number, the property address and ZIP code, details about the property and lawn (type, size, grass, access, sprinklers,
          pets), the services you choose, timing preferences and any notes you add.
        </p>
        <h3>Contact messages</h3>
        <p>Your name, email, optional phone number, the topic you choose and your message.</p>
        <h3>Phone, text and email</h3>
        <p>When you contact us directly, we keep the details you give us so we can follow up and keep a record of the work.</p>
        <h3>Your browser</h3>
        <p>
          The site stores a few small choices in your browser’s local storage, such as whether you dismissed the cookie notice or the announcement bar.
          These stay on your device and are not sent to us.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul className="ticks">
        <li>To reply to you, arrange a walk-through and prepare a quote.</li>
        <li>To schedule, carry out and invoice the work you agree to.</li>
        <li>To send service notices, such as a text the evening before a visit or a weather delay.</li>
        <li>To keep records we are required to keep for tax and legal reasons.</li>
      </ul>
    ),
  },
  {
    id: 'share',
    title: 'Who we share it with',
    body: (
      <>
        <p>We do not sell or rent your personal information. We share it only:</p>
        <ul className="ticks">
          <li>with service providers that help us run the business, such as email, form-handling, scheduling and accounting tools, under their own privacy and security terms;</li>
          <li>when the law requires it, or to protect our rights, our crews or our clients.</li>
        </ul>
        <p className="ph">Owner to list the actual providers used, for example the email and invoicing services</p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: (
      <p>
        This site does not use advertising cookies or cross-site tracking. Photos load from Pexels and fonts from Google Fonts; those services receive
        standard technical information, such as your IP address, when your browser requests the files. If analytics are added later, this policy will be
        updated first.
      </p>
    ),
  },
  {
    id: 'keep',
    title: 'How long we keep it',
    body: (
      <p>
        Quote requests and messages that do not become work are deleted within 24 months. Client records are kept for as long as you are a client and for
        as long afterwards as tax and business record rules require.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <>
        <p>
          You can ask to see, correct or delete the information we hold about you, or ask us to stop texting or emailing you, at any time. Reply STOP to
          any text, or contact us using the details below. We will respond within 30 days.
        </p>
        <p>
          This site is not directed at children under 13, and we do not knowingly collect their information.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        {site.legalName}, {a.street}, {a.city}, {a.region} {a.postal}.{' '}
        <a href={site.emailHref} className="link-u">{site.email}</a> · <a href={site.phoneHref} className="link-u">{site.phoneDisplay}</a>. You can also use the{' '}
        <Link to="/contact" className="link-u">contact form</Link>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      seoTitle="Privacy Policy"
      description="How Dolel LLC collects, uses and protects information sent through dolelllc.com, by phone and by email."
      updated="2026-12-10"
      intro={`${site.legalName} (“Dolel”, “we”) collects only what you choose to send us, uses it to quote and carry out lawn care, and never sells it.`}
      sections={sections}
      other={{ href: '/terms', label: 'Terms of service' }}
    />
  );
}
