import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, Clock, Loader2, Mail, MailCheck, MapPin, Phone, Send } from 'lucide-react';
import Seo from '@/components/Seo';
import { Field } from '@/components/ui';
import { fieldAria } from '@/lib/fieldAria';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';

const TOPICS = ['A question about a service', 'I’m already a client', 'Billing', 'Storm or urgent cleanup', 'Something else'];
const EMPTY = { name: '', email: '', phone: '', subject: TOPICS[0], message: '' };
const { minMessageLength } = site.formSettings;

function validate(f) {
  const e = {};
  if (!required(f.name)) e.name = 'Enter your name.';
  if (!isEmail(f.email)) e.email = 'Enter an email address like name@example.com.';
  if (f.phone && !isPhone(f.phone)) e.phone = 'Enter a 10-digit US phone number, or leave this blank.';
  if (f.message.trim().length < minMessageLength) e.message = `Write at least ${minMessageLength} characters so we can help.`;
  return e;
}

/** Stylised map placeholder: river, streets and a pin at the shop. Links to Google Maps. */
function MapPlaceholder() {
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden border border-line"
      aria-label={`Open ${site.address.street}, ${site.address.city} in Google Maps (new tab)`}
    >
      <svg viewBox="0 0 600 300" className="block h-auto w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="300" fill="#ECE4D4" />
        <g stroke="#FFFDF8" strokeWidth="1">
          {Array.from({ length: 14 }, (_, i) => (
            <line key={`v${i}`} x1={i * 46} y1="0" x2={i * 46 - 60} y2="300" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 42} x2="600" y2={i * 42 + 18} />
          ))}
        </g>
        <path d="M600 40 C 520 70, 480 30, 440 90 S 400 200, 470 240 S 560 260, 600 300" fill="none" stroke="#ECE4D4" strokeWidth="38" />
        <path d="M0 210 L 600 150" stroke="#DCD2BF" strokeWidth="6" />
        <path d="M250 0 L 210 300" stroke="#DCD2BF" strokeWidth="6" />
        <text x="478" y="160" fill="#575B74" fontSize="12" fontWeight="600" letterSpacing="2">ST. JOHNS RIVER</text>
        <g transform="translate(236 188)">
          <circle r="34" fill="#0A6A62" opacity="0.18" />
          <path d="M0-30c-11 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-9-20-20-20Z" fill="#0A6A62" />
          <circle cy="-10" r="7" fill="#ECE4D4" />
        </g>
      </svg>
      <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-3 bg-canvas/90 px-5 py-4 text-sm">
        <span>
          <span className="block font-semibold">{site.address.street}</span>
          <span className="text-muted">
            {site.address.city}, {site.address.region} {site.address.postal}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-lagoon group-hover:underline">
          Directions <ArrowUpRight className="h-4 w-4" />
        </span>
      </span>
    </a>
  );
}

