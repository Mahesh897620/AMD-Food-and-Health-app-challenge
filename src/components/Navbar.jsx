/* eslint-disable no-unused-vars */
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'
import { 
  Leaf, 
  LayoutDashboard, 
  UtensilsCrossed, 
  BarChart3, 
  Settings, 
  Menu, 
  X 
} from 'lucide-react'

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard', label: 'Meals', icon: UtensilsCrossed },
  { to: '/dashboard', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard', label: 'Settings', icon: Settings },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { isDark } = useTheme()

  return (
    <nav className={`sticky top-0 z-50 glass ${isDark ? 'border-b border-dark-700' : 'border-b border-dark-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-all duration-300 group-hover:scale-105">
              <Leaf size={20} className="text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
              NutriSense AI
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to && label === 'Dashboard'
              return (
                <Link
                  key={label}
                  to={to}
                  id={`nav-${label.toLowerCase()}`}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                      : 'text-app-secondary hover:bg-primary-500/5 hover:text-primary-600'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              )
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            {/* Mobile menu button */}
            <button
              id="mobile-menu-toggle"
              className="md:hidden p-2 rounded-xl text-app-secondary hover:bg-primary-500/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-app-secondary hover:bg-primary-500/10 hover:text-primary-600 transition-all duration-200"
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
