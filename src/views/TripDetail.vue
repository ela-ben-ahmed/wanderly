<template>
  <div class="trip-detail-page">
    <div v-if="trip">
      <!-- Editorial Glass Header + Video -->
      <section class="trip-banner py-4 py-md-5 text-white">
        <div class="container">
          <div class="row g-4 align-items-center">
            <div class="col-lg-5 text-start">
              <div class="d-flex flex-wrap gap-2 mb-3">
                <span class="banner-pill">{{ trip.region }}</span>
                <span class="banner-pill">{{ trip.duration }} / {{ trip.nights }} nights</span>
                <span v-if="trip.remise" class="remise-badge">
                  -{{ trip.remise.percent }}% {{ trip.remise.label }}
                </span>
              </div>
              <h1 class="display-5 fw-bold mb-2">{{ trip.flag }} {{ trip.title }}</h1>
              <p class="mb-3 banner-text">{{ trip.text }}</p>
              <div class="small banner-meta">
                <span>✈️ From Tunis–Carthage (TUN)</span> ·
                <span>🏨 {{ trip.hotel.name }}</span>
              </div>
            </div>
            <div class="col-lg-7">
              <div class="hero-video-wrap">
                <video
                  :key="trip.slug"
                  class="hero-video"
                  :src="trip.video"
                  :poster="trip.poster"
                  autoplay
                  muted
                  loop
                  playsinline
                  controls
                ></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2-Column Editorial Split Layout -->
      <section class="container py-5">
        <div class="row g-4 align-items-start">
          <!-- Left: Overview, Programme, Stay & Reviews -->
          <div class="col-lg-8 text-start">
            <div v-if="trip.remise" class="card-glass card-static remise-callout p-4 mb-4">
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span class="remise-badge">-{{ trip.remise.percent }}% {{ trip.remise.label }}</span>
                <strong class="tabular-nums text-success">
                  Save {{ formatCurrency(trip.savings) }} / traveler
                </strong>
              </div>
              <p class="small mb-0 text-muted-theme">{{ trip.remise.how }}</p>
            </div>

            <div class="card-glass card-static p-4 mb-4">
              <span class="eyebrow-pill mb-2">Trip Overview</span>
              <h3 class="mb-3">At a glance</h3>
              <div class="row g-3">
                <div v-for="(value, label) in overview" :key="label" class="col-sm-6">
                  <div class="surface-glass p-3 h-100">
                    <div class="small text-muted-theme fw-semibold">{{ label }}</div>
                    <div class="fw-semibold mt-1">{{ value }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card-glass card-static p-4 mb-4">
              <span class="eyebrow-pill mb-2">Day-by-Day</span>
              <h3 class="mb-3">Trip programme</h3>
              <TripProgram :trip="trip" />
            </div>

            <div class="card-glass card-static p-4 mb-4">
              <span class="eyebrow-pill mb-2">Accommodation</span>
              <h3 class="mb-3">Where you will stay</h3>
              <MapPane v-if="trip.map" :destination="trip" />
              <ul v-else class="list-unstyled surface-glass p-3 mb-0">
                <li v-for="h in trip.hotels" :key="h.name" class="py-1">
                  🏨 <strong>{{ h.name }}</strong>
                  <span class="text-muted-theme">– {{ h.area }}</span>
                </li>
              </ul>
            </div>

            <!-- Add Review for this Destination -->
            <div class="card-glass card-static p-4">
              <span class="eyebrow-pill mb-2">Traveler Feedback</span>
              <h3 class="mb-3">Rate {{ trip.title }}</h3>
              <form class="mb-4" @submit.prevent="submitTripReview">
                <div class="row g-2 mb-2">
                  <div class="col-sm-6">
                    <input
                      v-model.trim="reviewName"
                      type="text"
                      class="form-control form-control-sm"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div class="col-sm-6 d-flex align-items-center gap-1">
                    <button
                      v-for="s in 5"
                      :key="s"
                      type="button"
                      class="star-btn"
                      :class="{ active: s <= reviewStars }"
                      @click="reviewStars = s"
                    >
                      ★
                    </button>
                    <span class="small text-muted-theme ms-1 tabular-nums">{{ reviewStars }}/5</span>
                  </div>
                </div>
                <textarea
                  v-model.trim="reviewText"
                  rows="2"
                  class="form-control form-control-sm mb-2"
                  :placeholder="'Share your thoughts on ' + trip.title + '…'"
                  required
                ></textarea>
                <div class="d-flex align-items-center gap-3">
                  <button type="submit" class="btn btn-aurora btn-sm px-3">Publish rating</button>
                  <span v-if="reviewSaved" class="small text-success fw-semibold">
                    ✅ Saved &amp; shown below!
                  </span>
                </div>
              </form>

              <div v-if="tripReviews.length" class="d-grid gap-2">
                <div v-for="r in tripReviews" :key="r.id || r.name" class="surface-glass p-3">
                  <div class="d-flex justify-content-between small mb-1">
                    <strong>{{ r.name }}</strong>
                    <span style="color: var(--star)">
                      {{ '★'.repeat(r.stars) }}{{ '☆'.repeat(5 - r.stars) }}
                    </span>
                  </div>
                  <p class="small text-muted-theme mb-0">“{{ r.text }}”</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Sticky Booking Summary Sidebar -->
          <div class="col-lg-4">
            <div class="card-glass card-static sticky-sidebar">
              <div class="sidebar-head p-4 text-white text-start">
                <div class="d-flex justify-content-between align-items-center">
                  <span class="small text-uppercase opacity-75 fw-semibold" style="letter-spacing: 0.06em">
                    Price Summary
                  </span>
                  <span v-if="trip.remise" class="remise-badge">-{{ trip.remise.percent }}%</span>
                </div>
                <div class="d-flex align-items-baseline gap-2 mt-1">
                  <span v-if="trip.remise" class="price-old text-white-50 tabular-nums">
                    {{ formatCurrency(trip.originalPrice) }}
                  </span>
                  <span class="display-6 fw-bold tabular-nums">{{ formattedPerPerson }}</span>
                  <span class="small opacity-75">/ traveler</span>
                </div>
              </div>

              <div class="p-4 text-start">
                <div class="mb-3">
                  <label class="form-label small fw-bold" for="trav">Travelers</label>
                  <div class="input-group">
                    <button
                      type="button"
                      class="btn btn-outline-secondary"
                      aria-label="Decrease travelers"
                      @click="travelers = Math.max(1, travelers - 1)"
                    >
                      −
                    </button>
                    <input
                      id="trav"
                      v-model.number="travelers"
                      type="number"
                      min="1"
                      max="10"
                      class="form-control text-center tabular-nums fw-bold"
                    />
                    <button
                      type="button"
                      class="btn btn-outline-secondary"
                      aria-label="Increase travelers"
                      @click="travelers = Math.min(10, travelers + 1)"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div class="surface-glass p-3 mb-4 d-flex justify-content-between align-items-center">
                  <div>
                    <div class="small text-muted-theme">Estimated total</div>
                    <div class="small text-muted-theme tabular-nums">{{ travelers }} traveler(s)</div>
                  </div>
                  <strong class="fs-3 tabular-nums total-accent">{{ formattedTotal }}</strong>
                </div>

                <ul class="list-unstyled small text-muted-theme d-grid gap-2 mb-4">
                  <li>✓ Round-trip flight from Tunis (TUN)</li>
                  <li>✓ {{ trip.nights }} nights at {{ trip.hotel.name }}</li>
                  <li>✓ Airport transfers &amp; curated daily plan</li>
                </ul>

                <router-link
                  :to="{ path: '/booking', query: { trip: trip.title } }"
                  class="btn btn-aurora btn-lg w-100"
                >
                  Book this trip →
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <NotFound v-else />
  </div>
</template>

<script>
import destinations from '@/data/destinations'
import MapPane from '@/components/MapPane.vue'
import TripProgram from '@/components/TripProgram.vue'
import NotFound from '@/views/NotFound.vue'

export default {
  name: 'TripDetail',
  components: { MapPane, TripProgram, NotFound },
  data() {
    return {
      travelers: 2,
      reviewName: '',
      reviewStars: 5,
      reviewText: '',
      reviewSaved: false,
    }
  },
  computed: {
    trip() {
      return destinations.find((d) => d.slug === this.$route.params.slug)
    },
    overview() {
      const t = this.trip
      return {
        Country: t.country,
        Duration: `${t.duration} / ${t.nights} nights`,
        Departure: 'Tunis–Carthage (TUN)',
        Hotel: `${t.hotel.name} (${t.hotel.area})`,
        Region: t.region,
      }
    },
    tripReviews() {
      if (!this.trip) return []
      return this.$store.state.reviews.filter((r) => r.trip === this.trip.title)
    },
    formattedPerPerson() {
      return this.formatCurrency(this.trip.price)
    },
    formattedTotal() {
      return this.formatCurrency(this.trip.price * this.travelers)
    },
  },
  methods: {
    formatCurrency(usd) {
      const { symbol, rate } = this.$store.getters.currencyInfo
      return `${symbol}${(usd * rate).toFixed(0)}`
    },
    submitTripReview() {
      if (!this.trip || !this.reviewName || !this.reviewText) return
      this.$store.commit('addReview', {
        trip: this.trip.title,
        name: this.reviewName,
        stars: this.reviewStars,
        text: this.reviewText,
      })
      this.reviewName = ''
      this.reviewText = ''
      this.reviewStars = 5
      this.reviewSaved = true
      setTimeout(() => {
        this.reviewSaved = false
      }, 3000)
    },
  },
}
</script>

<style scoped>
.trip-banner {
  background: linear-gradient(125deg, #040a1a 0%, #0d2352 60%, #0284c7 100%);
}

.banner-pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.24);
  font-size: 0.78rem;
  font-weight: 600;
}

.banner-text {
  color: rgba(241, 245, 249, 0.9);
}

.banner-meta {
  color: rgba(203, 213, 225, 0.92);
}

.hero-video-wrap {
  background: #040814;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
}

.hero-video {
  width: 100%;
  max-height: 400px;
  display: block;
  object-fit: cover;
}

.remise-callout {
  border-left: 5px solid var(--remise);
}

.sticky-sidebar {
  position: sticky;
  top: 86px;
}

.sidebar-head {
  background: linear-gradient(135deg, var(--navy) 0%, #0369a1 100%);
}

.total-accent {
  color: var(--primary);
}

.star-btn {
  background: none;
  border: none;
  padding: 0 1px;
  font-size: 1.35rem;
  line-height: 1;
  color: var(--line);
  cursor: pointer;
}

.star-btn.active {
  color: var(--star);
}
</style>
