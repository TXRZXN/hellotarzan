"use client"

import { useEffect } from "react"
import { CheckCircle2, AlertCircle, X } from "lucide-react"
import { cn } from "@/shared/lib/utils"

export interface ToastProps {
  isOpen: boolean
  type: "success" | "error" | "info"
  message: string
  onClose: () => void
  duration?: number
}

export function Toast({
  isOpen,
  type,
  message,
  onClose,
  duration = 4000,
}: ToastProps) {
  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => {
      onClose()
    }, duration)
    return () => clearTimeout(timer)
  }, [isOpen, duration, onClose])

  if (!isOpen) return null

  const isSuccess = type === "success"
  const isError = type === "error"

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 flex items-center justify-between sm:justify-start gap-3 px-4 py-3.5 rounded-2xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-slide-in-right sm:max-w-md",
        isSuccess && "canopy-glass bg-background/95 border-emerald-500/30 text-foreground",
        isError && "canopy-glass bg-background/95 border-rose-500/30 text-foreground",
        type === "info" && "canopy-glass bg-background/95 border-teal-500/30 text-foreground"
      )}
    >
      <div className="flex items-center gap-3">
        {isSuccess && (
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
        )}
        {isError && (
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
        )}
        <p className="text-xs sm:text-sm font-medium leading-snug">{message}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer ml-2 shrink-0 p-1 rounded-lg hover:bg-emerald-500/10"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
