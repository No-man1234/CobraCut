'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    budget: '$50k - $100k',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setSubmitting(true)
    setFeedback(null)

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
    } catch {
      // ignore network err
    }

    setTimeout(() => {
      setFeedback('🎯 Transmission Received! A CobraCut partner will reach out within 4 hours.')
      setFormData({
        name: '',
        company: '',
        email: '',
        budget: '$50k - $100k',
        message: '',
      })
      setSubmitting(false)
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-stack-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
        <div>
          <label className="block font-label-bold text-label-bold text-on-surface mb-2">Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field w-full rounded-lg px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/50"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block font-label-bold text-label-bold text-on-surface mb-2">Company</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="input-field w-full rounded-lg px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/50"
            placeholder="Acme Corp"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
        <div>
          <label className="block font-label-bold text-label-bold text-on-surface mb-2">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field w-full rounded-lg px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/50"
            placeholder="john@acme.com"
          />
        </div>
        <div>
          <label className="block font-label-bold text-label-bold text-on-surface mb-2">Budget Range</label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="input-field w-full rounded-lg px-4 py-3 font-body-md text-on-surface"
          >
            <option>$50k - $100k</option>
            <option>$100k - $250k</option>
            <option>$250k+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-label-bold text-label-bold text-on-surface mb-2">Mission Brief</label>
        <textarea
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="input-field w-full rounded-lg px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/50"
          placeholder="Detail your operational objectives..."
        ></textarea>
      </div>

      {feedback && (
        <div className="text-primary font-bold mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20 animate-fade-in">
          {feedback}
        </div>
      )}

      <div className="pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="bg-primary-container text-white font-label-bold text-label-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform duration-200 ease-in-out w-full md:w-auto flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
        >
          {submitting ? 'Executing Launch... ⚡' : 'Send Brief'}
          {!submitting && <span className="material-symbols-outlined">arrow_forward</span>}
        </button>
      </div>
    </form>
  )
}
