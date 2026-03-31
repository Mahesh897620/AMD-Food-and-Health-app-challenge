/* eslint-disable no-unused-vars */
import CircularProgress from './CircularProgress'
import { Flame, Beef, Wheat, Droplets } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'

export default function NutritionSummary() {
  const { totals } = useNutrition()

  const nutritionData = [
    { label: 'Calories', value: totals.calories.current, max: totals.calories.target, color: '#f97316', unit: 'kcal', icon: Flame },
    { label: 'Protein', value: totals.protein.current, max: totals.protein.target, color: '#ef4444', unit: 'g', icon: Beef },
    { label: 'Carbs', value: totals.carbs.current, max: totals.carbs.target, color: '#3b82f6', unit: 'g', icon: Wheat },
    { label: 'Fats', value: totals.fats.current, max: totals.fats.target, color: '#eab308', unit: 'g', icon: Droplets },
  ]

  // Calculate percentage of daily goal based on calories
  const goalPercentage = Math.min(Math.round((totals.calories.current / totals.calories.target) * 100), 100)

  // Calculate relative widths for macro bar
  const totalMacros = totals.protein.current + totals.carbs.current + totals.fats.current
  const getWidth = (val) => totalMacros > 0 ? `${(val / totalMacros) * 100}%` : '0%'
  const macroBar = [
    { color: '#ef4444', width: getWidth(totals.protein.current) },
    { color: '#3b82f6', width: getWidth(totals.carbs.current) },
    { color: '#eab308', width: getWidth(totals.fats.current) }
  ]

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-app">Daily Nutrition</h2>
          <p className="text-sm text-app-muted mt-0.5">March 31, 2026</p>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-semibold">
          {goalPercentage}% of goal
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {nutritionData.map(({ label, value, max, color, unit, icon: Icon }) => (
          <div key={label} className="flex flex-col items-center">
            <CircularProgress
              value={value}
              max={max}
              color={color}
              unit={unit}
              size={90}
              strokeWidth={7}
            />
            <div className="flex items-center gap-1.5 mt-2">
              <Icon size={14} style={{ color }} />
              <span className="text-sm font-medium text-app-secondary">{label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Macro bar */}
      <div className="mt-6 pt-4 border-t border-app">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-app-muted">Daily Progress</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-dark-200 dark:bg-dark-700 overflow-hidden flex">
          {macroBar.map((macro, idx) => (
            <div key={idx} className="h-full transition-all duration-1000" style={{ backgroundColor: macro.color, width: macro.width }} />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <div className="flex items-center gap-4 flex-wrap">
            {nutritionData.map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-xs text-app-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
