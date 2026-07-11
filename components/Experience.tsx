'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ExperienceProps {
  role: Role
}

const experienceContent = {
  dj: {
    title: 'SETS & EVENTS',
    items: [
      { name: 'Warehouse Noir', date: 'Mar 2024', attendees: '200 attendees' },
      { name: "Freshers Week '23", date: 'Sep 2023', attendees: '500 cap. Main Hall' },
      { name: 'Underground Sessions Vol. 3', date: 'Jun 2023', attendees: 'Mixcloud' },
      { name: 'Rooftop Series', date: 'Aug 2023', attendees: 'Four Sundays' },
    ],
  },
  developer: {
    title: 'PROJECTS',
    items: [
      { name: 'CampusConnect', tech: 'React Native + Firebase', year: '2025' },
      { name: 'SmartBudget', tech: 'Django + React', year: '2024' },
      { name: 'AlgoLens', tech: 'Python + D3.js', year: '2024' },
      { name: 'DistribuTask', tech: 'Java + Kubernetes', year: '2024-25' },
    ],
  },
  technician: {
    title: 'SERVICES',
    items: [
      { name: 'Screen Replacement', devices: 'iOS & Android · OEM parts' },
      { name: 'Data Recovery', devices: 'HDD / SSD / NAND' },
      { name: 'Laptop Diagnostics', devices: 'Windows · macOS · Linux' },
      { name: 'Battery & Port Repair', devices: 'Micro-soldering' },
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
