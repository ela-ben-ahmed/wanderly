<template>
  <nav class="navbar navbar-expand-lg sticky-top nav-beige">
    <div class="container">
      <router-link class="navbar-brand brand" to="/"
        ><img
          src="@/assets/logo.svg"
          alt="Wanderly logo"
          width="34"
          height="34"
          class="me-2"
        />Wanderly</router-link
      >
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="menu" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/destinations">Destinations</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/featured">Featured Trip</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/booking">Book Now</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/my-bookings">
              My Bookings
              <span v-if="count" class="badge rounded-pill bg-dark">{{ count }}</span>
            </router-link>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="mailto:hello@wanderly.com">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <main class="page"><router-view /></main>

  <footer class="footer-beige py-4">
    <div class="container text-center">
      <p class="mb-1">hello@wanderly.com · +1 (555) 123-4567</p>
      <p class="mb-0">&copy; {{ year }} Wanderly Travel Agency</p>
    </div>
  </footer>
</template>

<script>
export default {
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
