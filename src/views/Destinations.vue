<template>
  <div class="container py-5">
    <div class="text-center mb-4">
      <span class="eyebrow-pill mb-2">✈️ Click Any Trip to Fly</span>
      <h1 class="display-5 mb-2">Curated Destinations</h1>
      <p class="text-muted-theme mb-0 mx-auto" style="max-width: 580px">
        Filter by region, budget, or active remises, preview videos &amp; maps, and launch straight into your itinerary.
      </p>
    </div>

    <!-- Filter & Search Glass Dock -->
    <div class="card-glass card-static p-3 p-md-4 mb-4">
      <div class="row g-2 mb-3">
        <div class="col-md-8">
          <input
            v-model="search"
            @keyup.esc="search = ''"
            @keyup.enter="$event.target.blur()"
            type="search"
            class="form-control form-control-lg"
            placeholder="Search a city, country, or region..."
          />
        </div>
        <div class="col-md-4">
          <select v-model="sort" aria-label="Sort destinations" class="form-select form-select-lg">
            <option value="">Sort by...</option>
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <!-- Region Chips -->
      <div class="d-flex flex-wrap gap-1 mb-3">
        <button
          v-for="r in regions"
          :key="r"
          type="button"
          class="btn btn-sm rounded-pill px-3"
          :class="regionFilter === r ? 'btn-navy' : 'btn-outline-secondary'"
          @click="regionFilter = r"
        >
          {{ r === 'all' ? 'All regions' : r }}
        </button>
      </div>

      <!-- Price Tiers, Remise Deals & Favorites -->
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top">
        <div class="d-flex flex-wrap gap-1">
          <button
            v-for="tier in tiers"
            :key="tier.value"
            type="button"
            class="btn btn-sm"
            :class="priceFilter === tier.value ? 'btn-aurora' : 'btn-outline-secondary'"
            @click="priceFilter = tier.value"
          >
            {{ tier.label }}
          </button>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <button
            type="button"
            class="btn btn-sm rounded-pill px-3"
            :class="onlyRemise ? 'btn-remise' : 'btn-outline-danger'"
            @click="onlyRemise = !onlyRemise"
          >
            🏷️ Remises ({{ remiseCount }})
          </button>
          <button
            type="button"
            class="btn btn-sm rounded-pill px-3"
            :class="onlyFavorites ? 'btn-danger' : 'btn-outline-danger'"
            @click="onlyFavorites = !onlyFavorites"
          >
            ♥ Favorites ({{ $store.state.wishlist.length }})
          </button>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-3">
      <p class="small text-muted-theme mb-0 tabular-nums">{{ filtered.length }} destination(s) available</p>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="btn btn-sm btn-link text-decoration-none p-0"
        @click="resetFilters"
      >
        Reset filters
      </button>
    </div>

    <div class="row g-4">
      <div v-for="d in filtered" :key="d.title" class="col-12 col-md-6 col-xl-4">
        <DestinationCard
          :destination="d"
          :booked="isBooked(d.title)"
          :favorite="isFavorite(d.title)"
          @book="goBook"
          @toggle-fav="$store.commit('toggleWishlist', $event)"
          @preview="selected = $event"
          @fly="flyTo"
        />
      </div>
    </div>

    <div v-if="!filtered.length" class="card-glass card-static p-5 text-center mt-4">
      <p class="mb-2 fw-semibold">No destination matches your search.</p>
      <p class="small text-muted-theme mb-3">Try clearing your search or switching region and price filters.</p>
      <button type="button" class="btn btn-aurora btn-sm px-4" @click="resetFilters">
        Show all destinations
      </button>
    </div>

    <Transition name="modal-fade">
      <DestinationPreview
        v-if="selected"
        :destination="selected"
        @close="selected = null"
        @book="onPreviewBook"
        @fly="onPreviewFly"
      />
    </Transition>
  </div>
</template>

<script>
import destinations from '@/data/destinations'
import DestinationCard from '@/components/DestinationCard.vue'
import DestinationPreview from '@/components/DestinationPreview.vue'

export default {
  name: 'DestinationsView',
  components: { DestinationCard, DestinationPreview },
  data() {
    return {
      destinations,
      selected: null,
      search: this.$route.query.q || '',
      sort: '',
      regionFilter: 'all',
      priceFilter: this.$route.query.tier || 'all',
      onlyRemise: this.$route.query.remise === '1',
      onlyFavorites: false,
      tiers: [
        { value: 'all', label: 'All prices' },
        { value: 'budget', label: 'Budget (< $1000)' },
        { value: 'mid', label: 'Mid ($1000–$1499)' },
        { value: 'premium', label: 'Premium ($1500+)' },
      ],
    }
  },
  computed: {
    regions() {
      const unique = [...new Set(this.destinations.map((d) => d.region).filter(Boolean))]
      return ['all', ...unique]
    },
    remiseCount() {
      return this.destinations.filter((d) => d.remise).length
    },
    hasActiveFilters() {
      return (
        this.search ||
        this.sort ||
        this.regionFilter !== 'all' ||
        this.priceFilter !== 'all' ||
        this.onlyRemise ||
        this.onlyFavorites
      )
    },
    filtered() {
      const s = this.search.trim().toLowerCase()
      let list = this.destinations.filter((d) =>
        (d.title + ' ' + d.country + ' ' + (d.region || '') + ' ' + (d.slug || ''))
          .toLowerCase()
          .includes(s),
      )

      if (this.regionFilter !== 'all') {
        list = list.filter((d) => d.region === this.regionFilter)
      }
      if (this.priceFilter === 'budget') list = list.filter((d) => d.price < 1000)
      if (this.priceFilter === 'mid') {
        list = list.filter((d) => d.price >= 1000 && d.price < 1500)
      }
      if (this.priceFilter === 'premium') list = list.filter((d) => d.price >= 1500)
      if (this.onlyRemise) list = list.filter((d) => Boolean(d.remise))
      if (this.onlyFavorites) list = list.filter((d) => this.isFavorite(d.title))

      if (this.sort === 'asc') return [...list].sort((a, b) => a.price - b.price)
      if (this.sort === 'desc') return [...list].sort((a, b) => b.price - a.price)
      return list
    },
  },
  watch: {
    '$route.query'(q) {
      if (q.q !== undefined) this.search = q.q
      if (q.tier !== undefined) this.priceFilter = q.tier || 'all'
      if (q.remise !== undefined) this.onlyRemise = q.remise === '1'
    },
  },
  methods: {
    isBooked(title) {
      return this.$store.state.bookings.some((b) => b.trip === title)
    },
    isFavorite(title) {
      return this.$store.state.wishlist.includes(title)
    },
    resetFilters() {
      this.search = ''
      this.sort = ''
      this.regionFilter = 'all'
      this.priceFilter = 'all'
      this.onlyRemise = false
      this.onlyFavorites = false
    },
    flyTo(slug) {
      this.$store.dispatch('flyToDestination', { slug, router: this.$router })
    },
    onPreviewFly(slug) {
      this.selected = null
      this.flyTo(slug)
    },
    onPreviewBook(title) {
      this.selected = null
      this.goBook(title)
    },
    goBook(title) {
      this.$router.push({ path: '/booking', query: { trip: title } })
    },
  },
}
</script>
