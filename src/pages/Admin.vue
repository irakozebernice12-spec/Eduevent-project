<template>
  <div class="admin-dashboard-container">
    <header class="admin-header">
      <div class="header-main">
        <span class="admin-eyebrow">Control Center</span>
        <h1 class="admin-title">System Operations Ledger</h1>
        <p class="admin-subtitle">Configure, create, and oversee active campus event pipelines.</p>
      </div>
      <div class="admin-profile-badge">
        <div class="avatar">A</div>
        <div class="profile-info">
          <span class="profile-name">Administrator</span>
          <span class="profile-role">Root Access</span>
        </div>
      </div>
    </header>

    <section class="stats-grid">
      <div v-for="stat in metrics" :key="stat.label" class="stat-card">
        <div class="stat-card-icon-wrapper" :style="{ backgroundColor: stat.bgColor }">
          <span class="stat-icon">{{ stat.icon }}</span>
        </div>
        <div class="stat-card-details">
          <h3 class="stat-card-num">{{ stat.value }}</h3>
          <p class="stat-card-label">{{ stat.label }}</p>
          <span :class="['stat-card-delta', { warning: stat.isWarning }]">
            {{ stat.delta }}
          </span>
        </div>
      </div>
    </section>

    <div class="admin-body-split">
      
      <main class="panel table-panel">
        <div class="panel-head">
          <div class="panel-head-title">
            <h2>Active Platform Events</h2>
            <span class="count-badge">{{ liveEvents.length }} total</span>
          </div>
          <div class="search-box-wrapper">
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Search by title or category..." 
              class="table-search"
            />
          </div>
        </div>
        
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Category</th>
                <th>Date &amp; Schedule</th>
                <th>Location</th>
                <th>Capacity</th>
                <th>Status</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <transition-group name="table-row" tag="tbody">
              <tr v-if="filteredEvents.length === 0" key="empty-state">
                <td colspan="7" class="empty-table-state">
                  <div class="empty-icon">📁</div>
                  <p>No active event records match your current criteria.</p>
                </td>
              </tr>
              <tr v-for="event in filteredEvents" :key="event.id">
                <td class="td-title-bold">{{ event.title }}</td>
                <td>
                  <span :class="['category-pill', event.category.toLowerCase().replace(' ', '-')]">
                    {{ event.category }}
                  </span>
                </td>
                <td class="td-meta-sub">
                  <div>📆 {{ event.date }}</div>
                  <div class="time-sub">⏰ {{ event.time || 'TBD' }}</div>
                </td>
                <td class="td-meta-sub">📍 {{ event.location }}</td>
                <td class="td-meta-sub">👥 {{ event.capacity }} max</td>
                <td>
                  <span class="status-indicator active">
                    <span class="pulse-dot"></span> Active
                  </span>
                </td>
                <td class="text-right">
                  <button @click="deleteEvent(event.id)" class="btn-action-delete" title="Purge Record">
                    Delete
                  </button>
                </td>
              </tr>
            </transition-group>
          </table>
        </div>
      </main>

      <aside class="panel form-panel">
        <div class="panel-head">
          <h2>Create New Record</h2>
        </div>
        
        <form @submit.prevent="createNewEvent" class="admin-form">
          <div class="form-group">
            <label for="title">Event Name / Title</label>
            <input 
              type="text" 
              id="title" 
              v-model="newEvent.title" 
              placeholder="e.g. Inter-House Football Finals" 
              required 
            />
          </div>

          <div class="form-row-2col">
            <div class="form-group">
              <label for="category">Category Classification</label>
              <select id="category" v-model="newEvent.category">
                <option>Sports</option>
                <option>Memorials</option>
                <option>Talent Show</option>
                <option>Exhibition</option>
                <option>Graduation</option>
              </select>
            </div>
            <div class="form-group">
              <label for="capacity">Max Capacity</label>
              <input 
                type="number" 
                id="capacity" 
                v-model="newEvent.capacity" 
                placeholder="300" 
                min="1" 
                required 
              />
            </div>
          </div>

          <div class="form-row-2col">
            <div class="form-group">
              <label for="date">Event Date</label>
              <input type="date" id="date" v-model="newEvent.date" required />
            </div>
            <div class="form-group">
              <label for="time">Start Time</label>
              <input type="time" id="time" v-model="newEvent.time" />
            </div>
          </div>

          <div class="form-group">
            <label for="location">Campus Location Parameter</label>
            <input 
              type="text" 
              id="location" 
              v-model="newEvent.location" 
              placeholder="e.g. Main Stadium Track" 
              required 
            />
          </div>

          <div class="form-group">
            <label for="organiser">Assigned Organiser</label>
            <input 
              type="text" 
              id="organiser" 
              v-model="newEvent.organiser" 
              placeholder="e.g. Sports Department Head" 
              required 
            />
          </div>

          <div class="form-group">
            <label for="desc">Comprehensive Scope / Description</label>
            <textarea 
              id="desc" 
              v-model="newEvent.description" 
              placeholder="Describe the scope parameters of the event..." 
              rows="3"
            ></textarea>
          </div>

          <button type="submit" class="btn-submit-form-action">
            Commit Record Entry →
          </button>
        </form>
      </aside>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// 1. Core Analytics Metrics System State
