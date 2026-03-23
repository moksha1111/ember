import { useState } from 'react'
import useInView from '../hooks/useInView'

const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter']

const seasonAccent = {
  Spring: '#5A8A4A',
  Summer: '#D4872C',
  Autumn: '#E8510A',
  Winter: '#6A8AAA',
}

const menuData = {
  Spring: [
    { num: 'I',   course: 'Amuse-Bouche', dish: 'Pea Shoot Tartlet',        desc: 'Wild herb oil, lemon zest, micro greens',                     dietary: ['V'],       img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80&fit=crop' }, // elegant small plate
    { num: 'II',  course: 'First',         dish: 'Spring Asparagus',          desc: 'Burrata, wild garlic pesto, toasted pine nuts',               dietary: ['V', 'GF'], img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80&fit=crop' }, // fresh veggie bowl
    { num: 'III', course: 'Fish',          dish: 'Pan-Seared Trout',          desc: 'Brown butter, lemon, samphire, shaved fennel',                dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80&fit=crop' }, // fish fillet plated
    { num: 'IV',  course: 'Main',          dish: 'Lamb Rack',                 desc: 'Mint chimichurri, fire-roasted carrots, dauphinoise',         dietary: [],          img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80&fit=crop' }, // grilled meat/ribs
    { num: 'V',   course: 'Dessert',       dish: 'Elderflower Panna Cotta',   desc: 'Strawberry compote, almond tuile, frozen yoghurt',            dietary: ['V', 'GF'], img: 'https://images.unsplash.com/photo-1508737690671-77fe4101791e?w=400&q=80&fit=crop' }, // cream pastry dessert
  ],
  Summer: [
    { num: 'I',   course: 'Amuse-Bouche', dish: 'Heirloom Tomato Shot',      desc: 'Gazpacho, basil foam, aged sherry vinegar',                   dietary: ['V', 'GF'], img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80&fit=crop' }, // colourful veg with tomatoes
    { num: 'II',  course: 'First',         dish: 'Grilled Peach & Burrata',   desc: 'Prosciutto, basil oil, reduced balsamic',                     dietary: [],          img: 'https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?w=400&q=80&fit=crop' }, // fine dining white plate
    { num: 'III', course: 'Fish',          dish: 'Chargrilled Octopus',       desc: 'Salmoriglio, crispy capers, grilled fennel',                  dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80&fit=crop' }, // grilled seafood pan
    { num: 'IV',  course: 'Main',          dish: 'Fire-Roasted Chicken',      desc: 'Preserved lemon, toasted couscous, harissa butter',           dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80&fit=crop' }, // grilled meat on plate
    { num: 'V',   course: 'Dessert',       dish: 'Grilled Pineapple',         desc: 'Rum caramel, coconut sorbet, sesame praline',                 dietary: ['V', 'GF'], img: 'https://images.unsplash.com/photo-1607699666696-8f2c45919265?w=400&q=80&fit=crop' }, // fruit tart dessert
  ],
  Autumn: [
    { num: 'I',   course: 'Amuse-Bouche', dish: 'Wood-Fire Brioche',         desc: 'Whipped truffle butter, smoked sea salt flakes',              dietary: ['V'],       img: 'https://images.unsplash.com/photo-1508737690671-77fe4101791e?w=400&q=80&fit=crop' }, // cream pastry / bread
    { num: 'II',  course: 'First',         dish: 'Charred Leek Broth',        desc: 'Smoked bone stock, chive oil, aged parmesan crisp',           dietary: [],          img: 'https://images.unsplash.com/photo-1625862577363-1c5e5a0f0e43?w=400&q=80&fit=crop' }, // bowl of soup / broth
    { num: 'III', course: 'Fish',          dish: 'Coal-Roasted Sea Bass',     desc: 'Wild herbs, burnt lemon cream, coastal greens',               dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80&fit=crop' }, // fish fillet plated
    { num: 'IV',  course: 'Main',          dish: '45-Day Wagyu Sirloin',      desc: 'Ember reduction, bone marrow butter, pommes sarladaises',     dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1720701247839-9b8433398385?w=400&q=80&fit=crop' }, // steak on board
    { num: 'V',   course: 'Dessert',       dish: 'Caramelised Fig Tart',      desc: 'Dark honey ice cream, smoked walnut, vanilla cream',          dietary: ['V'],       img: 'https://images.unsplash.com/photo-1607699666696-8f2c45919265?w=400&q=80&fit=crop' }, // fruit tart
  ],
  Winter: [
    { num: 'I',   course: 'Amuse-Bouche', dish: 'Black Garlic Crostini',     desc: 'Aged cheese foam, white truffle oil',                         dietary: ['V'],       img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80&fit=crop' }, // elegant small plate
    { num: 'II',  course: 'First',         dish: 'Chestnut Velouté',          desc: 'Roasted chestnut, crispy pancetta, crème fraîche',            dietary: [],          img: 'https://images.unsplash.com/photo-1625862577363-1c5e5a0f0e43?w=400&q=80&fit=crop' }, // bowl of soup
    { num: 'III', course: 'Fish',          dish: 'Slow-Cooked Halibut',       desc: 'Saffron cream, salt-cured capers, butter lettuce',            dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?w=400&q=80&fit=crop' }, // fine dining fish plate
    { num: 'IV',  course: 'Main',          dish: 'Braised Short Rib',         desc: 'Red wine jus, winter truffle, celeriac purée',                dietary: ['GF'],      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80&fit=crop' }, // rack of ribs
    { num: 'V',   course: 'Dessert',       dish: 'Chocolate Fondant',         desc: 'Sea salt caramel, crème fraîche, vanilla bean ice cream',     dietary: ['V'],       img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80&fit=crop' }, // dark elegant dessert
  ],
}

export default function Menu() {
  const [ref, inView] = useInView()
  const [activeSeason, setActiveSeason] = useState('Autumn')
  const accent = seasonAccent[activeSeason]
  const courses = menuData[activeSeason]

  return (
    <section id="menu" className="bg-cream dark:bg-coal py-32">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header */}
        <div ref={ref} className={`fade-up ${inView ? 'in-view' : ''} flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16`}>
          <div>
            <p className="sec-num text-bark dark:text-sand mb-3">02 — The Menu</p>
            <div className="w-10 h-px mb-8" style={{ background: accent }} />
            <h2
              className="font-display text-coal dark:text-cream leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              Tasting Menu
            </h2>
            <p className="font-body text-bark dark:text-sand text-sm mt-3">
              Seven courses · $145 per person · Wine pairing +$75
            </p>
          </div>

          {/* Season selector */}
          <div className="flex gap-1 border border-bark/15 dark:border-sand/12 p-1">
            {SEASONS.map(s => (
              <button
                key={s}
                onClick={() => setActiveSeason(s)}
                className={`font-body text-[0.65rem] tracking-[0.18em] uppercase px-5 py-2.5 transition-all duration-250 ${
                  activeSeason === s
                    ? 'text-cream'
                    : 'text-bark dark:text-sand hover:text-coal dark:hover:text-cream'
                }`}
                style={activeSeason === s ? { background: accent } : {}}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Course rows */}
        <div className="divide-y divide-bark/10 dark:divide-sand/8">
          {courses.map((c, i) => (
            <div
              key={c.num}
              className={`fade-up ${inView ? 'in-view' : ''} course-row group relative py-6 flex flex-col sm:flex-row sm:items-center gap-5`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Dish thumbnail */}
              <div className="relative w-20 h-20 shrink-0 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.dish}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-coal/25 group-hover:bg-coal/10 transition-colors duration-300" />
              </div>

              {/* Course type */}
              <div className="relative z-10 w-32 shrink-0">
                <span
                  className="font-body text-[0.6rem] tracking-[0.22em] uppercase"
                  style={{ color: accent }}
                >
                  {c.course}
                </span>
              </div>

              {/* Dish name + desc */}
              <div className="relative z-10 flex-1">
                <h3
                  className="font-display text-coal dark:text-cream font-medium leading-tight group-hover:text-ember dark:group-hover:text-ember transition-colors duration-300"
                  style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.9rem)' }}
                >
                  {c.dish}
                </h3>
                <p className="font-body text-bark dark:text-sand text-xs leading-relaxed mt-1">
                  {c.desc}
                </p>
              </div>

              {/* Dietary tags */}
              <div className="relative z-10 flex gap-2 sm:justify-end shrink-0 w-20">
                {c.dietary.map(d => (
                  <span
                    key={d}
                    className="font-body text-[0.52rem] tracking-widest uppercase border border-bark/20 dark:border-sand/15 text-bark dark:text-sand px-2 py-1"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className={`fade-up ${inView ? 'in-view' : ''} mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-bark/10 dark:border-sand/8`}>
          <p className="font-body text-bark dark:text-sand text-xs leading-relaxed max-w-md">
            Menu changes with the season and the market. Dietary requirements accommodated with 48 hours' notice. All prices exclusive of service.
          </p>
          <div className="flex gap-6 text-[0.6rem] tracking-widest uppercase font-body text-bark dark:text-sand">
            <span>V — Vegetarian</span>
            <span>GF — Gluten Free</span>
          </div>
        </div>
      </div>
    </section>
  )
}
