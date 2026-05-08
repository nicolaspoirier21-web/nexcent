const AppMockup = () => (
  <div className="relative">
    {/* Phone frame */}
    <div className="relative mx-auto w-56 bg-gray-900 rounded-[2rem] p-2 shadow-2xl">
      <div className="bg-white rounded-[1.6rem] overflow-hidden">
        {/* Status bar */}
        <div className="bg-primary px-4 pt-3 pb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-white text-xs font-medium">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-1.5 rounded-sm bg-white opacity-80" />
              <div className="w-1 h-1.5 rounded-sm bg-white opacity-60" />
            </div>
          </div>
          <p className="text-white text-xs opacity-80 mb-1">Good morning,</p>
          <p className="text-white font-bold text-base">Sarah Johnson</p>
        </div>

        {/* App content */}
        <div className="p-4 space-y-3 bg-gray-50">
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Members', value: '2.9K', color: 'text-primary' },
              { label: 'Revenue', value: '$4K', color: 'text-blue-500' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-white rounded-xl p-3 shadow-sm">
                <p className="text-xs text-gray-400">{label}</p>
                <p className={`font-bold text-sm ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          {/* Activity feed */}
          {[
            { name: 'Alex M.', action: 'Renewed membership', time: '2m ago' },
            { name: 'Lisa K.', action: 'Registered for event', time: '5m ago' },
            { name: 'Tom R.', action: 'Made a payment', time: '12m ago' },
          ].map(({ name, action, time }) => (
            <div key={name} className="bg-white rounded-xl p-3 shadow-sm flex items-start gap-2">
              <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary">
                {name[0]}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-800 truncate">{name}</p>
                <p className="text-xs text-gray-400 truncate">{action}</p>
                <p className="text-xs text-gray-300 mt-0.5">{time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Floating metric card */}
    <div className="absolute -right-8 top-12 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100 z-10">
      <p className="text-xs text-gray-400 mb-1">Monthly Growth</p>
      <p className="text-xl font-extrabold text-primary">+34%</p>
      <div className="flex items-center gap-1 mt-1">
        <svg className="w-3 h-3 text-primary" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
        <span className="text-xs text-primary font-medium">vs last month</span>
      </div>
    </div>

    {/* Rating card */}
    <div className="absolute -left-8 bottom-16 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100 z-10">
      <div className="flex items-center gap-1 mb-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-3 h-3 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-xs font-bold text-gray-800">4.9 / 5.0</p>
      <p className="text-xs text-gray-400">from 1,200 reviews</p>
    </div>
  </div>
)

const benefits = [
  'Automate membership renewals and billing',
  'Host events and manage registrations effortlessly',
  'Communicate with members via email &amp; push',
  'Generate detailed reports and insights',
]

export default function Benefits() {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — phone mockup */}
          <div className="flex justify-center lg:justify-start py-12">
            <AppMockup />
          </div>

          {/* Right — copy */}
          <div className="max-w-lg">
            <div className="inline-block w-12 h-1 bg-primary rounded-full mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-snug">
              Helping a local&nbsp;
              <span className="text-primary">restaurant</span>
              <br />
              successfully manage membership
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Nexcent helped a local restaurant transform its loyalty card program into a thriving digital membership community — growing memberships by 312% in just six months and automating all renewals.
            </p>

            <ul className="space-y-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: b }} />
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-8">
              <div>
                <p className="text-3xl font-extrabold text-primary">312%</p>
                <p className="text-xs text-gray-500 mt-1">Membership growth</p>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-primary">6mo</p>
                <p className="text-xs text-gray-500 mt-1">Time to results</p>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-primary">98%</p>
                <p className="text-xs text-gray-500 mt-1">Retention rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
