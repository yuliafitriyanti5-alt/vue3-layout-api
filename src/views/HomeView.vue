<template>
  <div class="home-view">
    <div class="welcome-section">
      <h1>👋 Selamat Datang!</h1>
      <p class="subtitle">Aplikasi Vue 3 dengan Layout dan API Integration</p>
    </div>
    
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-info">
          <h3>Total Posts</h3>
          <p class="stat-number">{{ totalPosts }}</p>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">⚡</div>
        <div class="stat-info">
          <h3>Status</h3>
          <p class="stat-status online">● Online</p>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🎯</div>
        <div class="stat-info">
          <h3>Version</h3>
          <p class="stat-number">Vue 3.4</p>
        </div>
      </div>
    </div>
    
    <div class="features-section">
      <h2>Fitur Aplikasi</h2>
      <div class="features-grid">
        <div class="feature-item">
          <span class="feature-icon">📐</span>
          <h4>Layouting</h4>
          <p>Implementasi layout dengan header, sidebar, dan footer</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🌐</span>
          <h4>API Integration</h4>
          <p>Menggunakan axios untuk komunikasi dengan REST API</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🧩</span>
          <h4>Composition API</h4>
          <p>Menggunakan Vue 3 Composition API untuk logic reusability</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🎨</span>
          <h4>Responsive Design</h4>
          <p>Mobile-first design dengan CSS Grid dan Flexbox</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePosts } from '@/composables/usePosts'

const { posts } = usePosts()
const totalPosts = ref(0)

onMounted(() => {
  totalPosts.value = posts.value?.length || 0
})
</script>

<style scoped>
.home-view {
  max-width: 100%;
}

.welcome-section {
  text-align: center;
  margin-bottom: 40px;
}

.welcome-section h1 {
  font-size: 36px;
  color: #2d3748;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 18px;
  color: #718096;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}

.stat-card {
  background: white;
  border: 1px solid #e8ecf1;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  font-size: 32px;
}

.stat-info h3 {
  margin: 0;
  font-size: 14px;
  color: #718096;
  font-weight: 500;
}

.stat-number {
  margin: 4px 0 0;
  font-size: 24px;
  font-weight: 700;
  color: #2d3748;
}

.stat-status {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 600;
}

.stat-status.online {
  color: #4caf50;
}

.features-section {
  margin-top: 24px;
}

.features-section h2 {
  font-size: 24px;
  color: #2d3748;
  margin-bottom: 24px;
  text-align: center;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.feature-item {
  background: white;
  border: 1px solid #e8ecf1;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  transition: all 0.3s ease;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  border-color: #667eea;
}

.feature-icon {
  font-size: 36px;
  display: block;
  margin-bottom: 12px;
}

.feature-item h4 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #2d3748;
}

.feature-item p {
  margin: 0;
  font-size: 14px;
  color: #718096;
  line-height: 1.5;
}
</style>