<script>
import destinations from '@/data/destinations'
import DestinationCard from '@/components/DestinationCard.vue'

export default {
  name: 'DestinationsView',
  components: { DestinationCard },
  data() {
    return { destinations, search: '', sort: '' }
  },
  computed: {
    filtered() {
      const s = this.search.trim().toLowerCase()
      const list = this.destinations.filter((d) => (d.title + d.country).toLowerCase().includes(s))
      if (this.sort === 'asc') return [...list].sort((a, b) => a.price - b.price)
      if (this.sort === 'desc') return [...list].sort((a, b) => b.price - a.price)
      return list
    },
  },
  methods: {
    isBooked(title) {
      return this.$store.state.bookings.some((b) => b.trip === title)
    },
    goBook(title) {
      this.$router.push({ path: '/booking', query: { trip: title } })
    },
  },
}
</script>

<template>
  <div class="container py-5">
    <h1 class="mb-4 text-center">Destinations</h1>

    <div class="row g-2 mb-3">
      <div class="col-md-8">
        <input
          v-model="search"
          @keyup.esc="search = ''"
          @keyup.enter="$event.target.blur()"
          type="search"
          class="form-control form-control-lg"
          placeholder="🔍 Search a city or country..."
        />
      </div>
      <div class="col-md-4">
        <select v-model="sort" class="form-select form-select-lg">
          <option value="">Sort by...</option>
          <option value="asc">Price: low to high</option>
          <option value="desc">Price: high to low</option>
        </select>
      </div>
    </div>
    <p>{{ filtered.length }} destination(s)</p>

    <div class="row g-4">
      <div v-for="d in filtered" :key="d.title" class="col-12 col-sm-6 col-lg-3">
        <DestinationCard :destination="d" :booked="isBooked(d.title)" @book="goBook" />
      </div>
    </div>
    <p v-if="!filtered.length" class="text-center mt-5">No destination matches your search.</p>
  </div>
</template>
