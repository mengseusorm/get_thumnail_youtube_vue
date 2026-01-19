<script setup lang="ts">
// About page for the YouTube Thumbnail Extractor
</script>

<template>
  <div class="container">
    <div class="about-section">
      <h1 class="title">🎨 About YouTube Thumbnail Extractor</h1>
      
      <div class="content">
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Extract thumbnails instantly with optimized performance for all devices.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Multiple Qualities</h3>
            <p>Get thumbnails in various resolutions from 120x90 to 1280x720 pixels.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🎨</div>
            <h3>Color Analysis</h3>
            <p>Automatically extract dominant colors from thumbnails for design work.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">📱</div>
            <h3>Fully Responsive</h3>
            <p>Works perfectly on desktop, tablet, and mobile devices.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Privacy First</h3>
            <p>No data is stored or tracked. Everything happens in your browser.</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">💾</div>
            <h3>Easy Download</h3>
            <p>Download thumbnails or copy URLs with a single click.</p>
          </div>
        </div>
        
        <div class="usage-section">
          <h2>How to Use</h2>
          <ol class="usage-steps">
            <li>Paste any YouTube video URL or just the video ID</li>
            <li>Click "Extract Thumbnails" to get all available thumbnails</li>
            <li>View dominant colors extracted from the main thumbnail</li>
            <li>Download thumbnails or copy their URLs</li>
            <li>Use the extracted colors for your design projects</li>
          </ol>
        </div>
        
        <div class="tech-section">
          <h2>Built With</h2>
          <div class="tech-stack">
            <span class="tech-item">Vue.js 3</span>
            <span class="tech-item">TypeScript</span>
            <span class="tech-item">Canvas API</span>
            <span class="tech-item">CSS Grid</span>
            <span class="tech-item">Responsive Design</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1rem;
}

.about-section {
  background: white;
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.title {
  text-align: center;
  color: #374151;
  font-size: 2.5rem;
  margin: 0 0 3rem 0;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature-card {
  text-align: center;
  padding: 2rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  transition: all 0.2s;
}

.feature-card:hover {
  border-color: #42b883;
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(66, 184, 131, 0.2);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #374151;
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
}

.feature-card p {
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

.usage-section {
  margin-bottom: 3rem;
}

.usage-section h2 {
  color: #374151;
  margin: 0 0 1.5rem 0;
  font-size: 1.8rem;
}

.usage-steps {
  background: #f9fafb;
  padding: 2rem;
  border-radius: 8px;
  border-left: 4px solid #42b883;
}

.usage-steps li {
  margin-bottom: 1rem;
  color: #374151;
  line-height: 1.6;
}

.usage-steps li:last-child {
  margin-bottom: 0;
}

.tech-section h2 {
  color: #374151;
  margin: 0 0 1.5rem 0;
  font-size: 1.8rem;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.tech-item {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Responsive Design */
@media (max-width: 768px) {
  .about-section {
    padding: 2rem 1.5rem;
  }
  
  .title {
    font-size: 2rem;
  }
  
  .feature-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .feature-card {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .about-section {
    padding: 1.5rem 1rem;
  }
  
  .container {
    padding: 0 0.5rem;
  }
  
  .title {
    font-size: 1.75rem;
  }
}
</style>
