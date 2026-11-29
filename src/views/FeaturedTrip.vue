<template>
  <div class="container py-5">
    <div class="card-beige">
      <img :src="image" :alt="titre" class="hero-img" @error="imageFallback" />
      <div class="p-4 text-start">
        <h1>{{ titre }}</h1>
        <p class="lead">{{ description }}</p>

        <h4 class="mt-4">Overview</h4>
        <table class="table table-borderless">
          <tbody>
            <tr v-for="(value, label) in overview" :key="label">
              <th style="width: 35%">{{ label }}</th>
              <td>{{ value }}</td>
            </tr>
          </tbody>
        </table>

        <h4 class="mt-4">What is included</h4>
        <ul>
          <li v-for="item in included" :key="item">{{ item }}</li>
        </ul>

        <p class="fs-4 mt-4">
          Total: <strong>${{ total }}</strong>
          <small>for {{ travelers }} traveler(s)</small>
        </p>
        <div class="d-flex align-items-center gap-2 mb-3">
          <label class="mb-0">Travelers:</label>
          <input
            v-model.number="travelers"
            type="number"
            min="1"
            max="10"
            class="form-control"
            style="width: 90px"
          />
        </div>
        <router-link
          :to="{ path: '/booking', query: { trip: 'Santorini' } }"
          class="btn btn-brown btn-lg"
          >Book this trip</router-link
        >
      </div>
    </div>
  </div>
</template>

<script>
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'FeaturedTrip',
  methods: { imageFallback },
  data() {
    return {
      titre: 'Santorini Escape – 7 days',
      image:
        'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80',
      description: 'Our best-seller: a week of sea, sunsets and Greek hospitality.',
      pricePerPerson: 1200,
      travelers: 2,
      overview: {
        Country: 'Greece',
        Duration: '7 days / 6 nights',
        Season: 'May – October',
        Level: 'Easy & relaxing',
      },
      included: [
        'Return flights',
        'Sea-view hotel',
        'Daily breakfast',
        'Sunset boat tour',
        'Airport transfers',
      ],
    }
  },
  computed: {
    // le prix total se recalcule automatiquement
    total() {
      return this.pricePerPerson * this.travelers
    },
  },
}
</script>

<style scoped>
.hero-img {
  height: 340px !important;
}
</style>
