'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { LayoutGrid, Calendar, Settings, FileText, Trash2, Download, Search, User, X, Upload } from 'lucide-react'
import { format, parseISO, isWithinInterval } from 'date-fns'
import { FileDropZone } from '@/components/FileDropZone'
import { DocumentCard } from '@/components/DocumentCard'
import { SearchBar } from '@/components/SearchBar'
import { Toast } from '@/components/Toast'

type Document = {
  id: string
  subject: string
  sender: string
  date: string
  content: string
  size: number
}

const initialDocuments: Document[] = [
  {
    id: '1',
    subject: 'Re: Meeting Schedule for Project Review',
    sender: 'sarah.chen@institute.org',
    date: '2024-03-15T09:30:00Z',
    content: 'Please find attached the preliminary findings from our research team. The data suggests we need to extend the timeline by at least two weeks to ensure accuracy.',
    size: 2450
  },
  {
    id: '2',
    subject: 'FOIA Request #2024-0892 Response',
    sender: 'records@agency.gov',
    date: '2024-03-14T14:15:00Z',
    content: 'Attached are the documents responsive to your request dated March 1st. Redactions have been applied per statute 552(b)(5).',
    size: 15400
  },
  {
    id: '3',
    subject: 'Conference Call Notes - Case Files Review',
    sender: 'michael.rodriguez@lawfirm.com',
    date: '2024-03-13T16:45:00Z',
    content: 'Reviewed the unsealed documents from the Southern District. Key witnesses mentioned in pages 45-67 require follow-up interviews.',
    size: 8900
  },
  {
    id: '4',
    subject: 'Data Export Complete',
    sender: 'system@archive.local',
    date: '2024-03-12T11:20:00Z',
    content: 'Your requested archive of 1.3M documents has been processed. Total size: 847GB. Download links expire in 72 hours.',
    size: 120
  },
  {
    id: '5',
    subject: 'Re: Research Collaboration Agreement',
    sender: 'dr.james.wilson@university.edu',
    date: '2024-03-11T08:00:00Z',
    content: 'I have reviewed the terms and am prepared to sign. However, we need to clarify the data sharing protocols regarding sensitive metadata.',
    size: 3100
  },
  {
    id: '6',
    subject: 'Urgent: Document Leak Analysis',
    sender: 'investigative.team@newsroom.com',
    date: '2024-03-10T19:30:00Z',
    content: 'Preliminary analysis of the leaked archive shows correspondence between key figures from 2019-2021. Cross-referencing with public records now.',
    size: 5600
  },
  {
    id: '7',
    subject: 'Weekly Status Report',
    sender: 'alex.thompson@tech-corp.net',
    date: '2024-03-09T10:00:00Z',
    content: 'Backend processing is now handling 50k documents per hour. Search indexing complete for batches A through F.',
    size: 4200
  },
  {
    id: '8',
    subject: 'Re: Funding Proposal',
    sender: 'elena.volkov@foundation.org',
    date: '2024-03-08T13:45:00Z',
    content: 'The board has approved the grant for document digitization. First tranche will be released upon receipt of the technical specifications.',
    size: 2800
  },
  {
    id: '9',
    subject: 'Security Alert: Large File Transfer',
    sender: 'security@ops.local',
    date: '2024-03-07T22:15:00Z',
    content: 'Automated alert: A 2.4GB text archive was uploaded from IP 192.168.1.45. Scan completed: no malware detected.',
    size: 890
  },
  {
    id: '10',
    subject: 'Interview Transcript - Session 4',
    sender: 'reporter.jones@investigation.org',
    date: '2024-03-06T15:30:00Z',
    content: 'Subject recalled specific dates regarding the 2019 transactions. Full transcript attached with sensitive names redacted per legal team.',
    size: 15600
  },
  {
    id: '11',
    subject: 'Archive Maintenance Notice',
    sender: 'admin@docusift.local',
    date: '2024-03-05T09:00:00Z',
    content: 'Scheduled maintenance will occur tonight at 02:00 UTC. Search functionality may be degraded for approximately 30 minutes.',
    size: 650
  },
  {
    id: '12',
    subject: 'Re: Question about Metadata',
    sender: 'freelance.researcher@protonmail.com',
    date: '2024-03-04T17:20:00Z',
    content: 'Can you confirm if the timestamps in the email headers are UTC or EST? This affects our timeline reconstruction.',
    size: 1800
  }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedSender, setSelectedSender] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'size' | 'sender'>('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [newDocForm, setNewDocForm] = useState({ subject: '', sender: '', content: '' })
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({})
  
  useEffect(() => {
    const saved = localStorage.getItem('docusift_documents')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems(initialDocuments)
      }
    } else {
      setItems(initialDocuments)
    }
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('docusift_documents', JSON.stringify(items))
    }
  }, [items, loading])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const senders = useMemo(() => {
    const unique = new Set(items.map(i => i.sender))
    return Array.from(unique).sort()
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = searchQuery === '' || 
        item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sender.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesSender = selectedSender === '' || item.sender === selectedSender
      
      let matchesDate = true
      if (dateFrom || dateTo) {
        const itemDate = parseISO(item.date)
        const from = dateFrom ? parseISO(dateFrom) : new Date('2000-01-01')
        const to = dateTo ? parseISO(dateTo) : new Date('2099-12-31')
        matchesDate = isWithinInterval(itemDate, { start: from, end: to })
      }
      
      return matchesSearch && matchesSender && matchesDate
    })
  }, [items, searchQuery, selectedSender, dateFrom, dateTo])

  const sortedItems = useMemo(() => {
    const sorted = [...filteredItems]
    switch (sortBy) {
      case 'date':
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      case 'size':
        return sorted.sort((a, b) => b.size - a.size)
      case 'sender':
        return sorted.sort((a, b) => a.sender.localeCompare(b.sender))
      default:
        return sorted
    }
  }, [filteredItems, sortBy])

  const handleFileProcess = useCallback((content: string, fileName: string) => {
    const lines = content.split('\n').filter(l => l.trim())
    const newDocs: Document[] = []
    
    if (content.includes('From:') && content.includes('Subject:')) {
      const emailBlocks = content.split(/(?=From:)/)
      emailBlocks.forEach((block, idx) => {
        if (block.trim()) {
          const subjectMatch = block.match(/Subject:\s*(.+)/)
          const fromMatch = block.match(/From:\s*(.+)/)
          const dateMatch = block.match(/Date:\s*(.+)/)
          
          newDocs.push({
            id: `${Date.now()}-${idx}`,
            subject: subjectMatch ? subjectMatch[1].trim() : `Document from ${fileName}`,
            sender: fromMatch ? fromMatch[1].trim() : 'unknown@local',
            date: dateMatch ? new Date(dateMatch[1]).toISOString() : new Date().toISOString(),
            content: block.slice(0, 500),
            size: block.length
          })
        }
      })
    } else {
      newDocs.push({
        id: `${Date.now()}`,
        subject: fileName,
        sender: 'imported@local',
        date: new Date().toISOString(),
        content: content.slice(0, 1000),
        size: content.length
      })
    }
    
    setItems(prev => [...newDocs, ...prev])
    setToast({ message: `Imported ${newDocs.length} documents from ${fileName}`, type: 'success' })
  }, [])

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setToast({ message: 'Document deleted', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const clearAll = () => {
    if (confirm('Delete all documents? This cannot be undone.')) {
      setItems([])
      setToast({ message: 'All documents cleared', type: 'success' })
    }
  }

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: {[key: string]: string} = {}
    if (!newDocForm.subject.trim()) errors.subject = 'Subject is required'
    if (!newDocForm.sender.trim()) errors.sender = 'Sender is required'
    if (!newDocForm.content.trim()) errors.content = 'Content is required'
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    
    const newDoc: Document = {
      id: Date.now().toString(),
      subject: newDocForm.subject,
      sender: newDocForm.sender,
      date: new Date().toISOString(),
      content: newDocForm.content,
      size: newDocForm.content.length
    }
    
    setItems(prev => [newDoc, ...prev])
    setNewDocForm({ subject: '', sender: '', content: '' })
    setFormErrors({})
    setToast({ message: 'Document added successfully', type: 'success' })
  }

  const stats = useMemo(() => {
    const total = items.length
    const totalSize = items.reduce((acc, i) => acc + i.size, 0)
    const uniqueSenders = new Set(items.map(i => i.sender)).size
    const dateRange = items.length > 0 ? {
      earliest: items.reduce((a, b) => a.date < b.date ? a : b).date,
      latest: items.reduce((a, b) => a.date > b.date ? a : b).date
    } : null
    return { total, totalSize, uniqueSenders, dateRange }
  }, [items])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-8 w-32 bg-cyan-500/20 rounded"></div>
          <div className="h-4 w-48 bg-zinc-800 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-cyan-50 font-mono">
      <nav className="sticky top-0 z-50 bg-[#09090b]/80 backdrop-blur border-b border-zinc-800 h-12 flex items-center px-4">
        <div className="flex items-center gap-2 mr-8">
          <FileText className="w-5 h-5 text-cyan-400" />
          <span className="font-bold text-lg tracking-tight">DocuSift</span>
        </div>
        
        <div className="flex gap-1">
          <button 
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors flex items-center gap-2 ${
              activeTab === 'home' ? 'bg-cyan-400/10 text-cyan-400' : 'text-zinc-400 hover:text-cyan-50 hover:bg-zinc-800'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Home
          </button>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors flex items-center gap-2 ${
              activeTab === 'dashboard' ? 'bg-cyan-400/10 text-cyan-400' : 'text-zinc-400 hover:text-cyan-50 hover:bg-zinc-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors flex items-center gap-2 ${
              activeTab === 'settings' ? 'bg-cyan-400/10 text-cyan-400' : 'text-zinc-400 hover:text-cyan-50 hover:bg-zinc-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 pt-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <FileDropZone onFileProcess={handleFileProcess} />

            <form onSubmit={handleAddDocument} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
              <h3 className="text-sm font-medium text-zinc-300">Quick Add Document</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-500 mb-1">Subject</label>
                  <input 
                    value={newDocForm.subject}
                    onChange={(e) => setNewDocForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="e.g., Meeting Notes"
                    className={`w-full h-8 px-3 bg-zinc-950 border rounded-md text-sm ${formErrors.subject ? 'border-red-500' : 'border-zinc-700'} focus:border-cyan-400 focus:outline-none`}
                  />
                  {formErrors.subject && <p className="text-xs text-red-400 mt-1">{formErrors.subject}</p>}
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-1">Sender</label>
                  <input 
                    value={newDocForm.sender}
                    onChange={(e) => setNewDocForm(prev => ({ ...prev, sender: e.target.value }))}
                    placeholder="e.g., john@example.com"
                    className={`w-full h-8 px-3 bg-zinc-950 border rounded-md text-sm ${formErrors.sender ? 'border-red-500' : 'border-zinc-700'} focus:border-cyan-400 focus:outline-none`}
                  />
                  {formErrors.sender && <p className="text-xs text-red-400 mt-1">{formErrors.sender}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Content</label>
                <textarea 
                  value={newDocForm.content}
                  onChange={(e) => setNewDocForm(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Document content..."
                  rows={3}
                  className={`w-full px-3 py-2 bg-zinc-950 border rounded-md text-sm ${formErrors.content ? 'border-red-500' : 'border-zinc-700'} focus:border-cyan-400 focus:outline-none resize-none`}
                />
                {formErrors.content && <p className="text-xs text-red-400 mt-1">{formErrors.content}</p>}
              </div>
              <button 
                type="submit"
                className="px-4 py-2 bg-cyan-400 text-black text-sm font-medium rounded-md hover:bg-cyan-300 transition-colors"
              >
                Add Document
              </button>
            </form>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 space-y-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
                <div className="flex gap-2 flex-wrap">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="h-8 px-3 bg-zinc-900 border border-zinc-700 rounded-md text-sm text-cyan-50 focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="size">Sort by Size</option>
                    <option value="sender">Sort by Sender</option>
                  </select>
                  <select 
                    value={selectedSender}
                    onChange={(e) => setSelectedSender(e.target.value)}
                    className="h-8 px-3 bg-zinc-900 border border-zinc-700 rounded-md text-sm text-cyan-50 focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="">All Senders</option>
                    {senders.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <input 
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="h-8 px-3 bg-zinc-900 border border-zinc-700 rounded-md text-sm text-cyan-50 focus:border-cyan-400 focus:outline-none"
                  />
                  <input 
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="h-8 px-3 bg-zinc-900 border border-zinc-700 rounded-md text-sm text-cyan-50 focus:border-cyan-400 focus:outline-none"
                  />
                  {(searchQuery || selectedSender || dateFrom || dateTo) && (
                    <button 
                      onClick={() => {
                        setSearchQuery('')
                        setSelectedSender('')
                        setDateFrom('')
                        setDateTo('')
                      }}
                      className="h-8 px-3 text-xs text-zinc-400 hover:text-cyan-400"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-zinc-400">
                <span>{sortedItems.length} documents</span>
                <span className="text-xs text-zinc-500">Local processing only</span>
              </div>
              
              {sortedItems.length === 0 ? (
                <div className="border border-dashed border-zinc-800 rounded-lg p-12 text-center">
                  <FileText className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                  <p className="text-zinc-400 mb-2">No documents found</p>
                  <p className="text-sm text-zinc-500">Try adjusting filters or import new files</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {sortedItems.map(item => (
                    <DocumentCard 
                      key={item.id} 
                      doc={item} 
                      searchQuery={searchQuery}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold tracking-tight">Archive Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Total Documents</div>
                <div className="text-2xl font-bold text-cyan-400">{stats.total.toLocaleString()}</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Unique Senders</div>
                <div className="text-2xl font-bold text-cyan-400">{stats.uniqueSenders}</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Total Size</div>
                <div className="text-2xl font-bold text-cyan-400">{(stats.totalSize / 1024 / 1024).toFixed(2)} MB</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Date Range</div>
                <div className="text-sm font-medium text-cyan-400">
                  {stats.dateRange ? (
                    <>
                      {format(parseISO(stats.dateRange.earliest), 'MMM d')} - {format(parseISO(stats.dateRange.latest), 'MMM d, yyyy')}
                    </>
                  ) : 'N/A'}
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
              <h3 className="text-sm font-medium mb-4 text-zinc-300">Recent Activity</h3>
              {items.length === 0 ? (
                <p className="text-zinc-500 text-sm">No documents imported yet</p>
              ) : (
                <div className="space-y-2">
                  {items.slice(0, 5).map(item => (
                    <div key={item.id} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-zinc-500" />
                        <span className="text-sm text-cyan-50 truncate max-w-md">{item.subject}</span>
                      </div>
                      <span className="text-xs text-zinc-500">{format(parseISO(item.date), 'MMM d')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-xl font-semibold tracking-tight">Settings</h2>
            
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 space-y-6">
              <div className="flex items-center justify-between py-3 border-b border-zinc-800">
                <div>
                  <div className="text-sm font-medium text-zinc-300">Dark Mode</div>
                  <div className="text-xs text-zinc-500">Toggle interface theme</div>
                </div>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-11 h-6 rounded-full transition-colors ${isDarkMode ? 'bg-cyan-400' : 'bg-zinc-700'} relative`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-black transition-transform ${isDarkMode ? 'translate-x-5' : ''}`} />
                </button>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-4 text-zinc-300">Data Management</h3>
                <div className="flex gap-3">
                  <button 
                    onClick={handleExport}
                    className="px-4 py-2 bg-cyan-400 text-black text-sm font-medium rounded-md hover:bg-cyan-300 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export JSON
                  </button>
                  <button 
                    onClick={clearAll}
                    className="px-4 py-2 border border-red-500/50 text-red-400 text-sm font-medium rounded-md hover:bg-red-500/10 transition-colors"
                  >
                    Clear All Data
                  </button>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-6">
                <h3 className="text-sm font-medium mb-2 text-zinc-300">About</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  DocuSift processes documents locally in your browser. No data is uploaded to external servers.
                  Designed for researchers analyzing sensitive document archives.
                </p>
                <p className="text-xs text-zinc-500 mt-4">
                  Inspired by community feedback from r/webdev and r/SideProject
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}