'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ContactProps {
  role: Role
}

const contactContent = {
  dj: {
    heading: 'Book the set.',
    subtext: 'Available for bookings across UK & EU. Fast response guaranteed.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/08139438889' },
      { label: 'Mixcloud', href: 'https://www.mixcloud.com/DeejaySolex/' },
    ],
  },
  developer: {
    heading: 'Build together.',
    subtext: 'Open to grad roles, freelance, and exciting projects. Let&apos;s connect.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/djsolex8-art' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-caleb' },
    ],
  },
  technician: {
    heading: 'Fix it today.',
    subtext: 'Same-day repair in Manchester. Quick quote. Honest pricing.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/08139438889' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-caleb' },
    ],
  },
}

export default function Contact({ role }: ContactProps) {
  const content = contactContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-12">
          — GET IN TOUCH
        </div>

        <div className="max-w-3xl">
          <h2 className="text-6xl font-black mb-4 text-white">{content.heading}</h2>
          <p className="text-lg text-gray-300 mb-12">{content.subtext}</p>

          <div className="flex flex-wrap gap-4">
            {content.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`px-6 py-3 rounded font-bold uppercase tracking-wide transition-all border ${
                  role === 'dj'
                    ? 'border-blue-600 text-blue-400 hover:bg-blue-950'
                    : role === 'developer'
                      ? 'border-green-500 text-green-400 hover:bg-green-950'
                      : 'border-orange-500 text-orange-400 hover:bg-orange-950'
                }`}
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-slate-800">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              © 2025 Akim Kone · Manchester, UK
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="https://instagram.com/officialdjsolex24" className="hover:text-white transition-colors">
                Instagram
              </a>
              <a href="https://twitter.com/djsolex24" className="hover:text-white transition-colors">
                X
              </a>
              <a href="https://www.facebook.com/solomon.caleb1" className="hover:text-white transition-colors">
                Facebook
              </a>
              <a href="https://www.mixcloud.com/DeejaySolex/" className="hover:text-white transition-colors">
                Mixcloud
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
