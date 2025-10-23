# Bài 3: Reactivity trong Vue.js 3

## 🎯 Mục tiêu
- Hiểu về reactivity system trong Vue.js 3
- Sử dụng ref() và reactive()
- Hiểu về shallow vs deep reactivity
- Thực hành với các reactive patterns

## 📖 Lý thuyết

### 1. ref() - Reactive References
```javascript
import { ref } from 'vue'

const count = ref(0)
console.log(count.value) // 0
count.value++ // 1
```

### 2. reactive() - Reactive Objects
```javascript
import { reactive } from 'vue'

const state = reactive({
  count: 0,
  name: 'Vue'
})
console.log(state.count) // 0
state.count++ // 1
```

### 3. Sự khác biệt giữa ref() và reactive()

| Feature | ref() | reactive() |
|---------|-------|------------|
| Primitive values | ✅ | ❌ |
| Objects | ✅ | ✅ |
| Array | ✅ | ✅ |
| Access syntax | `.value` | Direct |
| Reassignment | ✅ | ❌ |

### 4. Computed Properties
```javascript
import { computed } from 'vue'

const doubleCount = computed(() => count.value * 2)
```

### 5. Watchers
```javascript
import { watch, watchEffect } from 'vue'

// Watch specific ref
watch(count, (newVal, oldVal) => {
  console.log(`Count changed from ${oldVal} to ${newVal}`)
})

// Watch effect (auto-track dependencies)
watchEffect(() => {
  console.log(`Count is ${count.value}`)
})
```

## 🛠️ Thực hành

### Tạo component ReactivityDemo

