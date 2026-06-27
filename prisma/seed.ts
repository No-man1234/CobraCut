import 'dotenv/config'
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('🌱 Starting CobraCut database seed...')

  // 1. Site Setting
  await prisma.siteSetting.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      id: 'global',
      businessName: 'CobraCut',
      tagline: 'Precision Marketing Agency',
      phone: '+1 (555) 019-2834',
      email: 'ops@cobracut.agency',
      address: '100 Innovation Way, Suite 400, San Francisco, CA',
      workingHours: 'Mon - Fri: 08:00 - 18:00 PST',
      logoUrl: '/logo.svg',
      socialLinks: {
        twitter: 'https://twitter.com/cobracut',
        linkedin: 'https://linkedin.com/company/cobracut',
        instagram: 'https://instagram.com/cobracut'
      },
      brandColors: {
        primary: '#b91c1c',
        surface: '#fafaf5'
      }
    }
  })

  // 2. Initial Owner User
  const ownerEmail = 'admin@cobracut.agency'
  await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      email: ownerEmail,
      role: 'OWNER',
      profile: {
        create: {
          fullName: 'Marcus Vance',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
        }
      }
    }
  })

  // 3. Categories
  const categories = [
    'Film & Video Production',
    'Post-Production',
    'Creative Direction',
    'Color Grading & Correction',
    'VFX & Motion Graphics',
    'Brand Strategy'
  ]
  for (const name of categories) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug, type: 'PROJECT' }
    })
  }

  // 4. Services
  const services = [
    {
      title: 'Film & Video Production',
      slug: 'film-video-production',
      iconName: 'videocam',
      description: 'End-to-end commercial filmmaking, brand documentaries, and high-impact visual storytelling engineered to arrest scrolling.',
      featured: true,
      displayOrder: 1
    },
    {
      title: 'Post-Production',
      slug: 'post-production',
      iconName: 'auto_fix_high',
      description: 'Surgical editing, rhythmic pacing, and visceral sound design engineered to maximize audience retention and engagement.',
      featured: true,
      displayOrder: 2
    },
    {
      title: 'Creative Direction',
      slug: 'creative-direction',
      iconName: 'lightbulb',
      description: 'Comprehensive conceptual frameworks and creative roadmaps that separate your brand from the noise.',
      featured: true,
      displayOrder: 3
    },
    {
      title: 'Color Grading & Correction',
      slug: 'color-grading-correction',
      iconName: 'palette',
      description: 'Cinematic color finishing that sets mood, elevates brand perception, and commands industry authority.',
      featured: true,
      displayOrder: 4
    },
    {
      title: 'VFX & Motion Graphics',
      slug: 'vfx-motion-graphics',
      iconName: 'animation',
      description: 'Dynamic visual effects and sleek 2D/3D motion graphics that demand attention and drive immediate action.',
      featured: true,
      displayOrder: 5
    },
    {
      title: 'Brand Strategy',
      slug: 'brand-strategy',
      iconName: 'track_changes',
      description: 'Positioning roadmaps and aggressive market penetration strategy designed to monopolize market share.',
      featured: true,
      displayOrder: 6
    }
  ]

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s
    })
  }

  // 5. Projects / Case Studies
  const projects = [
    {
      title: 'Valkyrie Apparel Scaling Protocol',
      slug: 'valkyrie-apparel-scaling',
      client: 'Valkyrie Athletics',
      category: 'Film & Video Production',
      thumbnailUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
      galleryUrls: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80'],
      roiBadge: '+420% ROI',
      cpaBadge: 'CPA -35%',
      description: 'Scaled monthly recurring acquisition from $50k to $320k spend while lowering customer acquisition cost by 35% through aggressive creative testing.',
      featured: true,
      displayOrder: 1
    },
    {
      title: 'Nexus SaaS Pipeline Velocity',
      slug: 'nexus-saas-pipeline',
      client: 'Nexus AI Cloud',
      category: 'VFX & Motion Graphics',
      thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      galleryUrls: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80'],
      roiBadge: '3.8x ARR Lift',
      cpaBadge: 'Lead Gen +180%',
      description: 'Restructured B2B lead capture funnels and deployed multi-channel remarketing architecture resulting in a 3.8x expansion in qualified pipeline ARR.',
      featured: true,
      displayOrder: 2
    },
    {
      title: 'OmniFin FinTech User Acquisition',
      slug: 'omnifin-user-acquisition',
      client: 'OmniFin Global',
      category: 'Color Grading & Correction',
      thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      galleryUrls: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80'],
      roiBadge: '+310% Users',
      cpaBadge: 'CAC -42%',
      description: 'Engineered high-conversion landing environments and programmatic search campaigns that acquired over 120,000 active retail accounts in two quarters.',
      featured: true,
      displayOrder: 3
    }
  ]

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: p
    })
  }

  // 6. Testimonials
  const testimonials = [
    {
      authorName: 'Elena Rostova',
      company: 'Valkyrie Athletics',
      role: 'Chief Marketing Officer',
      quote: 'CobraCut did not just optimize our ads; they completely restructured our growth trajectory. Our ROAS tripled within 60 days of deploying their creative engine.',
      rating: 5,
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      featured: true
    },
    {
      authorName: 'David Chen',
      company: 'Nexus AI Cloud',
      role: 'VP of Growth',
      quote: 'Their precision and relentless focus on data is unmatched. We cut our customer acquisition costs by nearly 40% while doubling inbound demo volume.',
      rating: 5,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      featured: true
    }
  ]

  for (const t of testimonials) {
    const existing = await prisma.testimonial.findFirst({ where: { authorName: t.authorName } })
    if (!existing) {
      await prisma.testimonial.create({ data: t })
    }
  }

  // 7. Team Members
  const team = [
    {
      name: 'Marcus Vance',
      role: 'Managing Director & Founder',
      bio: 'Former head of growth at high-scale tech firms. Specialized in quantitative marketing models and capital allocation.',
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
      displayOrder: 1
    },
    {
      name: 'Sophia Thorne',
      role: 'Head of Creative Strategy',
      bio: 'Direct-response copywriting expert and visual architect behind campaigns generating over $150M in attributed revenue.',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
      displayOrder: 2
    },
    {
      name: 'Alexei Ivanov',
      role: 'Director of Analytics & Engineering',
      bio: 'Architects multi-touch attribution models and programmatic ad pipelines for enterprise e-commerce brands.',
      photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
      displayOrder: 3
    }
  ]

  for (const tm of team) {
    const existing = await prisma.teamMember.findFirst({ where: { name: tm.name } })
    if (!existing) {
      await prisma.teamMember.create({ data: tm })
    }
  }

  // 8. FAQs
  const faqs = [
    {
      question: 'What is CobraCut’s typical onboarding timeline?',
      answer: 'Our onboarding protocol requires 5 business days from agreement signature. During this window, we audit tracking infrastructure, deploy attribution models, and construct initial creative briefs.',
      category: 'Onboarding',
      displayOrder: 1
    },
    {
      question: 'What ad spend volume do you typically manage?',
      answer: 'We partner best with brands deploying between $25,000 and $500,000+ monthly across paid acquisition channels.',
      category: 'Pricing & Budget',
      displayOrder: 2
    },
    {
      question: 'How do you structure your agency compensation?',
      answer: 'We align incentives through a base management retainer paired with a performance incentive tied directly to profitable return on ad spend (ROAS) or customer acquisition targets.',
      category: 'Pricing & Budget',
      displayOrder: 3
    }
  ]

  for (const f of faqs) {
    const existing = await prisma.faq.findFirst({ where: { question: f.question } })
    if (!existing) {
      await prisma.faq.create({ data: f })
    }
  }

  console.log('✅ Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
