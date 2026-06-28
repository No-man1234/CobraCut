import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function deleteMessage(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.contactMessage.delete({ where: { id } })
    revalidatePath('/portal-cbr/messages')
    revalidatePath('/portal-cbr')
  } catch (err) {
    console.error(err)
  }
}

async function toggleRead(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  const currentRead = formData.get('currentRead') === 'true'
  if (!id) return
  try {
    await prisma.contactMessage.update({
      where: { id },
      data: { read: !currentRead },
    })
    revalidatePath('/portal-cbr/messages')
    revalidatePath('/portal-cbr')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminMessagesPage() {
  let messages: any[] = []
  try {
    messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">Inbound Transmissions</h1>
        <p className="text-white/60 text-sm mt-1">Review mission briefs submitted via the public Contact form.</p>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-[#1a1c19] border border-white/10 p-12 rounded-xl text-center text-white/50">
            No client briefs received yet. Submissions from `/contact` will appear here instantly.
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`bg-[#1a1c19] border transition-colors p-6 rounded-xl flex flex-col md:flex-row justify-between gap-6 ${
                m.read ? 'border-white/10 opacity-75' : 'border-primary/50 bg-primary/5'
              }`}
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  {!m.read && (
                    <span className="bg-primary text-white text-[10px] font-label-bold uppercase px-2 py-0.5 rounded">
                      New
                    </span>
                  )}
                  <h3 className="font-bold text-white text-lg">{m.name}</h3>
                  {m.company && <span className="text-white/60 text-sm">@{m.company}</span>}
                  <span className="text-xs text-white/40">&bull; {m.email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded font-bold">
                    Budget: {m.budget || '$50k+'}
                  </span>
                  <span className="text-xs text-white/40">
                    Received: {new Date(m.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="bg-black/40 border border-white/5 p-4 rounded text-sm text-white/90 whitespace-pre-wrap mt-3">
                  {m.message}
                </div>
              </div>

              <div className="flex md:flex-col justify-end gap-2 shrink-0">
                <form action={toggleRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="currentRead" value={String(m.read)} />
                  <button
                    type="submit"
                    className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-label-bold uppercase px-4 py-2 rounded transition-colors"
                  >
                    Mark as {m.read ? 'Unread' : 'Read'}
                  </button>
                </form>

                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <button
                    type="submit"
                    className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-label-bold uppercase px-4 py-2 rounded transition-colors"
                  >
                    Archive / Delete
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
