'use client'

import { Trash2, Calendar, User } from 'lucide-react'
import { format, parseISO } from 'date-fns'

interface Props {
  doc: {
    id: string
    subject: string
    sender: string
    date: string
    content: string
    size: number
  }
  searchQuery: string
  onDelete: (id: string) => void
}

export function DocumentCard({ doc, searchQuery, onDelete }: Props) {
  const highlightText = (text: string, query: string) => {
    if (!query) return text
    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    return parts.map((part, i) => 
      part.toLowerCase() === query.toLowerCase() ? 
        <mark key={i} className="bg-cyan-400/30 text-cyan-50">{part}</mark> : part
    )
  }

  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-cyan-50 truncate mb-1">
            {highlightText(doc.subject, searchQuery)}
          </h3>
          <div className="flex items-center gap-4 text-xs text-zinc-500 mb-2">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {highlightText(doc.sender, searchQuery)}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {format(parseISO(doc.date), 'MMM d, yyyy')}
            </span>
            <span>{(doc.size / 1024).toFixed(1)} KB</span>
          </div>
          <p className="text-sm text-zinc-400 line-clamp-2">
            {highlightText(doc.content, searchQuery)}
          </p>
        </div>
        <button 
          onClick={() => onDelete(doc.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-zinc-500 hover:text-red-400 transition-all"
          aria-label="Delete document"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}