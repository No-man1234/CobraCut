import Link from 'next/link'
import Image from 'next/image'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

async function logoutAction() {
  'use server'
  const cookieStore = await cookies()
  cookieStore.delete('cobracut_admin_auth')
  redirect('/')
}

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
            <Link href="/" className="flex items-center">
              <Image
                src="/Logo-01.png"
                alt="CobraCut Logo"
                width={200}
                height={55}
                className="h-11 md:h-12 w-auto object-contain"
              />
            </Link>
            <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded font-label-bold uppercase tracking-wider">
              CMS
            </span>
          </div>

          <nav className="p-4 space-y-1">
            {[
              { label: 'Overview', href: '/portal-cbr', icon: 'dashboard' },
              { label: 'Projects', href: '/portal-cbr/projects', icon: 'work' },
              { label: 'Services', href: '/portal-cbr/services', icon: 'design_services' },
              { label: 'Team Members', href: '/portal-cbr/team', icon: 'groups' },
              { label: 'Testimonials', href: '/portal-cbr/testimonials', icon: 'reviews' },
              { label: 'Media Library', href: '/portal-cbr/media', icon: 'perm_media' },
              { label: 'Messages', href: '/portal-cbr/messages', icon: 'mail' },
              { label: 'Contact & Settings', href: '/portal-cbr/settings', icon: 'location_on' },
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

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">public</span>
            View Live Website
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-red-400/80 hover:text-red-400 hover:bg-red-500/10 transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">lock</span>
              Lock Session
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
