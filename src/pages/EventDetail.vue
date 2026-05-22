<template>
  <div v-if="activeEvent" class="detail-container">
    <div class="detail-hero">
      <img :src="activeEvent.image" :alt="activeEvent.title" />
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-content">
        <span class="ev-badge">{{ activeEvent.category }}</span>
        <h1 class="detail-hero-title">{{ activeEvent.title }}</h1>
        <p class="detail-hero-sub">EduEvent official tracking ledger details</p>
      </div>
    </div>

    <div class="detail-body">
      <div class="main-content">
        <div class="article-card">
          <h2>About Event</h2>
          <p>{{ activeEvent.description }}</p>
          <p class="extra-text">Please bring appropriate student authorization permits or visitor registration links if welcoming parents to campus parameters.</p>
        </div>
      </div>

      <div class="sidebar">
        <div class="sidebar-card register-box">
          <div class="meta-list">
            <div class="meta-row">
              <span class="meta-icon">📅</span>
              <div><span class="meta-label">Date</span><span class="meta-value">{{ activeEvent.date }}</span></div>
            </div>
            <div class="meta-row">
              <span class="meta-icon">🕘</span>
              <div><span class="meta-label">Time</span><span class="meta-value">{{ activeEvent.time }}</span></div>
            </div>
            <div class="meta-row">
              <span class="meta-icon">📍</span>
              <div><span class="meta-label">Location</span><span class="meta-value">{{ activeEvent.location }}</span></div>
            </div>
            <div class="meta-row">
              <span class="meta-icon">👤</span>
              <div><span class="meta-label">Organiser</span><span class="meta-value">{{ activeEvent.organiser }}</span></div>
            </div>
            <div class="meta-row">
              <span class="meta-icon">👥</span>
              <div><span class="meta-label">Capacity Status</span><span class="meta-value">{{ activeEvent.capacity }} attendees max</span></div>
            </div>
          </div>
          
          <button 
            @click="handleRegistration" 
            :disabled="hasRegistered"
            :class="['btn-register', { 'registered-btn': hasRegistered }]"
          >
            {{ hasRegistered ? '✓ Registered to Attend' : 'Register to Attend →' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const activeEvent = ref(null);
const hasRegistered = ref(false);

const mockDatabase = [
  { id: 1, title: 'Annual Inter-House Athletics Comp', category: 'Sports', date: 'Wednesday, May 20, 2026', time: '09:00 AM - 04:00 PM', location: 'Main Stadium Track', organiser: 'Athletics Dept', capacity: 450, description: 'Join us for a day of record-breaking events and house spirit tracking.', image: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=700&q=80' },
  { id: 2, title: 'Spring Music & Talent Showcase', category: 'Talent Show', date: 'Friday, May 22, 2026', time: '06:00 PM - 09:00 PM', location: 'Auditorium Hall B', organiser: 'Music Department', capacity: 300, description: 'A musical production celebrating live student performance compositions across semesters.', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&q=80' }
];

const loadEvent = () => {
  const eventId = parseInt(route.params.id) || 1;
  activeEvent.value = mockDatabase.find(e => e.id === eventId) || mockDatabase[0];
  hasRegistered.value = false; // reset state upon navigation shifts
};

onMounted(loadEvent);
watch(() => route.params.id, loadEvent);

const handleRegistration = () => {
  hasRegistered.value = true;
  alert(`Successfully registered for: ${activeEvent.value.title}`);
};
</script>

<style scoped>
.detail-hero { position: relative; height: 420px; overflow: hidden; }
.detail-hero img { width: 100%; height: 100%; object-fit: cover; }
.detail-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(20,8,0,0.85) 0%, rgba(20,8,0,0.1) 60%); }
.detail-hero-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 2.5rem 3rem; }
.ev-badge { display: inline-block; font-size: 0.65rem; font-weight: 700; text-transform: uppercase; color: #fff; background: var(--gold); padding: 0.3rem 0.75rem; border-radius: 100px; margin-bottom: 0.85rem; }
.detail-hero-title { font-family: 'Playfair Display', serif; font-size: 2.5rem; font-weight: 900; color: #fff; line-height: 1.15; }
.detail-hero-sub { color: rgba(255,255,255,0.7); font-size: 0.95rem; margin-top: 0.5rem; }

.detail-body { display: grid; grid-template-columns: 1fr 380px; gap: 3rem; padding: 3rem; max-width: 1160px; margin: 0 auto; }
.article-card { background: #fff; padding: 2rem; border-radius: 16px; border: 1px solid rgba(59,31,4,0.06); }
.article-card h2 { font-family: 'Playfair Display', serif; margin-bottom: 1rem; color: var(--brown); }
.article-card p { line-height: 1.7; color: var(--text); margin-bottom: 1rem; }

.sidebar-card { background: #fff; border-radius: 16px; padding: 1.75rem; border: 1px solid rgba(59,31,4,0.08); box-shadow: 0 4px 20px rgba(59,31,4,0.02); }
.meta-list { display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 1.5rem; }
.meta-row { display: flex; gap: 0.88rem; font-size: 0.88rem; }
.meta-icon { font-size: 1.2rem; }
.meta-label { font-size: 0.7rem; font-weight: 600; color: var(--muted); text-transform: uppercase; }
.meta-value { color: var(--brown); font-weight: 600; display: block; margin-top: 2px; }

.btn-register { display: block; width: 100%; background: var(--brown); color: #fff; text-align: center; padding: 0.9rem; border: none; border-radius: 10px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: background 0.2s; }
.btn-register:hover { background: var(--brown-dark); }
.btn-register.registered-btn { background: #16a34a !important; cursor: not-allowed; }
</style>          