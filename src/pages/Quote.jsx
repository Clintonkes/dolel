import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { Icon, Loading, StripeRule } from '@/components/ui';
import { services } from '@/data/services';
import { site } from '@/config/site';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required, todayISO } from '@/lib/validate';
import { formatDate } from '@/lib/date';

/* ── Options ─────────────────────────────────────────────────────────────── */
const PROPERTY_TYPES = ['Single-family home', 'Townhouse', 'HOA common area', 'Commercial property'];
const LOT_SIZES = ['Under ¼ acre', '¼ – ½ acre', '½ – 1 acre', '1 – 2 acres', 'Over 2 acres', 'Not sure'];
const CONDITIONS = [
  { v: 'Well kept', d: 'Just needs someone reliable' },
  { v: 'Needs some work', d: 'A season of catching up' },
  { v: 'Overgrown', d: 'Needs a reset first' },
];
const FREQUENCIES = ['Weekly', 'Every other week', 'One-time visit'];
const HARDSCAPE = ['New patio', 'Walkway', 'Seat or retaining wall', 'Repair / re-level pavers'];
const CLEANUP = ['Spring cleanup', 'Fall leaf removal', 'Both'];
const MULCH = ['Double-shredded hardwood', 'Black dyed', 'Brown dyed', 'Pine fines', 'Recommend for me'];
const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $30k', '$30k+', 'Not sure yet'];
const WINDOWS = ['Morning (8–11)', 'Midday (11–2)', 'Afternoon (2–6)', 'Any time'];
const CONTACT_BY = ['Phone call', 'Text message', 'Email'];

const STEPS = [
  { id: 'services', title: 'Services', hint: 'What should we look at?' },
  { id: 'property', title: 'Property', hint: 'Tell us about the grounds' },
  { id: 'details', title: 'Details', hint: 'A few specifics' },
  { id: 'timing', title: 'Timing', hint: 'When works for you' },
  { id: 'contact', title: 'Contact', hint: 'Where to send the estimate' },
];

const blank = {
  services: [],
  propertyType: '',
  address: '',
  lotSize: '',
  condition: '',
  slopes: '',
  gate: '',
  pets: '',
  frequency: '',
  hardscape: '',
  hardscapeSize: '',
  cleanup: '',
  mulch: '',
  budget: '',
  startDate: '',
  window: '',
  hoa: '',
  name: '',
  email: '',
  phone: '',
  contactBy: 'Phone call',
  notes: '',
  consent: false,
};

const has = (d, slug) => d.services.includes(slug);

function validate(step, d) {
  const e = {};
  if (step === 0) {
    if (!d.services.length) e.services = 'Choose at least one service.';
    if (!d.propertyType) e.propertyType = 'Choose a property type.';
  }
  if (step === 1) {
    if (!required(d.address) || d.address.trim().length < 6) e.address = 'Enter the property’s street address.';
    if (!d.lotSize) e.lotSize = 'Choose an approximate lot size.';
    if (!d.condition) e.condition = 'Choose the closest description.';
  }
  if (step === 2) {
    if (has(d, 'weekly-lawn-maintenance') && !d.frequency) e.frequency = 'Choose how often.';
    if (has(d, 'hardscape-pavers') && !d.hardscape) e.hardscape = 'Choose the type of hardscape work.';
    if (has(d, 'seasonal-cleanups') && !d.cleanup) e.cleanup = 'Choose which cleanup.';
    if (has(d, 'landscape-design-installation') && !d.budget) e.budget = 'Choose a budget range, or “Not sure yet”.';
  }
  if (step === 3) {
    if (d.startDate && d.startDate < todayISO()) e.startDate = 'Choose today or a later date.';
    if (!d.window) e.window = 'Choose a time window for the walk-through.';
  }
  if (step === 4) {
    if (!required(d.name)) e.name = 'Enter your name.';
    if (!isEmail(d.email)) e.email = 'Enter a valid email address, like name@example.com.';
    if (!isPhone(d.phone)) e.phone = 'Enter a 10-digit US phone number.';
    if (!d.consent) e.consent = 'Please confirm we may contact you about this estimate.';
  }
  return e;
}

/* ── Field pieces ────────────────────────────────────────────────────────── */
function Err({ id, msg }) {
  if (!msg) return null;
  return (
    <p id={id} className="field-error">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {msg}
    </p>
  );
}

