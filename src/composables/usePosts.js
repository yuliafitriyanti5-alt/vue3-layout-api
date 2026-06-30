import { ref, reactive, toRefs } from 'vue'
import api from '@/services/api'

export function usePosts() {
  const posts = ref([])
  const loading = ref(false)
  const error = ref(null)
  
  const state = reactive({
    posts: [],
    loading: false,
    error: null
  })

  const fetchPosts = async () => {
    state.loading = true
    state.error = null
    
    try {
      const response = await api.get('/posts?_limit=10')
      state.posts = response.data
    } catch (err) {
      state.error = err.message || 'Gagal mengambil data posts'
      console.error('Error fetching posts:', err)
    } finally {
      state.loading = false
    }
  }

  const createPost = async (postData) => {
    state.loading = true
    state.error = null
    
    try {
      const response = await api.post('/posts', postData)
      state.posts.unshift(response.data)
      return response.data
    } catch (err) {
      state.error = err.message || 'Gagal membuat post baru'
      console.error('Error creating post:', err)
      throw err
    } finally {
      state.loading = false
    }
  }

  const deletePost = async (id) => {
    state.loading = true
    state.error = null
    
    try {
      await api.delete(`/posts/${id}`)
      state.posts = state.posts.filter(post => post.id !== id)
    } catch (err) {
      state.error = err.message || 'Gagal menghapus post'
      console.error('Error deleting post:', err)
      throw err
    } finally {
      state.loading = false
    }
  }

  // Auto-fetch posts
  fetchPosts()

  return {
    ...toRefs(state),
    fetchPosts,
    createPost,
    deletePost
  }
}