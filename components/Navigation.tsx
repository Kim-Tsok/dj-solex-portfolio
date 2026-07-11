'use client'

type Role = 'dj' | 'developer' | 'technician'

interface NavigationProps {
  activeRole: Role
  setActiveRole: (role: Role) => void
}

export default function Navigation({ activeRole, setActiveRole }: NavigationProps) {
  const getRoleColor = (role: Role): string => {
    switch (role) {
      case 'dj':
        return 'bg-blue-600 hover:bg-blue-700'
      case 'developer':
        return 'bg-green-500 hover:bg-green-600'
      case 'technician':
        return 'bg-orange-500 hover:bg-orange-600'
    }
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight">
          <span className="text-white">SOLEX.</span>
        </div>

        <div className="flex gap-3">
          {(['dj', 'developer', 'technician'] as const).map((role) => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`px-4 py-2 rounded font-semibold text-sm uppercase tracking-wide transition-all ${
                activeRole === role
                  ? getRoleColor(role)
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="text-sm text-gray-400">CONTACT</div>
      </div>
    </nav>
  )
}
