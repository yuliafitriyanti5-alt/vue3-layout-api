<template>
  <div class="posts-view">
    <div class="page-header">
      <h2>📝 Daftar Posts</h2>
      <p>Menampilkan data dari JSONPlaceholder API</p>
    </div>
    
    <PostList />
  </div>
</template>

<script setup>
import PostList from '@/components/posts/PostList.vue'
</script>

<style scoped>
.posts-view {
  max-width: 100%;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 28px;
  color: #2d3748;
  margin: 0 0 4px;
}

.page-header p {
  color: #718096;
  margin: 0;
}
</style>