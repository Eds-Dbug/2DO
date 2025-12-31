import type { Todo } from '../types'
import { toDate, formatDateHeaderLabel } from './date'

/**
 * Sort todos by a given sort order
 */
export function sortTodosByOrder(todos: Todo[], sortOrder: 'asc' | 'desc'): Todo[] {
  return [...todos].sort((a, b) => {
    // Primary sort: by due date (respecting sort order)
    if (a.dueDate && b.dueDate) {
      const dateA = toDate(a.dueDate)
      const dateB = toDate(b.dueDate)
      if (dateA && dateB) {
        const dateDiff = sortOrder === 'asc' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime()
        if (!Number.isNaN(dateDiff) && dateDiff !== 0) {
          return dateDiff
        }
      }
    } else if (a.dueDate && !b.dueDate) {
      return sortOrder === 'asc' ? -1 : 1 // Tasks with due dates come first in desc, last in asc
    } else if (!a.dueDate && b.dueDate) {
      return sortOrder === 'asc' ? 1 : -1
    }
    
    // Secondary sort: by creation date (if available)
    if (a.createdAt && b.createdAt) {
      const dateA = toDate(a.createdAt)
      const dateB = toDate(b.createdAt)
      if (dateA && dateB) {
        const dateDiff = sortOrder === 'asc' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime()
        if (!Number.isNaN(dateDiff) && dateDiff !== 0) {
          return dateDiff
        }
      }
    } else if (a.createdAt && !b.createdAt) {
      return sortOrder === 'asc' ? -1 : 1
    } else if (!a.createdAt && b.createdAt) {
      return sortOrder === 'asc' ? 1 : -1
    }
    
    // Tertiary sort: by priority
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
    if (priorityDiff !== 0) {
      return priorityDiff
    }
    
    // Quaternary sort: by title (alphabetical, respecting sort order)
    const titleA = a.title.toLowerCase()
    const titleB = b.title.toLowerCase()
    const titleDiff = titleA.localeCompare(titleB)
    if (titleDiff !== 0) {
      return sortOrder === 'asc' ? titleDiff : -titleDiff
    }
    
    // Quinary sort: by ID (for consistent ordering)
    const idCompare = String(a.id).localeCompare(String(b.id))
    return sortOrder === 'asc' ? idCompare : -idCompare
  })
}

/**
 * Group tasks by due date while preserving the existing sort order
 */
export function groupTodosByDueDate(items: Todo[], formatDateForInput: (date: Date | string | null | undefined) => string): Array<{ key: string; label: string; items: Todo[] }> {
  const groups: Array<{ key: string; label: string; items: Todo[] }> = []
  const groupMap = new Map<string, { key: string; label: string; items: Todo[] }>()
  
  for (const todo of items) {
    const key = todo.dueDate ? formatDateForInput(todo.dueDate) : 'no-date'
    if (!groupMap.has(key)) {
      const label = key === 'no-date' ? 'No Due Date' : formatDateHeaderLabel(key)
      const group = { key, label, items: [] }
      groupMap.set(key, group)
      groups.push(group)
    }
    groupMap.get(key)!.items.push(todo)
  }
  
  return groups
}

/**
 * Filter todos based on search query
 */
export function filterTodosByQuery(todos: Todo[], query: string): Todo[] {
  if (!query.trim()) {
    return todos
  }
  
  const searchQuery = query.toLowerCase().trim()
  return todos.filter(todo => {
    const title = todo.title.toLowerCase()
    const description = (todo.description || '').toLowerCase()
    const category = (todo.category || '').toLowerCase()
    
    return title.includes(searchQuery) || 
           description.includes(searchQuery) || 
           category.includes(searchQuery)
  })
}

/**
 * Get tasks for a specific date
 */
export function getTasksForDate(todos: Todo[], date: Date, showCompleted: boolean = true): Todo[] {
  return todos.filter(todo => {
    if (!todo.dueDate) return false
    
    const todoDate = toDate(todo.dueDate)
    if (!todoDate) return false
    
    const isOnDate = todoDate.toDateString() === date.toDateString()
    
    // If not showing completed tasks, filter them out
    if (!showCompleted && todo.completed) {
      return false
    }
    
    return isOnDate
  })
}

