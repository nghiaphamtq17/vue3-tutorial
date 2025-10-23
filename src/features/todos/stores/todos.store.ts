import { defineStore } from 'pinia'

export interface TodoItem {
  id: string
  title: string
  completed: boolean
}

interface TodosState {
  items: TodoItem[]
  filter: 'all' | 'active' | 'completed'
}

function loadFromStorage(): TodosState {
  try {
    const raw = localStorage.getItem('todos-state')
    if (raw) return JSON.parse(raw)
  } catch {}
  return { items: [], filter: 'all' }
}

function saveToStorage(state: TodosState) {
  localStorage.setItem('todos-state', JSON.stringify(state))
}

export const useTodosStore = defineStore('todos', {
  state: (): TodosState => loadFromStorage(),
  getters: {
    remaining(state) {
      return state.items.filter((t) => !t.completed).length
    },
    filtered(state) {
      if (state.filter === 'active') return state.items.filter((t) => !t.completed)
      if (state.filter === 'completed') return state.items.filter((t) => t.completed)
      return state.items
    },
  },
  actions: {
    add(title: string) {
      const item: TodoItem = { id: crypto.randomUUID(), title, completed: false }
      this.items.push(item)
      saveToStorage(this.$state)
    },
    toggle(id: string) {
      const item = this.items.find((t) => t.id === id)
      if (item) item.completed = !item.completed
      saveToStorage(this.$state)
    },
    remove(id: string) {
      this.items = this.items.filter((t) => t.id !== id)
      saveToStorage(this.$state)
    },
    clearCompleted() {
      this.items = this.items.filter((t) => !t.completed)
      saveToStorage(this.$state)
    },
    setFilter(filter: 'all' | 'active' | 'completed') {
      this.filter = filter
      saveToStorage(this.$state)
    },
  },
})
