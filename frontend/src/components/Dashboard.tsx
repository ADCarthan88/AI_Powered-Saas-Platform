'use client'
import { useState } from 'react'
import { generateContent } from '@/lib/api'

export default function Dashboard() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const response = await generateContent(prompt)
      setResult(response.content)
    } catch (error) {
      console.error('Generation failed:', error)
    }
    setLoading(false)
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">AI Content Generator</h1>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-32 p-4 border rounded-lg"
          placeholder="Enter your prompt..."
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Generated Content:</h3>
            <p>{result}</p>
          </div>
        )}
      </div>
    </div>
  )
}