<template>
  <section class="hero text-white d-flex align-items-center">
    <div class="container">
      <h1 class="display-4 fw-bold">{{ titre }}</h1>
      <p class="lead mb-4">{{ sousTitre }}</p>
      <router-link to="/destinations" class="btn btn-brown btn-lg"
        >Explore destinations</router-link
      >
    </div>
  </section>

  <div class="container py-5">
    <h2 class="text-center mb-4">Popular right now</h2>
    <div class="row g-4">
      <div v-for="d in popular" :key="d.title" class="col-12 col-md-4">
        <div class="card-beige h-100" role="button" @click="$router.push('/destinations')">
          <img :src="d.image" :alt="d.title" @error="imageFallback" />
          <div class="p-3 text-start">
            <h5 class="mb-0">{{ d.title }}</h5>
            <small>{{ d.country }} · from ${{ d.price }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>

  <section class="testi py-5">
    <div class="container">
      <h2 class="text-center mb-4">What our travelers say</h2>
      <div class="row g-4">
        <div v-for="t in testimonials" :key="t.name" class="col-12 col-md-4">
          <div class="card-beige h-100 p-4 text-start">
            <div class="mb-2">{{ '★'.repeat(t.stars) }}{{ '☆'.repeat(5 - t.stars) }}</div>
            <p class="fst-italic">“{{ t.text }}”</p>
            <strong>{{ t.name }}</strong> <small>· {{ t.trip }}</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import destinations from '@/data/destinations'
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'HomeView',
  methods: { imageFallback },
  data() {
    return {
      titre: 'Discover the world, one trip at a time',
      sousTitre: 'Handpicked destinations, simple booking, unforgettable memories.',
      popular: destinations.slice(0, 3),
      testimonials: [
        {
          name: 'Sara',
          trip: 'Santorini',
          stars: 5,
          text: 'Everything was perfectly organized. The sunsets were unreal!',
        },
        {
          name: 'Omar',
          trip: 'Swiss Alps',
          stars: 5,
          text: 'Easy booking and a wonderful hotel. I will travel with them again.',
        },
        {
          name: 'Lina',
          trip: 'Bali',
          stars: 4,
          text: 'Great value and friendly guides. A trip I will never forget.',
        },
      ],
    }
  },
}
</script>

<style scoped>
.testi {
  background: #ede1cd;
}
.hero {
  min-height: 70vh;
  background:
    linear-gradient(rgba(70, 50, 30, 0.55), rgba(70, 50, 30, 0.55)),
    url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80')
      center/cover #8b6b4a;
}
</style>
