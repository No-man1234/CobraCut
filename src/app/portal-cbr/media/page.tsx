import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export const revalidate = 0

async function addMedia(formData: FormData) {
  'use server'
  const filename = formData.get('filename') as string
  const url = formData.get('url') as string

  if (!filename || !url) return

  try {
    await prisma.mediaFile.create({
      data: {
        filename,
        url,
        sizeBytes: 102400,
        mimeType: 'image/jpeg',
      },
    })
    revalidatePath('/portal-cbr/media')
  } catch (err) {
    console.error(err)
  }
}

async function deleteMedia(formData: FormData) {
  'use server'
  const id = formData.get('id') as string
  if (!id) return
  try {
    await prisma.mediaFile.delete({ where: { id } })
    revalidatePath('/portal-cbr/media')
  } catch (err) {
    console.error(err)
  }
}

export default async function AdminMediaPage() {
  let media: any[] = []
  try {
    media = await prisma.mediaFile.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch {
    // fallback
  }

  const defaultAssets = [
    { id: 'm1', filename: 'Hero Background Map', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6n2y3LjJoiqR4fwGqNHol5FVQf2cKO7D_Mgi1olMIE8dwFXdS-9WJLpyGy0T2jBhJ3hd1sW0DNcAP9EbLl61NRgHSWM7Nu49YqibT_MPGNScAVJL6Lx96KR88qzyRH4ITk4UXWJNZDvoSjLfKMpqtxWJ9-7ftlelF5S12_B0Q-yXJQT4wuIt_uhdX3gz0Ngisot_iDxv8mIJTXKzSkms1kVwjMDs5iajzlJ21zj7HJHlGhuKHxwoWhxeTa0eGzVNBivZZEdCZbQw' },
    { id: 'm2', filename: 'Project Apex Dashboard', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaK3cDJc-_0EW40Yotcabk92YYxj5VN5LZFnCXhadoNgb4WMWMfKqvzbvHgF0hy4ivvo1rhY3HWUMFoeVdCaznTVsXLTidOfE-xYZvjbNXBXnyq4yu4lDMH6-aWvQ6_B9wafjXeiGSPE6aHRgPRtmp2uYr6YnifBp7ds-ziPK3suBIwe26G5kUxQa5b-aJgK9CjrCFCgNP14sZxttmTguFetZMHVcimymDmdB7aaMwK17gTeanXe0AyFAMMUvFaTV4VDBIrEzbF0Q' },
    { id: 'm3', filename: 'Global Reach Map', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4fxF-ubsiXsaiCo94xuinS21MoXAj1I5V_IyKiLwwpML7n_EI80LjdFg4ds-teaBODi4xzlGQxRqSwnFsZtdMeuWjGHXBa8Kk_e5IgX3A5ETIrj0bGRanmqw5M9bNcIWgNOI232-ehs5QXepGcQrJK6vlGldhaltd7hv8fx7ZiDcX1Jt59yLZGrrTdyHSGSB2qKsy9ydB1o4pP-x4cVCnddQ_2QkIf3TFx8cLeASN5e3TG7dpQA2yDBGzlTpT0Y4zYgS2sDQwi2A' },
  ]

  const displayList = media.length > 0 ? media : defaultAssets

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">Media Library</h1>
        <p className="text-white/60 text-sm mt-1">Centralized storage for high-resolution graphics, maps, and UI mockups.</p>
      </div>

      {/* Register Media Asset */}
      <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
        <h3 className="font-headline-md text-lg font-bold text-white mb-4">Register Asset URL</h3>
        <form action={addMedia} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="filename"
            required
            placeholder="Asset Name (e.g. Tactical Map Red)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none"
          />
          <input
            name="url"
            required
            placeholder="Direct Image URL (https://...)"
            className="bg-black/40 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary outline-none md:col-span-1"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary/80 text-white font-label-bold text-xs uppercase px-6 py-2 rounded transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">cloud_upload</span> Save Asset
          </button>
        </form>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayList.map((asset: any) => (
          <div key={asset.id} className="bg-[#1a1c19] border border-white/10 rounded-xl overflow-hidden group flex flex-col justify-between">
            <div className="h-40 overflow-hidden relative bg-black/50">
              <img src={asset.url} alt={asset.filename} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-4 flex justify-between items-center bg-black/20">
              <div className="truncate pr-2">
                <div className="text-xs font-bold text-white truncate">{asset.filename}</div>
                <div className="text-[10px] text-white/40 truncate">{asset.url}</div>
              </div>
              {asset.id.startsWith('m') ? null : (
                <form action={deleteMedia}>
                  <input type="hidden" name="id" value={asset.id} />
                  <button type="submit" className="text-white/40 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
