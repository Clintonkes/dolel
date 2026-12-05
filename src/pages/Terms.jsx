import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const sections = [
  {
    id: 'about',
    title: 'About these terms',
    body: (
      <p>
        These terms cover your use of this website, operated by {site.legalName} of {site.address.city}, Virginia. Work we carry out on your property is governed by the written
        estimate, proposal or service agreement you accept, which takes precedence over anything on this site.
      </p>
    ),
  },
  {
    id: 'estimates',
    title: 'Estimates and information on this site',
    body: (
      <>
        <p>
          Descriptions of services, seasonal timing, plan inclusions and advice in the journal are general information. They are not a quote and may not suit every property.
          Prices are given only in a written estimate after we have assessed the property.
        </p>
        <p>Submitting an estimate request does not create a contract or reserve a slot. A booking is confirmed only when you accept a written scope and we confirm a date.</p>
      </>
    ),
  },
  {
    id: 'scheduling',
    title: 'Scheduling and weather',
    body: (
      <p>
        Outdoor work depends on weather and ground conditions. We may move a visit to the next suitable day to avoid damaging turf, beds or hardscape bases, and will let you know when
        we do.
      </p>
    ),
  },
  {
    id: 'access',
    title: 'Property access and utilities',
    body: (
      <ul>
        <li>You agree to give our crews safe access on scheduled days, and to tell us about pets, gate codes and hazards.</li>
        <li>Please mark private lines that VA811 does not locate, such as irrigation, invisible pet fences, low-voltage lighting and private gas or power lines.</li>
        <li>You are responsible for any HOA or architectural approvals the work requires; we will supply drawings and specifications to support your application.</li>
      </ul>
    ),
  },
  {
    id: 'guarantee',
    title: 'Satisfaction and guarantees',
    body: (
      <p>
        If something on a maintenance visit is not right, tell us within 48 hours and we will return to put it right. Plant warranties and hardscape workmanship guarantees, where
        offered, are set out in writing in the relevant proposal.
      </p>
    ),
  },
  {
    id: 'billing',
    title: 'Billing',
    body: <p>Maintenance is invoiced monthly for completed visits. Projects are invoiced in the stages written into the proposal. Payment terms appear on each invoice.</p>,
  },
  {
    id: 'site-use',
    title: 'Using this website',
    body: (
      <p>
        Content on this site, including text, the Supernova name and logo, is owned by {site.legalName} or used with permission. Photographs are representative stock images
        used under the Pexels license. Please do not copy site content for commercial use without permission.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        This website is provided as is. To the extent allowed by law, {site.legalName} is not liable for losses arising from use of information on this site. Nothing in these terms
        limits liability that cannot be limited under Virginia law.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and changes',
    body: (
      <p>
        These terms are governed by the laws of the Commonwealth of Virginia. We may update them from time to time; the date at the top shows the latest version. Questions?{' '}
        <Link to="/contact">Contact us</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      seoTitle="Terms of Service"
      description="Terms for using the Supernova LLC website and how estimates, scheduling, access and billing work."
      updated="2026-12-04"
      sections={sections}
      other={{ href: '/privacy', label: 'Read the privacy policy' }}
    />
  );
}