const metrics = ref([
  { value: '4', label: 'Active Events Listed', delta: 'State dynamic hooks active', icon: '📅', bgColor: '#fdf5ea' },
  { value: '1,700', label: 'Target Capacities Set', delta: 'Total available allocations', icon: '👥', bgColor: '#eef8f4' },
  { value: '94%', label: 'Platform Status', delta: 'Operational framework online', icon: '⚡', bgColor: '#f0f4fe' },
  { value: '0', label: 'Unresolved Alerts', delta: 'Clear structures verified', icon: '🛡️', bgColor: '#fef2f2', isWarning: false }
]);

// 2. Mock Live Core Database Array State
const liveEvents = ref([
  { id: 1, title: 'Annual Inter-House Athletics Comp', category: 'Sports', date: '2026-05-20', time: '09:00', location: 'Main Stadium Track', capacity: 450, organiser: 'Athletics Dept' },
  { id: 2, title: 'Spring Music & Talent Showcase', category: 'Talent Show', date: '2026-05-22', time: '18:00', location: 'Auditorium Hall B', capacity: 300, organiser: 'Music Faculty' },
  { id: 3, title: 'Art & Photography Exhibition', category: 'Exhibition', date: '2026-05-23', time: '10:00', location: 'School Art Gallery', capacity: 150, organiser: 'Fine Arts Guild' },
  { id: 4, title: 'Graduation Ceremony 2026', category: 'Graduation', date: '2026-06-25', time: '08:30', location: 'Main Ceremony Grounds', capacity: 800, organiser: 'Administration Office' }
]);

// 3. Filtering & Search Configurations
const searchQuery = ref('');

const filteredEvents = computed(() => {
  if (!searchQuery.value.trim()) return liveEvents.value;
  const query = searchQuery.value.toLowerCase();
  return liveEvents.value.filter(event => 
    event.title.toLowerCase().includes(query) || 
    event.category.toLowerCase().includes(query)
  );
});

// 4. Form Lifecycle Model Initialization state
const newEvent = ref({
  title: '',
  category: 'Sports',
  date: '',
  time: '',
  location: '',
  capacity: '',
  organiser: '',
  description: ''
});

// 5. Interactive Operation Handlers
const createNewEvent = () => {
  // Construct new data entity object model
  const generatedRecord = {
    id: Date.now(),
    title: newEvent.value.title,
    category: newEvent.value.category,
    date: newEvent.value.date,
    time: newEvent.value.time,
    location: newEvent.value.location,
    capacity: parseInt(newEvent.value.capacity) || 100,
    organiser: newEvent.value.organiser,
    description: newEvent.value.description
  };

  // Push record live into active rendering reactive arrays
  liveEvents.value.push(generatedRecord);

  // Dynamically update metadata overview sums
  metrics.value[0].value = liveEvents.value.length.toString();
  const newSum = liveEvents.value.reduce((acc, current) => acc + current.capacity, 0);
  metrics.value[1].value = newSum.toLocaleString();

  // Reset form properties cleanly back to defaults
  newEvent.value = {
    title: '',
    category: 'Sports',
    date: '',
    time: '',
    location: '',
    capacity: '',
    organiser: '',
    description: ''
  };
};

const deleteEvent = (id) => {
  if (confirm("Are you sure you want to permanently delete this event record?")) {
    liveEvents.value = liveEvents.value.filter(event => event.id !== id);
    
    // Readjust analytics indicators smoothly upon removal updates
    metrics.value[0].value = liveEvents.value.length.toString();
    const newSum = liveEvents.value.reduce((acc, current) => acc + current.capacity, 0);
    metrics.value[1].value = newSum.toLocaleString();
  }
};
</script>

<style scoped>
/* Main Structural Wrapper Layout Contexts */
.admin-dashboard-container {
  background-color: #f6ebd9; /* Matches original #f0e8dc ambient parameters mapped safely */
  min-height: 100vh;
  padding: 2.5rem;
  font-family: 'Inter', sans-serif;
}

/* Dashboard Header Engine */
.admin-header {
  background-color: var(--brown-dark, #2a1500);
  padding: 2rem 2.5rem;
  border-radius: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(59, 31, 4, 0.15);
}

.admin-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--gold2, #d4944a);
  display: block;
  margin-bottom: 0.25rem;
}

.admin-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
}

.admin-subtitle {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.65);
  margin-top: 0.25rem;
}

