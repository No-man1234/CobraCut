'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  category: string
  summary?: string
  description?: string
  slug: string
  thumbnailUrl?: string | null
  videoUrl?: string | null
  roiBadge?: string | null
  metricLabel?: string | null
  metricValue?: string | null
}

function getVideoEmbedUrl(url?: string | null): { type: 'youtube' | 'vimeo' | 'direct' | 'none', src: string } {
  if (!url) return { type: 'none', src: '' }
  
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/)
  if (ytMatch && ytMatch[1]) {
    return { type: 'youtube', src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` }
  }
  
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeoMatch && vimeoMatch[1]) {
    return { type: 'vimeo', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` }
  }
  
  return { type: 'direct', src: url }
}

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState('All Operations')

  const filters = [
    'All Operations',
    'Film & Video Production',
    'Post-Production',
    'Creative Direction',
    'Color Grading & Correction',
    'VFX & Motion Graphics',
    'Brand Strategy',
  ]

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'All Operations') return true
    const cat = p.category.toLowerCase()
    const target = activeFilter.toLowerCase()
    return cat === target || cat.includes(target.split(' ')[0])
  })

  return (
    <>
      {/* Filters */}
      <section className="mb-stack-lg flex flex-wrap justify-center gap-4">
        {filters.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full font-label-bold text-label-bold transition-colors ${
                isActive
                  ? 'border border-primary text-primary bg-primary/5 hover:bg-primary/10'
                  : 'border border-on-surface/20 text-on-surface hover:bg-surface-variant'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </section>

      {/* Portfolio Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-section-gap">
        {filteredProjects.map((item) => {
          const video = getVideoEmbedUrl(item.videoUrl)
          return (
          <div key={item.id} className="dark-glass-panel rounded-xl overflow-hidden hover-lift group flex flex-col">
            <div className="h-64 overflow-hidden relative bg-black">
              {video.type === 'youtube' || video.type === 'vimeo' ? (
                <iframe
                  src={video.src}
                  title={item.title}
                  className="w-full h-full object-cover relative z-10"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : video.type === 'direct' ? (
                <video
                  src={video.src}
                  controls
                  className="w-full h-full object-cover relative z-10 bg-black"
                />
              ) : (
                <img
                  src={item.thumbnailUrl || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                />
              )}
              {video.type === 'none' && (
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c19] to-transparent pointer-events-none"></div>
              )}
              <div className="absolute bottom-4 left-6 flex gap-2 z-20 pointer-events-none">
                <span className="metric-badge px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-md">
                  {item.roiBadge || '+340% ROI'}
                </span>
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between text-white">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline-md text-headline-md text-white">{item.title}</h3>
                  <span className="text-surface-variant/60 font-label-bold text-xs uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-surface-variant/80 mb-6 line-clamp-3">
                  {item.summary || item.description || ''}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-center mt-auto">
                <div className="flex flex-col">
                  <span className="text-xs text-surface-variant/50 uppercase tracking-widest font-label-bold mb-1">
                    {item.metricLabel || 'Target Metric'}
                  </span>
                  <span className="font-bold text-white text-lg">
                    {item.metricValue || '+150%'}
                  </span>
                </div>
                <Link
                  href={`/contact`}
                  className="flex items-center gap-2 text-primary hover:text-white transition-colors font-label-bold text-label-bold group-hover:translate-x-1 duration-200"
                >
                  View Case Study <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        )})}
      </section>
    </>
  )
}
