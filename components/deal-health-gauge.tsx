"use client"

import { useEffect, useState } from "react"

interface DealHealthGaugeProps {
  value: number // 0-100
}

export function DealHealthGauge({ value }: DealHealthGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value)
    }, 500)
    return () => clearTimeout(timer)
  }, [value])

  const getHealthLabel = (value: number) => {
    if (value >= 80) return { label: "Excellent", color: "text-green-600" }
    if (value >= 60) return { label: "Good", color: "text-blue-600" }
    if (value >= 40) return { label: "Fair", color: "text-yellow-600" }
    return { label: "At Risk", color: "text-red-600" }
  }

  const getGaugeColor = (value: number) => {
    if (value >= 80) return "#10b981" // green
    if (value >= 60) return "#3b82f6" // blue
    if (value >= 40) return "#f59e0b" // yellow
    return "#ef4444" // red
  }

  const health = getHealthLabel(value)
  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference * 0.75 // 75% of circle

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 mb-3 sm:mb-4">
        <svg className="w-24 h-24 sm:w-32 sm:h-32 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#e5e7eb"
            strokeWidth="6"
            fill="none"
            strokeDasharray={strokeDasharray * 0.75}
            strokeDashoffset={-strokeDasharray * 0.125}
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke={getGaugeColor(value)}
            strokeWidth="6"
            fill="none"
            strokeDasharray={strokeDasharray * 0.75}
            strokeDashoffset={strokeDashoffset - strokeDasharray * 0.125}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-gray-900">{value}%</div>
          </div>
        </div>
      </div>
      <div className={`text-base sm:text-lg font-semibold ${health.color}`}>{health.label}</div>
      <div className="text-xs sm:text-sm text-gray-500 mt-1">Deal Health Score</div>
    </div>
  )
}
