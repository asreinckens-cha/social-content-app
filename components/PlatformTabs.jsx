'use client'

import { useState } from 'react'
import PostCard from './PostCard'

const PLATFORMS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    activeClass: 'text-blue-400 border-blue-500',
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    activeClass: 'text-sky-400 border-sky-400',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    activeClass: 'text-orange-400 border-orange-500',
  },
]

export default function PlatformTabs({ posts, onRegenerate, regeneratingId }) {
  const [activeTab, setActiveTab] = useState('linkedin')

  return (
    <div className="space-y-4">
      {/* Tab bar */}
      <div className="flex border-b border-gray-800">
        {PLATFORMS.map((p) => (
          <button
            key={p.id}
            onClick={() => setActiveTab(p.id)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === p.id
                ? p.activeClass
                : 'text-gray-500 border-transparent hover:text-gray-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Post cards — 3 columns on large screens */}
      <div className="grid gap-4 lg:grid-cols-3">
        {(posts[activeTab] || []).map((post, index) => {
          const id = `${activeTab}-${index}`
          return (
            <PostCard
              key={id}
              post={post}
              platform={activeTab}
              index={index}
              onRegenerate={onRegenerate}
              isRegenerating={regeneratingId === id}
            />
          )
        })}
      </div>
    </div>
  )
}
