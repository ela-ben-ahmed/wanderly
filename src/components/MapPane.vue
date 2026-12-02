<template>
  <div class="map-pane">
    <div class="map-frame">
      <iframe
        :key="query"
        :src="embedUrl"
        :title="'Google Maps – ' + query"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      ></iframe>
    </div>

    <div class="d-flex flex-wrap gap-1 mt-2">
      <button
        type="button"
        class="btn btn-sm"
        :class="query === destination.map.query ? 'btn-aurora' : 'btn-outline-secondary'"
        @click="query = destination.map.query"
      >
        📍 {{ destination.title }}
      </button>
      <button
        v-for="h in destination.hotels"
        :key="h.name"
        type="button"
        class="btn btn-sm"
        :class="query === h.query ? 'btn-aurora' : 'btn-outline-secondary'"
        @click="query = h.query"
      >
        🏨 {{ h.name }}
      </button>
    </div>

    <a :href="openUrl" target="_blank" rel="noopener" class="small d-inline-block mt-2 map-link">
      Open in Google Maps ↗
    </a>
  </div>
</template>

<script>
import { mapEmbedUrl, mapOpenUrl } from '@/data/destinations'

export default {
  name: 'MapPane',
  props: {
    destination: { type: Object, required: true },
  },
  data() {
    return { query: this.destination.map.query }
  },
  computed: {
    embedUrl() {
      return mapEmbedUrl(this.query)
    },
    openUrl() {
      return mapOpenUrl(this.query)
    },
  },
  watch: {
    'destination.slug'() {
      this.query = this.destination.map.query
    },
  },
}
</script>

<style scoped>
.map-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-subtle);
}
.map-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.map-link {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
}
.map-link:hover {
  text-decoration: underline;
}
</style>
