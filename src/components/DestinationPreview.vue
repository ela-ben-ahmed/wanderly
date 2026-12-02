<template>
  <div class="preview-backdrop" @click.self="$emit('close')" role="dialog" aria-modal="true">
    <div class="preview-window card-glass card-static">
      <div class="d-flex justify-content-between align-items-center p-3 p-md-4 pb-3 border-bottom">
        <div>
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <span class="eyebrow-pill mb-0">{{ destination.region || 'Curated Trip' }}</span>
            <span v-if="destination.remise" class="remise-badge">
              -{{ destination.remise.percent }}% {{ destination.remise.label }}
            </span>
          </div>
          <h4 class="mb-0">{{ destination.flag }} {{ destination.title }}</h4>
          <small class="text-muted-theme">
            {{ destination.country }} · {{ destination.duration || '5 days' }}
          </small>
        </div>
        <button
          type="button"
          class="btn btn-sm btn-outline-secondary rounded-circle close-btn"
          aria-label="Close preview"
          @click="$emit('close')"
        >
          ✕
        </button>
      </div>

      <div class="row g-3 p-3 p-md-4 align-items-start">
        <div :class="destination.map ? 'col-md-5' : 'col-12 col-md-7 mx-md-auto'">
          <video
            :key="destination.slug"
            class="preview-video"
            :src="destination.video"
            :poster="destination.poster"
            autoplay
            muted
            loop
            playsinline
            controls
          ></video>
        </div>

        <!-- Google Maps – not shown for Palestine -->
        <div v-if="destination.map" class="col-md-7">
          <MapPane :destination="destination" />
        </div>
      </div>

      <div class="px-3 px-md-4 pb-4 text-start">
        <p class="small text-muted-theme mb-2">{{ destination.text }}</p>
        <p v-if="destination.remise" class="small fw-semibold mb-3" style="color: var(--remise)">
          🏷️ {{ destination.remise.how }}
        </p>
        <div class="d-flex flex-wrap gap-2">
          <button
            type="button"
            class="btn btn-aurora btn-sm px-4"
            @click="$emit('fly', destination.slug)"
          >
            ✈️ Fly to full programme →
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm px-3" @click="$emit('book', destination.title)">
            Book now
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MapPane from '@/components/MapPane.vue'

export default {
  name: 'DestinationPreview',
  components: { MapPane },
  props: {
    destination: { type: Object, required: true },
  },
  emits: ['close', 'book', 'fly'],
  mounted() {
    this._onKey = (e) => e.key === 'Escape' && this.$emit('close')
    window.addEventListener('keydown', this._onKey)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this._onKey)
  },
}
</script>

<style scoped>
.preview-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1050;
  background: rgba(4, 8, 20, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  overflow-y: auto;
}

.preview-window {
  width: 100%;
  max-width: 920px;
  max-height: 94vh;
  overflow-y: auto;
}

.preview-video {
  width: 100%;
  max-height: 60vh;
  border-radius: 14px;
  background: #040814;
  object-fit: contain;
}

.close-btn {
  width: 34px;
  height: 34px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
