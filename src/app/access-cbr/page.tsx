import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

async function loginAction(formData: FormData) {
  'use server'
  const pin = formData.get('pin') as string
  const validPin = process.env.ADMIN_PIN || 'COBRA2026'

  if (pin === validPin) {
    const cookieStore = await cookies()
    cookieStore.set('cobracut_admin_auth', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    })
    redirect('/portal-cbr')
  } else {
    redirect('/access-cbr?error=1')
  }
}

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const resolvedParams = await searchParams
  const hasError = resolvedParams?.error === '1'

  return (
    <div className="min-h-screen bg-[#0e0f0e] text-white flex items-center justify-center p-6 relative overflow-hidden font-body-md">
      {/* Subtle Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#1a1c19]/80 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 text-primary mb-2">
            <span className="material-symbols-outlined text-[28px]">lock</span>
          </div>
          <h1 className="font-display-xl-mobile text-2xl font-black tracking-tighter uppercase">
            Cobra<span className="text-primary">Cut</span> Gateway
          </h1>
          <p className="text-white/60 text-xs tracking-wider uppercase font-label-bold">
            Authorized Personnel Only
          </p>
        </div>

        {hasError && (
          <div className="bg-red-500/20 border border-red-500/40 text-red-300 text-xs p-3 rounded-lg text-center font-bold">
            Access Denied: Invalid Security PIN
          </div>
        )}

        <form action={loginAction} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/50 font-label-bold mb-2">
              Security PIN
            </label>
            <input
              type="password"
              name="pin"
              required
              placeholder="Enter PIN..."
              className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/30 text-center font-mono tracking-widest text-lg focus:border-primary outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-white font-label-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">key</span> Verify Identity
          </button>
        </form>

        <div className="text-center pt-2 border-t border-white/10">
          <a href="/" className="text-xs text-white/40 hover:text-white transition-colors">
            ← Return to Live Website
          </a>
        </div>
      </div>
    </div>
  )
}
