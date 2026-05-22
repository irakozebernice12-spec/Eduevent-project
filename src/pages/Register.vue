<template>
  <div class="auth-layout">
    <div class="auth-left">
      <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80" alt="Group of students working" />
      <div class="auth-left-overlay"></div>
      <div class="auth-left-content">
        <p class="auth-left-eyebrow">Join EduEvent</p>
        <h2 class="auth-left-title">Create your student ledger dashboard profile.</h2>
      </div>
    </div>

    <div class="auth-right">
      <div class="auth-form-container">
        <h1 class="auth-title">Create Account</h1>
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input type="text" id="name" v-model="form.name" placeholder="John Doe" required />
          </div>
          <div class="form-group">
            <label for="email">School Email</label>
            <input type="email" id="email" v-model="form.email" placeholder="you@school.edu" required />
          </div>
          <div class="form-group">
            <label for="role">Primary Campus Role</label>
            <select id="role" v-model="form.role">
              <option value="student">Student Member</option>
              <option value="staff">Faculty / Organizer Staff</option>
            </select>
          </div>
          <button type="submit" class="btn-submit">Create Free Account →</button>
        </form>
        <p class="auth-switch">Already have an account? <router-link to="/login">Log in here</router-link></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({ name: '', email: '', role: 'student' });

const handleRegister = () => {
  localStorage.setItem('isAuth', 'true');
  localStorage.setItem('userName', form.value.name);
  localStorage.setItem('userRole', form.value.role);
  
  if(form.value.role === 'staff') {
    router.push('/admin');
  } else {
    router.push('/events');
  }
};
</script>

<style scoped>
/* Follows same responsive rules set cleanly on registration layouts */
.auth-layout { display: grid; grid-template-columns: 1fr 1fr; min-height: calc(100vh - 64px); }
.auth-left { position: relative; overflow: hidden; }
.auth-left img { width: 100%; height: 100%; object-fit: cover; }
.auth-left-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(20,8,0,0.85) 0%, rgba(20,8,0,0.3) 60%); }
.auth-left-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 3rem; color: #fff; }
.auth-left-title { font-family: 'Playfair Display', serif; font-size: 2rem; }

.auth-right { display: flex; align-items: center; justify-content: center; padding: 3rem; background: var(--cream); }
.auth-form-container { width: 100%; max-width: 400px; }
.auth-title { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--brown); margin-bottom: 1.5rem; }

.form-group { margin-bottom: 1.25rem; }
.form-group label { display: block; font-size: 0.78rem; font-weight: 600; margin-bottom: 0.4rem; color: var(--brown); }
.form-group input, .form-group select { width: 100%; padding: 0.75rem; border: 1px solid rgba(59,31,4,0.15); border-radius: 8px; background: #fff; font-family: inherit; }

.btn-submit { width: 100%; background: var(--brown); color: #fff; padding: 0.9rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 1rem; }
.auth-switch { text-align: center; font-size: 0.88rem; color: var(--muted); margin-top: 1.5rem; }
.auth-switch a { color: var(--gold); text-decoration: none; font-weight: 600; }
</style>