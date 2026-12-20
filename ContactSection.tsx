import { FormEvent, useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ReservationState {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

const INITIAL_FORM: ReservationState = {
  name: '',
  email: '',
  date: '',
  time: '7:30 PM',
  guests: '2 Guests',
  notes: '',
};

const TIME_SLOTS = ['12:30 PM', '1:30 PM', '6:30 PM', '7:30 PM', '8:30 PM', '9:15 PM'];
const GUEST_OPTIONS = ['2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '8+ Private Table'];

export function ContactSection() {
  const [form, setForm] = useState<ReservationState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [confirmed, setConfirmed] = useState<ReservationState | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName) {
      setError('Please enter your name to hold the table.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address for your confirmation.');
      return;
    }
    if (!form.date) {
      setError('Please select a preferred dining date.');
      return;
    }

    setError('');
    setConfirmed({ ...form, name: trimmedName, email: trimmedEmail });
  };

  const handleReset = () => {
    setConfirmed(null);
    setForm(INITIAL_FORM);
    setError('');
  };

  return (
    <section id="contact" className="border-t border-cream-300/70 bg-ivory-50 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left info column */}
          <div className="reveal-block lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-gold-700">
              Contact & Reservations
            </p>
            <h2
              className="mt-3 font-serif font-medium leading-[1.12] text-espresso-950"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
            >
              Join Us at the Table
            </h2>

            <div className="my-7 h-[1.5px] w-16 bg-gold-400" aria-hidden="true" />

            <p className="max-w-md text-[15px] leading-relaxed text-espresso-700">
              Walk in anytime for a delicious meal. We recommend reservations on weekends. For
              group bookings or special occasions, please contact us directly.
            </p>

            <div className="mt-10 space-y-6 text-sm text-espresso-700">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso-900">{RESTAURANT_INFO.address}</p>
                  <p className="text-espresso-500">{RESTAURANT_INFO.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${RESTAURANT_INFO.phone.replace(/[^\d+]/g, '')}`}
                  className="font-medium tabular-nums text-espresso-900 transition-colors hover:text-gold-700"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="font-medium text-espresso-900 transition-colors hover:text-gold-700"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3.5 border-t border-cream-300 pt-6">
                <Clock className="mt-0.5 h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                <dl className="w-full max-w-xs space-y-2">
                  {RESTAURANT_INFO.hours.map((entry) => (
                    <div key={entry.days} className="flex items-center justify-between gap-4">
                      <dt className="text-espresso-500">{entry.days}</dt>
                      <dd className="font-medium tabular-nums text-espresso-900">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right reservation form column */}
          <div className="reveal-block lg:col-span-7">
            <div className="rounded-sm border border-cream-300 bg-cream-100/80 p-7 shadow-[0_20px_48px_-32px_rgba(42,33,26,0.2)] md:p-10">
              {confirmed ? (
                <div className="flex min-h-[380px] flex-col items-start justify-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-gold-600 text-ivory-50">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-semibold text-espresso-950">
                    Request Received, {confirmed.name}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso-700">
                    We have prepared a table preview for{' '}
                    <span className="font-medium text-espresso-950">{confirmed.guests}</span> on{' '}
                    <span className="font-medium tabular-nums text-espresso-950">
                      {confirmed.date}
                    </span>{' '}
                    at{' '}
                    <span className="font-medium tabular-nums text-espresso-950">
                      {confirmed.time}
                    </span>
                    . A confirmation would be sent to {confirmed.email} once online booking goes
                    live.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 inline-flex h-11 items-center justify-center rounded-sm bg-gold-600 px-6 text-sm font-medium tracking-wide text-ivory-50 transition-colors hover:bg-gold-700"
                  >
                    Make Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-serif text-2xl font-semibold text-espresso-950 md:text-3xl">
                    Reserve a Table
                  </h3>
                  <p className="mt-1.5 text-sm text-espresso-500">
                    Frontend reservation preview — submit to test confirmation feedback.
                  </p>

                  {error && (
                    <p
                      role="alert"
                      className="mt-5 rounded-sm border border-red-800/20 bg-red-50/90 px-4 py-3 text-sm text-red-900"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="h-11 w-full rounded-sm border border-cream-300 bg-ivory-50 px-3.5 text-sm text-espresso-900 placeholder:text-espresso-400 transition-colors focus:border-gold-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="h-11 w-full rounded-sm border border-cream-300 bg-ivory-50 px-3.5 text-sm text-espresso-900 placeholder:text-espresso-400 transition-colors focus:border-gold-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                      >
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="h-11 w-full rounded-sm border border-cream-300 bg-ivory-50 px-3.5 text-sm tabular-nums text-espresso-900 transition-colors focus:border-gold-600 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="res-time"
                          className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                        >
                          Time
                        </label>
                        <select
                          id="res-time"
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                          className="h-11 w-full rounded-sm border border-cream-300 bg-ivory-50 px-2.5 text-sm tabular-nums text-espresso-900 transition-colors focus:border-gold-600 focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                        >
                          Party
                        </label>
                        <select
                          id="res-guests"
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          className="h-11 w-full rounded-sm border border-cream-300 bg-ivory-50 px-2.5 text-sm text-espresso-900 transition-colors focus:border-gold-600 focus:outline-none"
                        >
                          {GUEST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="res-notes"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-espresso-700"
                    >
                      Dietary Preferences or Occasion (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      placeholder="Allergies, anniversary seating, or vegetarian tasting preferences"
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full resize-none rounded-sm border border-cream-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-espresso-400 transition-colors focus:border-gold-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-sm bg-gold-600 px-6 text-sm font-medium tracking-wide text-ivory-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-700 hover:shadow-[0_12px_26px_-12px_rgba(147,109,40,0.65)] sm:w-auto sm:min-w-[220px]"
                  >
                    Confirm Table Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
