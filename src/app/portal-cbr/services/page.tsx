import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function createService(formData: FormData) {
  'use server'
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const iconName = formData.get('iconName') as string

  if (!title) return

  try {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 10000)
    await prisma.service.create({
      data: {
        title,
        slug,
        description: description || 'Specialized strategic execution.',
        iconName: iconName || 'campaign',
      },
    })
    revalidatePath('/portal-cbr/services')
    revalidatePath('/services')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

async function deleteService(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.service.delete({ where: { id } })
    revalidatePath('/portal-cbr/services')
    revalidatePath('/services')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminServicesPage() {
  let services: any[] = []
  try {
    services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">Capabilities & Services</h1>
        <p className="text-white/60 text-sm mt-1">Manage the specialized strikes and services offered by CobraCut.</p>
      </div>

      {/* Create Service Form */}
      <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
        <h3 className="font-headline-md text-lg font-bold text-white mb-4">Add New Capability</h3>
        <form action={createService} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="title"
            required
            placeholder="Service Title (e.g. Brand Strategy)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="iconName"
            placeholder="Material Icon Name (e.g. ads_click)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary/80 text-white font-label-bold text-xs uppercase px-6 py-2 rounded transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">add</span> Add Capability
          </button>
          <textarea
            name="description"
            rows={2}
            required
            placeholder="Capability Description..."
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none md:col-span-3"
          />
        </form>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <div className="md:col-span-3 bg-[#1a1c19] border border-white/10 p-8 rounded-xl text-center text-white/50">
            No capabilities listed. Add one above.
          </div>
        ) : (
          services.map((s) => (
            <div key={s.id} className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-2xl">{s.iconName || 'strategy'}</span>
                  </div>
                  <form action={deleteService}>
                    <input type="hidden" name="id" value={s.id} />
                    <button type="submit" className="text-white/40 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </form>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">{s.title}</h4>
                <p className="text-sm text-white/70">{s.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
