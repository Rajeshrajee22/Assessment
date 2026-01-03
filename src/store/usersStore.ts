import { create } from 'zustand'

interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  gender: string
  phone: string
  company: {
    name: string
  }
}

interface UsersState {
  users: User[]
  total: number
  loading: boolean
  error: string | null
  fetchUsers: (limit?: number, skip?: number) => Promise<void>
  searchUsers: (query: string) => Promise<void>
  clearUsers: () => void
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  fetchUsers: async (limit = 10, skip = 0) => {
    const cachedUsers = get().users
    if (cachedUsers.length > 0 && skip === 0) {
      return
    }

    set({ loading: true, error: null })
    try {
      const response = await fetch(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      )
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()
      set({
        users: data.users,
        total: data.total,
        loading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unknown error',
        loading: false,
      })
    }
  },
  searchUsers: async (query: string) => {
    if (!query.trim()) {
      get().fetchUsers()
      return
    }

    set({ loading: true, error: null })
    try {
      const response = await fetch(
        `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}`
      )
      if (!response.ok) throw new Error('Failed to search users')
      const data = await response.json()
      set({
        users: data.users,
        total: data.total,
        loading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unknown error',
        loading: false,
      })
    }
  },
  clearUsers: () => {
    set({ users: [], total: 0 })
  },
}))

