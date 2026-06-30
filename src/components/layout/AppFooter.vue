<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-content">
        <p>&copy; 2026 Vue3 App - Dibangun dengan Vue 3 & Composition API</p>
        <div class="social-links">
          <a href="#" class="social-link">📘</a>
          <a href="#" class="social-link">🐦</a>
          <a href="#" class="social-link">📷</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: #2d3748;
  color: rgba(255, 255, 255, 0.8);
  padding: 20px;
  margin-top: auto;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.social-links {
  display: flex;
  gap: 12px;
}

.social-link {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 24px;
  transition: all 0.3s ease;
}

.social-link:hover {
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>