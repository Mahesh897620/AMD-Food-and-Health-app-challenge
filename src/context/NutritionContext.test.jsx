import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { NutritionProvider, useNutrition } from '../context/NutritionContext'

// Clear storage mocks
beforeEach(() => {
  localStorage.clear()
})

describe('NutritionContext Streak Algorithm', () => {
  it('should return a streak of 1 if todays and previous days habits are met (demo data context)', () => {
    const { result } = renderHook(() => useNutrition(), {
      wrapper: NutritionProvider
    })
    // In demoData, today, yesterday, and 2 days ago are true. 3rd day is false.
    // So streak should be at least 3.
    expect(result.current.streak).toBe(3)
  })

  it('should correctly toggle a daily habit', () => {
    const { result } = renderHook(() => useNutrition(), {
      wrapper: NutritionProvider
    })

    // demoData today water is true
    const initialHabits = result.current.getTodayHabits()
    expect(initialHabits.water).toBe(true)
    
    act(() => {
      result.current.toggleHabit('water')
    })

    const updatedHabits = result.current.getTodayHabits()
    expect(updatedHabits.water).toBe(false)
  })
})
