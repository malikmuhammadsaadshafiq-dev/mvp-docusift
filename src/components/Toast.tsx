'use client'

import { X } from 'lucide-react'
import { useEffect } from 'react'

interface Props {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${
        type === 'success' ? 'bg-zinc-900 border-cyan-400/50 text-cyan-50' : 'bg-zinc-900 border-red-500/50 text-red-50'
      }`}>
        <span className="text-sm">{message}</span>
        <button onClick={onClose} className="text-zinc-500 hover:text-cyan-50">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}