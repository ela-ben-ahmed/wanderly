<template>
  <div
    class="card-glass h-100 d-flex flex-column"
    :class="{ 'card-booked': booked, 'card-hovered': hovered }"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <div
      class="media"
      role="button"
      :title="'Watch the ' + destination.title + ' video'"
      @click="$emit('preview', destination)"
    >
      <img :src="destination.image" :alt="destination.title" @error="imageFallback" />
      <div class="media-overlay" aria-hidden="true"></div>
      <span class="play-btn" aria-hidden="true">▶</span>

      <button
        v-if="destination.map"
        type="button"
        class="pin-btn"
        title="Show on Google Maps"
        @click.stop="$emit('preview', destination)"
      >
        📍
      </button>

      <button
        type="button"
        class="fav-overlay-btn"
        :class="{ 'is-fav': favorite }"
        :aria-label="favorite ? 'Remove from favorites' : 'Add to favorites'"
        @click.stop="$emit('toggle-fav', destination.title)"
      >
        {{ favorite ? '♥' : '♡' }}
      </button>

      <span v-if="destination.remise" class="remise-badge card-remise-tag">
        -{{ destination.remise.percent }}% {{ destination.remise.label }}
      </span>

      <div class="media-meta d-flex align-items-center justify-content-between gap-2">
        <span class="glass-pill">{{ destination.flag }} {{ destination.country }}</span>
        <span class="glass-pill">{{ destination.duration || '5 days' }}</span>
      </div>
    </div>

    <div class="p-4 text-start d-flex flex-column flex-grow-1">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
        <div>
          <span class="region-label d-block mb-1">{{ destination.region || 'Curated' }}</span>
          <h4 class="card-title mb-0" role="button" @click="$emit('fly', destination.slug)">
            {{ destination.title }}
            <span v-if="booked" class="badge bg-success ms-1 align-middle booked-badge">Booked</span>
          </h4>
        </div>
      </div>

      <p class="small text-muted-theme mt-2 mb-3 card-desc">{{ destination.text }}</p>

      <div v-if="destination.remise" class="surface-glass px-3 py-2 mb-3 small">
        <strong class="remise-text">-{{ destination.remise.percent }}% Remise:</strong>
        <span class="text-muted-theme"> {{ destination.remise.how }}</span>
      </div>

      <div class="mt-auto">
        <div class="small mb-3 d-flex justify-content-between">
          <button
            type="button"
            class="btn btn-link p-0 card-link text-decoration-none"
            @click="$emit('fly', destination.slug)"
          >
            ✈️ Fly to programme →
          </button>
          <a :href="destination.link" target="_blank" rel="noopener" class="card-link-muted">Guide ↗</a>
        </div>

        <div class="d-flex align-items-center justify-content-between gap-2 pt-3 border-top">
          <div>
            <span class="d-block small text-muted-theme lh-1">
              {{ destination.remise ? 'After remise' : 'Starting at' }}
            </span>
            <div class="d-flex align-items-baseline gap-2">
              <span v-if="destination.remise" class="price-old tabular-nums">
                {{ formatCurrency(destination.originalPrice) }}
              </span>
              <strong class="fs-4 tabular-nums" :class="priceTier">{{ formattedPrice }}</strong>
            </div>
          </div>
          <button class="btn btn-aurora px-3" @click="$emit('book', destination.title)">
            {{ booked ? 'Book again' : 'Book now' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'DestinationCard',
  props: {
    destination: { type: Object, required: true },
    booked: { type: Boolean, default: false },
    favorite: { type: Boolean, default: false },
  },
  emits: ['book', 'toggle-fav', 'preview', 'fly'],
  data() {
    return { hovered: false }
  },
  methods: {
    imageFallback,
    formatCurrency(val) {
      const { symbol, rate } = this.$store.getters.currencyInfo
      return `${symbol}${(val * rate).toFixed(0)}`
    },
  },
  computed: {
    priceTier() {
      if (this.destination.price >= 1500) return 'price-high'
      if (this.destination.price >= 1000) return 'price-mid'
      return 'price-low'
    },
    formattedPrice() {
      return this.formatCurrency(this.destination.price)
    },
  },
}
</script>

<style scoped>
.media {
  position: relative;
  cursor: pointer;
  overflow: hidden;
}

.media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(4, 10, 24, 0.78) 0%, transparent 62%);
  pointer-events: none;
}

.play-btn {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(7, 19, 43, 0.58);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  padding-left: 2px;
  transition:
    transform 0.22s ease,
    background-color 0.22s ease;
}

.media:hover .play-btn {
  transform: scale(1.12);
  background: var(--primary);
}

.pin-btn,
.fav-overlay-btn {
  position: absolute;
  top: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(7, 19, 43, 0.62);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.pin-btn {
  left: 12px;
  font-size: 0.95rem;
}

.fav-overlay-btn {
  right: 12px;
  font-size: 1.05rem;
}

.pin-btn:hover,
.fav-overlay-btn:hover {
  transform: scale(1.1);
  background: var(--primary);
}

.fav-overlay-btn.is-fav {
  background: #e11d48;
  border-color: #fda4af;
  animation: heartPop 0.28s ease;
}

.card-remise-tag {
  position: absolute;
  top: 56px;
  left: 12px;
}

.media-meta {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  pointer-events: none;
}

.glass-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(7, 19, 43, 0.65);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #fff;
  font-size: 0.74rem;
  font-weight: 600;
}

.region-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--primary);
}

.card-title {
  font-family: var(--font-display);
  font-weight: 700;
  transition: color 0.2s ease;
}

.card-title:hover {
  color: var(--primary);
}

.booked-badge {
  font-size: 0.68rem;
  font-family: var(--font-sans);
}

.card-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.remise-text {
  color: var(--remise);
}

.card-link {
  color: var(--primary);
  font-weight: 700;
  font-size: inherit;
}

.card-link:hover {
  text-decoration: underline !important;
}

.card-link-muted {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
}

.card-link-muted:hover {
  color: var(--ink);
}

.price-high {
  color: var(--price-high);
}

.price-mid {
  color: var(--price-mid);
}

.price-low {
  color: var(--price-low);
}

@keyframes heartPop {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.24);
  }
  100% {
    transform: scale(1);
  }
}
</style>
