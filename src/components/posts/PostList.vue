<template>
  <div class="post-list">
    <div v-if="loading" class="loading-wrapper">
      <LoadingSpinner message="Memuat posts..." />
    </div>
    
    <div v-else-if="error" class="error-wrapper">
      <ErrorMessage :message="error" :retry="true" @retry="fetchPosts" />
    </div>
    
    <div v-else-if="posts.length === 0" class="empty-state">
      <span class="empty-icon">📭</span>
      <p>Belum ada posts</p>
    </div>
    
    <div v-else class="posts-grid">
      <PostCard
        v-for="post in posts"
        :key="post.id"
        :post="post"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { usePosts } from '@/composables/usePosts'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import PostCard from './PostCard.vue'

const { posts, loading, error, fetchPosts, deletePost } = usePosts()

const handleDelete = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus post ini?')) {
    try {
      await deletePost(id)
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }
}

onMounted(() => {
  fetchPosts()
})
</script>

<style scoped>
.post-list {
  min-height: 300px;
}

.loading-wrapper,
.error-wrapper {
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 18px;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }
}
</style>