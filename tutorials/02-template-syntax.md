# Bài 2: Template Syntax

## 🎯 Mục tiêu
- Hiểu về template syntax trong Vue.js
- Sử dụng interpolation, directives, và event handling
- Thực hành với các directive phổ biến

## 📖 Lý thuyết

### 1. Text Interpolation
```vue
<template>
  <span>Message: {{ msg }}</span>
</template>
```

### 2. Raw HTML
```vue
<template>
  <span v-html="rawHtml"></span>
</template>
```

### 3. Attribute Bindings
```vue
<template>
  <div v-bind:id="dynamicId"></div>
  <!-- Shorthand -->
  <div :id="dynamicId"></div>
</template>
```

### 4. Event Handling
```vue
<template>
  <button v-on:click="doThis"></button>
  <!-- Shorthand -->
  <button @click="doThis"></button>
</template>
```

### 5. Conditional Rendering
```vue
<template>
  <h1 v-if="awesome">Vue is awesome!</h1>
  <h1 v-else>Oh no 😢</h1>
</template>
```

### 6. List Rendering
```vue
<template>
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.text }}
    </li>
  </ul>
</template>
```

## 🛠️ Thực hành

### Tạo component TemplateDemo

```vue
<template>
  <div class="template-demo">
    <h2>Template Syntax Demo</h2>
    
    <!-- Text Interpolation -->
    <section>
      <h3>1. Text Interpolation</h3>
      <p>Message: {{ message }}</p>
      <p>Number: {{ number }}</p>
      <p>Expression: {{ number + 1 }}</p>
    </section>

    <!-- Raw HTML -->
    <section>
      <h3>2. Raw HTML</h3>
      <p>Raw HTML: <span v-html="rawHtml"></span></p>
    </section>

    <!-- Attribute Binding -->
    <section>
      <h3>3. Attribute Binding</h3>
      <div :class="dynamicClass" :style="dynamicStyle">
        Dynamic styling
      </div>
    </section>

    <!-- Event Handling -->
    <section>
      <h3>4. Event Handling</h3>
      <button @click="increment">Count: {{ count }}</button>
      <button @click="reset">Reset</button>
    </section>

    <!-- Conditional Rendering -->
    <section>
      <h3>5. Conditional Rendering</h3>
      <button @click="toggleVisibility">
        {{ isVisible ? 'Hide' : 'Show' }} Content
      </button>
      <div v-if="isVisible" class="conditional-content">
        This content is conditionally rendered!
      </div>
    </section>

    <!-- List Rendering -->
    <section>
      <h3>6. List Rendering</h3>
      <input v-model="newItem" @keyup.enter="addItem" placeholder="Add new item">
      <ul>
        <li v-for="(item, index) in items" :key="index">
          {{ item }}
          <button @click="removeItem(index)">Remove</button>
        </li>
      </ul>
    </section>

    <!-- Form Input Binding -->
    <section>
      <h3>7. Form Input Binding</h3>
      <input v-model="inputText" placeholder="Type something...">
      <p>You typed: {{ inputText }}</p>
      
      <textarea v-model="textareaValue" placeholder="Multi-line text"></textarea>
      <p>Textarea: {{ textareaValue }}</p>
      
      <select v-model="selectedOption">
        <option value="">Choose an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>
      <p>Selected: {{ selectedOption }}</p>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive data
const message = ref('Hello Vue.js 3!')
const number = ref(42)
const rawHtml = ref('<strong>Bold text</strong>')
const count = ref(0)
const isVisible = ref(true)
const items = ref(['Item 1', 'Item 2', 'Item 3'])
const newItem = ref('')
const inputText = ref('')
const textareaValue = ref('')
const selectedOption = ref('')

// Computed properties
const dynamicClass = ref('highlight')
const dynamicStyle = ref({
  color: 'blue',
  fontSize: '18px',
  fontWeight: 'bold'
})

// Methods
const increment = () => {
  count.value++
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
.template-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

h3 {
  color: #42b883;
  margin-top: 0;
}

.highlight {
  background-color: #f0f8ff;
  padding: 10px;
  border-radius: 4px;
}

.conditional-content {
  background-color: #e8f5e8;
  padding: 10px;
  margin-top: 10px;
  border-radius: 4px;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin: 5px;
}

button:hover {
  background: #369870;
}

input, textarea, select {
  width: 100%;
  padding: 8px;
  margin: 5px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  margin: 5px 0;
  background-color: #f9f9f9;
  border-radius: 4px;
}
</style>
```

## 🎯 Bài tập

1. **Todo List đơn giản**:
   - Input để thêm todo mới
   - Danh sách todo với checkbox
   - Nút xóa todo
   - Đếm số todo còn lại

2. **Form đăng ký**:
   - Các trường: tên, email, password, confirm password
   - Validation cơ bản
   - Hiển thị preview thông tin

3. **Shopping Cart**:
   - Danh sách sản phẩm
   - Thêm/xóa sản phẩm
   - Tính tổng tiền
   - Filter theo giá

## 📚 Tài liệu tham khảo

- [Template Syntax](https://vuejs.org/guide/essentials/template-syntax.html)
- [Event Handling](https://vuejs.org/guide/essentials/event-handling.html)
- [Form Input Bindings](https://vuejs.org/guide/essentials/forms.html)

## ➡️ Bài tiếp theo

[Reactivity](./03-reactivity.md)
