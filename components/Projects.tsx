'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ProjectsProps {
  role: Role
}

const projectContent = {
  dj: {
    title: 'MIXES & RELEASES',
    text: 'Curated mixes across all my genres. Stream, download, or listen on the go.',
    items: [
      {
        num: '01',
        name: 'Afrobeats Energy Mix',
        platform: 'Mixcloud',
      },
      {
        num: '02',
        name: 'Deep House Sessions',
        platform: 'Mixcloud',
      },
      {
        num: '03',
        name: 'Amapiano Vibes',
        platform: 'Mixcloud',
      },
      {
        num: '04',
        name: 'Hip-Hop Underground',
        platform: 'Mixcloud',
      },
      {
        num: '05',
        name: 'Gospel & Soul',
        platform: 'Mixcloud',
      },
    ],
  },
  developer: {
    title: 'PROJECTS',
    text: 'Full-stack applications. Live demos and source code available.',
    items: [
      {
        num: '01',
        name: 'CampusConnect',
        link: 'https://deejay-solex-site.vercel.app/',
      },
      {
        num: '02',
        name: 'SmartBudget',
        link: 'https://rittys-palace.vercel.app/',
      },
      {
        num: '03',
        name: 'AlgoLens',
        link: 'github.com/djsolex8-art',
      },
      {
        num: '04',
        name: 'DistribuTask',
        link: 'github.com/djsolex8-art',
      },
      {
        num: '05',
        name: 'More on GitHub',
        link: 'github.com/djsolex8-art',
      },
    ],
  },
  technician: {
    title: 'CASE STUDIES',
    text: 'Complex repairs brought back to life. Case histories available on request.',
    items: [
      {
        num: '01',
        name: 'Screen Separation & Battery Replacement',
        desc: 'iPhone 14 Pro',
      },
      {
        num: '02',
        name: 'Bricked Android Device',
        desc: 'Firmware recovery',
      },
      {
        num: '03',
        name: 'Locked Screen Bypass',
        desc: 'Factory reset with data preservation',
      },
      {
        num: '04',
        name: 'Network Card Failure',
        desc: 'Diagnosed faulty hardware',
      },
      {
        num: '05',
        name: 'Water Damage Recovery',
        desc: 'Corrosion removal & restart',
      },
    ],
  },
}

export default function Projects({ role }: ProjectsProps) {
  const content = projectContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-6">
          — {content.title}
        </div>
        <p className="text-gray-400 mb-12">{content.text}</p>

        <div className="space-y-4">
          {content.items.map((item, i) => (
            <div
              key={i}
              className="border-b border-slate-800 pb-4 flex items-start justify-between hover:opacity-60 transition-opacity group cursor-pointer"
            >
              <div className="flex gap-6 flex-1">
                <span className="text-gray-600 font-mono text-sm min-w-6">{item.num}</span>
                <div className="flex-1">
                  <h4 className="text-white font-semibold mb-1 group-hover:translate-x-1 transition-transform">
                    {item.name}
                  </h4>
                  {role === 'dj' && 'platform' in item && (
                    <p className="text-xs text-gray-500">{item.platform}</p>
                  )}
                  {role === 'developer' && 'link' in item && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300"
                    >
                      → View Project
                    </a>
                  )}
                  {role === 'technician' && 'desc' in item && (
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  )}
                </div>
              </div>
              <span className="text-gray-600 text-sm">+</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
