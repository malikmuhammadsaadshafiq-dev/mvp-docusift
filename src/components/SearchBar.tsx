'use client'

import { Search } from 'lucide-react'

interface Props {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search documents, senders, or content..."
        className="w-full h-8 pl-9 pr-4 bg-zinc-900 border border-zinc-700 rounded-md text-sm text-cyan-50 placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
      />
    </div>
  )
}