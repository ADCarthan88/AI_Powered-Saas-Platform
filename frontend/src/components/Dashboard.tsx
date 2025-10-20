'use client'
import { useState, useEffect } from 'react'
import { useAuthStore } from '@/lib/store'
import { aiAPI, userAPI } from '@/lib/api'
import toast, { Toaster } from 'react-hot-toast'
import { cn } from '@/lib/utils'

export default function Dashboard() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [models, setModels] = useState<string[]>([])
  const [selectedModel, setSelectedModel] = useState('gpt-3.5-turbo')
  const { user, logout, setUser } = useAuthStore()

  useEffect(() => {
    loadUserData()
    loadModels()
  }, [])

  const loadUserData = async () => {
    try {
      const userData = await userAPI.getProfile()
      setUser(userData)
    } catch (error) {
      console.error('Failed to load user data:', error)
    }
  }

  const loadModels = async () => {
    try {
      const response = await aiAPI.getModels()
      setModels(response.models)
    } catch (error) {
      console.error('Failed to load models:', error)
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setLoading(true)
    try {
      const response = await aiAPI.generate({
        prompt,
        model: selectedModel,
        max_tokens: 1000
      })
      setResult(response.content)
      toast.success('Content generated successfully!')
    } catch (error: any) {
      console.error('Generation failed:', error)
      toast.error(error.response?.data?.detail || 'Generation failed')
    }
    setLoading(false)
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">AI SaaS Platform</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, {user?.email}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">AI Content Generator</h2>
            
            {/* Model Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {models.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Enter your prompt here... For example: 'Write a blog post about artificial intelligence'"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={cn(
                "w-full py-3 px-6 rounded-lg font-medium transition-colors",
                loading || !prompt.trim()
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
              )}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating...
                </div>
              ) : (
                'Generate Content'
              )}
            </button>

            {/* Result */}
            {result && (
              <div className="mt-8 p-6 bg-gray-50 rounded-lg border">
                <h3 className="font-semibold text-lg mb-3 text-gray-900">Generated Content:</h3>
                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-wrap">{result}</p>
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="mt-4 text-sm text-blue-600 hover:text-blue-800"
                >
                  Copy to Clipboard
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}