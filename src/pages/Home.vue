<template>
  <div class="home-page">
    <section class="hero">
      <img class="hero-img" src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80" alt="School Auditorium Event" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-badge">EduEvent Framework Hub</div>
        <h1 class="hero-title">Where campus moments live <em>forever</em>.</h1>
        <p class="hero-desc">The official home for school celebrations — tracking sports, assemblies, historical memorials, talent shows, and every memory that matters.</p>
        <div class="hero-actions">
          <router-link to="/events" class="btn-hero-primary">Explore All Events →</router-link>
          <a href="#featured" class="btn-hero-secondary">See Highlights</a>
        </div>
      </div>
    </section>

    <section id="featured" class="featured-section">
      <div class="section-header">
        <div>
          <span class="section-eyebrow">Upcoming Highlights</span>
          <h2 class="section-title">Happening This Week</h2>
        </div>
        <router-link to="/events" class="view-all-link">See all events ↗</router-link>
      </div>

      <div class="events-mini-grid">
        <div v-for="event in featuredEvents" :key="event.id" class="event-mini-card" @click="goToDetail(event.id)">
          <div class="mini-card-img-wrapper">
            <img :src="event.image" :alt="event.title" />
            <span class="mini-badge">{{ event.category }}</span>
          </div>
          <div class="mini-card-body">
            <h3 class="mini-card-title">{{ event.title }}</h3>
            <div class="event-mini-meta">
              <span>📅 {{ event.date }}</span>
              <span>📍 {{ event.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="cta-wrapper">
      <div class="cta-banner">
        <div class="cta-dots"></div>
        <h2 class="cta-title">
          Be there for every <em>cheer</em>,<br>
          every <em>candle</em>, every <em>applause</em>.
        </h2>
        <router-link to="/register" class="btn-cta">Create your free account</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const featuredEvents = ref([
  { 
    id: 1, 
    title: 'Annual Inter-House Athletics Comp', 
    category: 'Sports', 
    date: 'Wednesday, may 30, 2026', 
    location: 'Main Stadium Track', 
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=1200&q=80' // High-quality high school running track sport photo
  },
  { 
    id: 2, 
    title: 'Spring Music & Talent Showcase', 
    category: 'Talent Show', 
    date: 'Friday, jun 10, 2026', 
    location: 'Auditorium Hall B', 
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&q=80' 
  },
  { 
    id: 3, 
    title: 'Art & Photography Exhibition', 
    category: 'Exhibition', 
    date: 'Saturday, jun 30, 2026', 
    location: 'School Art Gallery', 
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&q=70' 
  }
]);

const goToDetail = (id) => {
  router.push(`/events/${id}`);
};
</script>

<style scoped>
.hero {
  position: relative;
  height: 90vh;
  min-height: 560px;
  overflow: hidden;
}
.hero-img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(20,8,0,0.35) 0%, rgba(20,8,0,0.65) 100%); }
.hero-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 4rem 3rem 5rem; }
.hero-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); color: #fff; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.4rem 0.9rem; border-radius: 100px; margin-bottom: 1.5rem; }
.hero-title { font-family: 'Playfair Display', serif; font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 900; line-height: 1.08; color: #fff; max-width: 700px; margin-bottom: 0.25rem; }
.hero-title em { font-style: italic; color: var(--gold2); }
.hero-desc { font-size: 1rem; color: rgba(255,255,255,0.8); max-width: 480px; line-height: 1.7; margin-bottom: 2rem; }
.btn-hero-primary { background: var(--brown); color: #fff; padding: 0.9rem 1.8rem; border-radius: 10px; font-weight: 600; text-decoration: none; cursor: pointer; }
.btn-hero-secondary { background: rgba(255,255,255,0.15); border: 1.5px solid rgba(255,255,255,0.5); color: #fff; padding: 0.9rem 1.8rem; border-radius: 10px; margin-left: 1rem; text-decoration: none; }

.featured-section { padding: 5rem 3rem; max-width: 1160px; margin: 0 auto; }
.section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2.5rem; }
.section-eyebrow { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold); }
.section-title { font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 900; color: var(--brown); }
.view-all-link { color: var(--gold); text-decoration: none; font-weight: 600; font-size: 0.9rem; }

.events-mini-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.event-mini-card { background: #fff; border-radius: 14px; overflow: hidden; border: 1px solid rgba(59,31,4,0.06); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
.event-mini-card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(59,31,4,0.1); }
.mini-card-img-wrapper { position: relative; height: 170px; }
.mini-card-img-wrapper img { width: 100%; height: 100%; object-fit: cover; }
.mini-badge { position: absolute; top: 12px; left: 12px; background: #fff; color: var(--brown); padding: 0.25rem 0.6rem; font-size: 0.68rem; font-weight: 700; border-radius: 4px; text-transform: uppercase; }
.mini-card-body { padding: 1.25rem; }
.mini-card-title { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: var(--brown); margin-bottom: 0.5rem; }
.event-mini-meta { font-size: 0.8rem; color: var(--muted); display: flex; flex-direction: column; gap: 4px; }

.cta-wrapper { padding: 0 3rem 5rem; max-width: 1160px; margin: 0 auto; }
.cta-banner { background: var(--brown-dark); border-radius: 20px; padding: 4rem; text-align: center; color: #fff; position: relative; overflow: hidden; }
.cta-title { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; margin-bottom: 1.5rem; }
.cta-title em { color: var(--gold2); font-style: italic; }
.btn-cta { display: inline-block; background: var(--gold); color: #fff; padding: 0.9rem 2rem; border-radius: 10px; text-decoration: none; font-weight: 600; }
</style>