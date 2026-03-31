import { Flame, Trophy, Target, TrendingUp } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'

export default function HealthStreak() {
  const { streak } = useNutrition()

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-app">Health Streak</h2>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-400/10 text-accent-500">
          <Flame size={14} />
          <span className="text-xs font-bold">On Fire!</span>
        </div>
      </div>

      {/* Streak counter */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center animate-pulse-glow">
            <div className="w-24 h-24 rounded-full bg-card flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-app">{streak}</span>
              <span className="text-xs font-medium text-app-muted">days</span>
            </div>
          </div>
          {/* Fire emoji */}
          <div className="absolute -top-1 -right-1 text-2xl animate-float">🔥</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center p-3 rounded-xl bg-primary-500/5">
          <Trophy size={18} className="text-primary-500 mb-1.5" />
          <span className="text-lg font-bold text-app">12</span>
          <span className="text-xs text-app-muted">Current</span>
        </div>
        <div className="flex flex-col items-center p-3 rounded-xl bg-primary-500/5">
          <Target size={18} className="text-primary-500 mb-1.5" />
          <span className="text-lg font-bold text-app">21</span>
          <span className="text-xs text-app-muted">Best</span>
        </div>
        <div className="flex flex-col items-center p-3 rounded-xl bg-primary-500/5">
          <TrendingUp size={18} className="text-primary-500 mb-1.5" />
          <span className="text-lg font-bold text-app">89%</span>
          <span className="text-xs text-app-muted">Avg</span>
        </div>
      </div>

      {/* Weekly dots */}
      <div className="mt-5 pt-4 border-t border-app">
        <p className="text-xs font-medium text-app-muted mb-3">This Week</p>
        <div className="flex items-center justify-between">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const completed = i < 5
            const isToday = i === 4
            return (
              <div key={day} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                    completed
                      ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30'
                      : isToday
                      ? 'border-2 border-primary-500 text-primary-500'
                      : 'bg-dark-200 dark:bg-dark-700 text-app-muted'
                  }`}
                >
                  {completed ? '✓' : ''}
                </div>
                <span className={`text-xs ${isToday ? 'font-bold text-primary-500' : 'text-app-muted'}`}>
                  {day}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
