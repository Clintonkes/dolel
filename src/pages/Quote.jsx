import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2, Pencil, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { Field } from '@/components/ui';
import { fieldAria } from '@/lib/fieldAria';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required, todayISO } from '@/lib/validate';

const STEPS = [
  { key: 'property', title: 'The property', short: 'Property' },
  { key: 'lawn', title: 'The lawn', short: 'Lawn' },
  { key: 'services', title: 'What you need', short: 'Services' },
  { key: 'contact', title: 'How to reach you', short: 'Contact' },
  { key: 'review', title: 'Check and send', short: 'Review' },
];

const OPTIONS = {
  propertyType: ['Single-family home', 'Townhome or villa', 'HOA common area', 'Small commercial'],
  lotSize: ['Under ¼ acre', '¼ to ½ acre', '½ to 1 acre', 'Over 1 acre', 'Not sure'],
  grass: ['St. Augustine', 'Zoysia', 'Bahia', 'Centipede', 'Bermuda', 'Not sure'],
  condition: ['Kept up', 'A bit overgrown', 'Very overgrown', 'New build, no lawn yet'],
  access: ['Wide gate, a riding mower fits', 'Narrow gate, push mower only', 'No fence', 'Locked, code or key needed'],
  irrigation: ['In-ground sprinklers', 'Hose or none', 'Not sure'],
  frequency: ['Weekly', 'Every other week', 'One-time leaf'],
  start: ['As soon as possible', 'Within two weeks', 'This month', 'Just planning'],
  time: ['Morning', 'Afternoon', 'Either'],
  contactBy: ['Call', 'Text', 'Email'],
};

const EMPTY = {
  street: '',
  zip: '',
  propertyType: '',
  lotSize: '',
  grass: '',
  condition: '',
  access: '',
  dogs: false,
  irrigation: '',
  services: [],
  frequency: '',
  start: '',
  date: '',
  time: 'Either',
  name: '',
  email: '',
  phone: '',
  contactBy: 'Call',
  notes: '',
  consent: false,
};

const serviceName = (slug) => services.find((s) => s.slug === slug)?.name || slug;
const needsFrequency = (d) => d.services.includes('mowing-edging');

function validate(step, d) {
  const e = {};
  if (step === 0) {
    if (!required(d.street)) e.street = 'Enter the street address of the property.';
    if (!/^\d{5}$/.test(d.zip.trim())) e.zip = 'Enter a 5-digit ZIP code.';
    if (!d.propertyType) e.propertyType = 'Choose the type of property.';
    if (!d.lotSize) e.lotSize = 'Choose a lot size, or “Not sure”.';
  }
  if (step === 1) {
    if (!d.grass) e.grass = 'Choose a grass type, or “Not sure”.';
    if (!d.condition) e.condition = 'Tell us how the lawn looks today.';
    if (!d.access) e.access = 'Tell us how we get into the yard.';
    if (!d.irrigation) e.irrigation = 'Choose an option, or “Not sure”.';
  }
  if (step === 2) {
    if (!d.services.length) e.services = 'Choose at least one service.';
    if (needsFrequency(d) && !d.frequency) e.frequency = 'Choose how often you would like mowing.';
    if (!d.start) e.start = 'Choose when you would like to start.';
    if (d.date && d.date < todayISO()) e.date = 'Choose today or a later date.';
  }
  if (step === 3) {
    if (!required(d.name)) e.name = 'Enter your name.';
    if (!isEmail(d.email)) e.email = 'Enter an email address like name@example.com.';
    if (!isPhone(d.phone)) e.phone = 'Enter a 10-digit US phone number.';
  }
  if (step === 4) {
    if (!d.consent) e.consent = 'Please confirm we may contact you about this request.';
  }
  return e;
}

