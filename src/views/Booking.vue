<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-6">
        <BookingForm :initialTrip="$route.query.trip || ''" @booked="onBooked" />
        <BookingConfirmation v-if="submitted" :data="submitted" />
        <router-link v-if="submitted" to="/my-bookings" class="btn btn-outline-dark mt-3"
          >View my bookings</router-link
        >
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
