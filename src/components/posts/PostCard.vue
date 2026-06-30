<template>
  <div class="post-card">
    <div class="post-header">
      <span class="post-id">#{{ post.id }}</span>
      <button class="delete-btn" @click="$emit('delete', post.id)">
        🗑️
      </button>
    </div>
    <h3 class="post-title">{{ post.title }}</h3>
    <p class="post-body">{{ post.body }}</p>
    <div class="post-footer">
      <span class="post-user">User ID: {{ post.userId }}</span>
      <button class="read-more">Baca Selengkapnya →</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  post: {
    type: Object,
    required: true
  }
})

defineEmits(['delete'])
</script>

<style scoped>
.post-card {
  background: white;
  border: 1px solid #e8ecf1;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: #667eea;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.post-id {
  background: #f0f2ff;
  color: #667eea;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.delete-btn:hover {
  background: #fee;
  opacity: 1;
  transform: scale(1.1);
}

.post-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 12px;
  color: #2d3748;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-body {
  color: #4a5568;
  line-height: 1.6;
  font-size: 14px;
  margin: 0 0 16px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #f0f2f5;
}

.post-user {
  font-size: 12px;
  color: #a0aec0;
}

.read-more {
  background: none;
  border: none;
  color: #667eea;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.read-more:hover {
  color: #5a67d8;
  transform: translateX(4px);
}
</style>