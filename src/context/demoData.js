// A week's worth of demo data for a stunning presentation setup

const todayStr = new Date().toISOString().split('T')[0]
const yestStr = new Date(Date.now() - 86400000).toISOString().split('T')[0]
const twoDaysStr = new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0]
const threeDaysStr = new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0]

export const demoMeals = [
  // Today
  { id: `${todayStr}-1`, name: "Masala Oats", calories: 320, protein: 12, carbs: 45, fat: 8, health_score: 9.5, emoji: '🥣', type: 'Breakfast', date: todayStr },
  { id: `${todayStr}-2`, name: "Grilled Chicken Salad", calories: 450, protein: 42, carbs: 12, fat: 22, health_score: 9.0, emoji: '🥗', type: 'Lunch', date: todayStr },
  // Yesterday
  { id: `${yestStr}-1`, name: "Poha with Peanuts", calories: 380, protein: 8, carbs: 55, fat: 12, health_score: 8.5, emoji: '🥘', type: 'Breakfast', date: yestStr },
  { id: `${yestStr}-2`, name: "Rajma Chawal", calories: 600, protein: 18, carbs: 85, fat: 15, health_score: 8.0, emoji: '🍛', type: 'Lunch', date: yestStr },
  { id: `${yestStr}-3`, name: "Paneer Tikka", calories: 350, protein: 22, carbs: 10, fat: 24, health_score: 8.8, emoji: '🍢', type: 'Dinner', date: yestStr },
  // 2 Days Ago
  { id: `${twoDaysStr}-1`, name: "Idli Sambar", calories: 420, protein: 14, carbs: 70, fat: 8, health_score: 9.2, emoji: '🍘', type: 'Breakfast', date: twoDaysStr },
  { id: `${twoDaysStr}-2`, name: "Dal Makhani & Roti", calories: 550, protein: 20, carbs: 65, fat: 22, health_score: 7.5, emoji: '🫓', type: 'Lunch', date: twoDaysStr },
  { id: `${twoDaysStr}-3`, name: "Vegetable Biryani", calories: 500, protein: 12, carbs: 80, fat: 14, health_score: 8.0, emoji: '🍲', type: 'Dinner', date: twoDaysStr },
  // 3 Days Ago
  { id: `${threeDaysStr}-1`, name: "Masala Dosa", calories: 480, protein: 10, carbs: 65, fat: 18, health_score: 7.8, emoji: '🌮', type: 'Dinner', date: threeDaysStr },
  { id: `${threeDaysStr}-2`, name: "Omelette & Toast", calories: 350, protein: 20, carbs: 25, fat: 16, health_score: 9.0, emoji: '🍳', type: 'Breakfast', date: threeDaysStr }
]

export const demoHabits = {
  [todayStr]: { water: true, veggies: true, junk: true, breakfast: true },
  [yestStr]: { water: true, veggies: true, junk: true, breakfast: true },
  [twoDaysStr]: { water: true, veggies: true, junk: true, breakfast: true },
  [threeDaysStr]: { water: false, veggies: true, junk: true, breakfast: false }
}
