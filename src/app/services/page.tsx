import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export default async function ServicesPage() {
  let dbServices: any[] = []
  try {
    dbServices = await prisma.service.findMany({
      orderBy: { displayOrder: 'asc' },
    })
  } catch {
    // Fallback
  }

  const services = dbServices.length > 0 ? dbServices : [
    { id: 's1', iconName: 'videocam', title: 'Film & Video Production', description: 'End-to-end commercial filmmaking, brand documentaries, and high-impact visual storytelling engineered to arrest scrolling.' },
    { id: 's2', iconName: 'auto_fix_high', title: 'Post-Production', description: 'Surgical editing, rhythmic pacing, and visceral sound design engineered to maximize audience retention and engagement.' },
    { id: 's3', iconName: 'lightbulb', title: 'Creative Direction', description: 'Comprehensive conceptual frameworks and creative roadmaps that separate your brand from the noise.' },
    { id: 's4', iconName: 'palette', title: 'Color Grading & Correction', description: 'Cinematic color finishing that sets mood, elevates brand perception, and commands industry authority.' },
    { id: 's5', iconName: 'animation', title: 'VFX & Motion Graphics', description: 'Dynamic visual effects and sleek 2D/3D motion graphics that demand attention and drive immediate action.' },
    { id: 's6', iconName: 'track_changes', title: 'Brand Strategy', description: 'Positioning roadmaps and aggressive market penetration strategy designed to monopolize market share.' },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-grow pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
        {/* Header Section */}
        <section className="mb-section-gap text-center md:text-left flex flex-col items-center md:items-start">
          <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-stack-md leading-tight">
            Lethal.<br className="md:hidden" /> Efficient.<br /> Premium.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-stack-lg">
            We execute precision marketing strategies that cut through the noise. No fluff, just calculated, high-impact campaigns designed for elite positioning and measurable results.
          </p>
          <hr className="cobra-divider w-full max-w-md mx-auto md:mx-0" />
        </section>

        {/* Services Grid */}
        <section className="mb-section-gap">
          <div className="flex items-center justify-between mb-stack-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Our Arsenal</h2>
            <span className="text-primary font-label-bold text-label-bold tracking-widest uppercase">Capabilities</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {services.map((s: any) => (
              <div key={s.id} className="glass-surface rounded-xl p-8 hover:bg-white/80 transition-all duration-500 ease-in-out group cursor-default">
                <div className="w-12 h-12 bg-surface-variant rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-container/10 transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">{s.iconName || 'strategy'}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-section-gap">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-lg text-center">The Cobra Method</h2>
          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-on-surface/10 -translate-x-1/2"></div>
            <div className="space-y-stack-lg">
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 group">
                <div className="md:w-5/12 text-center md:text-right">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Target Acquisition</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2">Deep-dive market analysis to identify vulnerabilities and high-value opportunities.</p>
                </div>
                <div className="md:w-2/12 flex justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border-2 border-primary/20 group-hover:border-primary transition-colors z-10">
                    <span className="font-label-bold text-label-bold text-primary">01</span>
                  </div>
                </div>
                <div className="md:w-5/12"></div>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 group">
                <div className="md:w-5/12 hidden md:block"></div>
                <div className="md:w-2/12 flex justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border-2 border-primary/20 group-hover:border-primary transition-colors z-10">
                    <span className="font-label-bold text-label-bold text-primary">02</span>
                  </div>
                </div>
                <div className="md:w-5/12 text-center md:text-left">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Precision Strike</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2">Deployment of highly targeted assets and campaigns designed for maximum impact.</p>
                </div>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 group">
                <div className="md:w-5/12 text-center md:text-right">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Domination</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2">Continuous optimization and scaling to capture and hold dominant market share.</p>
                </div>
                <div className="md:w-2/12 flex justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border-2 border-primary/20 group-hover:border-primary transition-colors z-10">
                    <span className="font-label-bold text-label-bold text-primary">03</span>
                  </div>
                </div>
                <div className="md:w-5/12"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="glass-surface rounded-xl p-12 text-center flex flex-col items-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-sm">Ready to execute?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-lg">
            Stop relying on hope. Start relying on engineering. Engage CobraCut for your next major offensive.
          </p>
          <Link
            href="/contact"
            className="bg-primary-container text-on-primary rounded-xl px-10 py-4 font-label-bold text-label-bold hover:scale-105 hover:bg-primary transition-all duration-200 ease-in-out text-lg inline-flex items-center justify-center"
          >
            Start a Project
          </Link>
        </section>
      </div>

      <Footer />
    </main>
  )
}
