import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WorkGrid from '@/components/WorkGrid'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export default async function WorkPage() {
  let dbProjects: any[] = []
  try {
    dbProjects = await prisma.project.findMany({
      where: { published: true },
      orderBy: { displayOrder: 'asc' },
    })
  } catch {
    // Fallback
  }

  const projects = dbProjects.length > 0 ? dbProjects : [
    {
      id: '1',
      title: 'Project Apex',
      category: 'Film & Video Production',
      summary: 'Aggressive market penetration strategy for a series B fintech startup. Scaled user acquisition while halving CPA through predictive targeting models.',
      slug: 'project-apex',
      thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaK3cDJc-_0EW40Yotcabk92YYxj5VN5LZFnCXhadoNgb4WMWMfKqvzbvHgF0hy4ivvo1rhY3HWUMFoeVdCaznTVsXLTidOfE-xYZvjbNXBXnyq4yu4lDMH6-aWvQ6_B9wafjXeiGSPE6aHRgPRtmp2uYr6YnifBp7ds-ziPK3suBIwe26G5kUxQa5b-aJgK9CjrCFCgNP14sZxttmTguFetZMHVcimymDmdB7aaMwK17gTeanXe0AyFAMMUvFaTV4VDBIrEzbF0Q',
      roiBadge: '+340% ROI',
      metricLabel: 'CPA Target',
      metricValue: '-52%',
    },
    {
      id: '2',
      title: 'Global Reach Initiative',
      category: 'VFX & Motion Graphics',
      summary: 'International expansion campaign leveraging localized ad creative and deep audience segmentation to dominate European markets within Q3.',
      slug: 'global-reach',
      thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4fxF-ubsiXsaiCo94xuinS21MoXAj1I5V_IyKiLwwpML7n_EI80LjdFg4ds-teaBODi4xzlGQxRqSwnFsZtdMeuWjGHXBa8Kk_e5IgX3A5ETIrj0bGRanmqw5M9bNcIWgNOI232-ehs5QXepGcQrJK6vlGldhaltd7hv8fx7ZiDcX1Jt59yLZGrrTdyHSGSB2qKsy9ydB1o4pP-x4cVCnddQ_2QkIf3TFx8cLeASN5e3TG7dpQA2yDBGzlTpT0Y4zYgS2sDQwi2A',
      roiBadge: '8.4x ROAS',
      metricLabel: 'Conv. Rate',
      metricValue: '+112%',
    },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-grow pt-[140px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
        {/* Header Section */}
        <section className="mb-section-gap text-center max-w-3xl mx-auto">
          <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-stack-md leading-tight">
            Recent <span className="text-primary">Operations</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
            Surgical precision. Measurable impact. Explore the campaigns where we executed flawless strategy to dominate market share.
          </p>
          <div className="cobra-divider w-full"></div>
        </section>

        <WorkGrid projects={projects} />

        {/* CTA Section */}
        <section className="glass-card rounded-xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden mt-section-gap">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">Ready to dominate?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-2xl mx-auto">
              Stop wasting budget on fluffy creative. Let&apos;s engineer a precise attack on your growth targets.
            </p>
            <Link
              href="/contact"
              className="bg-primary-container text-on-primary font-label-bold text-label-bold px-8 py-4 rounded-lg hover-lift hover:bg-primary transition-colors text-lg inline-flex items-center justify-center"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
