// stores/postStore.ts
import { defineStore } from 'pinia'

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [] as Post[],
    query: '',
    loading: false,
    error: null as string | null,
  }),

  getters: {
    filteredPosts: (state) =>
      state.posts.filter((post) => post.title.toLowerCase().includes(state.query.toLowerCase())),
    totalPosts: (state) => state.posts.length,
  },

  actions: {
    async fetchPosts() {
      this.loading = true
      this.error = null
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!res.ok) throw new Error('Failed to fetch posts')
        this.posts = await res.json()
      } catch (err: any) {
        this.error = err.message
        this.posts = []
      } finally {
        this.loading = false
      }
    },
    setQuery(q: string) {
      this.query = q
    },
    clearPosts() {
      this.posts = []
      this.query = ''
      this.error = null
    },
  },
})
