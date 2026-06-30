<template>
  <div class="error-container">
    <div class="error-icon">⚠️</div>
    <div class="error-content">
      <h3>Terjadi Kesalahan</h3>
      <p>{{ message }}</p>
      <button v-if="retry" @click="$emit('retry')" class="retry-btn">
        Coba Lagi
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    required: true
  },
  retry: {
    type: Boolean,
    default: false
  }
})

defineEmits(['retry'])
</script>

<style scoped>
.error-container {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #fff5f5;
  border: 1px solid #feb2b2;
  border-radius: 8px;
  color: #c53030;
}

.error-icon {
  font-size: 32px;
}

.error-content h3 {
  margin: 0 0 8px;
  font-size: 18px;
}

.error-content p {
  margin: 0 0 12px;
  font-size: 14px;
}

.retry-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  background: #5a67d8;
  transform: translateY(-1px);
}
</style>