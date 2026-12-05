import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { Loading, Ph } from '@/components/ui';
import { site } from '@/config/site';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';
import { useOpenNow } from '@/lib/hooks';

const TOPICS = ['General question', 'Existing client', 'Feedback on a visit', 'Commercial or HOA enquiry', 'Careers', 'Something else'];
const { minMessageLength } = site.formSettings;
const a = site.address;

function validate(f) {
  const e = {};
  if (!required(f.name)) e.name = 'Please enter your name.';
  if (!isEmail(f.email)) e.email = 'Please enter a valid email address.';
  if (f.phone && !isPhone(f.phone)) e.phone = 'Enter a 10-digit US number, or leave this blank.';
  if (String(f.message).trim().length < minMessageLength) e.message = `Please write at least ${minMessageLength} characters.`;
  return e;
}

/** Stylised location card standing in for an embedded map. */
function MapPlaceholder() {
  const q = encodeURIComponent(`${a.street}, ${a.city}, ${a.region} ${a.postal}`);
  return (
    <figure className="relative overflow-hidden rounded-card bg-ash">
      <svg viewBox="0 0 600 340" className="h-auto w-full" aria-hidden="true">
        <defs>
          <pattern id="cm" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
            <rect width="9" height="18" fill="#2C2D2A" opacity=".03" />
          </pattern>
        </defs>
        <rect width="600" height="340" fill="url(#cm)" />
        <g fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round">
          <path d="M-20 250 C120 230 220 190 320 180 S520 150 640 90" />
          <path d="M180 -20 C200 80 230 160 260 360" />
        </g>
        <g fill="none" stroke="#DCDAD3" strokeWidth="3">
          <path d="M40 40 L560 300" />
          <path d="M420 -10 L380 360" />
          <path d="M-10 120 L610 140" />
        </g>
        <text x="40" y="236" fill="#6E6D68" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">US-29</text>
        <text x="270" y="40" fill="#6E6D68" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2" transform="rotate(80 270 40)">RTE 15</text>
        <g transform="translate(330 170)">
          <circle r="34" fill="#F5E04A" opacity=".55" />
          <path d="M0 -18 4 -4 18 0 4 4 0 18 -4 4 -18 0 -4 -4Z" fill="#2C2D2A" />
        </g>
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4 text-sm">
        <span className="text-stone">Map placeholder · {a.city}, {a.region}</span>
        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="link-u">
          Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: TOPICS[0], message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const { open } = useOpenNow(site.hours, site.timeZone);

  const on = (k) => (e) => {
    const v = k === 'phone' ? formatPhone(e.target.value) : e.target.value;
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const firstBad = Object.keys(errs)[0];
    if (firstBad) {
      document.getElementById(`c-${firstBad}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      await submitForm('contact', {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone || null,
        subject: f.subject,
        message: f.message.trim(),
      });
      setStatus('done');
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    }
  };

  const field = (k, label, props = {}, opt = false) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-2 block text-sm font-semibold">
        {label} {opt && <span className="font-normal text-graphite/55">(optional)</span>}
      </label>
      <input
        id={`c-${k}`}
        className="box-field"
        value={f[k]}
        onChange={on(k)}
        aria-invalid={errors[k] ? 'true' : undefined}
        aria-describedby={errors[k] ? `c-${k}-err` : undefined}
        {...props}
      />
      {errors[k] && (
        <p id={`c-${k}-err`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-rust">
          <AlertCircle className="h-4 w-4" aria-hidden="true" /> {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <Seo
        title="Contact Supernova LLC"
        description={`Call ${site.phoneDisplay} or send a message to Supernova LLC, lawn care and landscaping in Gainesville, VA. Office hours Mon–Fri 8–6, Sat 9–2.`}
      />

      <div className="frame grid gap-4 pt-4 lg:grid-cols-2">
        {/* Left: direct lines, dark */}
        <section aria-labelledby="contact-title" className="halo rounded-[2rem] bg-ash-2 px-6 py-12 sm:rounded-[2.5rem] sm:px-10 sm:py-16 lg:px-14">
          <p className="label text-stone">Contact</p>
          <h1 id="contact-title" className="mt-6 text-huge">Talk to a person.</h1>
          <p className="mt-6 max-w-md text-lg text-graphite/80">
            Questions, an existing visit, feedback, or just checking we cover your street. For a price, the <Link to="/quote" className="link-u">estimate request</Link> is quicker.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <a href={site.phoneHref} className="group flex flex-col justify-between gap-6 rounded-card bg-lemon p-5 text-graphite">
              <Phone className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em]">Tap to call</span>
                <span className="mt-1 block font-display text-2xl">{site.phoneDisplay}</span>
              </span>
            </a>
            <a href={site.emailHref} className="group flex flex-col justify-between gap-6 rounded-card border border-graphite/20 bg-paper p-5 hover:border-graphite">
              <Mail className="h-6 w-6 text-graphite" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone">
                  Tap to email {site.emailPlaceholder && <Ph />}
                </span>
                <span className="mt-1 block break-all font-display text-xl group-hover:text-stone">{site.email}</span>
              </span>
            </a>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="label-plain flex items-center gap-2 text-stone">
                <Clock className="h-4 w-4" aria-hidden="true" /> Office hours
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm">
                <span className={`h-2 w-2 ${open ? 'bg-lemon' : 'bg-stone/60'}`} aria-hidden="true" />
                {open ? 'Open now' : 'Closed right now'}
              </p>
              <dl className="mt-3 text-sm">
                {site.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 border-b border-line py-2">
                    <dt className="text-graphite/75">{h.short}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="label-plain flex items-center gap-2 text-stone">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Office
              </p>
              <address className="mt-2 not-italic leading-relaxed">
                {site.legalName}
                <br />
                {a.street}
                <br />
                {a.city}, {a.region} {a.postal}
              </address>
              <p className="mt-3 text-sm text-stone">By appointment only. Crews work from the field.</p>
            </div>
          </div>

          <div className="mt-10">
            <MapPlaceholder />
          </div>
        </section>

        {/* Right: short form, light */}
        <section aria-labelledby="form-title" className="rounded-[2rem] bg-ash px-6 py-12 text-graphite sm:rounded-[2.5rem] sm:px-10 sm:py-16 lg:px-14">
          {status === 'done' ? (
            <div role="status" className="flex h-full flex-col justify-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-lemon text-graphite" aria-hidden="true">
                <Check className="h-7 w-7" strokeWidth={2.5} />
              </span>
              <h2 id="form-title" className="mt-8 text-[clamp(2.2rem,4vw,3.4rem)]">Message received.</h2>
              <p className="mt-4 max-w-md text-lg text-graphite/75">
                Thanks, {f.name.split(' ')[0]}. {site.formSettings.replyPromise} If it is urgent, call {site.phoneDisplay}.
              </p>
              <button
                type="button"
                className="btn-line mt-8 self-start"
                onClick={() => {
                  setF({ name: '', email: '', phone: '', subject: TOPICS[0], message: '' });
                  setStatus('idle');
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 id="form-title" className="text-[clamp(2rem,3.5vw,3rem)]">Send a message</h2>
              <p className="mt-3 text-graphite/70">{site.formSettings.replyPromise}</p>
              <form noValidate onSubmit={submit} className="mt-10 space-y-6">
                {field('name', 'Your name', { autoComplete: 'name' })}
                <div className="grid gap-6 sm:grid-cols-2">
                  {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
                  {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, true)}
                </div>
                <div>
                  <label htmlFor="c-subject" className="mb-2 block text-sm font-semibold">What is it about?</label>
                  <select id="c-subject" className="box-field cursor-pointer" value={f.subject} onChange={on('subject')}>
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="mb-2 block text-sm font-semibold">Message</label>
                  <textarea
                    id="c-message"
                    rows={6}
                    className="box-field resize-y"
                    value={f.message}
                    onChange={on('message')}
                    maxLength={3000}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={`c-message-help${errors.message ? ' c-message-err' : ''}`}
                  />
                  <p id="c-message-help" className="mt-1.5 text-xs text-graphite/55">{f.message.trim().length} / at least {minMessageLength} characters</p>
                  {errors.message && (
                    <p id="c-message-err" className="mt-1 flex items-center gap-1.5 text-sm font-medium text-rust">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" /> {errors.message}
                    </p>
                  )}
                </div>
                {status === 'error' && (
                  <p role="alert" className="flex gap-2 border border-rust/50 bg-rust/5 p-4 text-sm text-rust">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {serverError}
                  </p>
                )}
                <button type="submit" className="btn-ink w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? <Loading>Sending…</Loading> : <>Send message <ArrowRight className="arrow h-4 w-4" aria-hidden="true" /></>}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </>
  );
}
