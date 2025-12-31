// Task/Todo types
export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  category?: string
  dueDate?: Date | string
  createdAt?: Date | string
  calendar_name?: string
}

// Calendar types
export interface Calendar {
  name: string
  path: string
  todo_count: number
  last_modified: number
}

// Task form data
export interface TaskFormData {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  category: string
  dueDate: string
}

