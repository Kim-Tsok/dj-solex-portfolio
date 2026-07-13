'use client'

type Role = 'dj' | 'developer' | 'technician'

interface ContactProps {
  role: Role
}

const contactContent = {
  dj: {
    heading: 'Book the set.',
    subtext: 'Available for bookings in Jos and beyond. Fast response on WhatsApp.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/2348139438889' },
      { label: 'Mixcloud', href: 'https://www.mixcloud.com/DeejaySolex/' },
    ],
  },
  developer: {
    heading: 'Build together.',
    subtext: 'Open to freelance and project work. Let&apos;s connect.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/djsolex8-art' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-caleb' },
      { label: 'WhatsApp', href: 'https://wa.me/2348139438889' },
    ],
  },
  technician: {
    heading: 'Fix it today.',
    subtext: 'Phone repairs, flashing, and system work in Jos. Quick quote via WhatsApp.',
    links: [
      { label: 'Email', href: 'mailto:djsolex8@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/2348139438889' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-caleb' },
    ],
  },
}

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-caleb' },
  { label: 'Instagram', href: 'https://instagram.com/officialdjsolex24' },
  { label: 'Facebook', href: 'https://www.facebook.com/solomon.caleb1' },
  { label: 'TikTok', href: 'https://tiktok.com/@deejaysolex24' },
  { label: 'X', href: 'https://twitter.com/djsolex24' },
  { label: 'Snapchat', href: 'https://snapchat.com/add/djsolex24' },
  { label: 'Mixcloud', href: 'https://www.mixcloud.com/DeejaySolex/' },
  { label: 'GitHub', href: 'https://github.com/djsolex8-art' },
]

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
          <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-center">
            <div className="text-sm text-gray-500">
              © 2025 DJ Solex · Jos, Nigeria
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-500">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
