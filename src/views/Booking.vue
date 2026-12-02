<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-11 col-xl-10">
        <div class="text-center mb-4">
          <span class="eyebrow-pill mb-2">Reservation</span>
          <h1 class="display-5 mb-1">Complete Your Booking</h1>
          <p class="small text-muted-theme mb-0">
            Instant booking confirmation with automatic remise savings and multi-currency pricing.
          </p>
        </div>

        <BookingForm :initialTrip="$route.query.trip || ''" @booked="onBooked" />
        <BookingConfirmation v-if="submitted" :data="submitted" />
        <div v-if="submitted" class="text-center mt-3">
          <router-link to="/my-bookings" class="btn btn-aurora px-4">
            View my bookings →
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BookingForm from '@/components/BookingForm.vue'
import BookingConfirmation from '@/components/BookingConfirmation.vue'

export default {
  name: 'BookingView',
  components: { BookingForm, BookingConfirmation },
  data() {
    return { submitted: null }
  },
  methods: {
    onBooked(data) {
      this.$store.commit('addBooking', data) // حفظ في Vuex
      this.submitted = data
    },
  },
}
</script>
