<template>
  <div class="container py-5" style="max-width: 860px">
    <div class="text-center mb-4">
      <span class="eyebrow-pill mb-2">Traveler Dashboard</span>
      <h1 class="display-5 mb-1">My Bookings</h1>
      <p class="small text-muted-theme mb-0">Manage your upcoming departures or update traveler details</p>
    </div>

    <div v-if="!bookings.length" class="card-glass card-static p-5 text-center">
      <p class="mb-3 text-muted-theme">You have no bookings yet.</p>
      <router-link to="/destinations" class="btn btn-aurora px-4">Find a trip →</router-link>
    </div>

    <div v-else>
      <div class="d-flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          class="btn btn-sm rounded-pill px-3"
          :class="filter === 'all' ? 'btn-aurora' : 'btn-outline-secondary'"
          @click="filter = 'all'"
        >
          All ({{ bookings.length }})
        </button>
        <button
          type="button"
          class="btn btn-sm rounded-pill px-3"
          :class="filter === 'upcoming' ? 'btn-aurora' : 'btn-outline-secondary'"
          @click="filter = 'upcoming'"
        >
          Upcoming
        </button>
        <button
          type="button"
          class="btn btn-sm rounded-pill px-3"
          :class="filter === 'past' ? 'btn-aurora' : 'btn-outline-secondary'"
          @click="filter = 'past'"
        >
          Past
        </button>
      </div>

      <div
        v-for="b in filteredBookings"
        :key="b.id"
        class="card-glass ticket-card p-3 p-md-4 mb-3 text-start"
        :class="[
          b.date >= today ? 'ticket-upcoming' : 'ticket-past',
          { 'card-static': editingId === b.id },
        ]"
      >
        <div v-if="editingId === b.id">
          <div class="row g-2 mb-2">
            <div class="col-sm-6">
              <label class="form-label small mb-1 fw-semibold">Date</label>
              <input v-model="editForm.date" type="date" class="form-control form-control-sm" />
            </div>
            <div class="col-sm-6">
              <label class="form-label small mb-1 fw-semibold">Travelers</label>
              <input
                v-model.number="editForm.travelers"
                type="number"
                min="1"
                max="10"
                class="form-control form-control-sm"
              />
            </div>
          </div>
          <input
            v-model="editForm.notes"
            type="text"
            class="form-control form-control-sm mb-3"
            placeholder="Special requests"
          />
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-sm btn-aurora px-3" @click="saveEdit">Save</button>
            <button type="button" class="btn btn-sm btn-outline-secondary" @click="editingId = null">
              Cancel
            </button>
          </div>
        </div>

        <div v-else class="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
              <h5 class="mb-0">{{ b.trip }}</h5>
              <span
                class="badge rounded-pill status-pill"
                :class="b.date >= today ? 'status-upcoming' : 'status-past'"
              >
                {{ b.date >= today ? 'Upcoming' : 'Past' }}
              </span>
              <small v-if="b.refCode" class="text-muted-theme tabular-nums">{{ b.refCode }}</small>
            </div>
            <small class="text-muted-theme tabular-nums">
              {{ b.date }} · {{ b.travelers }} traveler(s) · {{ b.name }}
              <span v-if="b.totalUsd">· ${{ b.totalUsd }}</span>
            </small>
          </div>

          <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-secondary btn-sm" @click="startEdit(b)">
              Edit
            </button>
            <template v-if="confirmingId === b.id">
              <button type="button" class="btn btn-danger btn-sm" @click="confirmRemove(b.id)">
                Confirm cancel
              </button>
              <button type="button" class="btn btn-outline-dark btn-sm" @click="confirmingId = null">
                Keep
              </button>
            </template>
            <button
              v-else
              type="button"
              class="btn btn-outline-danger btn-sm"
              @click="confirmingId = b.id"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyBookings',
  data() {
    return {
      filter: 'all',
      editingId: null,
      editForm: { id: null, date: '', travelers: 1, notes: '' },
      confirmingId: null,
      today: new Date().toISOString().slice(0, 10),
    }
  },
  computed: {
    bookings() {
      return this.$store.state.bookings
    },
    filteredBookings() {
      if (this.filter === 'upcoming') return this.bookings.filter((b) => b.date >= this.today)
      if (this.filter === 'past') return this.bookings.filter((b) => b.date < this.today)
      return this.bookings
    },
  },
  methods: {
    startEdit(booking) {
      this.editingId = booking.id
      this.confirmingId = null
      this.editForm = {
        id: booking.id,
        date: booking.date,
        travelers: booking.travelers,
        notes: booking.notes || '',
      }
    },
    saveEdit() {
      if (!this.editForm.date || this.editForm.travelers < 1 || this.editForm.travelers > 10) return
      this.$store.commit('updateBooking', { ...this.editForm })
      this.editingId = null
    },
    confirmRemove(id) {
      this.$store.commit('removeBooking', id)
      this.confirmingId = null
    },
  },
}
</script>

<style scoped>
.ticket-card {
  border-left-width: 5px;
}
.ticket-upcoming {
  border-left-color: var(--primary);
}
.ticket-past {
  border-left-color: var(--text-muted);
}
.status-pill {
  font-size: 0.72rem;
  font-weight: 700;
}
.status-upcoming {
  background: var(--primary-soft);
  color: var(--primary);
}
.status-past {
  background: var(--bg-subtle);
  color: var(--text-muted);
}
</style>