.admin-profile-badge {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background-color: rgba(255, 255, 255, 0.07);
  padding: 0.6rem 1.25rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.avatar {
  width: 36px;
  height: 36px;
  background-color: var(--gold, #c8832a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: var(--brown-dark, #2a1500);
}

.profile-info {
  display: flex;
  flex-direction: column;
}

.profile-name {
  font-size: 0.85rem;
  font-weight: 600;
}

.profile-role {
  font-size: 0.7rem;
  color: var(--gold2, #d4944a);
}

/* Analytics Cards Layout Matrix */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  border: 1px solid rgba(59, 31, 4, 0.06);
  box-shadow: 0 4px 12px rgba(59, 31, 4, 0.02);
}

.stat-card-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon {
  font-size: 1.4rem;
}

.stat-card-num {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  color: var(--brown, #3b1f04);
  font-weight: 700;
  line-height: 1;
}

.stat-card-label {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted, #7a5c3a);
  margin-top: 0.25rem;
}

.stat-card-delta {
  font-size: 0.72rem;
  color: #16a34a;
  display: block;
  margin-top: 0.25rem;
}

.stat-card-delta.warning {
  color: #dc2626;
}

/* Split Column Core Content Systems */
.admin-body-split {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2rem;
  align-items: start;
}

.panel {
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid rgba(59, 31, 4, 0.08);
  box-shadow: 0 10px 30px rgba(59, 31, 4, 0.03);
  overflow: hidden;
}

.panel-head {
  padding: 1.5rem 1.75rem;
  border-bottom: 1px solid #f6ebd9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #faf7f2;
}

.panel-head h2 {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  color: var(--brown, #3b1f04);
}

.panel-head-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.count-badge {
  background-color: var(--brown, #3b1f04);
  color: #ffffff;
  font-size: 0.72rem;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  font-weight: 500;
}

.table-search {
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 1px solid rgba(59, 31, 4, 0.15);
  font-size: 0.82rem;
  width: 220px;
  transition: all 0.2s;
}

.table-search:focus {
  outline: none;
  border-color: var(--gold, #c8832a);
  width: 260px;
}

/* Modern Tabular Data Styling Elements */
.table-responsive {
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
  text-align: left;
}

.admin-table th {
  background-color: #faf7f2;
  padding: 1rem 1.5rem;
  color: var(--muted, #7a5c3a);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #f6ebd9;
}

.admin-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #faf7f2;
  vertical-align: middle;
}

.td-title-bold {
  font-weight: 600;
  color: var(--brown, #3b1f04);
  max-width: 220px;
}

.td-meta-sub {
  color: var(--muted, #7a5c3a);
  font-size: 0.82rem;
}

.time-sub {
  font-size: 0.78rem;
  opacity: 0.8;
  margin-top: 2px;
}

/* Dynamic Categorical Color Pills System */
.category-pill {
  display: inline-block;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.category-pill.sports { background-color: #eef8f4; color: #16a34a; }
.category-pill.talent-show { background-color: #f0f4fe; color: #2563eb; }
.category-pill.exhibition { background-color: #fdf5ea; color: #c8832a; }
.category-pill.graduation { background-color: #fae8ff; color: #a855f7; }
.category-pill.memorials { background-color: #f1f5f9; color: #475569; }

/* Status Active Operational Markers */
.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 500;
}

.status-indicator.active { color: #16a34a; }

.pulse-dot {
  width: 6px;
  height: 6px;
  background-color: #16a34a;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.4);
  animation: pulse-animation 2s infinite;
}

@keyframes pulse-animation {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5); }
  70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(22, 163, 74, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(22, 163, 74, 0); }
}

.text-right { text-align: right; }

.btn-action-delete {
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.15);
  background: transparent;
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-action-delete:hover {
  background-color: #fef2f2;
  border-color: #dc2626;
}

.empty-table-state {
  text-align: center;
  padding: 4rem !important;
  color: var(--muted, #7a5c3a);
}

.empty-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

/* Administrative Side Form Styling Components */
.admin-form {
  padding: 1.75rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--brown, #3b1f04);
  margin-bottom: 0.4rem;
}

.form-group input, 
.form-group select, 
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid rgba(59, 31, 4, 0.15);
  border-radius: 8px;
  background-color: #ffffff;
  color: var(--text, #3b1f04);
  font-family: inherit;
  font-size: 0.88rem;
  transition: border-color 0.2s;
}

.form-group input:focus, 
.form-group select:focus, 
.form-group textarea:focus {
  outline: none;
  border-color: var(--gold, #c8832a);
}

.form-row-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.btn-submit-form-action {
  width: 100%;
  background-color: var(--brown, #3b1f04);
  color: #ffffff;
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 0.5rem;
  box-shadow: 0 4px 12px rgba(59, 31, 4, 0.1);
}

.btn-submit-form-action:hover {
  background-color: var(--brown-dark, #2a1500);
}

/* Animation System Framework Transitions */
.table-row-enter-active,
.table-row-leave-active {
  transition: all 0.4s ease;
}

.table-row-enter-from,
.table-row-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>