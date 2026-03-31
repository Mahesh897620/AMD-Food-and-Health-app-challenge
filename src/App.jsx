import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { NutritionProvider } from './context/NutritionContext'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Stats from './pages/Stats'
import ChatWidget from './components/ChatWidget'
import OnboardingModal from './components/OnboardingModal'
import SplashScreen from './components/SplashScreen'

function App() {
  const [showSplash, setShowSplash] = useState(true)
  return (
    <ThemeProvider>
      <NutritionProvider>
        <div className="bg-app min-h-screen font-sans text-app transition-colors duration-300">
          {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
          
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
          <ChatWidget />
          <OnboardingModal />
        </div>
      </NutritionProvider>
    </ThemeProvider>
  )
}

export default App
