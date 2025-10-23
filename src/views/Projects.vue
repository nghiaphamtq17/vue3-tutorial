<template>
  <div class="projects">
    <div class="projects-header">
      <h1>🚀 Dự án Vue.js 3</h1>
      <p>Xây dựng các dự án thực tế để nâng cao kỹ năng</p>
    </div>

    <div class="projects-grid">
      <!-- Todo App -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">📝</div>
        </div>
        <div class="project-content">
          <h3>Todo App</h3>
          <p>Ứng dụng quản lý công việc với CRUD operations, local storage, và filtering</p>
          <div class="project-features">
            <span class="feature-tag">CRUD</span>
            <span class="feature-tag">Local Storage</span>
            <span class="feature-tag">Filtering</span>
            <span class="feature-tag">Responsive</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, Composition API, CSS Grid
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>

      <!-- Weather App -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">🌤️</div>
        </div>
        <div class="project-content">
          <h3>Weather App</h3>
          <p>Ứng dụng thời tiết với API integration, geolocation, và weather icons</p>
          <div class="project-features">
            <span class="feature-tag">API Integration</span>
            <span class="feature-tag">Geolocation</span>
            <span class="feature-tag">Icons</span>
            <span class="feature-tag">Search</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, Axios, OpenWeather API
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>

      <!-- Blog App -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">📰</div>
        </div>
        <div class="project-content">
          <h3>Blog App</h3>
          <p>Ứng dụng blog với routing, state management, và markdown support</p>
          <div class="project-features">
            <span class="feature-tag">Vue Router</span>
            <span class="feature-tag">Pinia</span>
            <span class="feature-tag">Markdown</span>
            <span class="feature-tag">Comments</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, Vue Router, Pinia, Markdown
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>

      <!-- E-commerce App -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">🛒</div>
        </div>
        <div class="project-content">
          <h3>E-commerce App</h3>
          <p>Ứng dụng thương mại điện tử với shopping cart, payment, và admin panel</p>
          <div class="project-features">
            <span class="feature-tag">Shopping Cart</span>
            <span class="feature-tag">Payment</span>
            <span class="feature-tag">Admin Panel</span>
            <span class="feature-tag">Search</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, Pinia, Vue Router, Stripe
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>

      <!-- Chat App -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">💬</div>
        </div>
        <div class="project-content">
          <h3>Chat App</h3>
          <p>Ứng dụng chat real-time với WebSocket, rooms, và message history</p>
          <div class="project-features">
            <span class="feature-tag">WebSocket</span>
            <span class="feature-tag">Real-time</span>
            <span class="feature-tag">Rooms</span>
            <span class="feature-tag">History</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, Socket.io, Node.js
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>

      <!-- Portfolio Website -->
      <div class="project-card">
        <div class="project-image">
          <div class="project-icon">👨‍💻</div>
        </div>
        <div class="project-content">
          <h3>Portfolio Website</h3>
          <p>Website portfolio cá nhân với animations, dark mode, và contact form</p>
          <div class="project-features">
            <span class="feature-tag">Animations</span>
            <span class="feature-tag">Dark Mode</span>
            <span class="feature-tag">Contact Form</span>
            <span class="feature-tag">Responsive</span>
          </div>
          <div class="project-tech">
            <strong>Tech:</strong> Vue 3, CSS Animations, EmailJS
          </div>
          <div class="project-actions">
            <button class="btn btn-primary">Xem Demo</button>
            <button class="btn btn-secondary">Source Code</button>
          </div>
        </div>
      </div>
    </div>

    <div class="project-stats">
      <h2>📊 Thống kê dự án</h2>
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-number">6</div>
          <div class="stat-label">Dự án hoàn chỉnh</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">15+</div>
          <div class="stat-label">Components tái sử dụng</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">100%</div>
          <div class="stat-label">Responsive design</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">Modern</div>
          <div class="stat-label">Best practices</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Projects view component
</script>

<style scoped>
.projects {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.projects-header {
  text-align: center;
  margin-bottom: 3rem;
}

.projects-header h1 {
  color: #42b883;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.projects-header p {
  color: #666;
  font-size: 1.1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.project-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.project-image {
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  padding: 3rem;
  text-align: center;
}

.project-icon {
  font-size: 4rem;
  color: white;
}

.project-content {
  padding: 2rem;
}

.project-content h3 {
  color: #42b883;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.project-content p {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.project-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.feature-tag {
  background: #e8f5e8;
  color: #42b883;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

.project-tech {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.project-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.project-stats {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.project-stats h2 {
  color: #42b883;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  color: #42b883;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #666;
  font-size: 1rem;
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
  .projects-header h1 {
    font-size: 2rem;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .project-actions {
    flex-direction: column;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
