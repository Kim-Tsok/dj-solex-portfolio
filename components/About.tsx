'use client'

type Role = 'dj' | 'developer' | 'technician'

interface AboutProps {
  role: Role
}

const aboutContent = {
  dj: {
    text: "I'm someone who thrives at the intersection of technology and creativity. By day, I immerse myself in the world of Computer Science, building websites and solving technical problems. Outside of tech, I mix beats and set the vibe as a disc jockey. Whether I'm writing clean code or curating the perfect playlist, I bring high energy, focus, and a unique perspective to everything I do.",
    meta: [
      { label: 'LOCATION', value: 'Jos, Nigeria' },
      { label: 'CURRENTLY', value: 'Software Engineering · DJ · Tech' },
      { label: 'OPEN TO', value: 'Bookings · Collabs' },
    ],
  },
  developer: {
    text: "I'm someone who thrives at the intersection of technology and creativity. By day, I immerse myself in the world of Computer Science, building websites and solving technical problems. Outside of tech, I mix beats and set the vibe as a disc jockey. Whether I'm writing clean code or curating the perfect playlist, I bring high energy, focus, and a unique perspective to everything I do.",
    meta: [
      { label: 'LOCATION', value: 'Jos, Nigeria' },
      { label: 'CURRENTLY', value: 'Software Engineering · DJ · Tech' },
      { label: 'OPEN TO', value: 'Freelance · Projects' },
    ],
  },
  technician: {
    text: "I'm someone who thrives at the intersection of technology and creativity. By day, I immerse myself in the world of Computer Science, building websites and solving technical problems. Outside of tech, I mix beats and set the vibe as a disc jockey. Whether I'm writing clean code or curating the perfect playlist, I bring high energy, focus, and a unique perspective to everything I do.",
    meta: [
      { label: 'LOCATION', value: 'Jos, Nigeria' },
      { label: 'CURRENTLY', value: 'Software Engineering · DJ · Tech' },
      { label: 'OPEN TO', value: 'Repair enquiries · Quotes' },
    ],
  },
}

export default function About({ role }: AboutProps) {
  const content = aboutContent[role]

  return (
    <section className="py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-sm text-gray-500 uppercase tracking-widest mb-12">ABOUT</div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold mb-6 text-white">DJ Solex</h2>
            <p className="text-lg text-gray-300 leading-relaxed">{content.text}</p>
            <p className="text-sm text-blue-400 mt-4">get it done properly.</p>
          </div>

          <div className="space-y-8">
            {content.meta.map((item, i) => (
              <div key={i}>
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                  {item.label}
                </div>
                <div className="text-gray-200">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
