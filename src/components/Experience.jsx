import useInView from '../hooks/useInView'

const spaces = [
  {
    num:   '01',
    name:  'The Dining Room',
    cap:   '32 covers',
    desc:  "Forty-eight seats arranged around the open hearth. You watch every dish cook. The kitchen is the room — there is no wall separating the fire from the table. Reservations essential. Jackets preferred but not required.",
    detail: 'Tue – Sun · 6pm seatings only',
    img:   'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85&fit=crop',
  },
  {
    num:   '02',
    name:  "The Chef's Table",
    cap:   '6 covers',
    desc:  "Positioned at the pass, flush against the fire. Six seats available once nightly. Solano cooks for the table personally. The menu is unwritten and changes after each seating. Enquire directly. Minimum six weeks in advance.",
    detail: 'Fri & Sat only · By enquiry',
    img:   'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85&fit=crop',
  },
  {
    num:   '03',
    name:  'The Bar',
    cap:   'Walk-in',
    desc:  "Eight stools. A rotating list of fire-aged spirits, a single cocktail menu written monthly, and three snacks from the tasting kitchen served throughout the evening. No reservations. First come.",
    detail: 'Tue – Sun · 5pm until close',
    img:   'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=85&fit=crop',
  },
]

export default function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience" className="bg-smoke dark:bg-smoke py-32">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header */}
        <div ref={ref} className={`fade-up ${inView ? 'in-view' : ''} flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16`}>
          <div>
            <p className="sec-num text-sand/50 mb-3">05 — The Space</p>
            <div className="w-10 h-px bg-ember mb-8" />
            <h2
              className="font-display text-cream leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              Three Ways<br />to Dine.
            </h2>
          </div>
          <p className="font-body text-sand text-sm leading-relaxed max-w-xs">
            The building was a print works in 1924.
            We kept the concrete, removed the ceiling,
            and built a fire.
          </p>
        </div>

        {/* Space cards */}
        <div className="grid md:grid-cols-3 gap-px bg-coal/40">
          {spaces.map((s, i) => (
            <div
              key={s.name}
              className={`fade-up ${inView ? 'in-view' : ''} group flex flex-col overflow-hidden`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              {/* Photo top */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-coal/45" />
                {/* Ember tint */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'radial-gradient(ellipse at 30% 70%, rgba(232,81,10,0.15) 0%, transparent 60%)' }}
                />
                {/* Capacity badge */}
                <div className="absolute top-4 right-4">
                  <span className="font-body text-[0.55rem] tracking-[0.22em] uppercase text-ember border border-ember/30 bg-coal/60 backdrop-blur-sm px-3 py-1">
                    {s.cap}
                  </span>
                </div>
                {/* Large ghost number */}
                <div
                  className="absolute bottom-2 left-4 font-display text-cream/[0.07] leading-none select-none"
                  style={{ fontSize: '7rem' }}
                >
                  {s.num}
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col flex-1 bg-ash p-8">
                <h3
                  className="font-display text-cream leading-tight mb-4"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                >
                  {s.name}
                </h3>
                <p className="font-body text-sand text-sm leading-[1.85] flex-1 mb-6">
                  {s.desc}
                </p>
                <div className="border-t border-sand/10 pt-5">
                  <span className="font-body text-ember text-[0.6rem] tracking-[0.22em] uppercase">
                    {s.detail}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