/** A group of square option tiles (radio or checkbox semantics). */
function Choice({ name, legend, options, value, onChange, error, multiple = false, cols = 'sm:grid-cols-2', hint }) {
  const errId = `${name}-err`;
  return (
    <fieldset aria-describedby={error ? errId : undefined}>
      <legend className="field-label">
        {legend}
        {hint && <span className="ml-2 normal-case tracking-normal text-stone/80">{hint}</span>}
      </legend>
      <div className={`mt-1 grid gap-2 ${cols}`}>
        {options.map((o) => {
          const v = typeof o === 'string' ? o : o.v;
          const d = typeof o === 'string' ? null : o.d;
          const checked = multiple ? value.includes(v) : value === v;
          return (
            <label
              key={v}
              className={`relative flex min-h-[56px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-graphite ${
                checked ? 'border-graphite bg-lemon-soft' : error ? 'border-rust/70' : 'border-line bg-ash-2 hover:border-graphite/40'
              }`}
            >
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={v}
                checked={checked}
                onChange={() => onChange(multiple ? (checked ? value.filter((x) => x !== v) : [...value, v]) : v)}
                className="sr-only"
              />
              <span className={`grid h-5 w-5 shrink-0 place-items-center border ${checked ? 'border-graphite bg-graphite text-lemon' : 'border-graphite/40 bg-paper'} ${multiple ? 'rounded-md' : 'rounded-full'}`} aria-hidden="true">
                {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span>
                <span className="block">{v}</span>
                {d && <span className="block text-sm text-stone">{d}</span>}
              </span>
            </label>
          );
        })}
      </div>
      <Err id={errId} msg={error} />
    </fieldset>
  );
}

function Text({ id, label, error, hint, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {hint && <span className="ml-2 normal-case tracking-normal text-stone/80">{hint}</span>}
      </label>
      <input id={id} name={id} className="field" aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      <Err id={`${id}-err`} msg={error} />
    </div>
  );
}

/* ── Summary ─────────────────────────────────────────────────────────────── */
function summaryRows(d) {
  const names = d.services.map((s) => services.find((x) => x.slug === s)?.short).filter(Boolean);
  return [
    ['Services', names.join(', ')],
    ['Property', d.propertyType],
    ['Address', d.address],
    ['Lot size', d.lotSize],
    ['Condition', d.condition],
    ['Frequency', d.frequency],
    ['Hardscape', [d.hardscape, d.hardscapeSize && `${d.hardscapeSize} sq ft`].filter(Boolean).join(', ')],
    ['Cleanup', d.cleanup],
    ['Mulch', d.mulch],
    ['Design budget', d.budget],
    ['Start', d.startDate ? formatDate(d.startDate) : ''],
    ['Walk-through', d.window],
    ['Name', d.name],
  ].filter(([, v]) => v);
}

function Summary({ d, step }) {
  const rows = summaryRows(d);
  return (
    <div className="rounded-card border border-line bg-ash-2">
      <div className="p-6">
        <StripeRule className="mb-5 w-full" />
        <p className="label-plain text-stone">Your request so far</p>
        {rows.length ? (
          <dl className="mt-4 divide-y divide-line text-sm" aria-live="polite">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5">
                <dt className="text-stone">{k}</dt>
                <dd className="break-words text-graphite">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-sm text-graphite/70">Choose services to start building your estimate request.</p>
        )}
        <p className="mt-6 text-xs text-stone">
          Step {step + 1} of {STEPS.length}. Estimates are free; nothing is booked until you approve a written scope.
        </p>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function Quote() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [d, setD] = useState(() => {
    const pre = params.get('service');
    return { ...blank, services: services.some((s) => s.slug === pre) ? [pre] : [] };
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [slow, setSlow] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const headRef = useRef(null);
  const first = useRef(true);

  const set = (k) => (v) => {
    setD((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const setInput = (k) => (e) => set(k)(e.target.type === 'checkbox' ? e.target.checked : e.target.value);

  // Move focus to the step heading on step change (not on first render).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step, status]);

  const pct = status === 'done' ? 100 : Math.round((step / STEPS.length) * 100);
  const needsDetails = useMemo(
    () => ['weekly-lawn-maintenance', 'hardscape-pavers', 'seasonal-cleanups', 'bed-care-mulching', 'landscape-design-installation'].some((s) => d.services.includes(s)),
    [d.services],
  );

  const next = () => {
    const e = validate(step, d);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"], .field-error')?.closest('fieldset, div')?.querySelector('input, select, textarea')?.focus());
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) return next();
    const e = validate(step, d);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('sending');
    setServerError('');
    const timer = setTimeout(() => setSlow(true), site.formSettings.slowNoticeMs);
    const extra = [
      `Property type: ${d.propertyType}`,
      `Condition: ${d.condition}`,
      d.slopes && `Steep slopes: ${d.slopes}`,
      d.gate && `Gate 48in or wider: ${d.gate}`,
      d.pets && `Pets in yard: ${d.pets}`,
      d.hardscape && `Hardscape: ${d.hardscape}${d.hardscapeSize ? `, about ${d.hardscapeSize} sq ft` : ''}`,
      d.cleanup && `Cleanup: ${d.cleanup}`,
      d.mulch && `Mulch preference: ${d.mulch}`,
      d.budget && `Design budget: ${d.budget}`,
      d.hoa && `HOA approval needed: ${d.hoa}`,
      `Preferred contact: ${d.contactBy}`,
      d.notes && `Notes: ${d.notes.trim()}`,
    ].filter(Boolean);
    try {
      const res = await submitForm('quote', {
        address: d.address.trim(),
        name: d.name.trim(),
        email: d.email.trim(),
        phone: d.phone,
        frequency: d.frequency || null,
        preferred_date: d.startDate || null,
        preferred_time: d.window,
        service: summaryRows(d).find(([k]) => k === 'Services')?.[1] || null,
        lawn_size: d.lotSize,
        notes: extra.join('\n'),
      });
      setResult(res);
      setStatus('done');
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    } finally {
      clearTimeout(timer);
      setSlow(false);
    }
  };

  if (status === 'done') {
    return (
      <>
        <Seo title="Estimate request received" description="Your Supernova estimate request has been received." noindex />
        <section className="halo relative">
          <div className="frame grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-lemon text-graphite" aria-hidden="true">
                <Check className="h-8 w-8" strokeWidth={2.5} />
              </span>
              <h1 ref={headRef} tabIndex={-1} className="mt-10 text-huge outline-none">
                Thank you, {d.name.split(' ')[0]}. Your request is in.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-graphite/80">
                We will {d.contactBy === 'Email' ? 'email' : d.contactBy === 'Text message' ? 'text' : 'call'} you within one business day to arrange a walk-through{d.window && d.window !== 'Any time' ? `, ideally in the ${d.window.split(' ')[0].toLowerCase()}` : ''}. A copy of your request has been sent to {d.email}
                {result?.demo ? ' (demo mode: no email is sent until the backend is connected)' : ''}.
              </p>
              {result?.reference && (
                <p className="mt-8 inline-flex items-center gap-4 rounded-full bg-lemon-soft px-6 py-3">
                  <span className="label-plain text-stone">Reference</span>
                  <span className="font-display text-2xl tracking-wider text-graphite">{result.reference}</span>
                </p>
              )}
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/" className="btn-lemon">Back to home</Link>
                <Link to="/blog" className="btn-ghost">Read the journal</Link>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Summary d={d} step={STEPS.length - 1} />
            </div>
          </div>
        </section>
      </>
    );
  }

  const s = STEPS[step];
  return (
    <>
      <Seo
        title="Request an Estimate"
        description="Request a free lawn care or landscaping estimate from Supernova LLC in Gainesville, VA. Five short steps, a written scope within two business days."
      />
      <section className="border-b border-line">
        <div className="frame pb-8 pt-12 sm:pt-16">
          <p className="label text-stone">Estimate request</p>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,4.4rem)]">Let’s price your grounds.</h1>
          <p className="mt-4 max-w-2xl text-lg text-graphite/75">Five short steps, about three minutes. We use your answers to plan the walk-through and come back with a written scope.</p>

          {/* Progress */}
          <div className="mt-10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone">
                Step {step + 1} of {STEPS.length}: <span className="text-graphite">{s.title}</span>
              </span>
              <span className="text-stone">{pct}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-ash" role="progressbar" aria-label="Estimate request progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <div className="band-lemon h-full transition-[width] duration-500" style={{ width: `${Math.max(pct, 4)}%` }} />
            </div>
            <ol className="mt-4 hidden grid-cols-5 gap-2 text-xs sm:grid">
              {STEPS.map((x, i) => (
                <li key={x.id} className={`flex items-center gap-2 ${i === step ? 'text-graphite' : i < step ? 'text-graphite' : 'text-stone'}`} aria-current={i === step ? 'step' : undefined}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full border text-[0.7rem] ${i < step ? 'border-lemon bg-lemon text-graphite' : i === step ? 'border-graphite bg-graphite text-paper' : 'border-current'}`}>
                    {i < step ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="font-semibold uppercase tracking-[0.14em]">{x.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="frame grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <form noValidate onSubmit={submit} className="lg:col-span-7" aria-labelledby="step-title">
          <h2 id="step-title" ref={headRef} tabIndex={-1} className="text-[2rem] outline-none sm:text-[2.6rem]">
            {s.hint}
          </h2>

          <div key={step} className="mt-8 animate-enter space-y-10">
            {step === 0 && (
              <>
                <fieldset aria-describedby={errors.services ? 'services-err' : undefined}>
                  <legend className="field-label">Services <span className="ml-2 normal-case tracking-normal text-stone/80">choose all that apply</span></legend>
                  <div className="mt-1 grid gap-2 sm:grid-cols-2">
                    {services.map((sv) => {
                      const on = d.services.includes(sv.slug);
                      return (
                        <label key={sv.slug} className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-graphite ${on ? 'border-graphite bg-lemon-soft' : errors.services ? 'border-rust/70' : 'border-line bg-ash-2 hover:border-graphite/40'}`}>
                          <input
                            type="checkbox"
                            name="services"
                            value={sv.slug}
                            checked={on}
                            onChange={() => set('services')(on ? d.services.filter((x) => x !== sv.slug) : [...d.services, sv.slug])}
                            className="sr-only"
                          />
                          <Icon name={sv.icon} className={`mt-0.5 h-6 w-6 shrink-0 ${on ? 'text-graphite' : 'text-stone'}`} />
                          <span className="flex-1">
                            <span className="block font-semibold">{sv.name}</span>
                          </span>
                          <span className={`grid h-5 w-5 shrink-0 place-items-center border rounded-md ${on ? 'border-graphite bg-graphite text-lemon' : 'border-graphite/40 bg-paper'}`} aria-hidden="true">
                            {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <Err id="services-err" msg={errors.services} />
                </fieldset>
                <Choice name="propertyType" legend="Property type" options={PROPERTY_TYPES} value={d.propertyType} onChange={set('propertyType')} error={errors.propertyType} />
              </>
            )}

            {step === 1 && (
              <>
                <Text id="address" label="Property address" autoComplete="street-address" placeholder="Street, city, ZIP" value={d.address} onChange={setInput('address')} error={errors.address} />
                <Choice name="lotSize" legend="Approximate lot size" options={LOT_SIZES} value={d.lotSize} onChange={set('lotSize')} error={errors.lotSize} cols="grid-cols-2 sm:grid-cols-3" />
                <Choice name="condition" legend="How would you describe it today?" options={CONDITIONS} value={d.condition} onChange={set('condition')} error={errors.condition} cols="sm:grid-cols-3" />
                <div className="grid gap-8 sm:grid-cols-3">
                  <Choice name="slopes" legend="Steep slopes?" hint="optional" options={['Yes', 'No']} value={d.slopes} onChange={set('slopes')} cols="grid-cols-2" />
                  <Choice name="gate" legend="Gate 48″ or wider?" hint="optional" options={['Yes', 'No']} value={d.gate} onChange={set('gate')} cols="grid-cols-2" />
                  <Choice name="pets" legend="Pets in the yard?" hint="optional" options={['Yes', 'No']} value={d.pets} onChange={set('pets')} cols="grid-cols-2" />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                {!needsDetails && (
                  <p className="border-l-2 border-graphite pl-5 text-graphite/80">
                    Nothing extra needed for the services you chose. Continue to pick a time, or add anything useful in the notes at the end.
                  </p>
                )}
                {has(d, 'weekly-lawn-maintenance') && (
                  <Choice name="frequency" legend="Lawn maintenance: how often?" options={FREQUENCIES} value={d.frequency} onChange={set('frequency')} error={errors.frequency} cols="sm:grid-cols-3" />
                )}
                {has(d, 'hardscape-pavers') && (
                  <div className="space-y-6">
                    <Choice name="hardscape" legend="Hardscape: what are you planning?" options={HARDSCAPE} value={d.hardscape} onChange={set('hardscape')} error={errors.hardscape} />
                    <Text id="hardscapeSize" label="Approximate size" hint="optional, sq ft" type="number" inputMode="numeric" min="0" placeholder="e.g. 300" value={d.hardscapeSize} onChange={setInput('hardscapeSize')} className="max-w-xs" />
                  </div>
                )}
                {has(d, 'seasonal-cleanups') && (
                  <Choice name="cleanup" legend="Cleanup: which season?" options={CLEANUP} value={d.cleanup} onChange={set('cleanup')} error={errors.cleanup} cols="sm:grid-cols-3" />
                )}
                {has(d, 'bed-care-mulching') && (
                  <Choice name="mulch" legend="Mulch preference" hint="optional" options={MULCH} value={d.mulch} onChange={set('mulch')} />
                )}
                {has(d, 'landscape-design-installation') && (
                  <Choice name="budget" legend="Design & installation: budget range" options={BUDGETS} value={d.budget} onChange={set('budget')} error={errors.budget} cols="grid-cols-2 sm:grid-cols-3" />
                )}
              </>
            )}

            {step === 3 && (
              <>
                <Text id="startDate" type="date" label="Preferred start date" hint="optional" min={todayISO()} value={d.startDate} onChange={setInput('startDate')} error={errors.startDate} className="max-w-xs [color-scheme:dark]" />
                <Choice name="window" legend="Best time for the walk-through" options={WINDOWS} value={d.window} onChange={set('window')} error={errors.window} />
                <Choice name="hoa" legend="Will the work need HOA approval?" hint="optional" options={['Yes', 'No', 'Not sure']} value={d.hoa} onChange={set('hoa')} cols="grid-cols-3" />
              </>
            )}

            {step === 4 && (
              <>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Text id="name" label="Full name" autoComplete="name" value={d.name} onChange={setInput('name')} error={errors.name} className="sm:col-span-2" />
                  <Text id="email" type="email" label="Email" autoComplete="email" inputMode="email" value={d.email} onChange={setInput('email')} error={errors.email} />
                  <Text id="phone" type="tel" label="Phone" autoComplete="tel" inputMode="tel" placeholder="(571) 555-0123" value={d.phone} onChange={(e) => set('phone')(formatPhone(e.target.value))} error={errors.phone} />
                </div>
                <Choice name="contactBy" legend="Best way to reach you" options={CONTACT_BY} value={d.contactBy} onChange={set('contactBy')} cols="sm:grid-cols-3" />
                <div>
                  <label htmlFor="notes" className="field-label">
                    Anything else? <span className="ml-2 normal-case tracking-normal text-stone/80">optional</span>
                  </label>
                  <textarea id="notes" rows={4} className="field resize-y" placeholder="Gate codes, problem areas, what you would love the yard to be…" value={d.notes} onChange={setInput('notes')} maxLength={2000} />
                </div>
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input type="checkbox" checked={d.consent} onChange={setInput('consent')} className="mt-1 h-5 w-5 shrink-0 accent-[#2C2D2A]" aria-invalid={errors.consent ? 'true' : undefined} aria-describedby={errors.consent ? 'consent-err' : undefined} />
                    <span className="text-sm text-graphite/80">
                      Supernova may contact me about this estimate. My details are used only for that, as set out in the <Link to="/privacy" className="link-u">privacy policy</Link>.
                    </span>
                  </label>
                  <Err id="consent-err" msg={errors.consent} />
                </div>
              </>
            )}
          </div>

          {status === 'error' && (
            <div role="alert" className="mt-8 flex gap-3 rounded-2xl border border-rust/40 bg-rust/5 p-4 text-sm">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rust" aria-hidden="true" />
              <p>
                {serverError} <a href={site.phoneHref} className="link-u whitespace-nowrap">{site.phoneDisplay}</a>
              </p>
            </div>
          )}
          {Object.values(errors).some(Boolean) && (
            <p role="alert" className="mt-8 text-sm text-rust">Please fix the highlighted fields to continue.</p>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            {step > 0 ? (
              <button type="button" onClick={back} className="btn-ghost" disabled={status === 'sending'}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button type="submit" className="btn-lemon">
                Continue to {STEPS[step + 1].title.toLowerCase()} <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="btn-lemon disabled:cursor-wait disabled:opacity-80" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                {status === 'sending' ? <Loading>Sending request…</Loading> : <>Send estimate request <ArrowRight className="arrow h-4 w-4" aria-hidden="true" /></>}
              </button>
            )}
          </div>
          {slow && (
            <p className="mt-4 text-sm text-stone" role="status">
              Still working. Our server can take up to a minute to wake up; please keep this page open.
            </p>
          )}
        </form>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Request summary">
          <div className="space-y-4 lg:sticky lg:top-28">
            <Summary d={d} step={step} />
            <a href={site.phoneHref} className="flex items-center gap-4 rounded-card border border-line p-5 hover:border-graphite">
              <Phone className="h-5 w-5 text-graphite" aria-hidden="true" />
              <span className="text-sm">
                <span className="block text-stone">Prefer to talk it through?</span>
                <span className="font-semibold">{site.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
