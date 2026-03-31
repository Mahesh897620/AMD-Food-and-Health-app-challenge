import { UtensilsCrossed, Clock, ChevronRight } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'

export default function RecentMeals() {
  const { meals: recentMeals } = useNutrition()
  const hasMeals = recentMeals.length > 0

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-app">Recent Meals</h2>
        <button className="text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors">
          View All
        </button>
      </div>

      {hasMeals ? (
        <div className="space-y-3">
          {recentMeals.map((meal, index) => (
            <div
              key={meal.id}
              className="animate-slide-up opacity-0 flex items-center gap-4 p-3 rounded-xl hover:bg-primary-500/5 transition-all duration-200 cursor-pointer group"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-xl shrink-0">
                {meal.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-app truncate">{meal.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Clock size={12} className="text-app-muted" />
                  <span className="text-xs text-app-muted">{meal.time}</span>
                  <span className="text-xs text-app-muted">•</span>
                  <span className="text-xs font-medium text-primary-500">{meal.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-bold text-app">{meal.calories}</span>
                <span className="text-xs text-app-muted">kcal</span>
                <ChevronRight size={16} className="text-app-muted group-hover:text-primary-500 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-4">
            <UtensilsCrossed size={28} className="text-primary-500" />
          </div>
          <h3 className="text-sm font-semibold text-app mb-1">No meals logged yet</h3>
          <p className="text-xs text-app-muted max-w-[200px]">
            Start tracking your nutrition by logging your first meal
          </p>
        </div>
      )}
    </div>
  )
}
