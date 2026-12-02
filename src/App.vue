<template>
  <div class="app-shell" :class="{ 'dark-theme': $store.state.darkMode }">
    <!-- Animated Ambient Aurora Orbs for 3D Glass Transparency -->
    <div class="aurora-bg" aria-hidden="true">
      <span class="aurora-orb orb-1"></span>
      <span class="aurora-orb orb-2"></span>
      <span class="aurora-orb orb-3"></span>
    </div>

    <div class="app-content">
      <nav class="navbar navbar-expand-lg sticky-top nav-glass py-2">
        <div class="container">
          <router-link class="navbar-brand brand" to="/">
            <img src="@/assets/logo.svg" alt="Wanderly logo" width="34" height="34" class="me-2" />
            Wanderly
          </router-link>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div id="menu" class="collapse navbar-collapse">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-1 gap-lg-2 pt-2 pt-lg-0">
              <li class="nav-item">
                <router-link class="nav-link" to="/">Home</router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/destinations">Destinations</router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/trip/santorini">Featured Trip</router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/my-bookings">
                  My Bookings
                  <span v-if="count" class="badge rounded-pill nav-count-badge ms-1 tabular-nums">
                    {{ count }}
                  </span>
                </router-link>
              </li>
              <li class="nav-item ms-lg-1">
                <router-link class="btn btn-aurora btn-sm px-3" to="/booking">Book Now</router-link>
              </li>
              <li class="nav-item ms-lg-2">
                <select
                  aria-label="Currency"
                  class="form-select form-select-sm rounded-pill px-3"
                  style="width: auto"
                  :value="$store.state.currency"
                  @change="$store.commit('setCurrency', $event.target.value)"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="TND">TND</option>
                </select>
              </li>
              <li class="nav-item">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-secondary rounded-pill px-3 d-inline-flex align-items-center gap-1"
                  @click="$store.commit('toggleDarkMode')"
                >
                  <span aria-hidden="true">{{ $store.state.darkMode ? '☀️' : '🌙' }}</span>
                  <span>{{ $store.state.darkMode ? 'Light' : 'Dark' }}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main class="page">
        <router-view v-slot="{ Component }">
          <Transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>

      <PlaneTransition />
      <OneDayBlock />
      <ChatWidget />

      <footer class="footer-glass py-5 mt-auto">
        <div class="container">
          <div class="row g-4 align-items-start text-start">
            <div class="col-md-5">
              <div class="d-flex align-items-center gap-2 mb-2">
                <img src="@/assets/logo.svg" alt="Wanderly logo" width="30" height="30" />
                <span class="fs-5 fw-bold display-font text-white">Wanderly · OneDay</span>
              </div>
              <p class="small mb-0" style="color: #94a3b8; max-width: 340px">
                Editorial travel curation with transparent 3D design, real-time remises, and direct departures from Tunis–Carthage.
              </p>
            </div>
            <div class="col-6 col-md-3">
              <div class="small fw-bold text-uppercase mb-2" style="color: #cbd5e1; letter-spacing: 0.06em">
                Explore
              </div>
              <ul class="list-unstyled d-grid gap-1 mb-0">
                <li><router-link class="footer-link" to="/">Home</router-link></li>
                <li><router-link class="footer-link" to="/destinations">Destinations</router-link></li>
                <li><router-link class="footer-link" to="/trip/santorini">Featured Trip</router-link></li>
                <li><router-link class="footer-link" to="/my-bookings">My Bookings</router-link></li>
              </ul>
            </div>
            <div class="col-6 col-md-4">
              <div class="small fw-bold text-uppercase mb-2" style="color: #cbd5e1; letter-spacing: 0.06em">
                Concierge
              </div>
              <p class="small mb-1" style="color: #94a3b8">hello@wanderly.com</p>
              <p class="small mb-2" style="color: #94a3b8">+1 (555) 123-4567</p>
              <p class="small mb-0" style="color: #64748b">© {{ year }} Wanderly Travel Agency</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script>
import ChatWidget from '@/components/ChatWidget.vue'
import PlaneTransition from '@/components/PlaneTransition.vue'
import OneDayBlock from '@/components/OneDayBlock.vue'

export default {
  components: { ChatWidget, PlaneTransition, OneDayBlock },
  data() {
    return { year: new Date().getFullYear() }
  },
  computed: {
    count() {
      return this.$store.getters.bookingCount
    },
  },
}
</script>
