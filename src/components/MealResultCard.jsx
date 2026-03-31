/* eslint-disable no-unused-vars */
import { X, Check, Flame, Beef, Wheat, Droplets, Target, Info } from 'lucide-react'

export default function MealResultCard({ result, onConfirm, onCancel, category }) {
  if (!result) return null

  // Ensure result has standard structure
  const stats = [
    { label: 'Calories', value: result.calories || 0, unit: 'kcal', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: 'Protein', value: result.protein_g || 0, unit: 'g', icon: Beef, color: 'text-red-500', bg: 'bg-red-500/10' },
    { label: 'Carbs', value: result.carbs_g || 0, unit: 'g', icon: Wheat, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Fat', value: result.fat_g || 0, unit: 'g', icon: Droplets, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { label: 'Fiber', value: result.fiber_g || 0, unit: 'g', icon: Target, color: 'text-green-500', bg: 'bg-green-500/10' },
  ]

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-app animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-app">AI Analysis Complete</h3>
          <p className="text-xs font-medium text-app-secondary mt-0.5">Category: {category}</p>
        </div>
        <div className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-primary-500/10">
          <span className="text-sm font-black text-primary-600 dark:text-primary-400">{result.health_score || '-'}</span>
          <span className="text-[10px] font-medium text-primary-500 leading-none">/ 10</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-5">
        {stats.map(({ label, value, unit, icon: Icon, color, bg }) => (
          <div key={label} className="flex flex-col items-center justify-center p-3 rounded-xl bg-app-secondary">
            <div className={`w-8 h-8 rounded-full ${bg} flex items-center justify-center mb-1.5`}>
              <Icon size={14} className={color} />
            </div>
            <span className="text-sm font-bold text-app">{value}</span>
            <span className="text-[10px] text-app-muted">{unit}</span>
          </div>
        ))}
      </div>

      {result.tips && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-500/5 mb-6">
          <Info size={16} className="text-blue-500 shrink-0 mt-0.5" />
          <p className="text-sm text-app-secondary leading-relaxed flex-1">
            {result.tips}
          </p>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 px-4 rounded-xl font-semibold text-app-secondary bg-app border border-app hover:bg-app-secondary transition-colors"
        >
          Discard
        </button>
        <button
          onClick={() => onConfirm(result)}
          className="flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:shadow-lg hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2"
        >
          <Check size={18} />
          Confirm & Add
        </button>
      </div>
    </div>
  )
}
