import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function createTestimonial(formData: FormData) {
  'use server'
  const authorName = formData.get('authorName') as string
  const company = formData.get('company') as string
  const role = formData.get('role') as string
  const quote = formData.get('quote') as string

  if (!authorName || !quote) return

  try {
    await prisma.testimonial.create({
      data: {
        authorName,
        company: company || 'Enterprise Client',
        role: role || 'Executive',
        quote,
        rating: 5,
        published: true,
      },
    })
    revalidatePath('/portal-cbr/testimonials')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

async function deleteTestimonial(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.testimonial.delete({ where: { id } })
    revalidatePath('/portal-cbr/testimonials')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminTestimonialsPage() {
  let testimonials: any[] = []
  try {
    testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">Client endorsements (Testimonials)</h1>
        <p className="text-white/60 text-sm mt-1">Manage verified quotes and feedback displayed on the landing page.</p>
      </div>

      {/* Create Testimonial Form */}
      <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
        <h3 className="font-headline-md text-lg font-bold text-white mb-4">Add Endorsement</h3>
        <form action={createTestimonial} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="authorName"
            required
            placeholder="Author Name (e.g. Elena Rostova)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="company"
            placeholder="Company (e.g. NexaCorp)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="role"
            placeholder="Role (e.g. CMO)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <textarea
            name="quote"
            required
            rows={2}
            placeholder="Endorsement quote..."
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none md:col-span-2"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary/80 text-white font-label-bold text-xs uppercase px-6 py-2 rounded transition-colors flex items-center justify-center gap-2 h-full"
          >
            <span className="material-symbols-outlined text-[18px]">rate_review</span> Add Endorsement
          </button>
        </form>
      </div>

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.length === 0 ? (
          <div className="md:col-span-2 bg-[#1a1c19] border border-white/10 p-8 rounded-xl text-center text-white/50">
            No testimonials recorded. Add one above.
          </div>
        ) : (
          testimonials.map((t) => (
            <div key={t.id} className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl flex flex-col justify-between relative group">
              <form action={deleteTestimonial} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <input type="hidden" name="id" value={t.id} />
                <button type="submit" className="text-white/40 hover:text-red-500 transition-colors p-1 bg-black/60 rounded">
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              </form>
              <p className="text-sm text-white/80 italic mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                  {t.authorName[0]}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{t.authorName}</div>
                  <div className="text-xs text-white/50">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
