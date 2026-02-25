'use client'

import { useRef } from 'react'

const TABS = [
  { id: 'text', label: 'Paste Text' },
  { id: 'url', label: 'Enter URL' },
  { id: 'file', label: 'Upload File' },
]

export default function InputPanel({
  inputType,
  setInputType,
  textInput,
  setTextInput,
  urlInput,
  setUrlInput,
  fileInput,
  setFileInput,
}) {
  const fileRef = useRef(null)

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      {/* Tab switcher */}
      <div className="flex border-b border-gray-800">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setInputType(tab.id)}
            className={`px-5 py-3 text-sm font-medium transition-colors ${
              inputType === tab.id
                ? 'text-white border-b-2 border-indigo-500'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-5">
        {/* Text input */}
        {inputType === 'text' && (
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Paste your article, blog post, report, or any long-form content here..."
            rows={8}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 text-sm resize-none focus:outline-none focus:border-indigo-500 transition-colors"
          />
        )}

        {/* URL input */}
        {inputType === 'url' && (
          <div className="space-y-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example.com/article"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <p className="text-xs text-gray-500">
              The app will fetch and extract the article text from this URL.
            </p>
          </div>
        )}

        {/* File upload */}
        {inputType === 'file' && (
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              const file = e.dataTransfer.files[0]
              if (file) setFileInput(file)
            }}
            className="border-2 border-dashed border-gray-700 rounded-lg p-10 text-center cursor-pointer hover:border-indigo-500 hover:bg-gray-800/50 transition-colors"
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => setFileInput(e.target.files[0] || null)}
            />
            {fileInput ? (
              <div>
                <p className="text-indigo-400 font-medium">{fileInput.name}</p>
                <p className="text-gray-500 text-sm mt-1">
                  {(fileInput.size / 1024).toFixed(0)} KB — click to change
                </p>
              </div>
            ) : (
              <div>
                <p className="text-gray-400">Drop a file here, or click to browse</p>
                <p className="text-gray-600 text-sm mt-1">
                  Supports PDF and Word (.docx) files
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
