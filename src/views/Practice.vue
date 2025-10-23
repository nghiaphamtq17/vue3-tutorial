<template>
  <div class="practice">
    <div class="practice-header">
      <h1>💻 Thực hành Vue.js 3</h1>
      <p>Làm bài tập và dự án để củng cố kiến thức</p>
    </div>

    <div class="practice-grid">
      <div class="practice-card">
        <div class="practice-icon">🎯</div>
        <h3>Bài tập Cơ bản</h3>
        <p>Làm quen với template syntax, reactivity, và components</p>
        <ul class="practice-list">
          <li>Counter Component</li>
          <li>Todo List đơn giản</li>
          <li>Form validation</li>
          <li>Conditional rendering</li>
        </ul>
        <button class="btn btn-primary">Bắt đầu</button>
      </div>

      <div class="practice-card">
        <div class="practice-icon">⚡</div>
        <h3>Composition API</h3>
        <p>Thực hành với Composition API và custom composables</p>
        <ul class="practice-list">
          <li>Custom hooks</li>
          <li>Reusable logic</li>
          <li>State management</li>
          <li>Lifecycle hooks</li>
        </ul>
        <button class="btn btn-primary">Thực hành</button>
      </div>

      <div class="practice-card">
        <div class="practice-icon">🛠️</div>
        <h3>Dự án Thực tế</h3>
        <p>Xây dựng các ứng dụng hoàn chỉnh</p>
        <ul class="practice-list">
          <li>Todo App với Pinia</li>
          <li>Weather App với API</li>
          <li>Blog App với Router</li>
          <li>E-commerce App</li>
        </ul>
        <button class="btn btn-primary">Xem dự án</button>
      </div>

      <div class="practice-card">
        <div class="practice-icon">🎨</div>
        <h3>UI/UX Design</h3>
        <p>Thiết kế giao diện đẹp và responsive</p>
        <ul class="practice-list">
          <li>CSS Grid & Flexbox</li>
          <li>Animations & Transitions</li>
          <li>Responsive design</li>
          <li>Component styling</li>
        </ul>
        <button class="btn btn-primary">Thiết kế</button>
      </div>
    </div>

    <div class="quick-practice">
      <h2>🚀 Thực hành nhanh</h2>
      <div class="quick-exercises">
        <div class="exercise">
          <h4>Counter với History</h4>
          <p>Tạo counter có thể undo/redo</p>
          <button class="btn btn-secondary">Làm ngay</button>
        </div>
        
        <div class="exercise">
          <h4>Search Filter</h4>
          <p>Filter danh sách theo từ khóa</p>
          <button class="btn btn-secondary">Làm ngay</button>
        </div>
        
        <div class="exercise">
          <h4>Modal Component</h4>
          <p>Tạo modal component tái sử dụng</p>
          <button class="btn btn-secondary">Làm ngay</button>
        </div>
        
        <div class="exercise">
          <h4>Form Validation</h4>
          <p>Validation form real-time</p>
          <button class="btn btn-secondary">Làm ngay</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Practice view component
</script>

<style scoped>
.practice {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.practice-header {
  text-align: center;
  margin-bottom: 3rem;
}

.practice-header h1 {
  color: #42b883;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.practice-header p {
  color: #666;
  font-size: 1.1rem;
}

.practice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.practice-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.practice-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.practice-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.practice-card h3 {
  color: #42b883;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.practice-card p {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.practice-list {
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
  text-align: left;
}

.practice-list li {
  padding: 0.5rem 0;
  color: #666;
  border-bottom: 1px solid #eee;
}

.practice-list li:last-child {
  border-bottom: none;
}

.practice-list li::before {
  content: "✓";
  color: #42b883;
  font-weight: bold;
  margin-right: 0.5rem;
}

.quick-practice {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.quick-practice h2 {
  text-align: center;
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.quick-exercises {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.exercise {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.exercise:hover {
  border-color: #42b883;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(66, 184, 131, 0.2);
}

.exercise h4 {
  color: #42b883;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.exercise p {
  color: #666;
  margin-bottom: 1rem;
  font-size: 0.9rem;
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
  text-align: center;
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

/* Responsive design */
@media (max-width: 768px) {
  .practice-header h1 {
    font-size: 2rem;
  }
  
  .practice-grid {
    grid-template-columns: 1fr;
  }
  
  .quick-exercises {
    grid-template-columns: 1fr;
  }
}
</style>
