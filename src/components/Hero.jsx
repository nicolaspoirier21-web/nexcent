const DashboardMockup = () => (
  <div className="relative w-full">
    {/* Browser chrome */}
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
      {/* Title bar */}
      <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 border-b border-gray-200">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-400" />
        <div className="flex-1 mx-3 bg-white rounded-md px-3 py-1 text-xs text-gray-400 font-mono">
          app.nexcent.com/dashboard
        </div>
      </div>

      {/* Dashboard body */}
      <div className="p-4 bg-gray-50 space-y-3">
        {/* Sidebar + content layout */}
        <div className="flex gap-3">
          {/* Sidebar */}
          <div className="w-16 bg-white rounded-xl p-2 space-y-2 shadow-sm flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary-50 mx-auto flex items-center justify-center">
              <div className="w-4 h-4 rounded-sm bg-primary opacity-70" />
            </div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-8 h-6 rounded bg-gray-100 mx-auto" />
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 space-y-3">
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Members', value: '2.9K', color: 'text-primary' },
                { label: 'Events', value: '4K', color: 'text-blue-500' },
                { label: 'Revenue', value: '$98K', color: 'text-purple-500' },
              ].map(({ label, value, color }) => (
                <div key={label} className="bg-white rounded-xl p-3 shadow-sm">
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className={`text-base font-bold ${color}`}>{value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-3 h-3 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs text-primary">+12%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="h-2 w-20 bg-gray-200 rounded" />
                <div className="h-2 w-10 bg-gray-100 rounded" />
              </div>
              <div className="flex items-end gap-1 h-14">
                {[35, 55, 40, 70, 50, 85, 60, 95, 70, 80, 55, 65].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t transition-all"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i === 7 ? '#4CAF50' : '#E8F5E9',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Activity list */}
            <div className="bg-white rounded-xl p-3 shadow-sm">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-2 mb-2 last:mb-0">
                  <div className="w-6 h-6 rounded-full bg-primary-100 flex-shrink-0" />
                  <div className="flex-1 h-2 bg-gray-100 rounded" />
                  <div className="w-10 h-2 bg-gray-200 rounded flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Floating notification card */}
    <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 border border-gray-100 z-10">
      <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
        <svg className="w-4 h-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-800">128 new members</p>
        <p className="text-xs text-gray-400">joined this week</p>
      </div>
    </div>
  </div>
)

const PersonIllustration = () => (
  <svg
    viewBox="0 0 140 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-32 h-auto"
    aria-hidden="true"
  >
    {/* Head */}
    <ellipse cx="70" cy="38" rx="22" ry="24" fill="#FBBF7C" />
    {/* Hair */}
    <path d="M48 30 C48 14 92 14 92 30 L92 28 C92 10 48 10 48 28Z" fill="#1A1A2E" />
    {/* Neck */}
    <rect x="63" y="58" width="14" height="12" rx="4" fill="#FBBF7C" />
    {/* Shirt / body */}
    <path d="M35 72 C35 68 55 64 70 64 C85 64 105 68 105 72 L108 145 L32 145Z" fill="#4CAF50" />
    {/* Left arm */}
    <path d="M36 76 C28 80 18 100 20 115 C21 120 26 122 30 118 C32 108 36 95 42 88Z" fill="#4CAF50" />
    {/* Right arm - holding tablet */}
    <path d="M104 76 C112 80 120 95 118 112 L108 115 C105 100 102 90 98 83Z" fill="#4CAF50" />
    {/* Tablet */}
    <rect x="108" y="100" width="26" height="36" rx="4" fill="#1A1A2E" />
    <rect x="110" y="102" width="22" height="30" rx="2" fill="#81C784" opacity="0.8" />
    {/* Left hand */}
    <ellipse cx="21" cy="118" rx="8" ry="6" fill="#FBBF7C" />
    {/* Pants */}
    <path d="M32 145 L35 220 L60 220 L70 175 L80 220 L105 220 L108 145Z" fill="#1A1A2E" />
    {/* Shoes */}
    <ellipse cx="44" cy="222" rx="14" ry="6" fill="#374151" />
    <ellipse cx="96" cy="222" rx="14" ry="6" fill="#374151" />
  </svg>
)

export default function Hero() {
  return (
    <section id="home" className="relative bg-white overflow-hidden">
      {/* Green bg blob on the right */}
      <div className="absolute inset-y-0 right-0 w-1/2 bg-primary-50 rounded-bl-[100px] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 lg:pt-20 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — text content */}
          <div className="max-w-lg">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Lessons and{' '}
              <span className="text-primary">insights</span>
              <br />
              from 8 years
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Where to grow your business as a photographer — connect with clients, build a community, and sell your work across the world.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="bg-primary hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-sm">
                Register
              </button>
              <button className="flex items-center gap-3 text-gray-700 hover:text-primary font-medium transition-colors group">
                <span className="flex items-center justify-center w-11 h-11 bg-white rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                  <svg className="w-4 h-4 text-primary ml-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </span>
                Watch Video
              </button>
            </div>
          </div>

          {/* Right — illustration */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Decorative circles */}
            <div className="absolute -top-6 right-8 w-16 h-16 bg-primary-200 rounded-full opacity-50" />
            <div className="absolute bottom-0 left-4 w-24 h-24 bg-primary-100 rounded-full opacity-60" />

            {/* Dashboard mockup */}
            <div className="relative w-full max-w-md">
              <DashboardMockup />
            </div>

            {/* Person overlay */}
            <div className="absolute -bottom-2 right-4 z-20 drop-shadow-xl">
              <PersonIllustration />
            </div>
          </div>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <span className="w-8 h-2 rounded-full bg-primary" />
        <span className="w-2 h-2 rounded-full bg-gray-300" />
        <span className="w-2 h-2 rounded-full bg-gray-300" />
      </div>
    </section>
  )
}
