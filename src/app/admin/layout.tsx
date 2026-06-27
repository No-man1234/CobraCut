import Link from 'next/link'

export const metadata = {
  title: 'CobraCut CMS Admin',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#111] text-white flex flex-col md:flex-row font-body-md">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#1a1c19] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <Link href="/" className="font-display-xl-mobile text-2xl font-black tracking-tighter uppercase">
              Cobra<span className="text-primary">Cut</span>
            </Link>
            <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded font-label-bold uppercase tracking-wider">
              CMS
            </span>
          </div>

          <nav className="p-4 space-y-1">
            {[
              { label: 'Overview', href: '/admin', icon: 'dashboard' },
              { label: 'Projects', href: '/admin/projects', icon: 'work' },
              { label: 'Services', href: '/admin/services', icon: 'design_services' },
              { label: 'Team Members', href: '/admin/team', icon: 'groups' },
              { label: 'Testimonials', href: '/admin/testimonials', icon: 'reviews' },
              { label: 'Media Library', href: '/admin/media', icon: 'perm_media' },
              { label: 'Messages', href: '/admin/messages', icon: 'mail' },
              { label: 'Contact & Settings', href: '/admin/settings', icon: 'location_on' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-[20px]">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm text-white/50 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">public</span>
            View Live Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
