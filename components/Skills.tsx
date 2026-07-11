'use client'

type Role = 'dj' | 'developer' | 'technician'

interface SkillsProps {
  role: Role
}

const skillsContent = {
  dj: [
    'AFROBEATS',
    'AMAPIANO',
    'CDJ-3000',
    'REKORDBOX',
    'DJM-900',
    'VINYL',
    'MIXCLOUD',
    'LIVE SETS',
    'COLLABS WELCOME',
    'DEEP HOUSE',
    'TECHNO',
    'AFROBEATS',
  ],
  developer: [
    'DOCKER',
    'AWS',
    'SPRING BOOT',
    'KUBERNETES',
    'TYPESCRIPT',
    'REACT',
    'PYTHON',
    'JAVA',
    'NODE.JS',
    'POSTGRESQL',
    'OPEN TO ROLES',
  ],
  technician: [
    'WINDOWS',
    'MACOS',
    'LINUX',
    'LAPTOPS',
    'BATTERY SWAP',
    'PORT REPAIR',
    'SCREEN REPAIR',
    'DATA RECOVERY',
    'SOLDERING',
    'IOS',
    'ANDROID',
    'WINDOWS',
  ],
}

export default function Skills({ role }: SkillsProps) {
  const skills = skillsContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-12">
          — {role === 'dj' ? 'EQUIPMENT & GENRES' : role === 'developer' ? 'TECH STACK' : 'TOOLS & SERVICES'}
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <span
              key={i}
              className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide border transition-all hover:scale-105 ${
                role === 'dj'
                  ? 'border-blue-500/50 text-blue-400 hover:border-blue-400 hover:bg-blue-950/30'
                  : role === 'developer'
                    ? 'border-green-500/50 text-green-400 hover:border-green-400 hover:bg-green-950/30'
                    : 'border-orange-500/50 text-orange-400 hover:border-orange-400 hover:bg-orange-950/30'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
