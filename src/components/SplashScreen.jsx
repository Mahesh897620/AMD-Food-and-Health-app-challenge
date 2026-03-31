import { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'

export default function SplashScreen({ onComplete }) {
  const [stage, setStage] = useState('entering')

  useEffect(() => {
    // Sequence
    const t1 = setTimeout(() => setStage('showing'), 100)
    const t2 = setTimeout(() => setStage('exiting'), 1500)
    const t3 = setTimeout(() => onComplete(), 2000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-gradient-to-br from-primary-600 to-primary-800 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
        stage === 'exiting' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className={`flex flex-col items-center transition-all duration-700 ease-out transform ${
        stage === 'entering' ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
      }`}>
        {/* Animated App Icon */}
        <div className="relative mb-6 group">
          <div className="absolute inset-0 bg-white rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-pulse-glow" />
          <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center relative rotate-3 group-hover:rotate-6 transition-transform duration-700">
            <Sparkles size={48} className="text-primary-600" />
          </div>
        </div>

        {/* Text Payload */}
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight drop-shadow-lg">
          NutriSense<span className="text-primary-200">AI</span>
        </h1>
        <p className="text-primary-100 text-lg font-medium tracking-wide opacity-90 delay-100 transition-opacity">
          Smart Nutrition. Personalized.
        </p>

        {/* Loading Spinner */}
        <div className="mt-12 flex gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  )
}
