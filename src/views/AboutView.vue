<template>
  <div class="about-view">
    <div class="about-header">
      <h2>ℹ️ Tentang Aplikasi</h2>
    </div>
    
    <div class="about-content">
      <div class="about-card">
        <h3>Vue 3 Layout & API Demo</h3>
        <p>
          Aplikasi ini dibuat sebagai demonstrasi implementasi layouting dan 
          integrasi API menggunakan Vue 3 dengan Composition API.
        </p>
        
        <div class="tech-stack">
          <h4>Teknologi yang Digunakan:</h4>
          <ul>
            <li>⚡ Vue 3.4</li>
            <li>🧩 Vue Router 4</li>
            <li>🌐 Axios</li>
            <li>🎨 CSS Grid & Flexbox</li>
            <li>📱 Responsive Design</li>
          </ul>
        </div>
        
        <div class="api-info">
          <h4>API Endpoint:</h4>
          <code>https://jsonplaceholder.typicode.com/posts</code>
          <p class="api-desc">Menggunakan JSONPlaceholder sebagai mock API</p>
        </div>
        
        <div class="features-list">
          <h4>Fitur:</h4>
          <ul>
            <li>✅ Layout dengan Header, Sidebar, Footer</li>
            <li>✅ Fetch data dari REST API</li>
            <li>✅ Create dan Delete post</li>
            <li>✅ Loading & Error handling</li>
            <li>✅ Responsive design</li>
            <li>✅ Theme toggle (Light/Dark mode)</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-view {
  max-width: 100%;
}

.about-header {
  margin-bottom: 24px;
}

.about-header h2 {
  font-size: 28px;
  color: #2d3748;
}

.about-card {
  background: white;
  border-radius: 12px;
  padding: 32px;
  border: 1px solid #e8ecf1;
}

.about-card h3 {
  font-size: 24px;
  color: #2d3748;
  margin: 0 0 12px;
}

.about-card > p {
  color: #4a5568;
  line-height: 1.6;
  margin: 0 0 24px;
}

.tech-stack,
.api-info,
.features-list {
  margin: 24px 0;
}

.tech-stack h4,
.api-info h4,
.features-list h4 {
  color: #2d3748;
  margin: 0 0 8px;
  font-size: 16px;
}

.tech-stack ul,
.features-list ul {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 8px;
}

.tech-stack ul li,
.features-list ul li {
  padding: 8px 12px;
  background: #f7fafc;
  border-radius: 6px;
  font-size: 14px;
  color: #4a5568;
}

.api-info code {
  display: block;
  background: #2d3748;
  color: #e2e8f0;
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  margin: 8px 0;
}

.api-desc {
  font-size: 14px;
  color: #718096;
  margin: 8px 0 0;
}

@media (max-width: 768px) {
  .about-card {
    padding: 20px;
  }
  
  .tech-stack ul,
  .features-list ul {
    grid-template-columns: 1fr;
  }
}
</style>