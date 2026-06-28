import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function createProject(formData: FormData) {
  'use server'
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const summary = formData.get('summary') as string
  const videoUrl = formData.get('videoUrl') as string

  if (!title) return

  let finalSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  if (!finalSlug) finalSlug = `project-${Date.now()}`

  try {
    const existing = await prisma.project.findUnique({ where: { slug: finalSlug } })
    if (existing) {
      finalSlug = `${finalSlug}-${Math.floor(1000 + Math.random() * 9000)}`
    }

    const ytMatch = videoUrl?.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/)
    const thumbnailUrl = ytMatch ? `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg` : 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'

    await prisma.project.create({
      data: {
        title,
        client: 'Confidential Client',
        category: category || 'Film & Video Production',
        description: summary || 'Strategic operation executed for maximum conversion and dominance.',
        slug: finalSlug,
        thumbnailUrl,
        videoUrl: videoUrl || null,
        roiBadge: null,
        cpaBadge: null,
        published: true,
      },
    })
    revalidatePath('/portal-cbr/projects')
    revalidatePath('/work')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

async function deleteProject(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.project.delete({ where: { id } })
    revalidatePath('/portal-cbr/projects')
    revalidatePath('/work')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminProjectsPage() {
  let projects: any[] = []
  try {
    projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display-xl-mobile text-3xl font-black text-white">Portfolio Operations</h1>
          <p className="text-white/60 text-sm mt-1">Add, edit, or remove case studies displayed on the public website.</p>
        </div>
      </div>

      {/* Create Project Form */}
      <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
        <h3 className="font-headline-md text-lg font-bold text-white mb-4">Deploy New Case Study</h3>
        <form action={createProject} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="title"
            required
            placeholder="Project Title (e.g. Apex Dynamics)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <select
            name="category"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white focus:border-primary outline-none"
          >
            <option value="Film & Video Production">Film & Video Production</option>
            <option value="Post-Production">Post-Production</option>
            <option value="Creative Direction">Creative Direction</option>
            <option value="Color Grading & Correction">Color Grading & Correction</option>
            <option value="VFX & Motion Graphics">VFX & Motion Graphics</option>
            <option value="Brand Strategy">Brand Strategy</option>
          </select>

          <input
            name="videoUrl"
            placeholder="Video URL (YouTube, Shorts, or direct MP4)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />

          <textarea
            name="summary"
            rows={2}
            placeholder="Mission Summary..."
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none md:col-span-2"
          />

          <button
            type="submit"
            className="bg-primary hover:bg-primary/80 text-white font-label-bold text-xs uppercase px-6 py-2 rounded transition-colors flex items-center justify-center gap-2 h-full min-h-[42px]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span> Deploy Operation
          </button>
        </form>
      </div>

      {/* Projects List */}
      <div className="bg-[#1a1c19] border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm text-white/80">
          <thead className="bg-black/30 text-white/50 font-label-bold text-xs uppercase border-b border-white/10">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-white/50">
                  No projects deployed. Use the form above to add one.
                </td>
              </tr>
            ) : (
              projects.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-bold text-white flex items-center gap-3">
                    {p.thumbnailUrl && (
                      <img src={p.thumbnailUrl} alt="" className="w-10 h-10 rounded object-cover border border-white/20" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        {p.title}
                        {p.videoUrl && (
                          <span className="bg-red-500/20 text-red-400 text-[10px] px-1.5 py-0.5 rounded font-label-bold flex items-center gap-1">
                            <span className="material-symbols-outlined text-[12px]">play_circle</span> VIDEO
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-white/50 font-normal">/{p.slug}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white/70">{p.category}</td>
                  <td className="px-6 py-4">
                    <span className="text-green-400 text-xs flex items-center gap-1 font-label-bold uppercase">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span> Live
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <form action={deleteProject}>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        type="submit"
                        className="text-white/40 hover:text-red-500 transition-colors p-1"
                        title="Delete Operation"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
