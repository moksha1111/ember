import useInView from '../hooks/useInView'

const milestones = [
  { year: '2019', event: 'Ember opens on South Spring Street' },
  { year: '2021', event: 'First Michelin Star awarded' },
  { year: '2022', event: 'Wine list recognised by World of Fine Wine' },
  { year: '2023', event: 'Third star — one of eight in California' },
]

export default function Story() {
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()

  return (
    <section id="story" className="bg-ash dark:bg-ash py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Section label */}
        <p className="sec-num text-sand/50 mb-16">03 — The Story</p>

        {/* Main two-column */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start mb-20">

          {/* Left: image + pull quote stacked */}
          <div ref={leftRef} className={`fade-up ${leftInView ? 'in-view' : ''} space-y-10`}>
            {/* Chef/kitchen image */}
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1000&q=85&fit=crop"
                alt="Marcus Solano at the hearth"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ash/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="font-body text-[0.58rem] tracking-[0.22em] uppercase text-ember">
                  Marcus Solano · Head Chef &amp; Founder
                </span>
              </div>
            </div>

            {/* Pull quote */}
            <div>
              <div
                className="font-display text-ember/20 leading-none select-none mb-4"
                style={{ fontSize: '5rem', lineHeight: 1 }}
              >
                "
              </div>
              <blockquote
                className="font-display italic text-cream leading-snug mb-6"
                style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)' }}
              >
                We don't cook food. We reveal it. Fire strips everything back to the truth of an ingredient — and then the real work begins.
              </blockquote>
              <div className="w-10 h-px bg-ember mb-4" />
              <p className="font-body text-sand text-sm tracking-wide">
                — Marcus Solano, Head Chef & Founder
              </p>
            </div>
          </div>

          {/* Right: story paragraphs + image */}
          <div ref={rightRef} className="space-y-8">
            {[
              { delay: 0, text: "Ember started as a single question: what does it taste like when you stop hiding ingredients behind technique? Marcus Solano spent twelve years in Michelin kitchens across Europe before returning to Los Angeles with the conviction that the city deserved food that told the truth." },
              { delay: 100, text: "The kitchen was built around a single 2-metre wood-fire hearth. No gas ranges. No induction. Every dish passes through flame before it reaches the table — a principle that drives both the menu and the people who cook it." },
              { delay: 200, text: "The tasting menu changes four times a year, never carries a dish forward from one season to the next, and is written in longhand by Solano every Sunday morning before service. What you eat tonight will not exist tomorrow." },
            ].map((p, i) => (
              <p
                key={i}
                className={`fade-up ${rightInView ? 'in-view' : ''} font-body text-sand text-sm leading-[1.9]`}
                style={{ transitionDelay: `${p.delay}ms` }}
              >
                {p.text}
              </p>
            ))}

            {/* Secondary image */}
            <div
              className={`fade-up ${rightInView ? 'in-view' : ''} relative overflow-hidden aspect-video`}
              style={{ transitionDelay: '300ms' }}
            >
              <img
                src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=900&q=85&fit=crop"
                alt="Ember kitchen in service"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-coal/30" />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className={`fade-up ${leftInView ? 'in-view' : ''} grid grid-cols-2 lg:grid-cols-4 gap-px bg-smoke/30`}>
          {milestones.map((m, i) => (
            <div
              key={m.year}
              className="bg-ash p-8"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="font-display text-ember text-3xl mb-3">{m.year}</div>
              <p className="font-body text-sand text-xs leading-relaxed">{m.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