/** Radio tiles with a fieldset/legend. */
function Choices({ name, legend, options, value, onChange, error, cols = 'sm:grid-cols-2' }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined} aria-invalid={error ? 'true' : undefined}>
      <legend className="field-label">{legend}</legend>
      <div className={`grid gap-2.5 ${cols}`}>
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${value === o ? 'border-lagoon' : 'border-mist/60'}`}>
              {value === o && <span className="h-2 w-2 rounded-full bg-lagoon" />}
            </span>
            <span className="font-medium">{o}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="field-error" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </fieldset>
  );
}

function Summary({ d, step }) {
  const rows = [
    { label: 'Property', value: [d.street, d.zip].filter(Boolean).join(', '), extra: [d.propertyType, d.lotSize].filter(Boolean).join(' · ') },
    { label: 'Lawn', value: d.grass, extra: [d.condition, d.access, d.dogs ? 'Dogs in yard' : '', d.irrigation && `Irrigation: ${d.irrigation}`].filter(Boolean).join(' · ') },
    {
      label: 'Services',
      value: d.services.map(serviceName).join(', '),
      extra: [needsFrequency(d) && d.frequency ? `Mowing ${d.frequency.toLowerCase()}` : '', d.start].filter(Boolean).join(' · '),
    },
    { label: 'Contact', value: d.name, extra: [d.phone, d.email, d.contactBy && `Prefers: ${d.contactBy.toLowerCase()}`].filter(Boolean).join(' · ') },
  ];
  return (
    <div className="focus-on-light leaf leaf-lg p-7 text-ink" style={{ '--c': '#F6F2EA' }}>
      <h2 className="font-display text-xl font-semibold">Your request so far</h2>
      <p className="mt-1 text-sm text-muted">Updates as you go. Nothing is sent until the last step.</p>
      <dl className="mt-6 space-y-5">
        {rows.map((r, i) => (
          <div key={r.label} className="border-t border-line pt-4">
            <dt className={`text-xs font-semibold uppercase tracking-tag ${i === step ? 'text-lagoon' : 'text-muted'}`}>{r.label}</dt>
            <dd className="mt-1.5">
              {r.value ? <span className="font-medium">{r.value}</span> : <span className="text-muted/80">Not yet</span>}
              {r.extra && <span className="mt-1 block text-sm text-muted">{r.extra}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 border-t border-line pt-5 text-sm text-muted">
        Prefer to talk?{' '}
        <a href={site.phoneHref} className="font-semibold text-ink hover:text-lagoon">
          {site.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

function Progress({ step }) {
  const pct = Math.round(((step + 1) / STEPS.length) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <p className="font-semibold">
          Step {step + 1} of {STEPS.length}: {STEPS[step].short}
        </p>
        <p className="text-mist">{pct}%</p>
      </div>
      <div
        className="mt-3 h-3 w-full bg-line-dark"
        role="progressbar"
        aria-label="Quote progress"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        aria-valuetext={`Step ${step + 1} of ${STEPS.length}, ${STEPS[step].short}`}
      >
        <div
          className="h-full transition-[width] duration-500"
          style={{ width: `${pct}%`, background: 'repeating-linear-gradient(115deg, #F6F2EA 0 8px, #0A6A62 8px 16px)' }}
        />
      </div>
      <ol className="mt-3 hidden grid-cols-5 gap-2 text-xs sm:grid">
        {STEPS.map((s, i) => (
          <li key={s.key} aria-current={i === step ? 'step' : undefined} className={`flex items-center gap-1.5 ${i <= step ? 'font-semibold text-canvas' : 'text-mist'}`}>
            {i < step ? <Check className="h-3.5 w-3.5 text-marigold" aria-hidden="true" /> : <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
            {s.short}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Success({ result, d, onReset }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <section aria-labelledby="done-title" className="on-dark min-h-[70vh] pb-24 pt-10 sm:pt-14">
      <div className="frame grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="grid h-16 w-16 place-items-center bg-lagoon text-canvas">
            <Check className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 id="done-title" ref={ref} tabIndex={-1} className="mt-8 text-mega outline-none">
            Request received, {d.name.split(' ')[0]}.
          </h1>
          <p className="mt-6 max-w-xl text-xl text-mist">{site.formSettings.quoteReplyPromise}</p>
          {result?.reference && (
            <p className="mt-8 inline-flex flex-wrap items-center gap-3 border-2 border-dashed border-canvas px-5 py-3">
              <span className="text-sm font-semibold uppercase tracking-tag text-mist">Reference</span>
              <span className="font-display text-2xl font-bold">{result.reference}</span>
            </p>
          )}
          <ol className="mt-12 space-y-5">
            {[
              ['We review the details', 'Usually the same day. If something is unclear we call or text.'],
              ['We book the walk-through', `At a time that suits you${d.date ? `, close to ${d.date}` : ''}. About twenty minutes.`],
              ['You get a written price', 'Within one business day of the visit. Accept it and we give you a route day.'],
            ].map(([t, b], i) => (
              <li key={t} className="flex gap-5">
                <span className="font-display text-xl font-bold text-marigold">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-xl font-semibold">{t}</span>
                  <span className="text-mist">{b}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4">
            <Link to="/" className="btn-light">
              Back to home
            </Link>
            <button type="button" onClick={onReset} className="btn-ghost">
              Quote another property
            </button>
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Summary d={d} step={-1} />
        </div>
      </div>
    </section>
  );
}

export default function Quote() {
  const [params] = useSearchParams();
  const preset = params.get('service');
  const [d, setD] = useState(() => ({ ...EMPTY, services: services.some((s) => s.slug === preset) ? [preset] : [] }));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [slow, setSlow] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const headingRef = useRef(null);
  const formTop = useRef(null);
  const firstRender = useRef(true);

  const set = (k) => (v) => {
    setD((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };
  const onInput = (k) => (e) => set(k)(e.target.type === 'checkbox' ? e.target.checked : e.target.value);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    formTop.current?.scrollIntoView({ block: 'start' });
  }, [step]);

  const focusFirstError = (errs) => {
    const first = Object.keys(errs)[0];
    requestAnimationFrame(() => {
      const el = document.getElementById(first) || document.querySelector(`[name="${first}"]`);
      el?.focus();
    });
  };

  const next = () => {
    const errs = validate(step, d);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    const errs = validate(step, d);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    // Re-check every step in case something was cleared on the way back.
    for (let i = 0; i < STEPS.length - 1; i += 1) {
      const stepErrs = validate(i, d);
      if (Object.keys(stepErrs).length) {
        setErrors(stepErrs);
        setStep(i);
        return;
      }
    }
    setStatus('sending');
    setSubmitError('');
    const timer = setTimeout(() => setSlow(true), site.formSettings.slowNoticeMs);
    const notes = [
      `Property: ${d.propertyType}, ${d.lotSize}`,
      `Grass: ${d.grass}. Condition: ${d.condition}.`,
      `Access: ${d.access}${d.dogs ? '. Dogs use the yard' : ''}. Irrigation: ${d.irrigation}.`,
      `Start: ${d.start}. Contact by: ${d.contactBy}.`,
      d.notes && `Notes: ${d.notes.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      const res = await submitForm('quote', {
        address: `${d.street.trim()}, ${d.zip.trim()}`,
        name: d.name.trim(),
        email: d.email.trim(),
        phone: d.phone.trim(),
        frequency: needsFrequency(d) ? d.frequency : 'Project',
        preferred_date: d.date || null,
        preferred_time: d.time,
        service: d.services.map(serviceName).join(', '),
        lawn_size: d.lotSize,
        notes,
      });
      setResult(res);
      setStatus('done');
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again, or call us.');
      setStatus('idle');
    } finally {
      clearTimeout(timer);
      setSlow(false);
    }
  };

  const errorList = useMemo(() => Object.entries(errors).filter(([, v]) => v), [errors]);

  if (status === 'done') {
    return (
      <>
        <Seo title="Quote Request Received" description="Your Dolel LLC lawn care quote request has been received." noindex />
        <Success
          result={result}
          d={d}
          onReset={() => {
            setD(EMPTY);
            setStep(0);
            setStatus('idle');
            setResult(null);
          }}
        />
      </>
    );
  }

  const sending = status === 'sending';

  return (
    <>
      <Seo
        title="Get a Free Lawn Care Quote"
        description="Request a free lawn care quote from Dolel LLC in Jacksonville. Tell us about the property, grass and services in a few steps; we book a free walk-through and send a flat price in writing."
      />

      <header className="pb-12 pt-10 sm:pt-14">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="tag">Free quote</p>
            <h1 className="mt-5 text-mega">
              Tell us about the yard. <span className="text-lagoon">We’ll do the measuring.</span>
            </h1>
          </div>
          <p className="text-lg text-muted lg:col-span-4">Five short steps, about three minutes. A real person reviews every request and calls within one business day.</p>
        </div>
      </header>

      <div className="on-dark py-12 sm:py-16" ref={formTop} style={{ scrollMarginTop: '6rem' }}>
        <div className="frame grid gap-10 lg:grid-cols-12">
          <form noValidate onSubmit={submit} className="lg:col-span-8" aria-labelledby="step-title">
            <Progress step={step} />

            <div className="mt-10">
              <h2 id="step-title" ref={headingRef} tabIndex={-1} className="text-[2rem] outline-none sm:text-[2.5rem]">
                {STEPS[step].title}
              </h2>

              {errorList.length > 1 && (
                <div role="alert" className="mt-6 border-l-4 border-alert-soft bg-ink-2 p-4 text-alert-soft">
                  <p className="font-semibold">Please fix {errorList.length} things before continuing:</p>
                  <ul className="mt-2 list-inside list-disc text-[0.95rem]">
                    {errorList.map(([k, v]) => (
                      <li key={k}>
                        <a href={`#${k}`} onClick={(e) => { e.preventDefault(); (document.getElementById(k) || document.querySelector(`[name="${k}"]`))?.focus(); }} className="underline">
                          {v}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 space-y-8">
                {step === 0 && (
                  <>
                    <div className="grid gap-5 sm:grid-cols-[1fr_10rem]">
                      <Field id="street" label="Street address" error={errors.street}>
                        <input {...fieldAria('street', errors.street)} className="field" autoComplete="street-address" value={d.street} onChange={onInput('street')} />
                      </Field>
                      <Field id="zip" label="ZIP code" error={errors.zip}>
                        <input {...fieldAria('zip', errors.zip)} className="field" inputMode="numeric" maxLength={5} autoComplete="postal-code" value={d.zip} onChange={onInput('zip')} />
                      </Field>
                    </div>
                    <Choices name="propertyType" legend="Type of property" options={OPTIONS.propertyType} value={d.propertyType} onChange={set('propertyType')} error={errors.propertyType} />
                    <Choices name="lotSize" legend="Lot size, roughly" options={OPTIONS.lotSize} value={d.lotSize} onChange={set('lotSize')} error={errors.lotSize} cols="sm:grid-cols-3" />
                  </>
                )}

                {step === 1 && (
                  <>
                    <Choices name="grass" legend="Grass type" options={OPTIONS.grass} value={d.grass} onChange={set('grass')} error={errors.grass} cols="grid-cols-2 sm:grid-cols-3" />
                    <p className="-mt-4 text-sm text-mist">
                      Not sure? Most Jacksonville lawns are St. Augustine: wide, flat blades and runners along the soil. Our{' '}
                      <Link to="/blog/mowing-height-jacksonville-grass-types" className="link-u" target="_blank">grass guide<span className="sr-only"> (opens in a new tab)</span></Link> helps.
                    </p>
                    <Choices name="condition" legend="How does it look today?" options={OPTIONS.condition} value={d.condition} onChange={set('condition')} error={errors.condition} />
                    <Choices name="access" legend="Getting into the yard" options={OPTIONS.access} value={d.access} onChange={set('access')} error={errors.access} />
                    <Choices name="irrigation" legend="Sprinkler system" options={OPTIONS.irrigation} value={d.irrigation} onChange={set('irrigation')} error={errors.irrigation} cols="sm:grid-cols-3" />
                    <label className="choice w-fit pr-6">
                      <input type="checkbox" checked={d.dogs} onChange={onInput('dogs')} />
                      <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center border-2 ${d.dogs ? 'border-lagoon bg-lagoon text-canvas' : 'border-mist/60'}`}>
                        {d.dogs && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="font-medium">Dogs use the yard</span>
                    </label>
                  </>
                )}

                {step === 2 && (
                  <>
                    <fieldset aria-describedby={errors.services ? 'services-error' : undefined}>
                      <legend className="field-label">Services (choose any)</legend>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {services.map((s, i) => {
                          const on = d.services.includes(s.slug);
                          return (
                            <label key={s.slug} className="choice">
                              <input
                                type="checkbox"
                                name="services"
                                id={i === 0 ? 'services' : undefined}
                                checked={on}
                                onChange={() => set('services')(on ? d.services.filter((x) => x !== s.slug) : [...d.services, s.slug])}
                              />
                              <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center border-2 ${on ? 'border-lagoon bg-lagoon text-canvas' : 'border-mist/60'}`}>
                                {on && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <span>
                                <span className="block font-medium">{s.name}</span>
                                <span className={`block text-sm ${on ? 'text-muted' : 'text-mist'}`}>{s.summary.split(',')[0]}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p id="services-error" className="field-error" role="alert">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {errors.services}
                        </p>
                      )}
                    </fieldset>
                    {needsFrequency(d) && (
                      <Choices name="frequency" legend="How often should we mow?" options={OPTIONS.frequency} value={d.frequency} onChange={set('frequency')} error={errors.frequency} cols="sm:grid-cols-3" />
                    )}
                    <Choices name="start" legend="When would you like to start?" options={OPTIONS.start} value={d.start} onChange={set('start')} error={errors.start} />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="date" label="Preferred walk-through date" optional error={errors.date} hint="We confirm the exact time by phone.">
                        <input {...fieldAria('date', errors.date, 'We confirm')} type="date" min={todayISO()} className="field" value={d.date} onChange={onInput('date')} />
                      </Field>
                      <Field id="time" label="Time of day">
                        <select {...fieldAria('time')} className="field" value={d.time} onChange={onInput('time')}>
                          {OPTIONS.time.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <Field id="name" label="Your name" error={errors.name}>
                      <input {...fieldAria('name', errors.name)} className="field" autoComplete="name" value={d.name} onChange={onInput('name')} />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="phone" label="Mobile phone" error={errors.phone}>
                        <input
                          {...fieldAria('phone', errors.phone)}
                          type="tel"
                          className="field"
                          autoComplete="tel"
                          value={d.phone}
                          onChange={(e) => set('phone')(formatPhone(e.target.value))}
                        />
                      </Field>
                      <Field id="email" label="Email" error={errors.email}>
                        <input {...fieldAria('email', errors.email)} type="email" className="field" autoComplete="email" value={d.email} onChange={onInput('email')} />
                      </Field>
                    </div>
                    <Choices name="contactBy" legend="Best way to reach you" options={OPTIONS.contactBy} value={d.contactBy} onChange={set('contactBy')} cols="grid-cols-3" />
                    <Field id="notes" label="Anything we should know?" optional hint="Gate codes, problem areas, HOA rules, the best time to call.">
                      <textarea {...fieldAria('notes', null, true)} rows={4} className="field" value={d.notes} onChange={onInput('notes')} maxLength={1500} />
                    </Field>
                  </>
                )}

                {step === 4 && (
                  <>
                    <dl className="divide-y divide-line-dark border-y border-line-dark">
                      {[
                        [0, 'Property', `${d.street}, ${d.zip} · ${d.propertyType} · ${d.lotSize}`],
                        [1, 'Lawn', `${d.grass} · ${d.condition} · ${d.access} · Sprinklers: ${d.irrigation}${d.dogs ? ' · Dogs in yard' : ''}`],
                        [2, 'Services', `${d.services.map(serviceName).join(', ')}${needsFrequency(d) ? ` · Mowing ${d.frequency.toLowerCase()}` : ''} · ${d.start}${d.date ? ` · Walk-through near ${d.date}, ${d.time.toLowerCase()}` : ''}`],
                        [3, 'Contact', `${d.name} · ${d.phone} · ${d.email} · Prefers ${d.contactBy.toLowerCase()}`],
                      ].map(([i, label, value]) => (
                        <div key={label} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr_auto] sm:gap-6">
                          <dt className="font-display text-lg font-semibold">{label}</dt>
                          <dd className="text-mist">{value}</dd>
                          <dd>
                            <button type="button" onClick={() => setStep(i)} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold link-u">
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit<span className="sr-only"> {label.toLowerCase()}</span>
                            </button>
                          </dd>
                        </div>
                      ))}
                      {d.notes && (
                        <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                          <dt className="font-display text-lg font-semibold">Notes</dt>
                          <dd className="whitespace-pre-line text-mist">{d.notes}</dd>
                        </div>
                      )}
                    </dl>
                    <div>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          id="consent"
                          name="consent"
                          checked={d.consent}
                          onChange={onInput('consent')}
                          aria-invalid={errors.consent ? 'true' : undefined}
                          aria-describedby={errors.consent ? 'consent-error' : undefined}
                          className="mt-1 h-5 w-5 shrink-0 accent-[#F6F2EA]"
                        />
                        <span>
                          Dolel may contact me by phone, text or email about this request. See the{' '}
                          <Link to="/privacy" className="link-u">privacy policy</Link>.
                        </span>
                      </label>
                      {errors.consent && (
                        <p id="consent-error" className="field-error" role="alert">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {errors.consent}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {submitError && (
                <div role="alert" className="mt-8 flex items-start gap-3 border-l-4 border-alert-soft bg-ink-2 p-4 text-alert-soft">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>
                    {submitError}{' '}
                    <a href={site.phoneHref} className="font-semibold underline">
                      {site.phoneDisplay}
                    </a>
                  </p>
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-8">
                {step > 0 ? (
                  <button type="button" onClick={back} disabled={sending} className="btn-ghost disabled:opacity-50">
                    <ArrowLeft aria-hidden="true" /> Back
                  </button>
                ) : (
                  <a href={site.phoneHref} className="btn-ghost">
                    <Phone aria-hidden="true" /> Or call us
                  </a>
                )}
                <button type="submit" disabled={sending} className="btn-light min-w-[12rem] disabled:cursor-wait">
                  {sending ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : step === STEPS.length - 1 ? (
                    <>
                      Send my request <ArrowRight className="arrow" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Continue <ArrowRight className="arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 min-h-[1.5rem] text-right text-sm text-mist" aria-live="polite">
                {sending && (slow ? 'Still sending. This can take a moment; please keep this page open.' : 'Sending your request…')}
              </p>
            </div>
          </form>

          <aside aria-label="Request summary" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Summary d={d} step={step} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
