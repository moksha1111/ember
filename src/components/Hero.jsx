import useInView from '../hooks/useInView'

const stats = [
  { v: '2019',  l: 'Established' },
  { v: '7',     l: 'Course Tasting' },
  { v: '48',    l: 'Covers Nightly' },
  { v: '3★',   l: 'Michelin Rated' },
]

export default function Hero() {
  const [ref, inView] = useInView()

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden clip-bottom">

      {/* Full-screen hero image */}
      <img
        src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=1800&q=85&fit=crop"
        alt="Wood-fire kitchen"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay — heavier at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-coal/65 via-coal/55 to-coal/88" />

      {/* Amber ember glow over image */}
      <div
        className="absolute pointer-events-none glow-pulse"
        style={{
          top: '10%', right: '-5%',
          width: 720, height: 720,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,81,10,0.22) 0%, rgba(212,135,44,0.08) 40%, transparent 70%)',
        }}
      />

      {/* Top-right: decorative year stamp */}
      <div className="absolute top-32 right-8 md:right-16 text-right pointer-events-none select-none">
        <div
          className="font-display text-cream/[0.06] leading-none"
          style={{ fontSize: 'clamp(6rem, 16vw, 18rem)' }}
        >
          °
        </div>
      </div>

      {/* Main content — bottom-left heavy */}
      <div
        ref={ref}
        className={`fade-up ${inView ? 'in-view' : ''} max-w-[1400px] mx-auto px-8 pb-24 pt-44 relative z-10 w-full`}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-10">
          <span className="eyebrow text-ember text-[0.62rem]">Wood-Fire Cuisine</span>
          <span className="w-8 h-px bg-ember/50" />
          <span className="eyebrow text-cream/60 text-[0.62rem]">Los Angeles · Est. 2019</span>
        </div>

        {/* Headline — very large, off-center weight */}
        <h1
          className="font-display text-cream leading-[0.88] mb-10 max-w-5xl"
          style={{ fontSize: 'clamp(4.5rem, 12vw, 11rem)' }}
        >
          <span className="block">Fire is the</span>
          <span className="block italic text-ember">First Spice.</span>
        </h1>

        {/* Gold rule */}
        <div className="w-16 h-px bg-amber mb-8" />

        {/* Tagline + CTAs side by side */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <p className="font-body text-cream/70 text-sm leading-relaxed max-w-sm">
            A seven-course tasting menu built around open flame,<br />
            wood smoke, and the instinct that heat reveals truth.<br />
            Seasonal. Never repeated. Always on fire.
          </p>

          <div className="flex items-center gap-6 flex-wrap">
            <a
              href="#reservations"
              className="font-body text-cream text-[0.7rem] tracking-[0.22em] uppercase bg-ember px-9 py-4 hover:bg-amber transition-colors duration-300"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="font-body text-cream text-[0.7rem] tracking-[0.22em] uppercase flex items-center gap-3 group"
            >
              View Menu
              <span className="block w-8 h-px bg-cream group-hover:w-14 transition-all duration-500" />
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-wrap gap-y-4 gap-x-12 lg:gap-x-20">
          {stats.map(s => (
            <div key={s.l} className="flex items-baseline gap-3">
              <span className="font-display text-cream text-3xl leading-none">{s.v}</span>
              <span className="eyebrow text-cream/50 text-[0.58rem]">{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hours ribbon */}
      <div className="absolute bottom-0 left-0 right-0 bg-coal/80 backdrop-blur-sm py-3 px-8 flex items-center justify-center gap-8 text-cream/60 z-20">
        {['Tue – Sun', '6 pm – 11 pm', '442 S Spring St, Los Angeles'].map((t, i) => (
          <span key={i} className="font-body text-[0.6rem] tracking-[0.22em] uppercase">{t}</span>
        ))}
      </div>
    </section>
  )
}
