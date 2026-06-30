<template>
  <aside class="app-sidebar">
    <div class="sidebar-content">
      <div class="user-profile">
        <div class="avatar">👤</div>
        <div class="user-info">
          <h4>User Demo</h4>
          <p>Online</p>
        </div>
      </div>
      
      <nav class="sidebar-nav">
        <router-link to="/" class="sidebar-link">
          <span class="icon">🏠</span>
          <span>Dashboard</span>
        </router-link>
        <router-link to="/posts" class="sidebar-link">
          <span class="icon">📝</span>
          <span>Posts</span>
          <span class="badge">{{ postCount }}</span>
        </router-link>
        <router-link to="/about" class="sidebar-link">
          <span class="icon">ℹ️</span>
          <span>About</span>
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <div class="status-card">
          <span class="status-dot"></span>
          <span>Sistem Aktif</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePosts } from '@/composables/usePosts'

const { posts } = usePosts()
const postCount = ref(0)

onMounted(() => {
  postCount.value = posts.value?.length || 0
})
</script>

<style scoped>
.app-sidebar {
  width: 250px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.sidebar-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.avatar {
  font-size: 40px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.user-info h4 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.user-info p {
  margin: 4px 0 0;
  font-size: 12px;
  color: #4caf50;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: #666;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
}

.sidebar-link:hover {
  background: #f5f6fa;
  color: #667eea;
}

.sidebar-link.router-link-active {
  background: #f0f2ff;
  color: #667eea;
  font-weight: 600;
}

.sidebar-link .icon {
  font-size: 20px;
}

.sidebar-link .badge {
  margin-left: auto;
  background: #667eea;
  color: white;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.sidebar-footer {
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: #f0f7ff;
  border-radius: 8px;
  font-size: 14px;
  color: #666;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #4caf50;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

@media (max-width: 768px) {
  .app-sidebar {
    width: 100%;
    position: static;
  }
}
</style>