<template>
  <div class="card-glass card-static mt-4 text-start">
    <div class="ticket-head p-4 text-white d-flex justify-content-between align-items-center flex-wrap gap-2">
      <div>
        <div class="small text-uppercase opacity-75 fw-semibold">Confirmed Itinerary</div>
        <h4 class="mb-0 mt-1">✅ Booking received!</h4>
      </div>
      <span class="badge rounded-pill ref-badge tabular-nums px-3 py-2">Ref: {{ bookingRef }}</span>
    </div>

    <div class="p-4">
      <p class="text-muted-theme mb-3">
        Thank you <strong>{{ data.name }}</strong>, we will email you at {{ data.email }} shortly.
      </p>

      <div class="surface-glass p-3 small row g-2">
        <div class="col-sm-6"><strong>Destination:</strong> {{ data.trip }}</div>
        <div class="col-sm-6">
          <strong>Date:</strong> <span class="tabular-nums">{{ data.date }}</span>
        </div>
        <div class="col-sm-6">
          <strong>Travelers:</strong> <span class="tabular-nums">{{ data.travelers }}</span>
        </div>
        <div class="col-sm-6"><strong>Phone:</strong> {{ data.phone }}</div>
        <div v-if="data.totalUsd" class="col-sm-6">
          <strong>Total (USD):</strong> <span class="tabular-nums">${{ data.totalUsd }}</span>
        </div>
        <div v-if="data.notes" class="col-12"><strong>Requests:</strong> {{ data.notes }}</div>
      </div>

      <div class="d-flex gap-2 mt-3">
        <button type="button" class="btn btn-sm btn-outline-dark" @click="printSummary">
          Print summary
        </button>
        <button type="button" class="btn btn-sm btn-outline-secondary" @click="copySummary">
          {{ copied ? 'Copied!' : 'Copy details' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: { type: Object, required: true },
  },
  data() {
    return {
      fallbackRef: `WND-${Math.floor(100000 + Math.random() * 900000)}`,
      copied: false,
    }
  },
  computed: {
    bookingRef() {
      return this.data.refCode || this.fallbackRef
    },
  },
  methods: {
    printSummary() {
      window.print()
    },
    async copySummary() {
      const text = `Wanderly Booking (${this.bookingRef}) - ${this.data.trip} on ${this.data.date} for ${this.data.travelers} traveler(s)`
      try {
        await navigator.clipboard.writeText(text)
        this.copied = true
        setTimeout(() => {
          this.copied = false
        }, 2000)
      } catch (e) {
        /* ignore */
      }
    },
  },
}
</script>

<style scoped>
.ticket-head {
  background: linear-gradient(135deg, var(--navy) 0%, #0284c7 100%);
}
.ref-badge {
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-weight: 700;
}
</style>
