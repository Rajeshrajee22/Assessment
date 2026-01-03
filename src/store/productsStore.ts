import { create } from 'zustand'

interface Product {
  id: number
  title: string
  description: string
  price: number
  category: string
  rating: number
  images: string[]
  brand?: string
  stock?: number
}

interface ProductsState {
  products: Product[]
  total: number
  loading: boolean
  error: string | null
  categories: string[]
  fetchProducts: (limit?: number, skip?: number) => Promise<void>
  searchProducts: (query: string) => Promise<void>
  filterByCategory: (category: string) => Promise<void>
  fetchCategories: () => Promise<void>
  clearProducts: () => void
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  categories: [],
  fetchProducts: async (limit = 10, skip = 0) => {
    const cachedProducts = get().products
    if (cachedProducts.length > 0 && skip === 0) {
      return
    }

    set({ loading: true, error: null })
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      )
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      set({
        products: data.products,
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
  searchProducts: async (query: string) => {
    if (!query.trim()) {
      get().fetchProducts()
      return
    }

    set({ loading: true, error: null })
    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
      )
      if (!response.ok) throw new Error('Failed to search products')
      const data = await response.json()
      set({
        products: data.products,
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
  filterByCategory: async (category: string) => {
    if (!category) {
      get().fetchProducts()
      return
    }

    set({ loading: true, error: null })
    try {
      const response = await fetch(
        `https://dummyjson.com/products/category/${encodeURIComponent(category)}`
      )
      if (!response.ok) throw new Error('Failed to filter products')
      const data = await response.json()
      set({
        products: data.products,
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
  fetchCategories: async () => {
    const cachedCategories = get().categories
    if (cachedCategories.length > 0) {
      return
    }

    try {
      const response = await fetch('https://dummyjson.com/products/categories')
      if (!response.ok) throw new Error('Failed to fetch categories')
      const data = await response.json()
      set({ categories: data })
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  },
  clearProducts: () => {
    set({ products: [], total: 0 })
  },
}))

