<script setup lang="ts">
import { ref, computed } from 'vue'
import { extractColorsFromImage } from '../utils/colorExtractor'

const url = ref('')
const isLoading = ref(false)
const thumbnails = ref<any[]>([])
const dominantColors = ref<string[]>([])
const error = ref('')

const videoId = computed(() => {
  if (!url.value) return ''
  
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w\-]{11})/,
    /^([\w\-]{11})$/
  ]
  
  for (const pattern of patterns) {
    const match = url.value.match(pattern)
    if (match) return match[1]
  }
  
  return ''
})

const isValidUrl = computed(() => {
  return videoId.value && videoId.value.length === 11
})

const getThumbnails = async () => {
  if (!isValidUrl.value) {
    error.value = 'Please enter a valid YouTube URL or video ID'
    return
  }
  
  isLoading.value = true
  error.value = ''
  dominantColors.value = []
  
  try {
    const id = videoId.value
    const thumbnailData = [
      { quality: 'Maximum Quality', url: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`, size: '1280x720' },
      { quality: 'High Quality', url: `https://img.youtube.com/vi/${id}/hqdefault.jpg`, size: '480x360' },
      { quality: 'Medium Quality', url: `https://img.youtube.com/vi/${id}/mqdefault.jpg`, size: '320x180' },
      { quality: 'Standard', url: `https://img.youtube.com/vi/${id}/sddefault.jpg`, size: '640x480' },
      { quality: 'Thumbnail 1', url: `https://img.youtube.com/vi/${id}/1.jpg`, size: '120x90' },
      { quality: 'Thumbnail 2', url: `https://img.youtube.com/vi/${id}/2.jpg`, size: '120x90' },
      { quality: 'Thumbnail 3', url: `https://img.youtube.com/vi/${id}/3.jpg`, size: '120x90' }
    ]
    
    thumbnails.value = thumbnailData
    
    // Extract colors from the highest quality thumbnail
    try {
      const firstThumbnail = thumbnailData[0];
      if (firstThumbnail && firstThumbnail.url) {
        const colors = await extractColorsFromImage(firstThumbnail.url);
        dominantColors.value = colors;
      }
    } catch (colorError) {
      console.warn('Could not extract colors:', colorError);
    }
    
  } catch (err) {
    error.value = 'Failed to fetch thumbnails. Please try again.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const downloadThumbnail = async (thumbnailUrl: string, quality: string) => {
  try {
    // Fetch the image as a blob
    const response = await fetch(thumbnailUrl)
    const blob = await response.blob()
    
    // Create a blob URL
    const blobUrl = URL.createObjectURL(blob)
    
    // Create download link
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = `youtube-thumbnail-${videoId.value}-${quality.toLowerCase().replace(/\s+/g, '-')}.jpg`
    
    // Trigger download
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Clean up the blob URL
    URL.revokeObjectURL(blobUrl)
  } catch (err) {
    console.error('Failed to download thumbnail:', err)
    // Fallback to original method
    const link = document.createElement('a')
    link.href = thumbnailUrl
    link.download = `youtube-thumbnail-${videoId.value}-${quality.toLowerCase().replace(/\s+/g, '-')}.jpg`
    link.click()
  }
}

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
  } catch (err) {
    console.error('Failed to copy to clipboard:', err)
  }
}

const pasteFromClipboard = async () => {
  try {
    const text = await navigator.clipboard.readText()
    url.value = text
  } catch (err) {
    console.error('Failed to paste from clipboard:', err)
  }
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  if (target) {
    target.style.display = 'none'
  }
}

const handleSubmit = (e: Event) => {
  e.preventDefault()
  getThumbnails()
}
</script>

