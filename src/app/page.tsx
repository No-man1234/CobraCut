import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WebGLShader from '@/components/WebGLShader'
import { prisma } from '@/lib/prisma'

export const revalidate = 60 // Revalidate dynamic CMS content every 60 seconds

export default async function Home() {
  let dbProjects: any[] = []
  let dbTestimonials: any[] = []
  try {
    dbProjects = await prisma.project.findMany({
      where: { published: true },
      orderBy: { displayOrder: 'asc' },
      take: 6,
    })
    dbTestimonials = await prisma.testimonial.findMany({
      where: { published: true },
      take: 4,
    })
  } catch {
    // Fallback if DB is not connected yet during build
  }

  const projects = dbProjects.length > 0 ? dbProjects : [
    {
      id: '1',
      title: 'Apex Dynamics',
      category: 'B2B SaaS Lead Generation',
      slug: 'valkyrie-apparel-scaling',
      thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADHV_MKIyRDWynKcbC8_dGrgl8M5kdbpOBdDn_CLdVy0toI3JXbTiTRjlJ89-t_Q3WHYTfZDYiWXcn1DF7hDRwB_t8HNp05z_OGJR1HqN_AMZbr0C-fEMwaE9HvlNWEdUE7CIMAE58iEiwyjSqlf8TTyK5oWGz-_dIT0zdn8jExX3skX98GzlXvR9OZis0Wnv9ef7-A51M326W88Ykaoyo_nImEZxkClOjJfIsNaYjZvpb5HnD3woaqOrfVrAziWKe3ZzPDXddQgA',
      roiBadge: 'ROI +420%',
    },
    {
      id: '2',
      title: 'FinVex',
      category: 'Brand Identity & Paid Social',
      slug: 'nexus-saas-pipeline',
      thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB52kfk5D0qlex2DT4Zt6Dz3eYsOzkyQ9RlS6-ljiQB0rS970yBH9fZBjlrcqylx2F8B4EPR3HDs4cfgQ8zDWNcnPP71WYMsTqctSIVvqan4D8s_KXNLNDvsKT6a5xJsYuHmdjVGBA6FNd_khpGlz_9Ldw8Y6K6dRbmoawuXhHfF5w6yV-ENqied_RqmynrXuhNn9mEA5jpEP64A-7guaPCP_NKvnl_pi_7PLVqSodDRXIgg3JU4-mHvFuvyN9p1xl7qq1Ps7l6gPg',
      roiBadge: 'CPA -35%',
    },
    {
      id: '3',
      title: 'Velocti E-Bikes',
      category: 'DTC E-commerce Scaling',
      slug: 'omnifin-user-acquisition',
      thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzqfDLE6Xh59DFvOTrrsBBAF3q4wd64ILF7GLPhMYYKmNi-Nv_AT5s8y3DXKYIsGryjALRobEf-eeDz828a6D-bP_ORmqyb6KOV-IV4c0mRjsoASagCCz3eM_jxpeeV76WAujUEpoc-NEQeYSIxPqSIpt7ANhJRcr0ezcWtRbEPLe-cqTqa-iimNJOgO5r_MUSW9H1TeKJzhuwZbcs9t3ROtMSqMLUyuw9qb3bVSaY47I3XKSdnRxUcqq31wZJaE3h0wESMQPd2Ak',
      roiBadge: 'Rev +2.1M',
    },
  ]

  const testimonials = dbTestimonials.length > 0 ? dbTestimonials : [
    {
      id: 't1',
      authorName: 'Elena Rostova',
      role: 'CMO, TechFlow',
      quote: "CobraCut doesn't do 'fluff' meetings. They came in, tore down our existing funnel, rebuilt it in two weeks, and tripled our conversion rate. Absolute assassins.",
      photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnzslIcRkRwjRfPNQ0z0ZV8Dz338_g9bp2fSSuUK77BXAqsEge_IlKhkY3neonXDh-4LsXUHqw4WwZ8GoQezpOwNVeR9Pv0vUizJJ6cuMCW0PfgFz6Pg8VMM6-IpD8fqZRJap-5bKkcu5yOOMr4x_Klyio5xsVmm5AI0G1aMKNEeFQ8TOiUsuOusHYWSOpPzv-Vu4gfu5gERVNMCePLU0Hi_ZFgPxUB3Hi6gdxkCouVImUrRVpUyYPFg2q4q8TVGiIOL8gL29zirg',
    },
    {
      id: 't2',
      authorName: 'Marcus Vance',
      role: 'CEO, Vance Industrial',
      quote: "Most agencies pitch ideas. Cobra pitches math. They projected a 4x ROAS on our holiday campaign and delivered 5.2x. We've handed them our entire global media budget.",
      photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQIcN4KnanHX7eRmESx8yXgu0x001Ic1XEb2axDIrT8tirJtneHkLRLCrdnJJGyyiX3wxhSEW151mwgOfS6AjrrqDWIzTBn_1hBybc-vqIwUMfsOpaSuNVFgXQGrW9lXpmTsACKHhXk-KvzXFTFlrvVUAZr211GV4XcSWLkbktSnwyo3K0dTAc3RyeVtgNuKHUlUui8MSabcAyo9Dsgc-gfhJ_PGcLfAxxZ7_ViVghz-kz3gK4ZMhOe1Wl3ODaI0TaxYYa_3fJu1o',
    },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-section-gap" id="home">
        <WebGLShader />
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="flex flex-col items-start space-y-stack-md">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-label-bold text-secondary-container bg-surface-container-high/80 hairline-border backdrop-blur-md">
                Performance Agency
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-label-bold text-on-surface-variant bg-surface-container-high/80 hairline-border backdrop-blur-md">
                Est. 2021
              </span>
            </div>
            <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface max-w-[800px]">
              We don’t market. <br />
              <span className="text-primary">We cut through.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px]">
              CobraCut builds campaigns that convert. No noise. No fluff. Surgical precision for high-growth brands demanding aggressive ROAS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/work"
                className="inline-flex items-center justify-center bg-primary-container text-white px-8 py-4 rounded-lg font-label-bold text-label-bold hover:scale-[1.02] transition-transform duration-200 ease-in-out"
              >
                See Our Work
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-surface/50 backdrop-blur-sm text-on-surface px-8 py-4 rounded-lg font-label-bold text-label-bold hairline-border hover:bg-surface-container-high hover:scale-[1.02] transition-all duration-200 ease-in-out"
              >
                How We Work
              </Link>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-gutter mt-section-gap">
            <div className="glass-panel hairline-border p-6 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors">
              <span className="font-display-xl-mobile text-[40px] font-black text-secondary-container">320+</span>
              <span className="font-label-bold text-label-bold text-on-surface-variant uppercase mt-2">Campaigns</span>
            </div>
            <div className="glass-panel hairline-border p-6 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors">
              <span className="font-display-xl-mobile text-[40px] font-black text-secondary-container">4.8x</span>
              <span className="font-label-bold text-label-bold text-on-surface-variant uppercase mt-2">Avg ROAS</span>
            </div>
            <div className="glass-panel hairline-border p-6 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors">
              <span className="font-display-xl-mobile text-[40px] font-black text-secondary-container">98%</span>
              <span className="font-label-bold text-label-bold text-on-surface-variant uppercase mt-2">Retention</span>
            </div>
            <div className="glass-panel hairline-border p-6 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface/60 transition-colors">
              <span className="font-display-xl-mobile text-[40px] font-black text-secondary-container">12</span>
              <span className="font-label-bold text-label-bold text-on-surface-variant uppercase mt-2">Industries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-y-[0.5px] border-on-surface/10 relative overflow-hidden" id="services">
        <div className="max-w-max-width mx-auto relative z-10">
          <div className="mb-stack-lg md:mb-section-gap flex flex-col md:flex-row justify-between items-end gap-stack-md">
            <div>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Precision Capabilities
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[500px] mt-4">
                We don&apos;t offer everything. We offer what works. Specialized strikes for maximum impact.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-gutter">
            {[
              { icon: 'videocam', title: 'Film & Video Production', desc: 'End-to-end commercial filmmaking, brand documentaries, and high-impact visual storytelling engineered to arrest scrolling.' },
              { icon: 'auto_fix_high', title: 'Post-Production', desc: 'Surgical editing, rhythmic pacing, and visceral sound design engineered to maximize audience retention and engagement.' },
              { icon: 'lightbulb', title: 'Creative Direction', desc: 'Comprehensive conceptual frameworks and creative roadmaps that separate your brand from the noise.' },
              { icon: 'palette', title: 'Color Grading & Correction', desc: 'Cinematic color finishing that sets mood, elevates brand perception, and commands industry authority.' },
              { icon: 'animation', title: 'VFX & Motion Graphics', desc: 'Dynamic visual effects and sleek 2D/3D motion graphics that demand attention and drive immediate action.' },
              { icon: 'track_changes', title: 'Brand Strategy', desc: 'Positioning roadmaps and aggressive market penetration strategy designed to monopolize market share.' },
            ].map((s, idx) => (
              <div key={idx} className="glass-panel hairline-border p-8 rounded-xl group hover:border-l-4 hover:border-l-primary transition-all duration-500 ease-in-out bg-surface">
                <span className="material-symbols-outlined text-[40px] text-primary mb-6">{s.icon}</span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why CobraCut / Strip */}
      <section className="py-stack-lg bg-surface border-b-[0.5px] border-on-surface/10 overflow-hidden">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col md:flex-row items-center justify-between gap-stack-lg">
            <div className="flex-1">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">The Cobra Advantage</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Engineered for speed, built for scale.</p>
            </div>
            <div className="flex-1 flex flex-col md:flex-row gap-8 w-full justify-around items-center">
              <div className="text-center">
                <div className="font-display-xl-mobile text-[32px] font-black text-secondary-container">24h</div>
                <div className="font-label-bold text-label-bold text-on-surface-variant mt-1">Deployment</div>
              </div>
              <div className="hidden md:block w-[1px] h-12 bg-on-surface/10"></div>
              <div className="text-center">
                <div className="font-display-xl-mobile text-[32px] font-black text-secondary-container">Zero</div>
                <div className="font-label-bold text-label-bold text-on-surface-variant mt-1">Bloat</div>
              </div>
              <div className="hidden md:block w-[1px] h-12 bg-on-surface/10"></div>
              <div className="text-center">
                <div className="font-display-xl-mobile text-[32px] font-black text-secondary-container">100%</div>
                <div className="font-label-bold text-label-bold text-on-surface-variant mt-1">In-House</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Strip */}
      <section className="py-section-gap bg-inverse-surface text-inverse-on-surface overflow-hidden" id="work">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-tertiary">
            Recent Operations
          </h2>
          <p className="font-body-lg text-body-lg text-surface-dim max-w-[500px] mt-4">
            Case studies in aggressive market penetration.
          </p>
        </div>
        <div className="flex overflow-x-auto gap-6 px-margin-mobile md:px-margin-desktop pb-8 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
          {projects.map((item: any) => (
            <Link key={item.id} href={`/work`} className="snap-start shrink-0 w-[85vw] md:w-[600px] flex flex-col group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-surface-container-highest mb-4">
                <img
                  src={item.thumbnailUrl || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80'}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 ease-in-out"></div>
                {item.videoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-3xl ml-1">play_arrow</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-headline-md text-[24px] text-on-tertiary">{item.title}</h4>
                  <p className="font-body-md text-surface-dim">{item.category}</p>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-label-bold text-black bg-secondary-container uppercase">
                  {item.roiBadge || 'ROI +300%'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface max-w-max-width mx-auto">
        <div className="text-center mb-section-gap">
          <div className="cobra-divider w-1/2 mx-auto mb-8"></div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Field Reports
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {testimonials.map((t: any) => (
            <div key={t.id} className="glass-panel hairline-border p-8 rounded-xl bg-surface flex flex-col justify-between">
              <div>
                <div className="flex text-secondary-container mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined">star</span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface mb-6 italic">&quot;{t.quote}&quot;</p>
              </div>
              <div className="flex items-center gap-4 border-t-[0.5px] border-on-surface/10 pt-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high overflow-hidden">
                  <img src={t.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'} alt={t.authorName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-label-bold text-label-bold text-on-surface">{t.authorName}</h4>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider">{t.role || t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary-container py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10 flex flex-col items-center">
          <h2 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-white mb-8 tracking-tighter">
            Ready to cut through?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-transparent text-white border border-white/50 hover:border-white hover:bg-white/10 px-8 py-4 rounded-lg font-label-bold text-label-bold transition-all duration-500 ease-in-out group"
          >
            Start a Project
            <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
