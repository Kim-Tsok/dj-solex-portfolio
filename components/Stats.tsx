'use client'

type Role = 'dj' | 'developer' | 'technician'

interface StatsProps {
  role: Role
}

const statsContent = {
  dj: [
    { number: '4+', label: 'YEARS DJING' },
    { number: '50+', label: 'EVENTS & COLLABS' },
    { number: '2025', label: 'GRADUATING' },
  ],
  developer: [
    { number: '50+', label: 'PROJECTS' },
    { number: '4+', label: 'YEARS CODING' },
    { number: '2025', label: 'GRADUATING' },
  ],
  technician: [
    { number: '4+', label: 'YEARS DJING' },
    { number: '50+8', label: 'DEVICES FIXED' },
    { number: '2025', label: 'GRADUATING' },
  ],
}

export default function Stats({ role }: StatsProps) {
  const stats = statsContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center p-8 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div
                className={`text-5xl font-black mb-2 ${
                  role === 'dj'
                    ? 'text-blue-400'
                    : role === 'developer'
                      ? 'text-green-400'
                      : 'text-orange-400'
                }`}
              >
                {stat.number}
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
