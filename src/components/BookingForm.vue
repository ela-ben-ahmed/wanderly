<template>
  <form novalidate @submit.prevent="send">
    <div class="row g-4 align-items-start">
      <!-- Left: Sectioned Glass Form -->
      <div class="col-lg-7">
        <div class="card-glass card-static p-4 p-md-5 text-start">
          <h4 class="mb-1">1. Traveler details</h4>
          <p class="small text-muted-theme mb-3">Used for your itinerary and confirmation email.</p>

          <div class="mb-3">
            <label class="form-label small fw-bold" for="name">Full name</label>
            <input
              id="name"
              v-model.trim="form.name"
              type="text"
              class="form-control"
              placeholder="e.g. Amira Ben Ali"
              :class="{ 'is-invalid': submitted && errors.name }"
            />
            <div class="invalid-feedback">{{ errors.name }}</div>
          </div>

          <div class="row g-3 mb-4">
            <div class="col-md-6">
              <label class="form-label small fw-bold" for="email">Email</label>
              <input
                id="email"
                v-model.trim="form.email"
                type="email"
                class="form-control"
                placeholder="you@example.com"
                :class="{ 'is-invalid': submitted && errors.email }"
              />
              <div class="invalid-feedback">{{ errors.email }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-bold" for="phone">Phone</label>
              <input
                id="phone"
                v-model.trim="form.phone"
                type="tel"
                class="form-control"
                placeholder="+216 55 123 456"
                :class="{ 'is-invalid': submitted && errors.phone }"
              />
              <div class="invalid-feedback">{{ errors.phone }}</div>
            </div>
          </div>

          <hr class="my-4" />

          <h4 class="mb-1">2. Destination &amp; schedule</h4>
          <p class="small text-muted-theme mb-3">Select your trip, departure date, and group size.</p>

          <div class="mb-3">
            <label class="form-label small fw-bold" for="trip">Destination</label>
            <select
              id="trip"
              v-model="form.trip"
              class="form-select"
              :class="{ 'is-invalid': submitted && errors.trip }"
            >
              <option disabled value="">-- Choose a destination --</option>
              <option v-for="d in destinations" :key="d.title" :value="d.title">
                {{ d.flag }} {{ d.title }} (${{ d.price }}){{ d.remise ? ' — -' + d.remise.percent + '% Remise' : '' }}
              </option>
            </select>
            <div class="invalid-feedback">{{ errors.trip }}</div>
          </div>

          <div class="row g-3 mb-4">
            <div class="col-sm-6">
              <label class="form-label small fw-bold" for="date">Date</label>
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
            <div class="col-sm-6">
              <label class="form-label small fw-bold" for="travelers">Travelers</label>
              <input
                id="travelers"
                v-model.number="form.travelers"
                type="number"
                min="1"
                max="10"
                class="form-control tabular-nums"
                :class="{ 'is-invalid': submitted && errors.travelers }"
              />
              <div class="invalid-feedback">{{ errors.travelers }}</div>
            </div>
          </div>

          <hr class="my-4" />

          <h4 class="mb-3">3. Trip upgrades &amp; notes</h4>
          <div class="d-grid gap-2 mb-3">
            <label class="surface-glass p-3 d-flex align-items-center gap-2 mb-0" for="insurance" role="button">
              <input id="insurance" v-model="form.insurance" type="checkbox" class="form-check-input mt-0" />
              <span class="small fw-medium">Travel insurance (+$50 / traveler)</span>
            </label>
            <label class="surface-glass p-3 d-flex align-items-center gap-2 mb-0" for="pickup" role="button">
              <input id="pickup" v-model="form.pickup" type="checkbox" class="form-check-input mt-0" />
              <span class="small fw-medium">Private airport pickup (+$40)</span>
            </label>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold" for="notes">Special requests</label>
            <textarea
              id="notes"
              v-model="form.notes"
              rows="3"
              class="form-control"
              placeholder="Dietary preferences, room requests, celebrations…"
            ></textarea>
          </div>

          <p v-if="submitted && !isValid" class="text-danger small mb-0">
            Please fix the highlighted fields.
          </p>
        </div>
      </div>

      <!-- Right: Sticky Live Checkout Summary -->
      <div class="col-lg-5">
        <div class="card-glass card-static sticky-checkout text-start">
          <div v-if="selectedDest" class="summary-cover position-relative">
            <img :src="selectedDest.image" :alt="selectedDest.title" @error="imageFallback" />
            <div class="summary-overlay"></div>
            <span v-if="selectedDest.remise" class="remise-badge summary-remise-tag">
              -{{ selectedDest.remise.percent }}% {{ selectedDest.remise.label }}
            </span>
            <div class="summary-cover-text text-white">
              <div class="small opacity-75">{{ selectedDest.flag }} {{ selectedDest.country }}</div>
              <h4 class="mb-0">{{ selectedDest.title }}</h4>
            </div>
          </div>
          <div v-else class="summary-head-empty p-4 text-white">
            <div class="small text-uppercase opacity-75 fw-semibold">Booking Summary</div>
            <h4 class="mb-0 mt-1">Select a destination</h4>
          </div>

          <div class="p-4">
            <div v-if="selectedDest && selectedDest.remise" class="surface-glass p-3 mb-3 small">
              <strong style="color: var(--remise)">
                🏷️ Remise applied (-{{ selectedDest.remise.percent }}%)
              </strong>
              <div class="text-muted-theme mt-1">{{ selectedDest.remise.how }}</div>
            </div>

            <div class="d-grid gap-2 small mb-3">
              <div class="d-flex justify-content-between">
                <span class="text-muted-theme">Base package ({{ form.travelers || 1 }} traveler)</span>
                <strong class="tabular-nums">{{ formatCurrency(baseTotalUsd) }}</strong>
              </div>
              <div v-if="totalSavingsUsd" class="d-flex justify-content-between text-success">
                <span>Remise savings</span>
                <strong class="tabular-nums">-{{ formatCurrency(totalSavingsUsd) }}</strong>
              </div>
              <div v-if="form.insurance" class="d-flex justify-content-between">
                <span class="text-muted-theme">Travel insurance</span>
                <strong class="tabular-nums">{{ formatCurrency(insuranceUsd) }}</strong>
              </div>
              <div v-if="form.pickup" class="d-flex justify-content-between">
                <span class="text-muted-theme">Private airport pickup</span>
                <strong class="tabular-nums">{{ formatCurrency(40) }}</strong>
              </div>
            </div>

            <div class="surface-glass p-3 mb-4 d-flex justify-content-between align-items-center">
              <span class="fw-semibold">Estimated total</span>
              <strong class="fs-4 tabular-nums total-accent">{{ formattedEstimate }}</strong>
            </div>

            <button type="submit" class="btn btn-aurora w-100 btn-lg">Confirm booking →</button>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import destinations from '@/data/destinations'
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'BookingForm',
  props: {
    initialTrip: { type: String, default: '' },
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
    selectedDest() {
      return destinations.find((d) => d.title === this.form.trip) || null
    },
    errors() {
      const f = this.form
      return {
        name: f.name.length >= 3 ? '' : 'Please enter your full name (3 characters minimum).',
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) ? '' : 'Please enter a valid email.',
        phone: /^[0-9+\s-]{8,15}$/.test(f.phone)
          ? ''
          : 'Phone must contain 8 to 15 characters.',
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
      return Object.values(this.errors).every((msg) => msg === '')
    },
    baseTotalUsd() {
      const count = this.form.travelers || 1
      return this.selectedDest ? this.selectedDest.price * count : 0
    },
    totalSavingsUsd() {
      const count = this.form.travelers || 1
      return this.selectedDest && this.selectedDest.savings ? this.selectedDest.savings * count : 0
    },
    insuranceUsd() {
      return this.form.insurance ? 50 * (this.form.travelers || 1) : 0
    },
    estimatedTotalUsd() {
      const pick = this.form.pickup ? 40 : 0
      return this.baseTotalUsd + this.insuranceUsd + pick
    },
    formattedEstimate() {
      return this.formatCurrency(this.estimatedTotalUsd)
    },
  },
  methods: {
    imageFallback,
    formatCurrency(usd) {
      const { symbol, rate } = this.$store.getters.currencyInfo
      return `${symbol}${(usd * rate).toFixed(0)}`
    },
    emptyForm() {
      return {
        name: '',
        email: '',
        phone: '',
        trip: this.initialTrip,
        date: '',
        travelers: 1,
        insurance: false,
        pickup: false,
        notes: '',
      }
    },
    send() {
      this.submitted = true
      if (!this.isValid) return
      this.$emit('booked', { ...this.form, totalUsd: this.estimatedTotalUsd })
      this.form = this.emptyForm()
      this.submitted = false
    },
  },
}
</script>

<style scoped>
.sticky-checkout {
  position: sticky;
  top: 86px;
}

.summary-cover {
  height: 175px;
  overflow: hidden;
}

.summary-cover img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}

.summary-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(4, 8, 20, 0.88), transparent 65%);
}

.summary-remise-tag {
  position: absolute;
  top: 12px;
  left: 12px;
}

.summary-cover-text {
  position: absolute;
  left: 20px;
  bottom: 16px;
}

.summary-head-empty {
  background: linear-gradient(135deg, var(--navy) 0%, #0369a1 100%);
}

.total-accent {
  color: var(--primary);
}
</style>
