import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export const metadata = {
  title: 'Contact - CobraCut Agency',
  description: 'Initiate contact with CobraCut precision marketing agency.',
}

export default async function ContactPage() {
  let setting: any = null
  try {
    setting = await prisma.siteSetting.findUnique({
      where: { id: 'global' },
    })
  } catch {
    // Fallback
  }

  const address = setting?.address || '1 World Trade Center, Suite 45A, New York, NY 10007'
  const email = setting?.email || 'ops@cobracut.agency'
  const phone = setting?.phone || '+1 (212) 555-0198'
  const businessName = setting?.businessName || 'CobraCut'

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="pt-32 pb-section-gap min-h-screen flex-1">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <header className="mb-stack-lg text-center md:text-left">
            <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-stack-sm">
              Initiate Contact
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Precision requires clear communication. Outline your mission brief below. Our tactical team will assess and respond within 24 hours.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <ContactForm />
              </div>
            </div>

            {/* Contact Info & Location */}
            <div className="lg:col-span-5 space-y-gutter">
              <div className="glass-card rounded-xl p-6 md:p-8 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md">Headquarters</h3>
                  <div className="space-y-stack-sm mb-stack-lg">
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                      <div>
                        <p className="font-label-bold text-label-bold text-on-surface">{businessName} Headquarters</p>
                        <p className="font-body-md text-body-md text-on-surface-variant whitespace-pre-line">
                          {address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary">mail</span>
                      <p className="font-body-md text-body-md text-on-surface-variant">{email}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary">call</span>
                      <p className="font-body-md text-body-md text-on-surface-variant">{phone}</p>
                    </div>
                  </div>
                </div>

                <div className="w-full h-64 rounded-lg overflow-hidden border border-on-surface/10 relative bg-surface-variant">
                  <iframe
                    title="Agency Location Map"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '256px' }}
                    loading="lazy"
                    allowFullScreen
                    src={mapUrl}
                    className="w-full h-full filter contrast-125 saturate-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
