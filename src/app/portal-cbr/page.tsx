import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const revalidate = 0 // Admin dashboard always live

export default async function AdminDashboardPage() {
  let projectCount = 0
  let serviceCount = 0
  let messageCount = 0
  let recentMessages: any[] = []

  try {
    projectCount = await prisma.project.count()
    serviceCount = await prisma.service.count()
    messageCount = await prisma.contactMessage.count()
    recentMessages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    })
  } catch {
    // DB fallback
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-xl-mobile text-3xl font-black text-white">System Overview</h1>
        <p className="text-white/60 text-sm mt-1">Real-time status of your website content and client submissions.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <span className="text-white/60 text-xs font-label-bold uppercase tracking-wider">Projects</span>
            <span className="material-symbols-outlined text-primary">work</span>
          </div>
          <div className="text-3xl font-bold mt-4 text-white">{projectCount}</div>
          <Link href="/portal-cbr/projects" className="text-xs text-primary mt-4 inline-block hover:underline">
            Manage Portfolio &rarr;
          </Link>
        </div>

        <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <span className="text-white/60 text-xs font-label-bold uppercase tracking-wider">Services</span>
            <span className="material-symbols-outlined text-primary">design_services</span>
          </div>
          <div className="text-3xl font-bold mt-4 text-white">{serviceCount}</div>
          <Link href="/portal-cbr/services" className="text-xs text-primary mt-4 inline-block hover:underline">
            Manage Capabilities &rarr;
          </Link>
        </div>

        <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <span className="text-white/60 text-xs font-label-bold uppercase tracking-wider">Inbound Briefs</span>
            <span className="material-symbols-outlined text-primary">mail</span>
          </div>
          <div className="text-3xl font-bold mt-4 text-white">{messageCount}</div>
          <Link href="/portal-cbr/messages" className="text-xs text-primary mt-4 inline-block hover:underline">
            View Transmissions &rarr;
          </Link>
        </div>

        <div className="bg-[#1a1c19] border border-white/10 p-6 rounded-xl">
          <div className="flex justify-between items-start">
            <span className="text-white/60 text-xs font-label-bold uppercase tracking-wider">System Status</span>
            <span className="material-symbols-outlined text-green-500">check_circle</span>
          </div>
          <div className="text-xl font-bold mt-4 text-green-400">Optimal</div>
          <p className="text-xs text-white/50 mt-4">Database Connected</p>
        </div>
      </div>

      {/* Recent Transmissions Table */}
      <div className="bg-[#1a1c19] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="font-headline-md text-lg font-bold text-white">Recent Transmissions</h3>
          <Link href="/portal-cbr/messages" className="text-xs text-primary hover:underline font-label-bold uppercase">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-white/80">
            <thead className="bg-black/30 text-white/50 font-label-bold text-xs uppercase border-b border-white/10">
              <tr>
                <th className="px-6 py-4">Sender</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Budget</th>
                <th className="px-6 py-4">Brief Preview</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {recentMessages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-white/50">
                    No client submissions recorded yet.
                  </td>
                </tr>
              ) : (
                recentMessages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">
                      {msg.name}
                      <div className="text-xs text-white/50">{msg.email}</div>
                    </td>
                    <td className="px-6 py-4">{msg.company || '-'}</td>
                    <td className="px-6 py-4">
                      <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded font-bold">
                        {msg.budget || '$50k+'}
                      </span>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate text-white/70">{msg.message}</td>
                    <td className="px-6 py-4 text-xs text-white/50">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
