<template>
  <div class="hello-world">
    <div class="welcome-card">
      <h2>🎉 Chào mừng đến với Vue.js 3!</h2>
      <p class="description">
        Đây là component đầu tiên của bạn. Hãy bắt đầu khám phá thế giới Vue.js 3!
      </p>
      
      <div class="demo-section">
        <h3>Demo Reactivity</h3>
        <div class="counter-demo">
          <p>Count: <span class="count">{{ count }}</span></p>
          <div class="button-group">
            <button @click="increment" class="btn btn-primary">+</button>
            <button @click="decrement" class="btn btn-secondary">-</button>
            <button @click="reset" class="btn btn-reset">Reset</button>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Demo Two-way Binding</h3>
        <div class="input-demo">
          <input 
            v-model="message" 
            class="form-input"
            placeholder="Nhập tin nhắn của bạn..."
          >
          <p class="output">Bạn đã nhập: <strong>{{ message }}</strong></p>
        </div>
      </div>

      <div class="demo-section">
        <h3>Demo Conditional Rendering</h3>
        <div class="conditional-demo">
          <button @click="toggleVisibility" class="btn">
            {{ isVisible ? 'Ẩn' : 'Hiện' }} nội dung
          </button>
          <div v-if="isVisible" class="conditional-content">
            <p>🎊 Nội dung này được hiển thị có điều kiện!</p>
            <p>Count hiện tại: {{ count }}</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Demo List Rendering</h3>
        <div class="list-demo">
          <div class="add-item">
            <input 
              v-model="newItem" 
              @keyup.enter="addItem"
              class="form-input"
              placeholder="Thêm item mới..."
            >
            <button @click="addItem" class="btn">Thêm</button>
          </div>
          <ul class="item-list">
            <li v-for="(item, index) in items" :key="index" class="item">
              <span>{{ item }}</span>
              <button @click="removeItem(index)" class="btn-remove">×</button>
            </li>
          </ul>
          <p class="item-count">Tổng số items: {{ items.length }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive data
const count = ref(0)
const message = ref('')
const isVisible = ref(true)
const items = ref(['Vue.js 3', 'Composition API', 'Reactivity'])
const newItem = ref('')

// Methods
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

const toggleVisibility = () => {
  isVisible.value = !isVisible.value
}

const addItem = () => {
  if (newItem.value.trim()) {
    items.value.push(newItem.value)
    newItem.value = ''
  }
}

const removeItem = (index) => {
  items.value.splice(index, 1)
}
</script>

<style scoped>
.hello-world {
  max-width: 800px;
  margin: 0 auto;
}

.welcome-card {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.welcome-card h2 {
  color: #42b883;
  text-align: center;
  margin-bottom: 1rem;
  font-size: 2rem;
}

.description {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.demo-section {
  margin: 2rem 0;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #42b883;
}

.demo-section h3 {
  color: #42b883;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.counter-demo {
  text-align: center;
}

.count {
  font-size: 2rem;
  font-weight: bold;
  color: #42b883;
  display: inline-block;
  min-width: 50px;
}

.button-group {
  margin: 1rem 0;
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: #42b883;
  color: white;
}

.btn-primary:hover {
  background: #369870;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.3);
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

.btn-reset {
  background: #dc3545;
  color: white;
}

.btn-reset:hover {
  background: #c82333;
  transform: translateY(-2px);
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  margin: 0.5rem 0;
}

.form-input:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.output {
  margin-top: 1rem;
  padding: 1rem;
  background: #e8f5e8;
  border-radius: 8px;
  border-left: 4px solid #42b883;
}

.conditional-content {
  margin-top: 1rem;
  padding: 1rem;
  background: #fff3cd;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.add-item {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.item-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  margin: 0.5rem 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.item:hover {
  transform: translateX(5px);
}

.btn-remove {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-remove:hover {
  background: #c82333;
  transform: scale(1.1);
}

.item-count {
  text-align: center;
  color: #666;
  font-style: italic;
  margin-top: 1rem;
}

/* Responsive design */
@media (max-width: 768px) {
  .welcome-card {
    padding: 1rem;
  }
  
  .button-group {
    flex-direction: column;
    align-items: center;
  }
  
  .add-item {
    flex-direction: column;
  }
}
</style>
