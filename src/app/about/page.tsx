import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export default async function AboutPage() {
  let dbTeam: any[] = []
  try {
    dbTeam = await prisma.teamMember.findMany({
      orderBy: { displayOrder: 'asc' },
    })
  } catch {
    // Fallback if DB not ready
  }

  const team = dbTeam.length > 0 ? dbTeam : [
    {
      id: 'tm1',
      name: 'Elena Vance',
      role: 'Director of Strategy',
      photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCY-HSK2cYpbqxrbXwjwJvmRMQrZHmQwOhPOp0HQb8ZExYl_aLeclXJeftGl_oUBp02JzvTsB34BHE-1eKAKyAHAIY4uN9QfA8PM_VWJn-qNlKwzTmd9d1AKWmVGy6wF7KeG2yca8o-UVu4r-LvkVkI4ZDdH2M21niI4a6eVcoiExF2wsqHxAfrCBSCKbI6AHmMzG3tIucYvQMCvVk8lryIytIeys70_rvJso8hcU3qS25KGWnrDyUU4GXkZc5uqO2UX2pAOjmuMw',
    },
    {
      id: 'tm2',
      name: 'Marcus Chen',
      role: 'Head of Execution',
      photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9YfTvPG9IFgq6YRSx4pQnLq9VJOIHxWspmURsrvrnuvbobcJ20ft-uuA4GQx8AoVZmcFXjHKlWxQicuoa5Dd3lC-49CQj9IGNB9f-82o_lztkcXl2_WSHjI1QU7NnszSEjCgDeLBJYpOfJ5UWzy32_37HY6jMafMEU_fEyeS7B7dymNMjzKhwJbeVZLZa02AUdYPoNgxVG8DHHIPg0UrYuYEg_0XnKUdTZiTxnowuozYtrg0swgoHoso8MBkwO8zkcifrjPrLP5E',
    },
    {
      id: 'tm3',
      name: 'Sarah Jenkins',
      role: 'Creative Lead',
      photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCklInWIKmJ6qMHerss4tT2T67HoZ3rM3pm4fzNcDnCKQh4-9taO9sATfiH5jcNFecgNrsgJ-RMqNQzG0ORE_eJErTbFeWSmf5lrkTae9qzrdOg64mjjmIr1oHh2WGZ-lY1UYh-nWxIYn_eY9ly4m1XXxHGubg2tZL-PRvF2CGb34OqRgeNA1maHtQIBQsnSxPixBMmAzQgagP-x1x6aTQt_nSXE-JUXiThQ4rznIJ-iZRGAIQ1X76Jep5PNt8pJzzdpU1XYpPRJ4E',
    },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="pt-32 pb-section-gap flex-1">
        {/* Hero Section */}
        <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap pt-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
            <div className="md:col-span-8">
              <h1 className="font-display-xl text-display-xl text-on-surface mb-stack-md leading-tight">
                We cut through<br />
                <span className="text-primary text-glow">the noise.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                At CobraCut, we don&apos;t do fluff. We execute precision marketing strategies designed for maximum impact and measurable growth. We are architects of advantage.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end pb-4">
              <div className="h-0.5 w-full bg-on-surface/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary w-1/3 animate-[slide_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story (Bento Style) */}
        <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-md">
            {/* Main Narrative */}
            <div className="md:col-span-8 glass-card rounded-xl p-stack-md md:p-stack-lg transition-all duration-500 ease-in-out">
              <h2 className="font-headline-lg text-headline-lg mb-stack-md">The Philosophy</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-sm">
                Born from a frustration with bloated agencies and vanity metrics, CobraCut was founded on a singular principle: lethal efficiency. Every campaign, every line of code, every pixel is engineered to serve a strategic objective.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                We operate with a high-stakes mentality. When you partner with us, you are enlisting a tactical unit dedicated to securing your market dominance.
              </p>
            </div>
            {/* Imagery/Stat Block */}
            <div className="md:col-span-4 flex flex-col gap-stack-md">
              <div className="glass-card rounded-xl p-stack-md flex-1 flex flex-col justify-center items-center transition-all duration-500 ease-in-out">
                <span className="font-display-xl text-headline-lg text-secondary-container mb-2">98%</span>
                <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest text-center">
                  Client Retention<br />Rate
                </span>
              </div>
              <div className="rounded-xl overflow-hidden h-48 border-[0.5px] border-on-surface/10 relative group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3cL62o4Ndl3LijAhpBgEzp-dGQtKRm6yF_XnGUN8K2igeHGD_SkG-MojKpMzPGaJ2eIz1UbOZzTV32G9A_ZWGTMvN_6n14zvVDqKtwooXs8BKpP5ua8OHgg6hI36mRWtz_FATV9PzqfwQ7BBGrAIl53m_vDSALKofDZsvV8NDD4vDZlTKIHaqw9yaRwmC6C3bqOupHWYIsaxhf1CN11ah--CTnUyMjs2iPtyEtf1DVBuOP6QYsXSACJTW480Jsx18xEcSlmtELKI"
                  alt="Office environment"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="cobra-divider"></div>
        </div>

        {/* The Team */}
        <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="flex justify-between items-end mb-stack-lg">
            <h2 className="font-headline-lg text-headline-lg">The Operatives</h2>
            <Link href="/contact" className="font-label-bold text-label-bold text-primary flex items-center gap-2 hover:opacity-80 transition-opacity">
              View All <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {team.map((tm: any) => (
              <div key={tm.id} className="group cursor-pointer">
                <div className="rounded-xl overflow-hidden border-[0.5px] border-on-surface/10 mb-stack-sm h-80 relative">
                  <img
                    src={tm.photoUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80'}
                    alt={tm.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                    <span className="text-white font-label-bold text-label-bold">INTEL</span>
                  </div>
                </div>
                <h3 className="font-headline-md text-[24px] font-bold leading-tight mb-1 group-hover:text-primary transition-colors">
                  {tm.name}
                </h3>
                <p className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest text-[12px]">
                  {tm.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Field Reports (Testimonials) */}
        <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <h2 className="font-headline-lg text-headline-lg mb-stack-lg text-center">Field Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="glass-card rounded-xl p-stack-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[64px] text-primary">format_quote</span>
              </div>
              <p className="font-body-lg text-body-lg italic mb-stack-md relative z-10">
                &quot;CobraCut didn&apos;t just redesign our strategy; they overhauled our entire go-to-market approach. Their precision is unmatched. We saw a 300% increase in qualified leads within a quarter.&quot;
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/30">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvOfScpd7Sza9Q9ZmSAR72q8Mtcpva5TTkONyksgVsHS9Ly9LBBG0koeZLrndb0MjrkFY8V3zr84RHscR0UFW3ddMNItVhlx-1yRTGIh9-o1o-lovsZaCZkQd2Vtxymv4pMihmVbPfJLrVDhdnsbnfMLla9CXxdotKizLDfRx_MHuVLYjS-9dOWGLHJMHiwIHawWHRuuy0FkhpJ3Yu_Sooez0QdDlELe9g7rfpOnXnWo4Gq7hELMhQbrHxA96Y4p7VRnrXFSpPg48" alt="David Sterling" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">David Sterling</p>
                  <p className="text-[12px] text-on-surface-variant">CEO, Sterling Tech</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-stack-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[64px] text-primary">format_quote</span>
              </div>
              <p className="font-body-lg text-body-lg italic mb-stack-md relative z-10">
                &quot;Working with them is like watching a surgeon operate. There is no wasted movement. Every asset they delivered was razor-sharp and immediately impactful.&quot;
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/30">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmYtFRhGeMbXQMtOt_9SGoCNz9_eVQMTHaxT4UPjwS-PjUjMCTA6d6pWdSqhgJsxA2njGOqyeA4GpDGLNxToI5tG89TJnUzd4EM60xASNKm09Y-tj5ob5xPr6nPtEVSKPRpgoh1hNCnh0tp3vUmZziI3RRhmxhXagpMeofH1UnYvFfdHQrQmfWOgllnzI-lz74uTCP2VA2Wr5odk-UlduOzgJxNuu8ompPHqS4c54B46N8NJZDw9AtXRp5D1puoJYMothpj3mmxIg" alt="Amanda Reyes" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Amanda Reyes</p>
                  <p className="text-[12px] text-on-surface-variant">CMO, Vibe Logistics</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <div className="glass-card rounded-xl p-section-gap flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #b91c1c 0, #b91c1c 1px, transparent 1px, transparent 10px)' }}></div>
            <h2 className="font-headline-lg text-headline-lg mb-stack-sm relative z-10">Ready to cut the fluff?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-xl relative z-10">
              Stop settling for vanity metrics and bloated processes. Enlist CobraCut for strategy executed with surgical precision.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary-container text-on-primary rounded-xl px-8 py-4 font-label-bold text-label-bold text-[16px] hover:scale-105 transition-all duration-200 ease-in-out relative z-10 shadow-[0_0_15px_rgba(185,28,28,0.3)]"
            >
              Join the Mission
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
