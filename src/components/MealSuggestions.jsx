import { useState } from 'react'
import { Sparkles, Loader2, Utensils, Plus } from 'lucide-react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { useNutrition } from '../context/NutritionContext'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_ANTHROPIC_API_KEY || ''
const genAI = new GoogleGenerativeAI(API_KEY)

export default function MealSuggestions({ onLogMeal }) {
  const { userProfile, meals } = useNutrition()
  const [isLoading, setIsLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [error, setError] = useState('')

  const handleSuggest = async () => {
    if (!API_KEY) {
      setError('Missing VITE_ANTHROPIC_API_KEY in .env.local')
      return
    }

    setIsLoading(true)
    setError('')

    const todaysMeals = meals.slice(0, 5)

    const mealsText = todaysMeals.map(m => `${m.name} (${m.calories}kcal)`).join(', ') || 'Nothing logged yet.'
    
    // Calculate current time of day logic
    const hour = new Date().getHours()
    let timeOfDay = 'dinner'
    if (hour < 11) timeOfDay = 'breakfast'
    else if (hour < 16) timeOfDay = 'lunch'
    else if (hour < 18) timeOfDay = 'snack'

    const goal = userProfile?.goal?.replace('_', ' ') || 'eat healthier'

    const systemPrompt = `You are a nutrition expert. Based on the user's meals today and their health goal, suggest 3 specific meal options for their next meal. Each suggestion should include: meal name, why it's good for their goal, and approximate calories. Keep it practical and use common Indian foods when possible. Respond ONLY in JSON: { "suggestions": [{"name": "string", "reason": "string", "calories": number, "emoji": "string"}] }`

    const userPrompt = `
Time of day: ${timeOfDay}
My health goal: ${goal}
What I've eaten today: ${mealsText}

Please give me 3 smart meal suggestions.
`

    try {
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        systemInstruction: systemPrompt
      })

      const result = await model.generateContent(userPrompt)
      const rawText = result.response.text()
      const jsonStr = rawText.includes('```json') 
        ? rawText.split('```json')[1].split('```')[0].trim()
        : rawText.replace(/^[^{]*/, '').replace(/[^}]*$/, '').trim()

      const data = JSON.parse(jsonStr)
      if (data.suggestions && Array.isArray(data.suggestions)) {
        setSuggestions(data.suggestions)
      } else {
        throw new Error('Invalid JSON structure returned.')
      }
    } catch (err) {
      console.error(err)
      setError('Failed to fetch suggestions. Try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  if (suggestions.length === 0) {
    return (
      <div className="bg-gradient-to-br from-primary-400/10 to-primary-600/10 border border-primary-500/20 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center">
          <Utensils size={24} className="text-primary-500" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-app">Not sure what to eat?</h3>
          <p className="text-sm text-app-secondary mt-1">
            Let AI suggest your next meal based on what you've had today and your goals!
          </p>
        </div>
        
        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          onClick={handleSuggest}
          disabled={isLoading}
          className="px-6 py-3 rounded-xl bg-primary-500 text-white font-bold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              Suggest My Next Meal
            </>
          )}
        </button>
      </div>
    )
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-app animate-fade-in relative overflow-hidden">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-md">
          <Sparkles size={20} className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-app">AI Top Suggestions</h3>
          <p className="text-xs text-app-muted">Tailored for your {userProfile?.goal?.replace('_', ' ') || 'goal'}</p>
        </div>
      </div>

      <div className="space-y-4">
        {suggestions.map((item, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-app-secondary border border-app hover:border-primary-500/30 transition-colors group">
            <div className="flex items-start gap-4 mb-3">
              <div className="w-12 h-12 shrink-0 rounded-full bg-card flex items-center justify-center text-2xl shadow-sm border border-app">
                {item.emoji || '🍽️'}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h4 className="font-bold text-app text-sm pr-2">{item.name}</h4>
                  <span className="text-xs font-black text-primary-500 bg-primary-500/10 px-2 py-1 rounded-md shrink-0">
                    ~{item.calories} kcal
                  </span>
                </div>
                <p className="text-[13px] text-app-secondary mt-1.5 leading-relaxed">
                  {item.reason}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => onLogMeal(`${item.name} (${item.calories} kcal)`)}
                className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-primary-500/10 transition-colors opacity-80 group-hover:opacity-100"
              >
                <Plus size={14} />
                Log This Meal
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex justify-center">
        <button 
          onClick={handleSuggest}
          disabled={isLoading}
          className="text-xs text-app-muted hover:text-primary-500 font-medium transition-colors flex items-center gap-1 disabled:opacity-50"
        >
          {isLoading ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
          Refresh Suggestions
        </button>
      </div>
    </div>
  )
}
