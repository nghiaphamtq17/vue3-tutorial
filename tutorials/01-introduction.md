# Bài 1: Giới thiệu Vue.js 3

## 🎯 Mục tiêu
- Hiểu Vue.js 3 là gì và tại sao nên sử dụng
- Tạo component Vue đầu tiên
- Hiểu về Composition API

## 📖 Lý thuyết

### Vue.js 3 là gì?
Vue.js là một progressive JavaScript framework để xây dựng user interfaces. Vue 3 mang đến nhiều cải tiến:

- **Performance**: Nhanh hơn 2x so với Vue 2
- **Composition API**: Cách viết code linh hoạt hơn
- **Better TypeScript support**: Hỗ trợ TypeScript tốt hơn
- **Tree-shaking**: Bundle size nhỏ hơn

### Các khái niệm cơ bản

#### 1. Template
```vue
<template>
  <div>
    <h1>{{ title }}</h1>
    <p>{{ message }}</p>
  </div>
</template>
```

#### 2. Script (Composition API)
```vue
<script setup>
import { ref } from 'vue'

const title = ref('Chào mừng đến với Vue.js 3!')
const message = ref('Đây là component đầu tiên của bạn')
</script>
```

#### 3. Style
```vue
<style scoped>
h1 {
  color: #42b883;
}
</style>
```

## 🛠️ Thực hành

### Tạo component HelloWorld

Tạo file `src/components/HelloWorld.vue`:

```vue
<template>
  <div class="hello">
    <h1>{{ greeting }}</h1>
    <p>{{ description }}</p>
    <button @click="increment">Count: {{ count }}</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive data
const greeting = ref('Xin chào Vue.js 3!')
const description = ref('Đây là component đầu tiên của bạn')
const count = ref(0)

// Methods
const increment = () => {
  count.value++
}
</script>

<style scoped>
.hello {
  text-align: center;
  padding: 20px;
}

h1 {
  color: #42b883;
  margin-bottom: 10px;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover {
  background: #369870;
}
</style>
```

### Sử dụng component trong App.vue

```vue
<template>
  <div id="app">
    <HelloWorld />
  </div>
</template>

<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
```

## 🎯 Bài tập

1. Tạo component `Counter.vue` với:
   - Hiển thị số đếm
   - Nút tăng (+)
   - Nút giảm (-)
   - Nút reset về 0

2. Tạo component `UserCard.vue` với:
   - Hiển thị tên, email, avatar
   - Nút "Follow" có thể toggle

## 📚 Tài liệu tham khảo

- [Vue.js Introduction](https://vuejs.org/guide/introduction.html)
- [Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)

## ➡️ Bài tiếp theo

[Template Syntax](./02-template-syntax.md)
