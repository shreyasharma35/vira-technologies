'use client'

import { useState, type FormEvent } from 'react'
import { Copy, Check, RefreshCw, Sparkles, AlertCircle } from 'lucide-react'
import { CONTENT_TONES, CONTENT_TYPES } from '../../../lib/ai/config'
import type {
  AIPlaygroundClient,
  ContentTypeOption,
  ToneOption,
} from '../../../lib/ai/types'

export default function ContentGeneratorTool({ client }: { client: AIPlaygroundClient }) {
  const [contentType, setContentType] = useState<ContentTypeOption>(CONTENT_TYPES[0])
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState<ToneOption>(CONTENT_TONES[0])
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runGeneration = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic before generating a preview.')
      return
    }
    setError(null)
    setLoading(true)
    setCopied(false)

    try {
      const res = await client.runContentGenerator({
        contentType,
        topic: topic.trim(),
        tone,
      })
      setOutput(res.output)
    } catch {
      setError('Unable to load sample preview. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    runGeneration()
  }

  const handleCopy = async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Clipboard copy is unavailable in this browser context.')
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Form Controls */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-dark/80 border border-white/10 p-5 sm:p-6 space-y-4"
      >
        <div>
          <label htmlFor="cg-type" className="block text-xs font-semibold text-sand mb-1.5">
            Content Type
          </label>
          <select
            id="cg-type"
            value={contentType}
            onChange={(e) => setContentType(e.target.value as ContentTypeOption)}
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory focus:outline-none focus:border-copper"
          >
            {CONTENT_TYPES.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cg-topic" className="block text-xs font-semibold text-sand mb-1.5">
            Topic
          </label>
          <input
            id="cg-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Cloud migration for healthcare teams"
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
          />
        </div>

        <div>
          <label htmlFor="cg-tone" className="block text-xs font-semibold text-sand mb-1.5">
            Tone
          </label>
          <select
            id="cg-tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as ToneOption)}
            className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory focus:outline-none focus:border-copper"
          >
            {CONTENT_TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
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
          <Sparkles className="w-4 h-4" />
          <span>{loading ? 'Loading Preview...' : 'Generate'}</span>
        </button>
      </form>

      {/* Right: Output Preview */}
      <div className="lg:col-span-7 rounded-2xl bg-dark border border-white/10 p-5 sm:p-6 flex flex-col justify-between min-h-[320px]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-copper">
              Output Preview (Sample Mode)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!output || loading}
                onClick={runGeneration}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight border border-white/15 hover:border-copper/60 text-xs font-medium text-sand disabled:opacity-40"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
              <button
                type="button"
                disabled={!output}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight border border-white/15 hover:border-copper/60 text-xs font-medium text-sand disabled:opacity-40"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-copper" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {output ? (
            <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base text-ivory/90 leading-relaxed">
              {output}
            </pre>
          ) : (
            <p className="text-sm text-muted py-12 text-center">
              Choose a content type, enter a topic, and click Generate to view a sample output
              preview.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
