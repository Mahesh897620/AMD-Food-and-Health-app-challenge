/* eslint-disable no-unused-vars */
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from '../components/ThemeToggle'
import { 
  Leaf, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Zap, 
  BarChart3,
  ChevronDown 
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Insights',
    description: 'Get personalized nutrition recommendations powered by advanced AI algorithms.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Shield,
    title: 'Health Tracking',
    description: 'Monitor your daily intake, streaks, and progress towards your health goals.',
    color: 'from-primary-400 to-primary-600',
  },
  {
    icon: Zap,
    title: 'Instant Logging',
    description: 'Log meals in seconds with smart search and barcode scanning technology.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Visualize your nutrition data with beautiful charts and actionable insights.',
    color: 'from-blue-400 to-cyan-500',
  },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const { isDark } = useTheme()

  return (
    <div className="min-h-screen bg-app overflow-hidden">
      {/* Floating theme toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6">
        {/* Animated badge */}
        <div className="animate-slide-up opacity-0 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-600 dark:text-primary-400 animate-pulse-glow">
            <Sparkles size={14} />
            <span>Powered by Advanced AI</span>
          </div>
        </div>

        {/* Logo icon */}
        <div className="animate-slide-up opacity-0 delay-100 mb-8">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-2xl shadow-primary-500/30 animate-float">
            <Leaf size={40} className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="animate-slide-up opacity-0 delay-200 text-5xl sm:text-7xl lg:text-8xl font-black text-center text-app leading-tight">
          Nutri
          <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
            Sense
          </span>{' '}
          AI
        </h1>

        {/* Tagline */}
        <p className="animate-slide-up opacity-0 delay-300 mt-6 text-lg sm:text-xl text-app-secondary text-center max-w-xl leading-relaxed">
          Your AI-powered nutrition companion. Track meals, gain insights, and 
          achieve your health goals with intelligent precision.
        </p>

        {/* CTA Buttons */}
        <div className="animate-slide-up opacity-0 delay-400 mt-10 flex flex-col sm:flex-row gap-4">
          <button
            id="get-started-btn"
            onClick={() => navigate('/dashboard')}
            className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Get Started
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            id="learn-more-btn"
            className="px-8 py-4 glass text-app font-semibold rounded-2xl hover:scale-105 transition-all duration-300"
          >
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="animate-slide-up opacity-0 delay-500 mt-16 grid grid-cols-3 gap-8 sm:gap-16">
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '50M+', label: 'Meals Logged' },
            { value: '4.9★', label: 'App Rating' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-app">{value}</p>
              <p className="text-xs sm:text-sm text-app-muted mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown size={24} className="text-app-muted" />
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-app">
              Everything you need for{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                better nutrition
              </span>
            </h2>
            <p className="mt-4 text-app-secondary max-w-2xl mx-auto">
              NutriSense AI combines cutting-edge technology with nutritional science 
              to give you the most comprehensive health tracking experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description, color }, index) => (
              <div
                key={title}
                className="group p-6 rounded-2xl bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-app mb-2">{title}</h3>
                <p className="text-sm text-app-secondary leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden p-12 sm:p-16 text-center bg-gradient-to-br from-primary-500 to-primary-700 animate-gradient">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -mr-10 -mt-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/10 -ml-8 -mb-8" />
            
            <h2 className="relative text-3xl sm:text-4xl font-black text-white mb-4">
              Start Your Health Journey Today
            </h2>
            <p className="relative text-white/80 mb-8 max-w-lg mx-auto">
              Join thousands of users who have transformed their nutrition habits with NutriSense AI.
            </p>
            <button
              id="cta-get-started"
              onClick={() => navigate('/dashboard')}
              className="relative px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-primary-50 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Get Started — It's Free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-app">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Leaf size={16} className="text-primary-500" />
          <span className="text-sm font-semibold text-app">NutriSense AI</span>
        </div>
        <p className="text-xs text-app-muted">
          © 2026 NutriSense AI. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
