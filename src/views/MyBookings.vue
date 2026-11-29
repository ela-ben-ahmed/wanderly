<script>
export default {
  name: 'MyBookings',
  computed: {
    bookings() {
      return this.$store.state.bookings
    },
  },
  methods: {
    remove(id) {
      if (confirm('Cancel this booking?')) this.$store.commit('removeBooking', id)
    },
  },
}
</script>

<template>
  <div class="container py-5" style="max-width: 800px">
    <h1 class="text-center mb-4">My Bookings</h1>

    <div v-if="!bookings.length" class="text-center">
      <p>You have no bookings yet.</p>
      <router-link to="/destinations" class="btn btn-brown">Find a trip</router-link>
    </div>

    <div v-else>
      <div
        v-for="b in bookings"
        :key="b.id"
        class="card-beige p-3 mb-3 text-start d-flex justify-content-between align-items-center"
      >
        <div>
          <h5 class="mb-1">{{ b.trip }}</h5>
          <small>{{ b.date }} · {{ b.travelers }} traveler(s) · {{ b.name }}</small>
        </div>
        <button class="btn btn-outline-danger btn-sm" @click="remove(b.id)">Cancel</button>
      </div>
    </div>
  </div>
</template>
