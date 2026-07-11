'use client'

type Role = 'dj' | 'developer' | 'technician'

interface EducationProps {
  role: Role
}

const educationContent = {
  dj: {
    items: [
      {
        period: '2021-25',
        title: 'BSc (Hons) Software Engineering',
        subtitle: 'ATBU',
        status: 'CURRENT',
      },
      {
        period: '2022',
        title: 'Rekordbox DJ Certified',
        subtitle: 'Pioneer DJ',
      },
      {
        period: '2023',
        title: 'Event Management Bootcamp',
        subtitle: 'Manchester Events Academy',
      },
    ],
  },
  developer: {
    items: [
      {
        period: '2021-25',
        title: 'BSc (Hons) Software Engineering',
        subtitle: 'ATBU',
        status: 'CURRENT',
      },
      {
        period: '2024',
        title: 'AWS Certified Cloud Practitioner',
        subtitle: 'Amazon Web Services',
      },
      {
        period: '2024',
        title: 'Google IT Support Professional',
        subtitle: 'Google / Coursera',
      },
      {
        period: '2023',
        title: 'Meta Front-End Developer',
        subtitle: 'Meta / Coursera',
      },
    ],
  },
  technician: {
    items: [
      {
        period: '2021-25',
        title: 'BSc (Hons) Software Engineering',
        subtitle: 'ATBU',
        status: 'CURRENT',
      },
      {
        period: '2024',
        title: 'HCIA-Cloud Computing V5.5',
        subtitle: 'Huawei Certified Associate',
      },
      {
        period: '2023',
        title: 'Diploma in Computer Software Engineering',
        subtitle: 'Technical Institute',
      },
    ],
  },
}

export default function Education({ role }: EducationProps) {
  const content = educationContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-12">
          — EDUCATION & CERTS
        </div>

        <div className="space-y-8">
          {content.items.map((item, i) => (
            <div key={i} className="flex gap-8">
              <div className="text-blue-400 font-mono text-sm min-w-24">{item.period}</div>
              <div className="flex-1 border-l border-slate-700 pl-8">
                <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.subtitle}</p>
                {item.status && (
                  <span className="inline-block mt-2 text-xs text-blue-400 font-mono uppercase tracking-wider">
                    {item.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
