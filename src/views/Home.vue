<template>
  <div class="home">
    <div class="hero-section">
      <h1 class="hero-title">🚀 Học Vue.js 3 từ Cơ bản đến Nâng cao</h1>
      <p class="hero-subtitle">
        Khám phá thế giới Vue.js 3 với hướng dẫn chi tiết, ví dụ thực tế và dự án thực hành
      </p>
      <div class="hero-actions">
        <router-link to="/tutorials" class="btn btn-primary">Bắt đầu học</router-link>
        <router-link to="/practice" class="btn btn-secondary">Thực hành ngay</router-link>
      </div>
    </div>

    <!-- Element Plus + Tailwind Demo -->
    <div class="bg-white rounded-2xl shadow-md p-6 mb-8">
      <h2 class="text-2xl font-semibold text-emerald-600 mb-4">⚡ Element Plus + Tailwind Demo</h2>
      <div class="flex flex-wrap gap-2 mb-4">
        <el-button type="primary">Primary</el-button>
        <el-button type="success">Success</el-button>
        <el-button type="warning">Warning</el-button>
        <el-button type="danger">Danger</el-button>
        <el-button>Default</el-button>
      </div>

      <div class="overflow-x-auto">
        <el-table :data="users" style="width: 100%" size="small" stripe>
          <el-table-column prop="id" label="#" width="60" />
          <el-table-column prop="name" label="Name" />
          <el-table-column prop="email" label="Email" />
          <el-table-column label="Actions" width="160">
            <template #default="{ row }">
              <div class="flex gap-2">
                <el-button size="small" type="primary" @click="view(row)">View</el-button>
                <el-button size="small" type="danger" @click="remove(row.id)">Delete</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <div class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">📚</div>
        <h3>Tutorials Chi tiết</h3>
        <p>Học từ cơ bản đến nâng cao với 16 bài học được thiết kế kỹ lưỡng</p>
      </div>

      <div class="feature-card">
        <div class="feature-icon">💻</div>
        <h3>Thực hành Ngay</h3>
        <p>Làm bài tập và dự án thực tế để củng cố kiến thức</p>
      </div>

      <div class="feature-card">
        <div class="feature-icon">🎯</div>
        <h3>Dự án Thực tế</h3>
        <p>Xây dựng Todo App, Weather App, Blog App hoàn chỉnh</p>
      </div>

      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3>Composition API</h3>
        <p>Học cách sử dụng Composition API hiệu quả và hiện đại</p>
      </div>

      <div class="feature-card">
        <div class="feature-icon">🛠️</div>
        <h3>Ecosystem</h3>
        <p>Vue Router, Pinia, Vite và các công cụ phát triển</p>
      </div>

      <div class="feature-card">
        <div class="feature-icon">🎨</div>
        <h3>UI/UX Modern</h3>
        <p>Thiết kế giao diện đẹp mắt và responsive</p>
      </div>
    </div>

    <div class="learning-path">
      <h2>📖 Lộ trình học tập</h2>
      <div class="path-steps">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Cơ bản Vue.js 3</h4>
            <p>Template Syntax, Reactivity, Components</p>
          </div>
        </div>
        
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Advanced Features</h4>
            <p>Composition API, Custom Hooks, State Management</p>
          </div>
        </div>
        
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>Routing & State</h4>
            <p>Vue Router, Pinia, API Integration</p>
          </div>
        </div>
        
        <div class="step">
          <div class="step-number">4</div>
          <div class="step-content">
            <h4>Dự án Thực tế</h4>
            <p>Todo App, Weather App, Blog App</p>
          </div>
        </div>
      </div>
    </div>

    <div class="quick-start">
      <h2>🚀 Bắt đầu ngay</h2>
      <div class="start-options">
        <div class="start-card">
          <h3>👶 Người mới bắt đầu</h3>
          <p>Chưa biết gì về Vue.js? Bắt đầu từ bài 1!</p>
          <router-link to="/tutorials/01-introduction" class="btn">Bài 1: Giới thiệu</router-link>
        </div>
        
        <div class="start-card">
          <h3>🔄 Đã biết Vue 2</h3>
          <p>Muốn nâng cấp lên Vue 3? Xem ngay Composition API!</p>
          <router-link to="/tutorials/12-composition-api" class="btn">Composition API</router-link>
        </div>
        
        <div class="start-card">
          <h3>⚡ Muốn thực hành</h3>
          <p>Đã biết cơ bản? Làm ngay các dự án thực tế!</p>
          <router-link to="/practice" class="btn">Thực hành</router-link>
        </div>
      </div>
    </div>

    <HelloWorld />
  </div>
</template>

<script setup>
import HelloWorld from '../components/HelloWorld.vue'
import { ElMessage } from 'element-plus'

const users = [
  { id: 1, name: 'Evan You', email: 'evan@vuejs.org' },
  { id: 2, name: 'Sarah Drasner', email: 'sarah@example.com' },
  { id: 3, name: 'Guillermo Rauch', email: 'rauch@example.com' },
]

function view(row) {
  ElMessage.info(`View: ${row.name}`)
}

function remove(id) {
  ElMessage.success(`Deleted #${id}`)
}
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero-section {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, rgba(66, 184, 131, 0.1) 0%, rgba(102, 126, 234, 0.1) 100%);
  border-radius: 20px;
  margin-bottom: 3rem;
}

.hero-title {
  font-size: 3rem;
  color: #42b883;
  margin-bottom: 1rem;
  font-weight: 700;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #42b883;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

.learning-path {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
}

.learning-path h2 {
  text-align: center;
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.path-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.step {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #42b883;
}

.step-number {
  background: #42b883;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.step-content h4 {
  color: #42b883;
  margin-bottom: 0.5rem;
}

.step-content p {
  color: #666;
  margin: 0;
}

.quick-start {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
}

.quick-start h2 {
  text-align: center;
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.start-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.start-card {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.start-card:hover {
  border-color: #42b883;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(66, 184, 131, 0.2);
}

.start-card h3 {
  color: #42b883;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.start-card p {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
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
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .path-steps {
    grid-template-columns: 1fr;
  }
  
  .start-options {
    grid-template-columns: 1fr;
  }
}
</style>
