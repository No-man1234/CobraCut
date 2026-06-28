import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function updateSettings(formData: FormData) {
  'use server'
  const address = formData.get('address') as string
  const phone = formData.get('phone') as string
  const email = formData.get('email') as string
  const workingHours = formData.get('workingHours') as string
  const businessName = formData.get('businessName') as string

  if (!address || !email) return

  try {
    await prisma.siteSetting.upsert({
      where: { id: 'global' },
      update: {
        address,
        phone,
        email,
        workingHours,
        businessName,
      },
      create: {
        id: 'global',
        address,
        phone,
        email,
        workingHours,
        businessName: businessName || 'CobraCut',
      },
    })
    revalidatePath('/contact')
    revalidatePath('/portal-cbr/settings')
    revalidatePath('/')
  } catch (err) {
    console.error('Failed to update site settings:', err)
  }
}

export default async function AdminSettingsPage() {
  let setting: any = null
  try {
    setting = await prisma.siteSetting.findUnique({
      where: { id: 'global' },
    })
  } catch {
    // Fallback if db unreachable
  }

  const address = setting?.address || '1 World Trade Center, Suite 45A, New York, NY 10007'
  const phone = setting?.phone || '+1 (212) 555-0198'
  const email = setting?.email || 'ops@cobracut.agency'
  const workingHours = setting?.workingHours || 'Mon - Fri: 08:00 - 18:00 EST'
  const businessName = setting?.businessName || 'CobraCut'

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tighter">Contact & Agency Settings</h1>
        <p className="text-white/60 text-sm mt-1">
          Modify your headquarters location, contact address, and Google Maps embed query.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="md:col-span-7 bg-[#1a1c19] border border-white/10 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">edit_location</span>
            Edit Headquarters Address
          </h2>

          <form action={updateSettings} className="space-y-4">
            <div>
              <label className="block text-xs font-label-bold uppercase text-white/60 mb-1">Agency Name</label>
              <input
                name="businessName"
                defaultValue={businessName}
                required
                className="w-full bg-black/40 border border-white/10 rounded px-4 py-2.5 text-sm text-white focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-label-bold uppercase text-white/60 mb-1">
                Headquarters Street Address & City (Used for Google Map)
              </label>
              <textarea
                name="address"
                rows={3}
                defaultValue={address}
                required
                placeholder="e.g. 1 World Trade Center, New York, NY 10007"
                className="w-full bg-black/40 border border-white/10 rounded px-4 py-2.5 text-sm text-white focus:border-primary outline-none resize-none"
              />
              <p className="text-[11px] text-white/40 mt-1">
                Tip: Enter any full street address or city name. The Google Map will automatically pin this location.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-label-bold uppercase text-white/60 mb-1">Public Email</label>
                <input
                  name="email"
                  type="email"
                  defaultValue={email}
                  required
                  className="w-full bg-black/40 border border-white/10 rounded px-4 py-2.5 text-sm text-white focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-bold uppercase text-white/60 mb-1">Phone Number</label>
                <input
                  name="phone"
                  defaultValue={phone}
                  required
                  className="w-full bg-black/40 border border-white/10 rounded px-4 py-2.5 text-sm text-white focus:border-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-label-bold uppercase text-white/60 mb-1">Working Hours</label>
              <input
                name="workingHours"
                defaultValue={workingHours}
                className="w-full bg-black/40 border border-white/10 rounded px-4 py-2.5 text-sm text-white focus:border-primary outline-none"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-label-bold py-3 rounded uppercase tracking-wider transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                Save Changes & Update Map
              </button>
            </div>
          </form>
        </div>

        {/* Live Map Preview Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-[#1a1c19] border border-white/10 rounded-xl p-6">
            <h2 className="text-sm font-bold uppercase text-white/70 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-base">map</span>
              Live Map Preview
            </h2>
            <div className="w-full h-64 rounded-lg overflow-hidden border border-white/10 relative bg-black/40">
              <iframe
                title="Google Map Preview"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '256px' }}
                loading="lazy"
                allowFullScreen
                src={mapUrl}
                className="w-full h-full filter contrast-125 saturate-50"
              />
            </div>
            <div className="mt-4 p-3 bg-black/30 rounded border border-white/5 text-xs text-white/60 space-y-1">
              <p className="font-semibold text-white">Current Pinned Address:</p>
              <p className="text-primary">{address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