<template>
  <div class="container">
    <div class="form-section">
      <form @submit="handleSubmit" class="form">
        <div class="input-group">
          <label for="youtube-url" class="label">YouTube URL or Video ID</label>
          <div class="input-wrapper">
            <input
              id="youtube-url"
              v-model="url"
              type="text"
              class="input"
              placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ or dQw4w9WgXcQ"
              :disabled="isLoading"
            />
            <button
              type="button"
              @click="pasteFromClipboard"
              class="paste-btn"
              :disabled="isLoading"
              title="Paste from clipboard"
            >
              📋 Paste
            </button>
          </div>
        </div>
        
        <button
          type="submit"
          class="submit-btn"
          :disabled="!isValidUrl || isLoading"
          :class="{ loading: isLoading }"
        >
          <span v-if="isLoading">⏳ Extracting...</span>
          <span v-else>Extract Thumbnails</span>
        </button>
      </form>
      
      <div v-if="error" class="error">
        {{ error }}
      </div>
    </div>

    <div v-if="thumbnails.length > 0" class="results">
      <h2 class="section-title">📸 Available Thumbnails</h2>
      
      <div v-if="dominantColors.length > 0" class="colors-section">
        <h3 class="colors-title">🎨 Dominant Colors</h3>
        <div class="colors-grid">
          <div
            v-for="color in dominantColors"
            :key="color"
            class="color-item"
            :style="{ backgroundColor: color }"
            @click="copyToClipboard(color)"
            :title="`Click to copy ${color}`"
          >
            <span class="color-value">{{ color }}</span>
          </div>
        </div>
      </div>
      
      <div class="thumbnails-grid">
        <div v-for="thumbnail in thumbnails" :key="thumbnail.quality" class="thumbnail-card">
          <div class="thumbnail-info">
            <h3 class="thumbnail-quality">{{ thumbnail.quality }}</h3>
            <p class="thumbnail-size">{{ thumbnail.size }}</p>
          </div>
          
          <div class="thumbnail-preview">
            <img
              :src="thumbnail.url"
              :alt="`${thumbnail.quality} thumbnail`"
              class="thumbnail-image"
              @error="handleImageError"
            />
          </div>
          
          <div class="thumbnail-actions">
            <button
              @click="downloadThumbnail(thumbnail.url, thumbnail.quality)"
              class="action-btn download"
            >
              💾 Download
            </button>
            <button
              @click="copyToClipboard(thumbnail.url)"
              class="action-btn copy"
            >
              📋 Copy URL
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.form-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-wrapper {
  display: flex;
  gap: 0.5rem;
  align-items: stretch;
}

.label {
  font-weight: 600;
  color: #374151;
  font-size: 1rem;
}

.input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.input:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.paste-btn {
  padding: 0.75rem 1rem;
  background: #f3f4f6;
  color: #374151;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.paste-btn:hover:not(:disabled) {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

.paste-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn {
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  align-self: flex-start;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.3);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #dc2626;
  background: #fee2e2;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 500;
}

.results {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.section-title {
  color: #374151;
  margin: 0 0 2rem 0;
  font-size: 1.5rem;
}

.colors-section {
  margin-bottom: 3rem;
}

.colors-title {
  color: #374151;
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
}

.colors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.color-item {
  height: 80px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;
  position: relative;
  overflow: hidden;
}

.color-item:hover {
  transform: scale(1.05);
}

.color-value {
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: monospace;
}

.thumbnails-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.thumbnail-card {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.2s;
}

.thumbnail-card:hover {
  border-color: #42b883;
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.2);
}

.thumbnail-info {
  padding: 1rem;
  background: #f9fafb;
}

.thumbnail-quality {
  margin: 0 0 0.25rem 0;
  color: #374151;
  font-size: 1.1rem;
}

.thumbnail-size {
  margin: 0;
  color: #6b7280;
  font-size: 0.9rem;
}

.thumbnail-preview {
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
  background: #f3f4f6;
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-actions {
  padding: 1rem;
  display: flex;
  gap: 0.75rem;
}

.action-btn {
  flex: 1;
  padding: 0.5rem 1rem;
  border: 2px solid #e5e7eb;
  background: white;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  border-color: #42b883;
  color: #42b883;
}

.action-btn.download:hover {
  background: #42b883;
  color: white;
}

.action-btn.copy:hover {
  background: #10b981;
  border-color: #10b981;
  color: white;
}

/* Responsive Design */
@media (max-width: 768px) {
  .form-section,
  .results {
    padding: 1.5rem;
  }
  
  .thumbnails-grid {
    grid-template-columns: 1fr;
  }
  
  .colors-grid {
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  }
  
  .submit-btn {
    align-self: stretch;
  }
  
  .input-wrapper {
    flex-direction: column;
  }
  
  .paste-btn {
    align-self: flex-start;
  }
}

@media (max-width: 480px) {
  .form-section,
  .results {
    padding: 1rem;
  }
  
  .container {
    padding: 0 0.5rem;
  }
  
  .thumbnail-actions {
    flex-direction: column;
  }
}
</style>
