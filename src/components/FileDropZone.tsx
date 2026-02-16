'use client'

import { useState, useCallback } from 'react'
import { Upload } from 'lucide-react'

interface Props {
  onFileProcess: (content: string, fileName: string) => void
}

export function FileDropZone({ onFileProcess }: Props) {
  const [dragActive, setDragActive] = useState(false)
  const [processing, setProcessing] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files?.[0]) {
      processFile(files[0])
    }
  }, [])

  const processFile = (file: File) => {
    if (file.size > 100 * 1024 * 1024) {
      alert('File too large. Max 100MB.')
      return
    }
    
    setProcessing(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const content = e.target?.result as string
      onFileProcess(content, file.name)
      setProcessing(false)
    }
    
    reader.onerror = () => {
      setProcessing(false)
      alert('Error reading file')
    }
    
    reader.readAsText(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div 
      className={`relative border-2 border-dashed rounded-lg p-8 transition-colors ${
        dragActive ? 'border-cyan-400 bg-cyan-400/10' : 'border-zinc-700 bg-zinc-900/30'
      } ${processing ? 'opacity-50' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        className="hidden" 
        id="file-upload"
        onChange={handleChange}
        accept=".txt,.eml,.mbox,.csv,.json,.xml"
      />
      <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3">
        {processing ? (
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        ) : (
          <Upload className={`w-8 h-8 ${dragActive ? 'text-cyan-400' : 'text-zinc-500'}`} />
        )}
        <div className="text-center">
          <p className="text-sm font-medium text-cyan-50">
            {processing ? 'Processing...' : 'Drop files here or click to browse'}
          </p>
          <p className="text-xs text-zinc-500 mt-1">Supports .txt, .eml, .mbox, .csv up to 100MB</p>
        </div>
      </label>
    </div>
  )
}