import { useTheme } from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
        isDark 
          ? 'bg-dark-700 focus:ring-offset-dark-900' 
          : 'bg-primary-200 focus:ring-offset-white'
      } ${className}`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div
        className={`absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
          isDark 
            ? 'translate-x-7 bg-dark-500' 
            : 'translate-x-0.5 bg-white'
        }`}
      >
        {isDark ? (
          <Moon size={14} className="text-primary-300" />
        ) : (
          <Sun size={14} className="text-primary-600" />
        )}
      </div>
    </button>
  )
}
