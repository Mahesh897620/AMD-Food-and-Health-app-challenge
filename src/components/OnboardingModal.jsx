import { useState } from 'react'
import { Sparkles, Activity, Plus, Minus, ArrowRight } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'

const goals = [
  { id: 'lose_weight', label: 'Lose Weight', defaultCals: 1800, defaultWater: 10 },
  { id: 'maintain', label: 'Maintain Weight', defaultCals: 2200, defaultWater: 8 },
  { id: 'gain_muscle', label: 'Gain Muscle', defaultCals: 2800, defaultWater: 12 },
  { id: 'eat_healthier', label: 'Eat Healthier', defaultCals: 2000, defaultWater: 8 },
]

export default function OnboardingModal() {
  const { userProfile, setUserProfile } = useNutrition()
  
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('lose_weight')
  const [calorieTarget, setCalorieTarget] = useState(1800)
  const [waterGoal, setWaterGoal] = useState(10)

  // If name exists in local storage (sync'd to profile), don't show onboarding
  if (userProfile?.name) return null

  const handleGoalSelect = (gId) => {
    setGoal(gId)
    const preset = goals.find(g => g.id === gId)
    if (preset) {
      setCalorieTarget(preset.defaultCals)
      setWaterGoal(preset.defaultWater)
    }
  }

  const handleComplete = (e) => {
    e.preventDefault()
    if (!name.trim()) return

    setUserProfile({
      name: name.trim(),
      goal,
      calorieTarget,
      waterGoal
    })
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-md animate-fade-in" />
      
      {/* Modal */}
      <div className="relative w-full max-w-xl bg-card rounded-3xl shadow-2xl overflow-hidden animate-slide-up bg-gradient-to-br from-card to-app-secondary border border-app max-h-[90vh] flex flex-col">
        {/* Header graphic */}
        <div className="h-32 bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
          <div className="relative z-10 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center rotate-3">
            <Sparkles size={32} className="text-primary-500" />
          </div>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-app mb-2">Welcome to NutriSense AI</h2>
            <p className="text-app-secondary text-sm">Let's set up your personalized health profile.</p>
          </div>

          <form onSubmit={handleComplete} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-app mb-2">What's your name?</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full px-4 py-3 bg-app border border-app rounded-xl text-app placeholder:text-app-muted focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
              />
            </div>

            {/* Goal */}
            <div>
              <label className="block text-sm font-semibold text-app mb-2">What is your primary goal?</label>
              <div className="grid grid-cols-2 gap-3">
                {goals.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleGoalSelect(g.id)}
                    className={`p-3 rounded-xl border text-sm font-semibold flex items-center gap-2 transition-all ${
                      goal === g.id
                        ? 'bg-primary-500/10 border-primary-500 text-primary-600 dark:text-primary-400 ring-1 ring-primary-500'
                        : 'bg-app border-app text-app-secondary hover:bg-app-secondary hover:border-app-muted'
                    }`}
                  >
                    <Activity size={16} className={goal === g.id ? "text-primary-500" : "text-app-muted"} />
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {/* Calories */}
              <div className="p-4 rounded-xl bg-app border border-app">
                <label className="block text-xs font-semibold text-app-secondary mb-3 text-center">Daily Calories</label>
                <div className="flex items-center justify-between">
                  <button type="button" onClick={() => setCalorieTarget(p => Math.max(1000, p - 50))} className="w-8 h-8 rounded-full bg-app-secondary flex items-center justify-center text-app-muted hover:text-primary-500 hover:bg-primary-500/10 transition-colors">
                    <Minus size={14} />
                  </button>
                  <div className="text-center">
                    <span className="text-xl font-black text-app mx-2">{calorieTarget}</span>
                    <span className="text-[10px] text-app-muted block -mt-1">kcal</span>
                  </div>
                  <button type="button" onClick={() => setCalorieTarget(p => Math.min(5000, p + 50))} className="w-8 h-8 rounded-full bg-app-secondary flex items-center justify-center text-app-muted hover:text-primary-500 hover:bg-primary-500/10 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Water */}
              <div className="p-4 rounded-xl bg-app border border-app">
                <label className="block text-xs font-semibold text-app-secondary mb-3 text-center">Daily Water</label>
                <div className="flex items-center justify-between">
                  <button type="button" onClick={() => setWaterGoal(p => Math.max(4, p - 1))} className="w-8 h-8 rounded-full bg-app-secondary flex items-center justify-center text-app-muted hover:text-blue-500 hover:bg-blue-500/10 transition-colors">
                    <Minus size={14} />
                  </button>
                  <div className="text-center">
                    <span className="text-xl font-black text-app mx-2">{waterGoal}</span>
                    <span className="text-[10px] text-app-muted block -mt-1">glasses</span>
                  </div>
                  <button type="button" onClick={() => setWaterGoal(p => Math.min(20, p + 1))} className="w-8 h-8 rounded-full bg-app-secondary flex items-center justify-center text-app-muted hover:text-blue-500 hover:bg-blue-500/10 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none"
            >
              Start Tracking
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
