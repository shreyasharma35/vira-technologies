'use client'

import { useState, type FormEvent } from 'react'
import { Lightbulb, AlertCircle } from 'lucide-react'
import { IDEA_CATEGORIES, IDEA_INDUSTRIES } from '../../../lib/ai/config'
import type {
  AIPlaygroundClient,
  GeneratedIdeaItem,
  IdeaCategoryOption,
  IndustryOption,
} from '../../../lib/ai/types'

export default function IdeaGeneratorTool({ client }: { client: AIPlaygroundClient }) {
  const [industry, setIndustry] = useState<IndustryOption>(IDEA_INDUSTRIES[0])
  const [category, setCategory] = useState<IdeaCategoryOption>(IDEA_CATEGORIES[0])
  const [requirements, setRequirements] = useState('')
  const [ideas, setIdeas] = useState<GeneratedIdeaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault()
    if (loading) return

    setError(null)
    setLoading(true)

    try {
      const res = await client.runIdeaGenerator({
        industry,
        category,
        requirements,
      })
      setIdeas(res.ideas)
    } catch {
      setError('Unable to load sample ideas. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={handleGenerate}
        className="lg:col-span-5 rounded-2xl bg-dark/80 border border-white/10 p-5 sm:p-6 space-y-4"
      >
        <div>
          <label htmlFor="ig-industry" className="block text-xs font-semibold text-sand mb-1.5">
            Industry
          </label>
          <select
            id="ig-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value as IndustryOption)}
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory focus:outline-none focus:border-copper"
          >
            {IDEA_INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ig-category" className="block text-xs font-semibold text-sand mb-1.5">
            Idea Category
          </label>
          <select
            id="ig-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as IdeaCategoryOption)}
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory focus:outline-none focus:border-copper"
          >
            {IDEA_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ig-req" className="block text-xs font-semibold text-sand mb-1.5">
            Additional Requirements <span className="text-muted font-normal">(optional)</span>
          </label>
          <textarea
            id="ig-req"
            rows={3}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="e.g., Mobile-first, focus on appointment coordination"
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper resize-none"
          />
        </div>

        {error && (
          <p className="text-xs text-red-300 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{error}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-copper text-white text-sm font-semibold hover:bg-copper/90 disabled:opacity-50 transition-colors"
        >
          <Lightbulb className="w-4 h-4" />
          <span>{loading ? 'Loading Sample Ideas...' : 'Generate Ideas'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 rounded-2xl bg-dark border border-white/10 p-5 sm:p-6 min-h-[320px]">
        <div className="pb-4 mb-4 border-b border-white/10 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-copper">
            Results Preview (Sample Mode)
          </span>
          {ideas.length > 0 && (
            <span className="text-xs text-muted">{ideas.length} sample concepts</span>
          )}
        </div>

        {ideas.length > 0 ? (
          <div className="space-y-3.5">
            {ideas.map((idea) => (
              <div
                key={idea.title}
                className="rounded-xl bg-midnight/90 border border-white/10 p-4 space-y-1.5"
              >
                <h4 className="font-display text-base font-bold text-ivory">{idea.title}</h4>
                <p className="text-sm text-ivory/80 leading-relaxed">{idea.summary}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted py-12 text-center">
            Select an industry and category, then click Generate Ideas to preview sample concepts.
          </p>
        )}
      </div>
    </div>
  )
}
