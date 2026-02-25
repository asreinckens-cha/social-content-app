'use client'

import { useState } from 'react'
import InputPanel from '@/components/InputPanel'
import ControlsBar from '@/components/ControlsBar'
import PlatformTabs from '@/components/PlatformTabs'
import LoadingState from '@/components/LoadingState'

export default function Home() {
  // --- Input state ---
  const [inputType, setInputType] = useState('text')
  const [textInput, setTextInput] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [fileInput, setFileInput] = useState(null)

  // --- Controls state ---
  const [tone, setTone] = useState('professional')
  const [lengths, setLengths] = useState({
    linkedin: 'medium',
    twitter: 'short',
    reddit: 'medium',
  })

  // --- Results state ---
  const [posts, setPosts] = useState(null)
  const [sourceContent, setSourceContent] = useState('') // stored for per-post regeneration
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [regeneratingId, setRegeneratingId] = useState(null) // e.g. "linkedin-1"

  // Generate button is enabled only when there's something to work with
  const canGenerate =
    (inputType === 'text' && textInput.trim().length > 50) ||
    (inputType === 'url' && urlInput.trim().length > 10) ||
    (inputType === 'file' && fileInput !== null)

  // --- Generate all posts ---
  const handleGenerate = async () => {
    setIsLoading(true)
    setError('')
    setPosts(null)

    const formData = new FormData()
    formData.append('inputType', inputType)
    formData.append('tone', tone)
    formData.append('linkedinLength', lengths.linkedin)
    formData.append('twitterLength', lengths.twitter)
    formData.append('redditLength', lengths.reddit)

    if (inputType === 'text') formData.append('text', textInput)
    else if (inputType === 'url') formData.append('url', urlInput)
    else if (inputType === 'file' && fileInput) formData.append('file', fileInput)

    try {
      const res = await fetch('/api/generate', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Generation failed')
      setPosts(data.posts)
      setSourceContent(data.content)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  // --- Regenerate a single post variation ---
  const handleRegenerate = async (platform, index) => {
    const id = `${platform}-${index}`
    setRegeneratingId(id)
    setError('')

    try {
      const res = await fetch('/api/regenerate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: sourceContent,
          platform,
          tone,
          length: lengths[platform],
          existingPosts: posts[platform],
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Regeneration failed')

      // Swap only the one post that was regenerated
      setPosts((prev) => ({
        ...prev,
        [platform]: prev[platform].map((post, i) =>
          i === index ? data.post : post
        ),
      }))
    } catch (err) {
      setError(err.message)
    } finally {
      setRegeneratingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <h1 className="text-xl font-bold text-white">Content Repurposer</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            Turn articles, reports, or any long-form content into LinkedIn,
            Twitter, and Reddit posts
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-5">
        {/* Step 1 — Provide content */}
        <section>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-2">
            1. Your content
          </p>
          <InputPanel
            inputType={inputType}
            setInputType={setInputType}
            textInput={textInput}
            setTextInput={setTextInput}
            urlInput={urlInput}
            setUrlInput={setUrlInput}
            fileInput={fileInput}
            setFileInput={setFileInput}
          />
        </section>

        {/* Step 2 — Choose tone & length */}
        <section>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-2">
            2. Choose tone & length
          </p>
          <ControlsBar
            tone={tone}
            setTone={setTone}
            lengths={lengths}
            setLengths={setLengths}
          />
        </section>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate || isLoading}
          className="w-full py-3 px-6 rounded-xl font-semibold text-sm transition-colors bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating posts...' : 'Generate Posts'}
        </button>

        {/* Error display */}
        {error && (
          <div className="bg-red-950/50 border border-red-800/60 text-red-400 rounded-xl p-4 text-sm">
            {error}
          </div>
        )}

        {/* Step 3 — Results */}
        {isLoading && <LoadingState />}
        {posts && !isLoading && (
          <section>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">
              3. Your posts
            </p>
            <PlatformTabs
              posts={posts}
              onRegenerate={handleRegenerate}
              regeneratingId={regeneratingId}
            />
          </section>
        )}
      </main>
    </div>
  )
}