function Hours() {
  const { open, today } = useOpenNow(site.hours, site.timeZone);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Clock className="h-5 w-5 text-lagoon" aria-hidden="true" /> Office hours
        </h2>
        <span className={`inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold ${open ? 'bg-lagoon text-canvas' : 'bg-paper text-muted'}`}>
          {open ? 'Open now' : 'Closed now'}
        </span>
      </div>
      <dl className="mt-4">
        {site.hours.map((h) => {
          const isToday = today?.label === h.label;
          return (
            <div key={h.label} className={`flex justify-between gap-4 border-b border-line py-2.5 ${isToday ? 'text-ink' : 'text-muted'}`}>
              <dt className={isToday ? 'font-semibold' : ''}>
                {h.label}
                {isToday && <span className="sr-only"> (today)</span>}
              </dt>
              <dd>{h.value}</dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-3 text-sm text-muted">
        Eastern Time. Crews work outside these hours; the office answers within them.
        {site.hoursPlaceholder && <span className="ph ml-2">Hours to confirm</span>}
      </p>
    </div>
  );
}

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [submitError, setSubmitError] = useState('');
  const doneRef = useRef(null);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  const on = (k) => (e) => {
    const v = k === 'phone' ? formatPhone(e.target.value) : e.target.value;
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    setSubmitError('');
    try {
      await submitForm('contact', {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim() || null,
        subject: f.subject,
        message: f.message.trim(),
      });
      setStatus('done');
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again, or call us.');
      setStatus('idle');
    }
  };

  const sending = status === 'sending';
  const msgLen = f.message.trim().length;

  return (
    <>
      <Seo
        title="Contact Dolel LLC"
        description={`Call ${site.phoneDisplay}, email ${site.email} or send a message to Dolel LLC, lawn care at ${site.address.street}, ${site.address.city}, FL ${site.address.postal}. Office hours and directions.`}
      />

      <section aria-labelledby="contact-title" className="pb-20 pt-10 sm:pt-14">
        <div className="frame">
          <p className="tag">Contact</p>
          <h1 id="contact-title" className="mt-5 max-w-4xl text-mega">
            Talk to a person, <span className="text-lagoon">not a call center.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Questions, an existing account, a storm mess. For a price on regular service, the{' '}
            <Link to="/quote" className="link-u text-ink">quote form</Link> is quicker.
          </p>
        </div>

        <div className="frame mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a href={site.phoneHref} className="leaf leaf-lg group flex items-center gap-5 p-6 hover:[--c:#0A6A62] hover:text-canvas">
                <span className="grid h-14 w-14 shrink-0 place-items-center bg-lagoon text-canvas group-hover:bg-canvas group-hover:text-lagoon">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-[0.1em] text-muted group-hover:text-canvas">Tap to call</span>
                  <span className="block font-display text-2xl font-semibold">{site.phoneDisplay}</span>
                </span>
              </a>
              <a href={site.emailHref} className="leaf leaf-lg group flex items-center gap-5 p-6 hover:[--c:#0A6A62] hover:text-canvas">
                <span className="grid h-14 w-14 shrink-0 place-items-center bg-lagoon text-canvas group-hover:bg-canvas group-hover:text-lagoon">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold uppercase tracking-[0.1em] text-muted group-hover:text-canvas">Tap to email</span>
                  <span className="block break-all font-display text-xl font-semibold">{site.email}</span>
                </span>
              </a>
            </div>
            <Hours />
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                <MapPin className="h-5 w-5 text-lagoon" aria-hidden="true" /> Find us
              </h2>
              <div className="mt-4">
                <MapPlaceholder />
              </div>
              <p className="mt-3 text-sm text-muted">Our yard and office. Visits by appointment: crews are usually out on routes.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="leaf leaf-xl p-6 sm:p-10">
              {status === 'done' ? (
                <div className="py-6">
                  <span className="grid h-14 w-14 place-items-center bg-lagoon text-canvas">
                    <MailCheck className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 ref={doneRef} tabIndex={-1} className="mt-6 text-[2.2rem] outline-none sm:text-[2.8rem]">
                    Message sent. Thank you, {f.name.trim().split(' ')[0]}.
                  </h2>
                  <p className="mt-4 max-w-lg text-lg text-muted">{site.formSettings.replyPromise}</p>
                  <p className="mt-2 text-muted">
                    We will reply to <strong className="text-ink">{f.email}</strong>.
                  </p>
                  {f.subject === 'Storm or urgent cleanup' && (
                    <p className="mt-6 border-l-4 border-lagoon bg-canvas p-4">
                      For anything urgent, calling is fastest:{' '}
                      <a href={site.phoneHref} className="font-semibold text-lagoon underline">
                        {site.phoneDisplay}
                      </a>
                    </p>
                  )}
                  <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4">
                    <button
                      type="button"
                      className="btn-ink"
                      onClick={() => {
                        setF(EMPTY);
                        setStatus('idle');
                      }}
                    >
                      Send another message
                    </button>
                    <Link to="/" className="btn-ghost">
                      Back to home
                    </Link>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={submit} aria-labelledby="form-title">
                  <h2 id="form-title" className="text-[2rem] sm:text-[2.4rem]">
                    Send a message
                  </h2>
                  <p className="mt-2 text-muted">Five fields. A person replies within one business day.</p>
                  <div className="mt-8 grid gap-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id="c-name" label="Name" error={errors.name}>
                        <input {...fieldAria('c-name', errors.name)} className="field" autoComplete="name" value={f.name} onChange={on('name')} />
                      </Field>
                      <Field id="c-email" label="Email" error={errors.email}>
                        <input {...fieldAria('c-email', errors.email)} type="email" className="field" autoComplete="email" value={f.email} onChange={on('email')} />
                      </Field>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id="c-phone" label="Phone" optional error={errors.phone}>
                        <input {...fieldAria('c-phone', errors.phone)} type="tel" className="field" autoComplete="tel" value={f.phone} onChange={on('phone')} />
                      </Field>
                      <Field id="c-subject" label="What is it about?">
                        <select {...fieldAria('c-subject')} className="field" value={f.subject} onChange={on('subject')}>
                          {TOPICS.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <Field id="c-message" label="Message" error={errors.message} hint={`${msgLen < minMessageLength ? `At least ${minMessageLength} characters. ` : ''}${msgLen}/2000`}>
                      <textarea
                        {...fieldAria('c-message', errors.message, true)}
                        rows={6}
                        maxLength={2000}
                        className="field"
                        value={f.message}
                        onChange={on('message')}
                      />
                    </Field>
                  </div>
                  {submitError && (
                    <div role="alert" className="mt-6 flex items-start gap-3 border-l-4 border-alert bg-canvas p-4 text-alert">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <p>{submitError}</p>
                    </div>
                  )}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-xs text-sm text-muted">
                      By sending, you agree to our <Link to="/privacy" className="link-u text-ink">privacy policy</Link>.
                    </p>
                    <button type="submit" disabled={sending} className="btn-primary min-w-[11rem] disabled:cursor-wait">
                      {sending ? (
                        <>
                          <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <Send aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
            <Link to="/quote" className="mt-6 flex items-center justify-between gap-4 border border-dashed border-line p-5 hover:border-lagoon">
              <span>
                <span className="block font-display text-lg font-semibold">Need a price for regular service?</span>
                <span className="text-muted">The quote form asks the right questions about your lawn.</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-lagoon" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
