'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ProjectsProps {
  role: Role
}

const projectContent = {
  dj: {
    title: 'MIXES & RELEASES',
    text: 'Mixes coming soon on Mixcloud. Follow the profile for previews when they drop.',
    items: [
      {
        num: '01',
        name: 'Mixcloud Profile',
        platform: 'mixcloud.com/DeejaySolex',
        link: 'https://www.mixcloud.com/DeejaySolex/',
      },
    ],
  },
  developer: {
    title: 'PROJECTS',
    text: 'Live sites and open-source work. Demos and repos linked below.',
    items: [
      {
        num: '01',
        name: 'Deejay Solex Site',
        link: 'https://deejay-solex-site.vercel.app/',
      },
      {
        num: '02',
        name: "Ritty's Palace",
        link: 'https://rittys-palace.vercel.app/',
      },
      {
        num: '03',
        name: 'More on GitHub',
        link: 'https://github.com/djsolex8-art',
      },
    ],
  },
  technician: {
    title: 'CASE STUDIES',
    text: 'Real repairs and diagnostics — from bricked phones to faulty hardware.',
    items: [
      {
        num: '01',
        name: 'Calibrator Separation from Screen',
        desc: 'Display assembly repair',
      },
      {
        num: '02',
        name: 'Bricked Phone Recovery',
        desc: 'Firmware restoration',
      },
      {
        num: '03',
        name: 'Lock Screen Bypass',
        desc: 'Access restored for owner',
      },
      {
        num: '04',
        name: 'Faulty Network Card',
        desc: 'Connectivity issue diagnosed',
      },
      {
        num: '05',
        name: 'System Installation & Maintenance',
        desc: 'Clean installs and ongoing PC care',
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
                    <>
                      <p className="text-xs text-gray-500">{item.platform}</p>
                      {'link' in item && item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-400 hover:text-blue-300"
                        >
                          → Follow on Mixcloud
                        </a>
                      )}
                    </>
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
