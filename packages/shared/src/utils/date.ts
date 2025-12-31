/**
 * Format date for input field (YYYY-MM-DD)
 */
export function formatDateForInput(date: Date | string | null | undefined): string {
  if (!date) return ''
  const dateObj = toDate(date)
  if (!dateObj || isNaN(dateObj.getTime())) return ''
  const year = dateObj.getFullYear()
  const month = String(dateObj.getMonth() + 1).padStart(2, '0')
  const day = String(dateObj.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Create a local date from YYYY-MM-DD string
 */
export function createLocalDate(dateString: string | null | undefined): Date | null {
  if (!dateString) return null
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day) // month is 0-indexed
}

/**
 * Parse dates flexibly from either a Date, a date-only string (YYYY-MM-DD),
 * or an ISO datetime string (YYYY-MM-DDTHH:MM:SS[.sss][Z])
 */
export function toDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null
  if (value instanceof Date) return value
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return null
    const hasT = trimmed.includes('T')
    const d = new Date(hasT ? trimmed : `${trimmed}T00:00:00`)
    return isNaN(d.getTime()) ? null : d
  }
  const d = new Date(value)
  return isNaN(d.getTime()) ? null : d
}

/**
 * Format date for display
 */
export function formatDate(date: Date | string | null | undefined): string {
  const dateObj = toDate(date)
  if (!dateObj || isNaN(dateObj.getTime())) return ''
  return dateObj.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

/**
 * Format date for header label
 */
export function formatDateHeaderLabel(key: string): string {
  if (!key || key === 'no-date') return 'No Due Date'
  const d = toDate(key)
  if (!d) return 'No Due Date'
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
}

/**
 * Format date for sidebar
 */
export function formatDateForSidebar(date: Date | string | null | undefined): string {
  const d = toDate(date)
  if (!d) return ''
  return d.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

/**
 * Format last modified timestamp
 */
export function formatLastModified(timestamp: number): string {
  const date = new Date(parseInt(String(timestamp)) * 1000)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) return 'just now'
  if (diffInHours < 24) return `${diffInHours}h ago`
  if (diffInHours < 48) return 'yesterday'
  return date.toLocaleDateString()
}

/**
 * Check if date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

