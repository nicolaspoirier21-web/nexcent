const clients = [
  {
    name: 'Automattic',
    logo: (
      <svg viewBox="0 0 80 24" className="h-5 w-auto fill-current" aria-label="Automattic">
        <circle cx="12" cy="12" r="10" />
        <path d="M30 6h4l6 12 6-12h4v12h-3V9l-5 9h-4l-5-9v9h-3z" />
      </svg>
    ),
  },
  {
    name: 'Hubspot',
    logo: (
      <svg viewBox="0 0 80 24" className="h-5 w-auto fill-current" aria-label="Hubspot">
        <rect x="0" y="4" width="16" height="16" rx="4" />
        <path d="M22 6h3v12h-3zM28 10h3v8h-3zM34 8h3v10h-3zM40 12h3v6h-3zM46 6h3v12h-3zM52 9h3v9h-3z" />
      </svg>
    ),
  },
  {
    name: 'Notion',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-label="Notion">
        <path d="M4 4h4l8 10V4h4v16h-4L8 10v10H4z" />
      </svg>
    ),
  },
  {
    name: 'Intercom',
    logo: (
      <svg viewBox="0 0 80 24" className="h-5 w-auto fill-current" aria-label="Intercom">
        <rect x="0" y="2" width="20" height="20" rx="5" />
        <path d="M28 6h14v3H28zM28 11h10v3H28zM28 16h12v3H28z" />
        <path d="M46 6h3v12h-3zM52 6h12v3H52zM52 11h8v3h-8zM52 16h10v3H52z" />
      </svg>
    ),
  },
  {
    name: 'Segment',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-label="Segment">
        <circle cx="12" cy="12" r="3" />
        <circle cx="4" cy="4" r="3" />
        <circle cx="20" cy="4" r="3" />
        <circle cx="4" cy="20" r="3" />
        <circle cx="20" cy="20" r="3" />
        <path d="M12 9V4M12 15v5M9 12H4M15 12h5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Loom',
    logo: (
      <svg viewBox="0 0 80 24" className="h-5 w-auto fill-current" aria-label="Loom">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="5" fill="white" />
        <path d="M28 4h3v16h-3zM36 6a6 6 0 110 12 6 6 0 010-12zM46 6a6 6 0 110 12 6 6 0 010-12zM58 6h3v16h-3z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-label="Figma">
        <path d="M8 2h8a4 4 0 010 8H8a4 4 0 010-8zM8 10h4a4 4 0 110 8H8v-8zM8 18a4 4 0 100 0z" />
        <circle cx="16" cy="14" r="4" />
      </svg>
    ),
  },
]

export default function Clients() {
  return (
    <section id="community" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Divider line */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-gray-200" />
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest whitespace-nowrap">
            Our Clients
          </p>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
          {clients.map(({ name, logo }) => (
            <div
              key={name}
              className="text-gray-300 hover:text-gray-500 transition-colors duration-200"
              title={name}
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
