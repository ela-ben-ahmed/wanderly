<script>
import destinations from '@/data/destinations'

export default {
  name: 'BookingForm',
  props: {
    initialTrip: {
      type: String,
      default: '',
    },
  },
  emits: ['booked'],
  data() {
    return {
      destinations,
      today: new Date().toISOString().slice(0, 10),
      form: this.emptyForm(),
      submitted: false,
    }
  },
  computed: {
    // Every rule returns an error message, or '' when the field is valid
    errors() {
      const f = this.form
      return {
        name: f.name.length >= 3 ? '' : 'Please enter your full name (3 characters minimum).',
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) ? '' : 'Please enter a valid email.',
        phone: /^[0-9+ ]{8,15}$/.test(f.phone) ? '' : 'Phone must contain 8 to 15 digits.',
        trip: f.trip ? '' : 'Please choose a destination.',
        date: !f.date
          ? 'Please choose a date.'
          : f.date < this.today
            ? 'The date cannot be in the past.'
            : '',
        travelers:
          f.travelers >= 1 && f.travelers <= 10 ? '' : 'Travelers must be between 1 and 10.',
      }
    },
    isValid() {
      return Object.values(this.errors).every((message) => message === '')
    },
  },
  methods: {
    emptyForm() {
      return {
        name: '',
        email: '',
        phone: '',
        trip: this.initialTrip,
        date: '',
        travelers: 1,
        notes: '',
      }
    },
    send() {
      this.submitted = true
      if (!this.isValid) return
      this.$emit('booked', { ...this.form })
      this.form = this.emptyForm()
      this.submitted = false
    },
  },
}
</script>

<template>
  <div class="card-beige p-4 text-start">
    <h2 class="mb-4">Book your trip</h2>
    <form novalidate @submit.prevent="send">
      <div class="mb-3">
        <label class="form-label fw-bold" for="name">Full name</label>
        <input
          id="name"
          v-model.trim="form.name"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': submitted && errors.name }"
        />
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>
      <div class="mb-3">
        <label class="form-label fw-bold" for="email">Email</label>
        <input
          id="email"
          v-model.trim="form.email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': submitted && errors.email }"
        />
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>
      <div class="mb-3">
        <label class="form-label fw-bold" for="phone">Phone</label>
        <input
          id="phone"
          v-model.trim="form.phone"
          type="tel"
          class="form-control"
          :class="{ 'is-invalid': submitted && errors.phone }"
        />
        <div class="invalid-feedback">{{ errors.phone }}</div>
      </div>
      <div class="mb-3">
        <label class="form-label fw-bold" for="trip">Destination</label>
        <select
          id="trip"
          v-model="form.trip"
          class="form-select"
          :class="{ 'is-invalid': submitted && errors.trip }"
        >
          <option disabled value="">-- Choose a destination --</option>
          <option v-for="d in destinations" :key="d.title">
            {{ d.title }}
          </option>
        </select>
        <div class="invalid-feedback">{{ errors.trip }}</div>
      </div>
      <div class="row">
        <div class="col-6 mb-3">
          <label class="form-label fw-bold" for="date">Date</label>
          <input
            id="date"
            v-model="form.date"
            type="date"
            :min="today"
            class="form-control"
            :class="{ 'is-invalid': submitted && errors.date }"
          />
          <div class="invalid-feedback">{{ errors.date }}</div>
        </div>
        <div class="col-6 mb-3">
          <label class="form-label fw-bold" for="travelers">Travelers</label>
          <input
            id="travelers"
            v-model.number="form.travelers"
            type="number"
            min="1"
            max="10"
            class="form-control"
            :class="{ 'is-invalid': submitted && errors.travelers }"
          />
          <div class="invalid-feedback">{{ errors.travelers }}</div>
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label fw-bold" for="notes">Special requests</label>
        <textarea id="notes" v-model="form.notes" rows="3" class="form-control"></textarea>
      </div>
      <p v-if="submitted && !isValid" class="text-danger small">
        Please fix the highlighted fields.
      </p>
      <button type="submit" class="btn btn-brown w-100 btn-lg">Confirm booking</button>
    </form>
  </div>
</template>
