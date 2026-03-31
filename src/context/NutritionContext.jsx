import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'
import { demoMeals, demoHabits } from './demoData'

const getTodayString = () => new Date().toISOString().split('T')[0]

const NutritionContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export const useNutrition = () => {
  const context = useContext(NutritionContext)
  if (!context) throw new Error('useNutrition must be used within NutritionProvider')
  return context
}

export function NutritionProvider({ children }) {
  // Try loading from localStorage first
  const loadStored = (key, fallback) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : fallback
    } catch {
      return fallback
    }
  }

  const [userProfile, setUserProfile] = useState(() => loadStored('nutri_userProfile', {
    name: null,
    goal: 'lose_weight',
    calorieTarget: 2200,
    waterGoal: 8
  }))
  
  const [meals, setMeals] = useState(() => loadStored('nutri_meals', demoMeals))
  const [totals, setTotals] = useState(() => loadStored('nutri_totals', null)) // Will calculate below if null
  
  const [habits, setHabits] = useState(() => loadStored('nutri_habits', demoHabits))

  // Provide realistic targets based on profile
  useEffect(() => {
    if (!totals) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTotals({
        calories: { current: 1050, target: userProfile.calorieTarget },
        protein: { current: 85, target: 150 },
        carbs: { current: 87, target: 275 },
        fats: { current: 38, target: 70 }
      })
    }
  }, [totals, userProfile.calorieTarget])

  // Sync state changes to localStorage
  useEffect(() => localStorage.setItem('nutri_userProfile', JSON.stringify(userProfile)), [userProfile])
  useEffect(() => localStorage.setItem('nutri_meals', JSON.stringify(meals)), [meals])
  useEffect(() => {
    if (totals) localStorage.setItem('nutri_totals', JSON.stringify(totals))
  }, [totals])
  useEffect(() => localStorage.setItem('nutri_habits', JSON.stringify(habits)), [habits])

  const addMeal = useCallback((data, emoji, category) => {
    const today = getTodayString()
    const newMeal = {
      id: `${today}-${Date.now()}`,
      name: data.description,
      calories: data.calories,
      protein: data.protein_g,
      carbs: data.carbs_g,
      fat: data.fat_g,
      health_score: data.health_score,
      tips: data.tips,
      category,
      emoji,
      date: today
    }
    
    setMeals(prev => [newMeal, ...prev])
    setTotals(prev => {
      if (!prev) return prev
      return {
        calories: { ...prev.calories, current: prev.calories.current + newMeal.calories },
        protein: { ...prev.protein, current: prev.protein.current + newMeal.protein },
        carbs: { ...prev.carbs, current: prev.carbs.current + newMeal.carbs },
        fats: { ...prev.fats, current: prev.fats.current + newMeal.fat }
      }
    })
  }, [])

  const getTodayHabits = useCallback(() => {
    const today = getTodayString()
    return habits[today] || { water: false, veggies: false, junk: false, breakfast: false }
  }, [habits])

  const toggleHabit = useCallback((habitId) => {
    const today = getTodayString()
    setHabits(prev => ({
      ...prev,
      [today]: {
        ...(prev[today] || { water: false, veggies: false, junk: false, breakfast: false }),
        [habitId]: !(prev[today] || {})[habitId]
      }
    }))
  }, [])

  // Calculate streak: how many consecutive days looking backward (ignoring future)
  // have all 4 habits marked true
  const getStreak = useCallback(() => {
    const dates = Object.keys(habits).sort((a, b) => new Date(b) - new Date(a))
    let currentStreak = 0
    let todayFound = false
    const todayStr = getTodayString()

    for (const date of dates) {
      if (new Date(date) > new Date(todayStr)) continue // skip future

      const h = habits[date]
      const completedAll = h.water && h.veggies && h.junk && h.breakfast

      if (date === todayStr) {
        todayFound = true
        if (completedAll) currentStreak++
      } else {
        // If we jump a day, technically streak breaks, but for simplicity
        // of testing, we just count contiguous keys. Let's do exact contiguous:
        const expectedDate = new Date(todayStr)
        expectedDate.setDate(expectedDate.getDate() - (todayFound ? currentStreak : currentStreak + 1))
        const expectedStr = expectedDate.toISOString().split('T')[0]
        
        // If yesterday isn't complete, but today is not checked yet, that's fine.
        // It's a true streak break if expected Date doesn't equal DB date
        if (date !== expectedStr) break
        
        if (completedAll) {
          currentStreak++
        } else {
          break
        }
      }
    }
    return currentStreak
  }, [habits])

  const contextValue = useMemo(() => ({ 
    meals, 
    totals, 
    addMeal, 
    userProfile, 
    setUserProfile,
    getTodayHabits,
    toggleHabit,
    streak: getStreak()
  }), [meals, totals, addMeal, userProfile, setUserProfile, getTodayHabits, toggleHabit, getStreak])

  return (
    <NutritionContext.Provider value={contextValue}>
      {children}
    </NutritionContext.Provider>
  )
}
