const cols = [
  {
    heading: 'Visit',
    links: [
      '442 S Spring Street',
      'Los Angeles, CA 90013',
      'Tue – Sun · 6pm – 11pm',
    ],
  },
  {
    heading: 'Navigate',
    links: ['Menu', 'Story', 'Experience', 'Reservations'],
    hrefs: ['#menu', '#story', '#experience', '#reservations'],
  },
  {
    heading: 'Follow',
    links: ['Instagram', 'Facebook', 'Press Enquiries'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-coal dark:bg-coal border-t border-sand/8 pt-16 pb-10">
      <div className="max-w-[1400px] mx-auto px-8">

        <div className="flex flex-col md:flex-row gap-12 md:gap-24 mb-16">
          {/* Brand */}
          <div className="shrink-0">
            <div className="font-display text-cream text-3xl tracking-[0.14em] mb-2">EMBER</div>
            <div className="eyebrow text-sand/40 text-[0.52rem]">Fine Dining · Los Angeles</div>
          </div>

          {/* Columns */}
          <div className="flex flex-wrap gap-12 flex-1">
            {cols.map(col => (
              <div key={col.heading}>
                <p className="eyebrow text-sand/40 text-[0.58rem] mb-5">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((l, i) => (
                    <li key={l}>
                      {col.hrefs ? (
                        <a
                          href={col.hrefs[i]}
                          className="font-body text-sand text-sm hover:text-ember transition-colors duration-200"
                        >
                          {l}
                        </a>
                      ) : (
                        <span className="font-body text-sand text-sm">{l}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-sand/8 pt-8 flex flex-col sm:flex-row justify-between gap-4">
          <p className="font-body text-sand/30 text-[0.58rem] tracking-widest uppercase">
            © 2025 Ember Restaurant Group. All rights reserved.
          </p>
          <p className="font-body text-sand/30 text-[0.58rem] tracking-widest uppercase">
            Wood-fire cuisine · Est. 2019 · Los Angeles
          </p>
        </div>
      </div>
    </footer>
  )
}
