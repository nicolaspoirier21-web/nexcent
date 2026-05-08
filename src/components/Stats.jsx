const stats = [
  { value: '2,245,341', label: 'Members And Counting', icon: '👥' },
  { value: '46,328', label: 'Clubs And Groups', icon: '🏆' },
  { value: '828,867', label: 'Event Bookings', icon: '📅' },
  { value: '1,926,436', label: 'Payments Processed', icon: '💳' },
]

const processSteps = [
  {
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Secure &amp; Reliable',
    description: 'Enterprise-grade security with 99.9% uptime SLA keeps your data protected around the clock.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Real-time Analytics',
    description: 'Monitor growth, engagement, and revenue with beautiful dashboards and exportable reports.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14" />
      </svg>
    ),
    title: 'Automated Workflows',
    description: 'Automate renewals, payments, reminders, and onboarding — saving your team hours every week.',
  },
]

export default function Stats() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — process / value prop */}
          <div>
            <div className="inline-block w-12 h-1 bg-primary rounded-full mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-snug">
              The process of spending
              <br />
              <span className="text-primary">three more of HubSpot</span>
            </h2>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Nexcent integrates seamlessly with the tools you already use — from payment processors to email marketing — giving you a complete view of your community.
            </p>

            <div className="space-y-7">
              {processSteps.map(({ icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1" dangerouslySetInnerHTML={{ __html: title }} />
                    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-primary-300 hover:shadow-md transition-all duration-200"
              >
                <p className="text-3xl font-extrabold text-primary mb-1">{value}</p>
                <p className="text-sm text-gray-500 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
