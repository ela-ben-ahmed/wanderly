<template>
  <div>
    <div class="program-summary row g-3 mb-4">
      <div class="col-md-4">
        <div class="surface-glass p-3 h-100">
          <div class="fw-bold mb-1">✈️ Flight</div>
          <div class="small fw-medium">{{ trip.flight.from }} → {{ trip.flight.to }}</div>
          <div class="small text-muted-theme tabular-nums">
            Departure {{ trip.flight.depart }} · Arrival {{ trip.flight.arrive }}
          </div>
          <div class="small text-muted-theme">{{ trip.flight.duration }}</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="surface-glass p-3 h-100">
          <div class="fw-bold mb-1">🚐 Getting to your hotel</div>
          <div class="small text-muted-theme">{{ trip.transfer }}</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="surface-glass p-3 h-100">
          <div class="fw-bold mb-1">🏨 Hotel</div>
          <div class="small fw-medium">{{ trip.hotel.name }} · {{ trip.hotel.area }}</div>
          <div class="small text-muted-theme tabular-nums">
            Check-in {{ trip.hotel.checkIn }} · Check-out {{ trip.hotel.checkOut }}
          </div>
        </div>
      </div>
    </div>

    <!-- Interactive Day Tabs -->
    <div class="d-flex flex-wrap gap-1 mb-4">
      <button
        type="button"
        class="btn btn-sm rounded-pill px-3"
        :class="activeDay === 'all' ? 'btn-aurora' : 'btn-outline-secondary'"
        @click="activeDay = 'all'"
      >
        All days ({{ trip.program.length }})
      </button>
      <button
        v-for="d in trip.program"
        :key="d.day"
        type="button"
        class="btn btn-sm rounded-pill px-3"
        :class="activeDay === d.day ? 'btn-aurora' : 'btn-outline-secondary'"
        @click="activeDay = d.day"
      >
        Day {{ d.day }}
      </button>
    </div>

    <div class="timeline">
      <div v-for="d in visibleDays" :key="d.day" class="timeline-day surface-glass p-3 p-md-4 mb-3">
        <h5 class="mb-3 d-flex align-items-center gap-2">
          <span class="badge rounded-pill day-badge">Day {{ d.day }}</span>
          <span>{{ d.title }}</span>
        </h5>
        <ul class="list-unstyled mb-0 ps-2 border-start">
          <li v-for="(it, i) in d.items" :key="i" class="d-flex gap-3 py-1 ps-3">
            <span class="time fw-bold tabular-nums">{{ it.time }}</span>
            <span>{{ icons[it.type] }} {{ it.text }}</span>
          </li>
        </ul>
      </div>
    </div>

    <p class="small fst-italic text-muted-theme mb-0 mt-3">
      Indicative programme: final flight and transfer times are confirmed when you book.
      <span v-if="trip.note">{{ trip.note }}</span>
    </p>
  </div>
</template>

<script>
export default {
  name: 'TripProgram',
  props: {
    trip: { type: Object, required: true },
  },
  data() {
    return {
      activeDay: 'all',
      icons: { flight: '✈️', transfer: '🚐', hotel: '🏨', visit: '📍', food: '🍽️' },
    }
  },
  computed: {
    visibleDays() {
      if (this.activeDay === 'all') return this.trip.program
      return this.trip.program.filter((d) => d.day === this.activeDay)
    },
  },
  watch: {
    'trip.slug'() {
      this.activeDay = 'all'
    },
  },
}
</script>

<style scoped>
.day-badge {
  background: linear-gradient(135deg, var(--primary), var(--primary-2));
  color: #fff;
  font-size: 0.76rem;
  font-weight: 700;
}
.time {
  min-width: 4.5rem;
  white-space: nowrap;
  color: var(--primary);
}
</style>
