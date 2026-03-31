/* eslint-disable no-unused-vars */
import { useState } from 'react'
import Navbar from '../components/Navbar'
import NutritionSummary from '../components/NutritionSummary'
import RecentMeals from '../components/RecentMeals'
import HealthStreak from '../components/HealthStreak'
import HabitsTracker from '../components/HabitsTracker'
import MealSuggestions from '../components/MealSuggestions'
import LogMealModal from '../components/LogMealModal'
import { Plus, Sparkles, TrendingUp, Droplets, Moon, Download } from 'lucide-react'
import { useNutrition } from '../context/NutritionContext'
import { Link } from 'react-router-dom'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const quickActions = [
  { label: 'Water', icon: Droplets, color: 'bg-blue-500/10 text-blue-500' },
  { label: 'Sleep', icon: Moon, color: 'bg-indigo-500/10 text-indigo-500' },
  { label: 'AI Tips', icon: Sparkles, color: 'bg-purple-500/10 text-purple-500' },
  { label: 'Trends', icon: TrendingUp, color: 'bg-primary-500/10 text-primary-500' },
]

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalPrefill, setModalPrefill] = useState('')
  const { userProfile, totals } = useNutrition()

  const calDiff = totals?.calories ? (totals.calories.target - totals.calories.current) : 0
  const isUnder = calDiff > 0

  const handleExportPDF = async () => {
    const el = document.getElementById('dashboard-export-area')
    if (!el) return
    
    try {
      // Temporarily hide buttons not needed in PDF
      const btn = document.getElementById('log-meal-btn')
      const btn2 = document.getElementById('export-pdf-btn')
      if (btn) btn.style.display = 'none'
      if (btn2) btn2.style.display = 'none'

      const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save('NutriSense_Daily_Summary.pdf')

      if (btn) btn.style.display = ''
      if (btn2) btn2.style.display = ''
    } catch(err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-screen bg-app-secondary">
      <Navbar />

      <main id="dashboard-export-area" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-app">
              Good Afternoon, {userProfile?.name || 'Friend'}! 👋
            </h1>
            <p className="text-sm text-app-muted mt-1">
              Here's your nutrition overview for today
            </p>
            {totals?.calories && (
              <div className="mt-2 inline-block px-3 py-1 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-bold text-primary-600 dark:text-primary-400">
                {isUnder 
                  ? `You're ${calDiff} calories under your goal today! 🎉` 
                  : `You've hit your calorie goal for today! 💪`}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 self-start">
            <button
              id="export-pdf-btn"
              onClick={handleExportPDF}
              aria-label="Export Dashboard as PDF"
              className="flex items-center gap-2 px-4 py-3 bg-app hover:bg-app-secondary border border-app text-app-secondary hover:text-primary-500 font-semibold rounded-2xl shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-app-secondary"
            >
              <Download size={18} />
            </button>
            <button
              id="log-meal-btn"
              onClick={() => {
                setModalPrefill('')
                setIsModalOpen(true)
              }}
              aria-label="Log Meal Modal Open"
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/35 hover:scale-105 transition-all duration-300 self-start focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-app-secondary"
            >
              <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
              Log Meal
            </button>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {quickActions.map((action, idx) => (
            action.label === 'Trends' ? (
              <Link 
                to="/stats"
                key={action.label} 
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card hover:bg-card-hover border border-app shadow-sm hover:shadow-md transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${action.color}`}>
                  <action.icon size={22} className="opacity-90 group-hover:opacity-100" />
                </div>
                <span className="text-sm font-semibold text-app">{action.label}</span>
              </Link>
            ) : (
              <button 
                key={action.label} 
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card hover:bg-card-hover border border-app shadow-sm hover:shadow-md transition-all group delay-200 animate-slide-up"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${action.color}`}>
                  <action.icon size={22} className="opacity-90 group-hover:opacity-100" />
                </div>
                <span className="text-sm font-semibold text-app">{action.label}</span>
              </button>
            )
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Nutrition + Meals */}
          <div className="lg:col-span-2 space-y-6">
            <NutritionSummary />
            <RecentMeals />
          </div>

          {/* Right column - Streak + Tips */}
          <div className="space-y-6">
            <HealthStreak />
            <HabitsTracker />
            
            {/* AI Suggestion card */}
            <MealSuggestions onLogMeal={(description) => {
              setModalPrefill(description)
              setIsModalOpen(true)
            }} />

            {/* Water intake */}
            <div className="bg-card rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-app">Water Intake</h3>
                <span className="text-xs text-app-muted">6 / 8 glasses</span>
              </div>
              <div className="flex items-center gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-8 rounded-lg transition-all duration-300 ${
                      i < 6
                        ? 'bg-blue-500/80 shadow-sm shadow-blue-500/20'
                        : 'bg-dark-200 dark:bg-dark-700'
                    }`}
                  />
                ))}
              </div>
              <button className="mt-3 w-full py-2 rounded-xl border border-blue-500/30 text-blue-500 text-sm font-medium hover:bg-blue-500/5 transition-colors">
                + Add Glass
              </button>
            </div>
          </div>
        </div>
      </main>
      
      <LogMealModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialDescription={modalPrefill} 
      />
    </div>
  )
}
