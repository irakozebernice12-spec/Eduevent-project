<template>
  <div class="auth-layout">
    <div class="auth-left">
      <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80" alt="Students in class Lecture" />
      <div class="auth-left-overlay"></div>
      <div class="auth-left-content">
        <p class="auth-left-eyebrow">Realtime Board</p>
        <h2 class="auth-left-title">Connect with campus activities across views.</h2>
      </div>
    </div>

    <div class="auth-right">
      <div class="auth-form-container">
        <h1 class="auth-title">Welcome Back</h1>
        <p class="auth-subtitle">Sign in to access your administrative dashboard options.</p>

        <form @submit.prevent="submitLogin">
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" v-model="form.email" placeholder="you@school.edu" required />
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" v-model="form.password" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-submit">Log In</button>
        </form>

        <div class="divider">
          <div class="divider-line"></div>
          <span class="divider-text">New here?</span>
          <div class="divider-line"></div>
        </div>
        <p class="auth-switch">Don't have an account? <router-link to="/register">Create one free</router-link></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({ email: '', password: '' });

const submitLogin = () => {
  // Simple Mocking logic to switch layouts effortlessly
  localStorage.setItem('isAuth', 'true');
  if (form.value.email.includes('admin')) {
    localStorage.setItem('userRole', 'admin');
    localStorage.setItem('userName', 'Administrator Mode');
    router.push('/admin');
  } else {
    localStorage.setItem('userRole', 'student');
    localStorage.setItem('userName', 'Jane Doe');
    router.push('/events');
  }
};
</script>

<style scoped>
.auth-layout { display: grid; grid-template-columns: 1fr 1fr; min-height: calc(100vh - 64px); }
.auth-left { position: relative; overflow: hidden; }
.auth-left img { width: 100%; height: 100%; object-fit: cover; }
.auth-left-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(20,8,0,0.85) 0%, rgba(20,8,0,0.3) 60%); }
.auth-left-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 3rem; color: #fff; }
.auth-left-title { font-family: 'Playfair Display', serif; font-size: 2rem; }

.auth-right { display: flex; align-items: center; justify-content: center; padding: 3rem; background: var(--cream); }
.auth-form-container { width: 100%; max-width: 400px; }
.auth-title { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--brown); margin-bottom: 0.5rem; }
.auth-subtitle { color: var(--muted); font-size: 0.9rem; margin-bottom: 2rem; }

.form-group { margin-bottom: 1.25rem; }
.form-group label { display: block; font-size: 0.78rem; font-weight: 600; margin-bottom: 0.4rem; color: var(--brown); }
.form-group input { width: 100%; padding: 0.75rem; border: 1px solid rgba(59,31,4,0.15); border-radius: 8px; background: #fff; }

.btn-submit { width: 100%; background: var(--gold); color: #fff; padding: 0.9rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 1rem; }
.divider { display: flex; align-items: center; margin: 1.5rem 0; }
.divider-line { flex: 1; height: 1px; background: rgba(59,31,4,0.1); }
.divider-text { font-size: 0.72rem; padding: 0 0.5rem; color: var(--muted); }
.auth-switch { text-align: center; font-size: 0.88rem; color: var(--muted); }
.auth-switch a { color: var(--gold); text-decoration: none; font-weight: 600; }
</style>