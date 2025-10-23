<template>
  <div class="todos-page">
    <h2>📝 Todos</h2>

    <div class="add-form">
      <input v-model="title" placeholder="Thêm công việc..." @keyup.enter="add" />
      <button class="btn" @click="add">Thêm</button>
    </div>

    <div class="filters">
      <button :class="{ active: todos.filter === 'all' }" @click="todos.setFilter('all')">Tất cả</button>
      <button :class="{ active: todos.filter === 'active' }" @click="todos.setFilter('active')">Chưa xong</button>
      <button :class="{ active: todos.filter === 'completed' }" @click="todos.setFilter('completed')">Đã xong</button>
      <span class="remain">Còn lại: {{ todos.remaining }}</span>
      <button class="danger" @click="todos.clearCompleted">Xóa đã xong</button>
    </div>

    <ul class="list">
      <li v-for="t in todos.filtered" :key="t.id">
        <label>
          <input type="checkbox" :checked="t.completed" @change="todos.toggle(t.id)" />
          <span :class="{ done: t.completed }">{{ t.title }}</span>
        </label>
        <button class="remove" @click="todos.remove(t.id)">×</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodosStore } from '../stores/todos.store'

const todos = useTodosStore()
const title = ref('')

const add = () => {
  const t = title.value.trim()
  if (!t) return
  todos.add(t)
  title.value = ''
}
</script>

<style scoped>
.todos-page { max-width: 720px; margin: 0 auto; padding: 1.5rem; }
h2 { color: #42b883; margin-bottom: 1rem; }
.add-form { display: flex; gap: .5rem; }
.add-form input { flex: 1; padding: .75rem; border: 1px solid #ddd; border-radius: 8px; }
.btn { padding: .75rem 1rem; background: #42b883; color: #fff; border: 0; border-radius: 8px; }
.filters { display: flex; gap: .5rem; align-items: center; margin: 1rem 0; flex-wrap: wrap; }
.filters button { padding: .4rem .75rem; border: 1px solid #ddd; background: #fff; border-radius: 999px; }
.filters button.active { background: #42b883; color: #fff; border-color: #42b883; }
.filters .remain { margin-left: auto; color: #666; }
.filters .danger { background: #dc3545; color: #fff; border-color: #dc3545; }
.list { list-style: none; padding: 0; margin: 0; }
.list li { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .75rem; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.05); margin-bottom: .5rem; }
.list li .done { text-decoration: line-through; color: #999; }
.remove { background: #fff; border: 1px solid #eee; color: #dc3545; border-radius: 50%; width: 32px; height: 32px; }
</style>
