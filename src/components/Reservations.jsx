import useInView from '../hooks/useInView'

const inputCls = `
  w-full bg-transparent border-b border-bark/25 dark:border-sand/20
  text-coal dark:text-cream placeholder:text-bark/40 dark:placeholder:text-sand/30
  font-body text-sm py-3 focus:outline-none focus:border-ember
  transition-colors duration-200
`.trim()

const selectCls = `
  w-full bg-transparent border-b border-bark/25 dark:border-sand/20
  text-bark/70 dark:text-sand/60 font-body text-sm py-3
  focus:outline-none focus:border-ember transition-colors duration-200 appearance-none
`.trim()

export default function Reservations() {
  const [ref, inView] = useInView()

  return (
    <section id="reservations" className="bg-cream dark:bg-coal py-32">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-28 items-start">

          {/* Left: headline + info */}
          <div ref={ref} className={`fade-up ${inView ? 'in-view' : ''}`}>
            <p className="sec-num text-bark dark:text-sand mb-3">06 — Reservations</p>
            <div className="w-10 h-px bg-ember mb-8" />
            <h2
              className="font-display text-coal dark:text-cream leading-[0.9] mb-8"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
            >
              Let's Make<br />
              <span className="italic text-ember">Something</span><br />
              Unforgettable.
            </h2>
            <p className="font-body text-bark dark:text-sand text-sm leading-relaxed mb-12 max-w-sm">
              The dining room seats 48. We confirm within 24 hours.
              For the Chef's Table or large parties, please contact us directly.
            </p>

            <div className="space-y-5">
              {[
                { label: 'Address',    val: '442 S Spring Street, Los Angeles, CA 90013' },
                { label: 'Phone',      val: '(213) 555-0148' },
                { label: 'Email',      val: 'reservations@ember-la.com' },
                { label: 'Hours',      val: 'Tue – Sun · 6 pm – 11 pm' },
              ].map(item => (
                <div key={item.label} className="flex gap-6">
                  <span className="eyebrow text-bark/50 dark:text-sand/40 text-[0.58rem] w-16 shrink-0 mt-0.5">
                    {item.label}
                  </span>
                  <span className="font-body text-coal dark:text-cream text-sm">{item.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form
            className={`fade-up ${inView ? 'in-view' : ''} space-y-8`}
            style={{ transitionDelay: '120ms' }}
            onSubmit={e => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-8">
              <input type="text"   placeholder="Full Name"      className={inputCls} />
              <input type="email"  placeholder="Email Address"  className={inputCls} />
            </div>
            <div className="grid sm:grid-cols-2 gap-8">
              <input type="date"   className={inputCls} />
              <select             className={selectCls} defaultValue="">
                <option value="" disabled>Party Size</option>
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n} className="bg-cream dark:bg-coal text-coal dark:text-cream">
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
            <select className={selectCls} defaultValue="">
              <option value="" disabled>Dining Room</option>
              {['Main Dining Room', "Chef's Table (6 covers)", 'The Bar (walk-in only)'].map(r => (
                <option key={r} value={r} className="bg-cream dark:bg-coal text-coal dark:text-cream">{r}</option>
              ))}
            </select>
            <textarea
              rows={4}
              placeholder="Dietary requirements, celebrations, special requests…"
              className={`${inputCls} resize-none border-b`}
            />
            <button
              type="submit"
              className="font-body text-cream text-[0.7rem] tracking-[0.22em] uppercase bg-ember px-10 py-4 hover:bg-amber transition-colors duration-300 w-full sm:w-auto"
            >
              Request Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
