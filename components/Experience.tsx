'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ExperienceProps {
  role: Role
}

const experienceContent = {
  dj: {
    title: 'SETS & VENUES',
    items: [
      { name: 'Rock FM 98.9', date: 'Radio', attendees: 'Jos' },
      { name: 'Crest Hotel', date: 'Live event', attendees: 'Event DJ' },
      { name: 'Elim Suite', date: 'Live event', attendees: 'Event DJ' },
      { name: 'Spoons Sensation', date: 'Live event', attendees: 'Club & lounge' },
      { name: 'Kings and Queens', date: 'Live event', attendees: 'Event DJ' },
      { name: 'C-Vibes Lounge', date: 'Live event', attendees: 'Lounge sets' },
    ],
  },
  developer: {
    title: 'PROJECTS',
    items: [
      { name: 'Deejay Solex Site', tech: 'Live on Vercel', year: '2025' },
      { name: "Ritty's Palace", tech: 'Live on Vercel', year: '2025' },
      { name: 'More on GitHub', tech: 'github.com/djsolex8-art', year: '—' },
    ],
  },
  technician: {
    title: 'REPAIR CASES',
    items: [
      { name: 'Calibrator Separation from Screen', devices: 'Display repair' },
      { name: 'Bricked Phone Recovery', devices: 'Firmware / flashing' },
      { name: 'Lock Screen Bypass', devices: 'Software repair' },
      { name: 'Faulty Network Card', devices: 'Hardware diagnostics' },
      { name: 'System Installation & Maintenance', devices: 'PC services' },
    ],
  },
}

export default function Experience({ role }: ExperienceProps) {
  const content = experienceContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-12">
          — {content.title}
        </div>

        <div className="space-y-6">
          {content.items.map((item, i) => (
            <div
              key={i}
              className="border-b border-slate-800 pb-6 flex justify-between items-start hover:opacity-60 transition-opacity"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  {role === 'dj'
                    ? `${item.date} · ${item.attendees}`
                    : role === 'developer'
                      ? item.tech
                      : item.devices}
                </p>
              </div>
              {role === 'developer' && (
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {item.year}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
