import useInView from '../hooks/useInView'

const dishes = [
  {
    name:    '45-Day Wagyu Sirloin',
    label:   'Signature · Autumn',
    desc:    "The centrepiece of the autumn menu. Dry-aged on-site, seared over ironbark at 800°C, rested for twelve minutes. Served with bone marrow butter that melts on contact, ember reduction made from the day's fire residue, and pommes sarladaises roasted in duck fat. Nothing is wasted. Everything is used.",
    note:    'f/1.8 · Open flame · 800°C',
    img:     'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=85&fit=crop',
    accent:  '#E8510A',
    reverse: false,
  },
  {
    name:    'Coal-Roasted Sea Bass',
    label:   'Signature · All Seasons',
    desc:    "Whole sea bass sourced daily from Santa Barbara, buried in coastal coals for exactly nine minutes. The skin becomes lacquer. The flesh stays translucent at the bone. Finished with a cream made from the charred lemon halves left at the base of the fire, and a handful of whatever green thing is growing closest to the coast that morning.",
    note:    'Buried in coal · 9 minutes exact',
    img:     'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&q=85&fit=crop',
    accent:  '#5A8AAA',
    reverse: true,
  },
  {
    name:    'Caramelised Fig Tart',
    label:   'Dessert · Autumn',
    desc:    "The only dessert on the menu that uses the fire directly: fresh figs split and pressed face-down onto the grill grate until the sugars blister and char at the edges. Lifted onto a hand-rolled butter pastry, with a scoop of dark honey ice cream made from smoked beeswax honey sourced from hives in the San Gabriel Mountains, and a scattering of walnuts cold-smoked for four hours.",
    note:    'Grilled direct · Smoked honey',
    img:     'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=1000&q=85&fit=crop',
    accent:  '#D4872C',
    reverse: false,
  },
]

function DishRow({ dish, index }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? 'in-view' : ''} grid md:grid-cols-2 min-h-[480px]`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image side */}
      <div
        className={`relative overflow-hidden min-h-[340px] md:min-h-0 ${dish.reverse ? 'md:order-2' : ''}`}
      >
        <img
          src={dish.img}
          alt={dish.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-coal/40" />
        {/* Accent glow */}
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse at 40% 50%, ${dish.accent}18 0%, transparent 65%)` }}
        />
        {/* Bottom note */}
        <div className="absolute bottom-6 left-6">
          <span
            className="font-body text-[0.6rem] tracking-[0.22em] uppercase"
            style={{ fontVariantNumeric: 'tabular-nums', color: dish.accent, opacity: 0.8 }}
          >
            {dish.note}
          </span>
        </div>
      </div>

      {/* Text side */}
      <div className={`flex flex-col justify-center px-10 lg:px-16 py-16 bg-cream dark:bg-coal ${dish.reverse ? 'md:order-1' : ''}`}>
        <span
          className="font-body text-[0.6rem] tracking-[0.25em] uppercase mb-5"
          style={{ color: dish.accent }}
        >
          {dish.label}
        </span>

        <h3
          className="font-display text-coal dark:text-cream font-medium leading-tight mb-6"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
        >
          {dish.name}
        </h3>

        <div className="w-8 h-px bg-ember mb-6" />

        <p className="font-body text-bark dark:text-sand text-sm leading-[1.9]">
          {dish.desc}
        </p>
      </div>
    </div>
  )
}

export default function Dishes() {
  const [ref, inView] = useInView()
  return (
    <section className="bg-cream dark:bg-coal">
      {/* Header */}
      <div
        ref={ref}
        className={`fade-up ${inView ? 'in-view' : ''} max-w-[1400px] mx-auto px-8 pt-32 pb-16`}
      >
        <p className="sec-num text-bark dark:text-sand mb-3">04 — Signature Dishes</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2
            className="font-display text-coal dark:text-cream leading-tight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
          >
            Three Dishes.<br />
            One Kitchen.
          </h2>
          <p className="font-body text-bark dark:text-sand text-sm max-w-xs">
            These are not dishes you order from a menu — they are the menu.
            The rest changes. These are permanent.
          </p>
        </div>
      </div>

      {/* Dish rows */}
      <div className="border-t border-bark/10 dark:border-sand/8">
        {dishes.map((d, i) => (
          <DishRow key={d.name} dish={d} index={i} />
        ))}
      </div>
    </section>
  )
}
