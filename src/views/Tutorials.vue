<template>
  <div class="tutorials">
    <div class="tutorials-header">
      <h1>📚 Tutorials Vue.js 3</h1>
      <p>Học Vue.js 3 từ cơ bản đến nâng cao với 16 bài học chi tiết</p>
    </div>

    <div class="tutorials-grid">
      <!-- Cơ bản Vue.js 3 -->
      <div class="tutorial-section">
        <h2>🎯 Cơ bản Vue.js 3</h2>
        <div class="tutorial-cards">
          <div class="tutorial-card">
            <div class="tutorial-number">01</div>
            <div class="tutorial-content">
              <h3>Giới thiệu Vue.js 3</h3>
              <p>Hiểu Vue.js 3 là gì và tạo component đầu tiên</p>
              <div class="tutorial-tags">
                <span class="tag">Cơ bản</span>
                <span class="tag">Composition API</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">02</div>
            <div class="tutorial-content">
              <h3>Template Syntax</h3>
              <p>Học interpolation, directives, và event handling</p>
              <div class="tutorial-tags">
                <span class="tag">Template</span>
                <span class="tag">Directives</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">03</div>
            <div class="tutorial-content">
              <h3>Reactivity</h3>
              <p>Hiểu về ref(), reactive(), và reactivity system</p>
              <div class="tutorial-tags">
                <span class="tag">Reactivity</span>
                <span class="tag">ref()</span>
                <span class="tag">reactive()</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">04</div>
            <div class="tutorial-content">
              <h3>Computed Properties</h3>
              <p>Sử dụng computed() để tạo derived state</p>
              <div class="tutorial-tags">
                <span class="tag">Computed</span>
                <span class="tag">Derived State</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">05</div>
            <div class="tutorial-content">
              <h3>Watchers</h3>
              <p>watch() và watchEffect() để theo dõi thay đổi</p>
              <div class="tutorial-tags">
                <span class="tag">Watchers</span>
                <span class="tag">watch()</span>
                <span class="tag">watchEffect()</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Components -->
      <div class="tutorial-section">
        <h2>🧩 Components</h2>
        <div class="tutorial-cards">
          <div class="tutorial-card">
            <div class="tutorial-number">06</div>
            <div class="tutorial-content">
              <h3>Components cơ bản</h3>
              <p>Tạo và sử dụng components trong Vue.js</p>
              <div class="tutorial-tags">
                <span class="tag">Components</span>
                <span class="tag">Single File Components</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">07</div>
            <div class="tutorial-content">
              <h3>Props và Events</h3>
              <p>Giao tiếp giữa parent và child components</p>
              <div class="tutorial-tags">
                <span class="tag">Props</span>
                <span class="tag">Events</span>
                <span class="tag">Communication</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">08</div>
            <div class="tutorial-content">
              <h3>Slots</h3>
              <p>Sử dụng slots để tạo flexible components</p>
              <div class="tutorial-tags">
                <span class="tag">Slots</span>
                <span class="tag">Flexible Components</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">09</div>
            <div class="tutorial-content">
              <h3>Provide/Inject</h3>
              <p>Dependency injection cho deep component trees</p>
              <div class="tutorial-tags">
                <span class="tag">Provide</span>
                <span class="tag">Inject</span>
                <span class="tag">Dependency Injection</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Advanced Features -->
      <div class="tutorial-section">
        <h2>⚡ Advanced Features</h2>
        <div class="tutorial-cards">
          <div class="tutorial-card">
            <div class="tutorial-number">10</div>
            <div class="tutorial-content">
              <h3>Vue Router</h3>
              <p>Routing và navigation trong SPA</p>
              <div class="tutorial-tags">
                <span class="tag">Router</span>
                <span class="tag">Navigation</span>
                <span class="tag">SPA</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">11</div>
            <div class="tutorial-content">
              <h3>Pinia State Management</h3>
              <p>Quản lý state toàn cục với Pinia</p>
              <div class="tutorial-tags">
                <span class="tag">Pinia</span>
                <span class="tag">State Management</span>
                <span class="tag">Global State</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">12</div>
            <div class="tutorial-content">
              <h3>Composition API</h3>
              <p>Composition API patterns và best practices</p>
              <div class="tutorial-tags">
                <span class="tag">Composition API</span>
                <span class="tag">Best Practices</span>
                <span class="tag">Patterns</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">13</div>
            <div class="tutorial-content">
              <h3>Custom Hooks</h3>
              <p>Tạo custom composables để tái sử dụng logic</p>
              <div class="tutorial-tags">
                <span class="tag">Composables</span>
                <span class="tag">Custom Hooks</span>
                <span class="tag">Reusability</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Thực hành -->
      <div class="tutorial-section">
        <h2>🎯 Thực hành</h2>
        <div class="tutorial-cards">
          <div class="tutorial-card">
            <div class="tutorial-number">14</div>
            <div class="tutorial-content">
              <h3>Todo App</h3>
              <p>Xây dựng ứng dụng Todo hoàn chỉnh</p>
              <div class="tutorial-tags">
                <span class="tag">Project</span>
                <span class="tag">CRUD</span>
                <span class="tag">Local Storage</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">15</div>
            <div class="tutorial-content">
              <h3>Weather App</h3>
              <p>Ứng dụng thời tiết với API integration</p>
              <div class="tutorial-tags">
                <span class="tag">API</span>
                <span class="tag">HTTP Requests</span>
                <span class="tag">External Data</span>
              </div>
            </div>
          </div>

          <div class="tutorial-card">
            <div class="tutorial-number">16</div>
            <div class="tutorial-content">
              <h3>Blog App</h3>
              <p>Ứng dụng blog với routing và state management</p>
              <div class="tutorial-tags">
                <span class="tag">Full Stack</span>
                <span class="tag">Routing</span>
                <span class="tag">State Management</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Tutorials view component
</script>

<style scoped>
.tutorials {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.tutorials-header {
  text-align: center;
  margin-bottom: 3rem;
}

.tutorials-header h1 {
  color: #42b883;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.tutorials-header p {
  color: #666;
  font-size: 1.1rem;
}

.tutorials-grid {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.tutorial-section {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.tutorial-section h2 {
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  text-align: center;
}

.tutorial-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
}

.tutorial-card {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.tutorial-card:hover {
  border-color: #42b883;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(66, 184, 131, 0.2);
}

.tutorial-number {
  background: #42b883;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.tutorial-content {
  flex: 1;
}

.tutorial-content h3 {
  color: #42b883;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
}

.tutorial-content p {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.tutorial-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #e8f5e8;
  color: #42b883;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Responsive design */
@media (max-width: 768px) {
  .tutorials-header h1 {
    font-size: 2rem;
  }
  
  .tutorial-cards {
    grid-template-columns: 1fr;
  }
  
  .tutorial-card {
    flex-direction: column;
    text-align: center;
  }
  
  .tutorial-number {
    align-self: center;
  }
}
</style>
