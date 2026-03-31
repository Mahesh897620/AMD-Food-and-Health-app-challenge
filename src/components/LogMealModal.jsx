import { useState, useEffect } from 'react'
import { X, Sparkles, Loader2, Utensils } from 'lucide-react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import MealResultCard from './MealResultCard'
import { useNutrition } from '../context/NutritionContext'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_ANTHROPIC_API_KEY || ''
const genAI = new GoogleGenerativeAI(API_KEY)

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack']
const categoryEmojis = {
  Breakfast: '🍳',
  Lunch: '🥗',
  Dinner: '🍛',
  Snack: '🍎'
}

export default function LogMealModal({ isOpen, onClose, initialDescription = '' }) {
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Lunch')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const { addMeal, userProfile } = useNutrition()

  useEffect(() => {
    if (isOpen) {
      setDescription(initialDescription)
    }
  }, [isOpen, initialDescription])

  if (!isOpen) return null

  const handleAnalyze = async (e) => {
    e.preventDefault()
    if (!description.trim()) {
      setError('Please describe your meal')
      return
    }

    if (!API_KEY) {
      setError('Missing VITE_ANTHROPIC_API_KEY in .env.local')
      return
    }

    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        systemInstruction: `You are a nutrition expert. The user's goal is to ${userProfile?.goal?.replace('_', ' ') || 'eat healthier'}. When given a meal description, respond ONLY in valid JSON format with: { "calories": number, "protein_g": number, "carbs_g": number, "fat_g": number, "fiber_g": number, "health_score": number, "tips": "string (one short health tip about this meal tailored to their goal)", "description": "string (a short 2-4 word summary name of the meal)" }`
      })
      
      const result = await model.generateContent(description)
      const rawText = result.response.text()
      
      // Extract JSON block if surrounded by markdown
      const jsonStr = rawText.includes('```json') 
        ? rawText.split('```json')[1].split('```')[0].trim()
        : rawText.replace(/^[^{]*/, '').replace(/[^}]*$/, '').trim()

      const data = JSON.parse(jsonStr)

      // Automatically add description if missing
      if (!data.description) {
        data.description = description.split(' ').slice(0, 3).join(' ') + '...'
      }
      
      setResult(data)
    } catch (err) {
      console.error(err)
      setError('Failed to analyze meal. Please try again or check your API key.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirm = (data) => {
    addMeal(data, categoryEmojis[category], category)
    handleClose()
  }

  const handleClose = () => {
    setDescription('')
    setCategory('Lunch')
    setResult(null)
    setError('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-950/40 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-card rounded-3xl shadow-2xl border border-app overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-app">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-md">
              <Sparkles size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-black text-app">Log Meal</h2>
          </div>
          <button 
            onClick={handleClose}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-app-secondary text-app-secondary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {!result ? (
            <form onSubmit={handleAnalyze} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-app mb-2">
                  What did you eat?
                </label>
                <div className="relative">
                  <Utensils size={18} className="absolute left-4 top-4 text-app-muted" />
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., 2 slices of whole wheat toast with half an avocado and 2 scrambled eggs..."
                    className="w-full pl-12 pr-4 py-3 bg-app-secondary border border-app rounded-2xl resize-none h-32 text-app placeholder:text-app-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-app mb-3">
                  Meal Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        category === cat
                          ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30'
                          : 'bg-app-secondary text-app-secondary hover:bg-primary-500/10 hover:text-primary-600'
                      }`}
                    >
                      {categoryEmojis[cat]} {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Analyze & Log
                  </>
                )}
              </button>
            </form>
          ) : (
            <MealResultCard 
              result={result} 
              onConfirm={handleConfirm}
              onCancel={() => setResult(null)} 
              category={category}
            />
          )}
        </div>
      </div>
    </div>
  )
}
