import { useEffect, useState } from 'react'

export default function CircularProgress({ 
  value, 
  max, 
  size = 100, 
  strokeWidth = 8, 
  color = '#22c55e',
  label,
  unit = 'g'
}) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = Math.min((animatedValue / max) * 100, 100)
  const offset = circumference - (percentage / 100) * circumference

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 200)
    return () => clearTimeout(timer)
  }, [value])

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="circular-progress" width={size} height={size}>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-dark-200 dark:text-dark-700"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-app">{animatedValue}</span>
          <span className="text-xs text-app-muted">/ {max}{unit}</span>
        </div>
      </div>
      {label && (
        <span className="text-sm font-medium text-app-secondary">{label}</span>
      )}
    </div>
  )
}
