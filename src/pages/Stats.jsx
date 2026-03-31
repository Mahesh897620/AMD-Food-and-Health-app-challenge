
import { Link } from 'react-router-dom'
import { ArrowLeft, TrendingUp, Target, Activity, Heart, Info } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts'

export default function Stats() {
  const { meals } = useNutrition()

  // 1. Process Chart Data
  const last7Days = Array.from({length: 7}, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })

  const chartData = last7Days.map(dateStr => {
    const dayMeals = meals.filter(m => m.date === dateStr)
    const calories = dayMeals.reduce((sum, m) => sum + (m.calories || 0), 0)
    
    // Label as short day (e.g. "Mon")
    const dateObj = new Date(dateStr)
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' })
    
    return {
      name: dayName,
      fullDate: dateStr,
      calories,
      rawMeals: dayMeals
    }
  })

  // 2. Compute Average Health Score
  const scoredMeals = meals.filter(m => m.health_score > 0)
  const avgScore = scoredMeals.length > 0 
    ? (scoredMeals.reduce((sum, m) => sum + m.health_score, 0) / scoredMeals.length).toFixed(1)
    : 'N/A'

  // 3. Most Frequent Foods
  const nameCounts = {}
  meals.forEach(m => {
    if (m.name) {
      nameCounts[m.name] = (nameCounts[m.name] || 0) + 1
    }
  })
  
  const mostFrequent = Object.entries(nameCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-app-secondary">
      {/* Header */}
      <header className="bg-card border-b border-app sticky top-0 z-40 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/dashboard"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-app-secondary text-app transition-colors"
            >
              <ArrowLeft size={20} />
            </Link>
            <h1 className="text-xl font-bold text-app flex items-center gap-2">
              <TrendingUp size={20} className="text-primary-500" />
              Trends & Stats
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-app flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center">
              <Activity className="text-primary-500" size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-app-secondary">7-Day Avg Cals</p>
              <p className="text-2xl font-black text-app">
                {Math.round(chartData.reduce((s, d) => s + d.calories, 0) / 7)}
              </p>
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl shadow-sm border border-app flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Target className="text-blue-500" size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-app-secondary">Meals Logged</p>
              <p className="text-2xl font-black text-app">{meals.length}</p>
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl shadow-sm border border-app flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
              <Heart className="text-green-500" size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-app-secondary">Avg Health Score</p>
              <p className="text-2xl font-black text-app">{avgScore}<span className="text-sm text-app-muted">/10</span></p>
            </div>
          </div>
        </div>

        {/* Main Chart */}
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-app mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-app">Weekly Calorie History</h2>
            <button className="text-app-muted hover:text-primary-500 transition-colors tooltip-trigger relative group">
              <Info size={16} />
              <div className="absolute top-full right-0 mt-2 w-48 p-2 bg-dark-800 text-white text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                Based on your logged meals over the last 7 strictly rolling days.
              </div>
            </button>
          </div>
          
          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-secondary)', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '12px', boxShadow: '0 4px 6px -1px var(--shadow-sm)' }}
                  itemStyle={{ color: 'var(--text-primary)', fontWeight: 'bold' }}
                />
                <Bar 
                  dataKey="calories" 
                  name="Calories Logged"
                  radius={[4, 4, 0, 0]}
                  animationDuration={1500}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.calories > 2000 ? 'var(--color-primary-600)' : 'var(--color-primary-400)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Most Frequent */}
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-app">
            <h3 className="text-lg font-bold text-app mb-4 flex items-center gap-2">
              🏆 Top Foods
            </h3>
            {mostFrequent.length > 0 ? (
              <div className="space-y-3">
                {mostFrequent.map(([name, count], i) => (
                  <div key={name} className="flex items-center justify-between p-3 rounded-xl bg-app-secondary border border-transparent hover:border-app transition-colors">
                    <span className="font-medium text-app text-sm flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-primary-500/20 text-primary-600 dark:text-primary-400 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      {name}
                    </span>
                    <span className="text-xs font-bold text-app-muted bg-app px-2 py-1 rounded-md">
                      {count}x
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center text-app-muted text-sm border-2 border-dashed border-app rounded-xl">
                Not enough data to analyze yet
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-primary-400/10 to-primary-600/10 p-6 rounded-2xl shadow-sm border border-primary-500/20 flex flex-col items-center justify-center text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl -mr-10 -mt-10" />
             <div className="relative z-10">
               <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4 text-3xl">
                 🌟
               </div>
               <h3 className="text-lg font-bold text-app mb-2">You're doing great!</h3>
               <p className="text-sm text-app-secondary">Consistent logging is the #1 predictor of achieving your health goals. Keep that streak alive!</p>
             </div>
          </div>
        </div>

      </main>
    </div>
  )
}
