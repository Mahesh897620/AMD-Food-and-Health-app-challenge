/* eslint-disable no-unused-vars */
import { Check, Droplets, Leaf, Cookie, Sunrise } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'

export default function HabitsTracker() {
  const { userProfile, getTodayHabits, toggleHabit } = useNutrition()
  const habits = getTodayHabits()

  const habitItems = [
    { 
      id: 'water', 
      label: `Drank ${userProfile?.waterGoal || 8} glasses of water`, 
      icon: Droplets, 
      color: 'blue' 
    },
    { 
      id: 'veggies', 
      label: 'Ate vegetables today', 
      icon: Leaf, 
      color: 'green' 
    },
    { 
      id: 'junk', 
      label: 'Avoided junk food', 
      icon: Cookie, 
      color: 'yellow' 
    },
    { 
      id: 'breakfast', 
      label: 'Had a healthy breakfast', 
      icon: Sunrise, 
      color: 'orange' 
    }
  ]

  const completedCount = Object.values(habits).filter(Boolean).length

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-black text-app flex items-center gap-2">
            Daily Habits
          </h2>
          <p className="text-sm text-app-muted mt-0.5">
            {completedCount} / 4 completed today
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center">
          <span className="text-primary-600 dark:text-primary-400 font-bold">
            {Math.round((completedCount / 4) * 100)}%
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {habitItems.map(({ id, label, icon: Icon, color }) => {
          const isChecked = habits[id]
          const colorClassMap = {
            blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
            green: 'text-green-500 bg-green-500/10 border-green-500/20',
            yellow: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20',
            orange: 'text-orange-500 bg-orange-500/10 border-orange-500/20'
          }

          return (
            <button
              key={id}
              onClick={() => toggleHabit(id)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${
                isChecked 
                  ? 'bg-primary-500/5 border-primary-500/30' 
                  : 'bg-app-secondary border-transparent hover:border-app'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isChecked ? 'bg-primary-500 text-white shadow-md' : 'bg-app text-app-muted'
                }`}>
                  <Icon size={18} className={isChecked ? 'animate-pulse-once' : ''} />
                </div>
                <span className={`text-sm font-semibold transition-colors ${
                  isChecked ? 'text-app' : 'text-app-secondary'
                }`}>
                  {label}
                </span>
              </div>

              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                isChecked 
                  ? 'bg-primary-500 border-primary-500' 
                  : 'border-app-muted group-hover:border-primary-500'
              }`}>
                <Check size={14} className={`text-white transition-opacity ${isChecked ? 'opacity-100' : 'opacity-0'}`} />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
