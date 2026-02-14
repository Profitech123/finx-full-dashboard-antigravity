"use client"

import { CheckCircle, Circle } from "lucide-react"

interface DealStatusTrackerProps {
  currentStage: string
}

const stages = [
  { id: "lead", label: "Lead", order: 1 },
  { id: "docs-collected", label: "Docs Collected", order: 2 },
  { id: "submitted", label: "Submitted", order: 3 },
  { id: "approved", label: "Approved", order: 4 },
]

export function DealStatusTracker({ currentStage }: DealStatusTrackerProps) {
  const getCurrentStageOrder = () => {
    const stage = stages.find((s) => s.label.toLowerCase() === currentStage.toLowerCase())
    return stage ? stage.order : 1
  }

  const currentOrder = getCurrentStageOrder()

  return (
    <div className="space-y-3 sm:space-y-4">
      {stages.map((stage, index) => {
        const isCompleted = stage.order < currentOrder
        const isCurrent = stage.order === currentOrder
        const isUpcoming = stage.order > currentOrder

        return (
          <div key={stage.id} className="flex items-center gap-3">
            <div className="flex-shrink-0">
              {isCompleted ? (
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
              ) : isCurrent ? (
                <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-blue-600 flex items-center justify-center">
                  <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-white"></div>
                </div>
              ) : (
                <Circle className="h-5 w-5 sm:h-6 sm:w-6 text-gray-300" />
              )}
            </div>
            <div className="flex-1">
              <span
                className={`font-medium text-sm sm:text-base ${
                  isCompleted ? "text-green-600" : isCurrent ? "text-blue-600" : "text-gray-400"
                }`}
              >
                {stage.label}
              </span>
            </div>
            {isCurrent && (
              <div className="flex-shrink-0">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Current
                </span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
