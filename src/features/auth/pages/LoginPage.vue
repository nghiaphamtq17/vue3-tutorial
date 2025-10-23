<template>
  <div class="login-page">
    <div class="card">
      <h2>Đăng nhập</h2>
      <form @submit.prevent="handleSubmit">
        <label>Email</label>
        <input v-model="email" type="email" required />

        <label>Mật khẩu</label>
        <input v-model="password" type="password" required />

        <button class="btn" :disabled="auth.loading">
          {{ auth.loading ? "Đang đăng nhập..." : "Đăng nhập" }}
        </button>
      </form>
      <p v-if="auth.isAuthenticated" class="success">
        Xin chào, {{ auth.user?.name }}!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth.store";

const email = ref("demo@example.com");
const password = ref("123456");
const auth = useAuthStore();

async function handleSubmit() {
  await auth.login(email.value, password.value);
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  padding: 2rem;
}
.card {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}
h2 {
  color: #42b883;
  text-align: center;
  margin-bottom: 1rem;
}
label {
  display: block;
  margin: 0.5rem 0 0.25rem;
  color: #555;
}
input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.btn {
  margin-top: 1rem;
  width: 100%;
  padding: 0.75rem;
  background: #42b883;
  color: #fff;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}
.success {
  margin-top: 1rem;
  color: #2f855a;
  text-align: center;
}
</style>
