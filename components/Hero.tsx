'use client'

type Role = 'dj' | 'developer' | 'technician'

interface HeroProps {
  role: Role
}

const heroContent = {
  dj: {
    tagline: 'AVAILABLE FOR BOOKINGS · AFRICA',
    headline: "I don't\njust read\nthe room — I\nset\nit on fire.",
    subtext: 'Sound architect. Craft curator. 4 years deep in underground Jos.',
    buttonText: 'BOOK A SET →',
    color: 'text-blue-400',
    bgColor: 'from-blue-950/40',
  },
  developer: {
    tagline: 'OPEN TO GRAD ROLES · ATBU CLASS OF 2025',
    headline: 'I build\nsystems\nthat\nactually\nwork.',
    subtext: 'Final-year Software Engineering student. Full-stack. Problem-driven.',
    buttonText: 'VIEW PROJECTS →',
    color: 'text-green-400',
    bgColor: 'from-green-950/40',
  },
  technician: {
    tagline: 'SAME-DAY REPAIR · JOS',
    headline: "If it's\nbroken,\nI'll fix it.\nSimple.",
    subtext: 'Phones, laptops, desktops. Fast turnaround. Honest pricing.',
    buttonText: 'GET A QUOTE →',
    color: 'text-orange-400',
    bgColor: 'from-orange-950/40',
  },
}

export default function Hero({ role }: HeroProps) {
  const content = heroContent[role]

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${content.bgColor} to-transparent pointer-events-none`}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="text-sm text-blue-400 tracking-widest mb-8 uppercase">
          • {content.tagline}
        </div>

        <h1 className="text-7xl md:text-8xl font-black leading-tight mb-8 text-white">
          {content.headline.split('\n').map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </h1>

        <div className="max-w-2xl">
          <p className="text-lg text-gray-300 mb-12">{content.subtext}</p>

          <button
            className={`px-6 py-3 rounded font-bold uppercase tracking-wide transition-all ${
              role === 'dj'
                ? 'bg-blue-600 hover:bg-blue-700'
                : role === 'developer'
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-orange-500 hover:bg-orange-600'
            }`}
          >
            {content.buttonText}
          </button>
        </div>
      </div>
    </section>
  )
}
