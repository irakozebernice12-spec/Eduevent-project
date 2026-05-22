<template>
  <nav :class="{ 'admin-nav': isAdminPage }">
    <router-link to="/" class="brand">
      <div class="brand-icon">E</div>
      <div class="brand-name">
        <span>Edu</span><span>Event</span>
      </div>
    </router-link>

    <ul v-if="!isAdminPage" class="nav-links">
      <li>
        <router-link to="/" exact-active-class="active">Home</router-link>
      </li>
      <li>
        <router-link to="/events" active-class="active">Events</router-link>
      </li>
      <li v-if="isAuthenticated && userRole === 'admin'">
        <router-link to="/admin" active-class="active">Admin Dashboard</router-link>
      </li>
    </ul>

    <div class="nav-actions" v-if="!isAdminPage">
      <template v-if="!isAuthenticated">
        <router-link to="/login" class="btn-login">Log In</router-link>
        <router-link to="/register" class="btn-signup">Sign Up</router-link>
      </template>
      <template v-else>
        <span class="user-greeting">Hello, <strong>{{ userName }}</strong></span>
        <button @click="logout" class="btn-logout-light">Log Out</button>
      </template>
    </div>

    <div v-else class="nav-right">
      <span class="admin-tag">Admin Panel</span>
      <span class="nav-user">Logged in as: <strong>{{ userName }}</strong></span>
      <button @click="logout" class="btn-logout">Log Out</button>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

// Simulated State Management (Can be replaced with a Pinia store setup easily)
const isAuthenticated = computed(() => localStorage.getItem('isAuth') === 'true');
const userRole = computed(() => localStorage.getItem('userRole') || 'student');
const userName = computed(() => localStorage.getItem('userName') || 'Alex Mercer');

const route = useRoute();
const router = useRouter();

const isAdminPage = computed(() => route.path.startsWith('/admin'));

const logout = () => {
  localStorage.setItem('isAuth', 'false');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
  router.push('/');
};
</script>

<style scoped>
nav {
  background: var(--cream);
  border-bottom: 1px solid rgba(59,31,4,0.1);
  padding: 0 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
}

nav.admin-nav {
  background: var(--brown-dark);
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.brand-icon {
  width: 32px;
  height: 32px;
  background: var(--brown);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gold2);
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  font-weight: 700;
}

.admin-nav .brand-icon {
  background: var(--gold);
  color: var(--brown-dark);
}

.brand-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  font-weight: 700;
}

.brand-name span:first-child { color: var(--brown); }
.brand-name span:last-child { color: var(--gold); }

.admin-nav .brand-name span:first-child { color: #fff; }
.admin-nav .brand-name span:last-child { color: var(--gold2); }

.nav-links { display: flex; gap: 2.5rem; list-style: none; }
.nav-links a {
  color: var(--brown);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover, .nav-links a.active { color: var(--gold); }

.nav-actions { display: flex; align-items: center; gap: 1rem; }
.user-greeting { font-size: 0.88rem; color: var(--brown); }
.user-greeting strong { color: var(--gold); }

.btn-login {
  color: var(--brown);
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 500;
}
.btn-login:hover { color: var(--gold); }

.btn-signup {
  background: var(--brown);
  color: #fff;
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s;
}
.btn-signup:hover { background: var(--brown-dark); }

.btn-logout-light {
  background: transparent;
  border: 1px solid var(--brown);
  color: var(--brown);
  padding: 0.4rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.82rem;
}

/* Admin Specific */
.nav-right { display: flex; align-items: center; gap: 1.5rem; }
.admin-tag { background: var(--gold); color: var(--brown-dark); font-size: 0.65rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.22rem 0.65rem; border-radius: 100px; }
.nav-user { font-size: 0.85rem; color: rgba(255,255,255,0.7); }
.nav-user strong { color: var(--gold2); }
.btn-logout { border: 1px solid rgba(255,255,255,0.3); color: rgba(255,255,255,0.8); background: transparent; padding: 0.4rem 1rem; border-radius: 8px; font-size: 0.82rem; cursor: pointer; }
.btn-logout:hover { background: rgba(255,255,255,0.1); }
</style>