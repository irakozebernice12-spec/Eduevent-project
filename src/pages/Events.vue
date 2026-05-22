<template>
  <div class="events-container">
    <header class="events-header">
      <h2>Campus Events & Activities</h2>
      <p>A glimpse into our vibrant university life, from sports and academics to culture and creative arts.</p>
    </header>

    <div class="events-grid">
      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&w=800&q=80" alt="Varsity Track & Field Meet" />
          <span class="category-tag sports">SPORTS</span>
        </div>
        <div class="event-content">
          <h3>Varsity Track & Field Meet</h3>
          <p>Speed, strength, and campus pride! Come cheer on our student-athletes as they compete for glory in the annual inter-collegiate sprint and relay championships.</p>
        </div>
      </div>

      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80" alt="Open Mic Night" />
          <span class="category-tag talent">TALENT SHOW</span>
        </div>
        <div class="event-content">
          <h3>Open Mic & Acoustic Talent Night</h3>
          <p>A night of raw talent and creativity! The ultimate stage for our university's finest musicians, poets, and acoustic performers to step into the spotlight and shine.</p>
        </div>
      </div>

      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Freshmen Mixer" />
          <span class="category-tag welcoming">WELCOMING</span>
        </div>
        <div class="event-content">
          <h3>Annual Freshmen Mixer & Campus Scavenger Hunt</h3>
          <p>Welcome to the family! Meet your peers, explore the university grounds through an exciting treasure hunt, and kick off the semester with unforgettable memories.</p>
        </div>
      </div>

      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80" alt="Sustainable Fashion Runway" />
          <span class="category-tag fashion">FASHION</span>
        </div>
        <div class="event-content">
          <h3>Eco-Chic: Student Sustainable Runway</h3>
          <p>Witness creativity meeting sustainability. A striking runway showcase featuring innovative, upcycled fashion designs crafted entirely by our talented students.</p>
        </div>
      </div>

      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80" alt="Cultural Gala" />
          <span class="category-tag culture">TRADITIONAL DANCE</span>
        </div>
        <div class="event-content">
          <h3>Rhythms of Heritage: Cultural Gala</h3>
          <p>Celebrate diversity through rhythm and movement! An enchanting evening of powerful traditional folk dances performed by various student cultural groups.</p>
        </div>
      </div>

      <div class="event-card">
        <div class="event-image">
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" alt="Graduation Ceremony" />
          <span class="category-tag graduation">GRADUATION</span>
        </div>
        <div class="event-content">
          <h3>The 2026 Grand Graduation Ceremony</h3>
          <p>A milestone of hard work and success! Join us for the formal commencement address as we honor the achievements and bright futures of our graduating class.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.events-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fcfbf7;
}

.events-header {
  text-align: center;
  margin-bottom: 50px;
}

.events-header h2 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 10px;
  font-weight: 700;
}

.events-header p {
  color: #7f8c8d;
  font-size: 1.1rem;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}

.event-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.event-image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-tag {
  position: absolute;
  bottom: 15px;
  left: 15px;
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: bold;
  border-radius: 4px;
  color: #fff;
  letter-spacing: 1px;
}

/* Category Colors */
.sports { background-color: #e67e22; }
.talent { background-color: #9b59b6; }
.welcoming { background-color: #2ecc71; }
.fashion { background-color: #e74c3c; }
.culture { background-color: #16a085; }
.graduation { background-color: #2980b9; }

.event-content {
  padding: 25px;
}

.event-content h3 {
  font-size: 1.35rem;
  color: #2c3e50;
  margin: 0 0 12px 0;
  font-weight: 600;
  line-height: 1.4;
}

.event-content p {
  color: #555;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 768px) {
  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>