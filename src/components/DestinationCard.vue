<script>
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'DestinationCard',
  props: {
    destination: {
      type: Object,
      required: true,
    },
    booked: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['book'],
  data() {
    return { hovered: false }
  },
  methods: { imageFallback },
  computed: {
    // Class Binding: the price tier decides the CSS class
    priceTier() {
      if (this.destination.price >= 1500) return 'price-high'
      if (this.destination.price >= 1000) return 'price-mid'
      return 'price-low'
    },
    // Style Binding: the tier color is applied inline
    priceStyle() {
      const colors = { 'price-high': '#a0522d', 'price-mid': '#8b6b4a', 'price-low': '#5c8a4a' }
      return { color: colors[this.priceTier] }
    },
  },
}
</script>

<template>
  <div
    class="card-beige h-100 d-flex flex-column"
    :class="{ 'card-booked': booked, 'card-hovered': hovered }"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <img :src="destination.image" :alt="destination.title" @error="imageFallback" />
    <div class="p-3 text-start d-flex flex-column flex-grow-1">
      <h5 class="mb-0">
        {{ destination.title }}
        <span v-if="booked" class="badge bg-success ms-1">Booked</span>
      </h5>
      <small class="mb-2">{{ destination.country }}</small>
      <p class="small">{{ destination.text }}</p>
      <a :href="destination.link" target="_blank" rel="noopener" class="small mb-2">Learn more</a>
      <strong class="mb-2" :class="priceTier" :style="priceStyle">${{ destination.price }}</strong>
      <button class="btn btn-brown mt-auto" @click="$emit('book', destination.title)">
        {{ booked ? 'Book again' : 'Book now' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.card-booked {
  border: 2px solid #5c8a4a;
}
.card-hovered {
  border-color: #8b6b4a;
}
.price-high {
  font-size: 1.15rem;
}
</style>
