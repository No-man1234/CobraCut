import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function createTeamMember(formData: FormData) {
  'use server'
  const name = formData.get('name') as string
  const role = formData.get('role') as string
  const bio = formData.get('bio') as string
  const photoUrl = formData.get('photoUrl') as string

  if (!name || !role) return

  try {
    await prisma.teamMember.create({
      data: {
        name,
        role,
        bio: bio || 'Tactical operator specializing in high-impact growth campaigns.',
        photoUrl: photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      },
    })
    revalidatePath('/portal-cbr/team')
    revalidatePath('/about')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

async function deleteTeamMember(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.teamMember.delete({ where: { id } })
    revalidatePath('/portal-cbr/team')
    revalidatePath('/about')
    revalidatePath('/')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminTeamPage() {
  let team: any[] = []
  try {
    team = await prisma.teamMember.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">Tactical Roster (Team)</h1>
        <p className="text-white/60 text-sm mt-1">Manage executive leadership and key operatives featured on the About page.</p>
      </div>

      {/* Create Team Member Form */}
      <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
        <h3 className="font-headline-md text-lg font-bold text-white mb-4">Recruit New Operative</h3>
        <form action={createTeamMember} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="name"
            required
            placeholder="Full Name (e.g. Vance Sterling)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="role"
            required
            placeholder="Role / Title (e.g. Chief Strategy Officer)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="photoUrl"
            placeholder="Avatar Image URL (https://...)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <textarea
            name="bio"
            rows={2}
            placeholder="Short operative biography..."
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none md:col-span-2"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary/80 text-white font-label-bold text-xs uppercase px-6 py-2 rounded transition-colors flex items-center justify-center gap-2 h-full"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span> Recruit Operative
          </button>
        </form>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {team.length === 0 ? (
          <div className="md:col-span-4 bg-[#1a1c19] border border-white/10 p-8 rounded-xl text-center text-white/50">
            No team operatives found. Recruit one above.
          </div>
        ) : (
          team.map((m) => (
            <div key={m.id} className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl flex flex-col items-center text-center relative group">
              <form action={deleteTeamMember} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <input type="hidden" name="id" value={m.id} />
                <button type="submit" className="text-white/40 hover:text-red-500 transition-colors p-1 bg-black/60 rounded">
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              </form>
              <img
                src={m.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                alt=""
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/40 mb-4"
              />
              <h4 className="font-bold text-white text-base">{m.name}</h4>
              <span className="text-xs text-primary font-label-bold uppercase tracking-wider mb-3">{m.role}</span>
              <p className="text-xs text-white/60 line-clamp-3">{m.bio}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