```vue
<template>
  <div class="reactivity-demo">
    <h2>Reactivity Demo</h2>
    
    <!-- Ref vs Reactive -->
    <section>
      <h3>1. Ref vs Reactive</h3>
      
      <div class="demo-section">
        <h4>Using ref()</h4>
        <p>Count: {{ count }}</p>
        <button @click="incrementRef">Increment Ref</button>
        <button @click="resetRef">Reset Ref</button>
      </div>

      <div class="demo-section">
        <h4>Using reactive()</h4>
        <p>Name: {{ user.name }}</p>
        <p>Age: {{ user.age }}</p>
        <input v-model="user.name" placeholder="Enter name">
        <button @click="incrementAge">Increment Age</button>
      </div>
    </section>

    <!-- Computed Properties -->
    <section>
      <h3>2. Computed Properties</h3>
      <p>Count: {{ count }}</p>
      <p>Double Count: {{ doubleCount }}</p>
      <p>Triple Count: {{ tripleCount }}</p>
      <p>Count is {{ countStatus }}</p>
    </section>

    <!-- Watchers -->
    <section>
      <h3>3. Watchers</h3>
      <p>Count: {{ count }}</p>
      <p>User: {{ user.name }} ({{ user.age }})</p>
      <div class="watcher-logs">
        <h4>Watcher Logs:</h4>
        <ul>
          <li v-for="log in logs" :key="log.id">{{ log.message }}</li>
        </ul>
        <button @click="clearLogs">Clear Logs</button>
      </div>
    </section>

    <!-- Nested Reactivity -->
    <section>
      <h3>4. Nested Reactivity</h3>
      <div class="nested-demo">
        <h4>User Profile</h4>
        <p>Name: {{ profile.name }}</p>
        <p>Email: {{ profile.contact.email }}</p>
        <p>Phone: {{ profile.contact.phone }}</p>
        <p>Address: {{ profile.address.street }}, {{ profile.address.city }}</p>
        
        <div class="controls">
          <input v-model="profile.name" placeholder="Name">
          <input v-model="profile.contact.email" placeholder="Email">
          <input v-model="profile.contact.phone" placeholder="Phone">
          <input v-model="profile.address.street" placeholder="Street">
          <input v-model="profile.address.city" placeholder="City">
        </div>
      </div>
    </section>

    <!-- Array Reactivity -->
    <section>
      <h3>5. Array Reactivity</h3>
      <div class="array-demo">
        <input v-model="newItem" @keyup.enter="addItem" placeholder="Add item">
        <ul>
          <li v-for="(item, index) in items" :key="index">
            {{ item }}
            <button @click="removeItem(index)">Remove</button>
          </li>
        </ul>
        <p>Total items: {{ items.length }}</p>
        <p>First item: {{ firstItem }}</p>
        <p>Last item: {{ lastItem }}</p>
      </div>
    </section>

    <!-- Shallow vs Deep Reactivity -->
    <section>
      <h3>6. Shallow vs Deep Reactivity</h3>
      <div class="shallow-demo">
        <h4>Shallow Reactive</h4>
        <p>Shallow object: {{ shallowObj }}</p>
        <button @click="updateShallow">Update Shallow</button>
        
        <h4>Deep Reactive</h4>
        <p>Deep object: {{ deepObj }}</p>
        <button @click="updateDeep">Update Deep</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, watchEffect, shallowReactive } from 'vue'

// Ref examples
const count = ref(0)
const newItem = ref('')

// Reactive examples
const user = reactive({
  name: 'John Doe',
  age: 25
})

const profile = reactive({
  name: 'Jane Smith',
  contact: {
    email: 'jane@example.com',
    phone: '123-456-7890'
  },
  address: {
    street: '123 Main St',
    city: 'New York'
  }
})

// Array reactivity
const items = ref(['Apple', 'Banana', 'Orange'])

// Shallow vs Deep reactivity
const shallowObj = shallowReactive({
  nested: { value: 1 }
})

const deepObj = reactive({
  nested: { value: 1 }
})

// Computed properties
const doubleCount = computed(() => count.value * 2)
const tripleCount = computed(() => count.value * 3)
const countStatus = computed(() => {
  if (count.value === 0) return 'zero'
  if (count.value > 0) return 'positive'
  return 'negative'
})

const firstItem = computed(() => items.value[0] || 'No items')
const lastItem = computed(() => items.value[items.value.length - 1] || 'No items')

// Watcher logs
const logs = ref([])
let logId = 0

const addLog = (message) => {
  logs.value.push({
    id: logId++,
    message: `${new Date().toLocaleTimeString()}: ${message}`
  })
}

// Methods
const incrementRef = () => {
  count.value++
}

const resetRef = () => {
  count.value = 0
}

const incrementAge = () => {
  user.age++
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

const updateShallow = () => {
  // This won't trigger reactivity for nested properties
  shallowObj.nested.value++
  addLog(`Shallow updated: ${shallowObj.nested.value}`)
}

const updateDeep = () => {
  // This will trigger reactivity
  deepObj.nested.value++
  addLog(`Deep updated: ${deepObj.nested.value}`)
}

const clearLogs = () => {
  logs.value = []
}

// Watchers
watch(count, (newVal, oldVal) => {
  addLog(`Count changed from ${oldVal} to ${newVal}`)
})

watch(user, (newVal, oldVal) => {
  addLog(`User changed: ${oldVal.name} -> ${newVal.name}`)
}, { deep: true })

watchEffect(() => {
  addLog(`Count is now ${count.value}`)
})
</script>

<style scoped>
.reactivity-demo {
  max-width: 1000px;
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

.demo-section {
  margin: 15px 0;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 5px;
}

.controls input {
  width: 200px;
  margin: 5px;
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 3px;
}

.watcher-logs {
  background-color: #f0f0f0;
  padding: 10px;
  border-radius: 5px;
  margin-top: 10px;
}

.watcher-logs ul {
  max-height: 200px;
  overflow-y: auto;
  list-style: none;
  padding: 0;
}

.watcher-logs li {
  padding: 5px;
  background-color: white;
  margin: 2px 0;
  border-radius: 3px;
  font-family: monospace;
  font-size: 12px;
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

input {
  padding: 8px;
  margin: 5px;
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

1. **Counter với History**:
   - Tạo counter với nút tăng/giảm
   - Lưu lịch sử các thay đổi
   - Hiển thị lịch sử và có thể undo

2. **Todo với Categories**:
   - Todo items có category
   - Filter theo category
   - Thống kê số todo theo category

3. **Form với Validation**:
   - Form đăng ký với validation
   - Real-time validation
   - Hiển thị lỗi khi cần

## 📚 Tài liệu tham khảo

- [Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)
- [Computed Properties](https://vuejs.org/guide/essentials/computed.html)
- [Watchers](https://vuejs.org/guide/essentials/watchers.html)

## ➡️ Bài tiếp theo

[Computed Properties](./04-computed.md)
