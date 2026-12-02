<template>
  <div class="home-view">
    <!-- 1. Animated 3D Hero with Integrated Quick Search -->
    <section class="container pt-4 pb-5">
      <div class="hero-glass text-white p-4 p-md-5">
        <div class="row align-items-center g-4">
          <div class="col-lg-9 text-start">
            <span class="hero-eyebrow d-inline-flex align-items-center gap-2 mb-3">
              <span class="pulse-dot"></span>
              3D Interactive Travel Experience
            </span>
            <h1 class="display-4 fw-bold mb-3">{{ titre }}</h1>
            <p class="lead mb-4 hero-sub">{{ sousTitre }}</p>

            <!-- Integrated Quick Search Bar -->
            <form class="quick-search p-2 mb-4" @submit.prevent="searchNow">
              <div class="row g-2 align-items-center">
                <div class="col-md-5">
                  <input
                    v-model.trim="quickQuery"
                    type="search"
                    class="form-control border-0 bg-transparent text-white quick-input"
                    placeholder="Where to next? (Santorini, Bali…)"
                    aria-label="Search destination"
                  />
                </div>
                <div class="col-md-4 border-md-start">
                  <select
                    v-model="quickTier"
                    class="form-select border-0 bg-transparent text-white quick-select"
                    aria-label="Budget tier"
                  >
                    <option value="all" class="text-dark">Any budget</option>
                    <option value="budget" class="text-dark">Budget (&lt; $1000)</option>
                    <option value="mid" class="text-dark">Mid ($1000–$1499)</option>
                    <option value="premium" class="text-dark">Premium ($1500+)</option>
                  </select>
                </div>
                <div class="col-md-3 d-grid">
                  <button type="submit" class="btn btn-aurora py-2">Find trips →</button>
                </div>
              </div>
            </form>

            <div class="d-flex flex-wrap gap-4 small hero-stats tabular-nums">
              <div><strong class="text-white">12</strong> Curated Destinations</div>
              <div><strong class="text-white">{{ remiseDeals.length }}</strong> Live Remises</div>
              <div><strong class="text-white">TUN</strong> Direct &amp; Guided Departures</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Bento Grid: Popular Right Now (click flies the airplane!) -->
    <section class="container py-4">
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4 text-start">
        <div>
          <span class="eyebrow-pill mb-2">Click Any Trip to Fly ✈️</span>
          <h2 class="mb-0">Popular right now</h2>
        </div>
        <router-link to="/destinations" class="editorial-link">
          Explore all destinations →
        </router-link>
      </div>

      <div class="row g-4 align-items-stretch">
        <!-- Large Featured Bento Card -->
        <div v-if="popular[0]" class="col-lg-7">
          <div
            class="card-glass bento-hero h-100 position-relative"
            role="button"
            @click="flyTo(popular[0].slug)"
          >
            <img
              :src="popular[0].image"
              :alt="popular[0].title"
              class="bento-hero-img"
              @error="imageFallback"
            />
            <div class="bento-overlay"></div>
            <div class="bento-hero-body text-start text-white">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span class="glass-chip">{{ popular[0].flag }} {{ popular[0].country }}</span>
                <span class="glass-chip">{{ popular[0].duration }}</span>
                <span v-if="popular[0].remise" class="remise-badge">
                  -{{ popular[0].remise.percent }}% {{ popular[0].remise.label }}
                </span>
              </div>
              <h3 class="display-6 mb-2">{{ popular[0].title }}</h3>
              <p class="small mb-3 bento-desc">{{ popular[0].text }}</p>
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <span class="small d-block opacity-75">Starting from</span>
                  <div class="d-flex align-items-baseline gap-2">
                    <span v-if="popular[0].remise" class="price-old text-white-50 tabular-nums">
                      {{ formatPrice(popular[0].originalPrice) }}
                    </span>
                    <strong class="fs-3 tabular-nums">{{ formatPrice(popular[0].price) }}</strong>
                  </div>
                </div>
                <span class="btn btn-aurora btn-sm px-3">✈️ Fly to trip</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stacked Horizontal Editorial Cards -->
        <div class="col-lg-5 d-flex flex-column gap-4">
          <div
            v-for="d in popular.slice(1, 3)"
            :key="d.title"
            class="card-glass bento-side flex-grow-1"
            role="button"
            @click="flyTo(d.slug)"
          >
            <div class="row g-0 h-100">
              <div class="col-5 bento-side-media position-relative">
                <img :src="d.image" :alt="d.title" class="bento-side-img" @error="imageFallback" />
                <span v-if="d.remise" class="remise-badge side-remise">
                  -{{ d.remise.percent }}%
                </span>
              </div>
              <div class="col-7 p-3 p-md-4 text-start d-flex flex-column justify-content-between">
                <div>
                  <div class="small text-muted-theme mb-1">
                    {{ d.flag }} {{ d.country }} · {{ d.duration }}
                  </div>
                  <h4 class="mb-2">{{ d.title }}</h4>
                  <p class="small text-muted-theme mb-0 bento-side-desc">{{ d.text }}</p>
                </div>
                <div class="d-flex align-items-center justify-content-between pt-3 mt-2 border-top">
                  <div class="d-flex align-items-baseline gap-2">
                    <span v-if="d.remise" class="price-old tabular-nums">
                      {{ formatPrice(d.originalPrice) }}
                    </span>
                    <strong class="fs-5 tabular-nums price-accent">{{ formatPrice(d.price) }}</strong>
                  </div>
                  <span class="small fw-bold price-accent">✈️ Fly →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Remises Showcase (How much & how it works) -->
    <section id="remises" class="container py-5">
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4 text-start">
        <div>
          <span class="remise-badge mb-2">🏷️ Live Remises &amp; Discounts</span>
          <h2 class="mb-1">Special Remise Deals</h2>
          <p class="small text-muted-theme mb-0">
            Transparent percentage discounts, exact savings, and how each remise is applied.
          </p>
        </div>
        <router-link to="/destinations?remise=1" class="editorial-link">
          See all remises →
        </router-link>
      </div>

      <div class="row g-4">
        <div v-for="d in remiseDeals" :key="d.slug" class="col-12 col-md-6 col-lg-4">
          <div class="card-glass remise-card h-100 p-4 text-start d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
              <div>
                <span class="remise-badge mb-2">
                  -{{ d.remise.percent }}% · {{ d.remise.label }}
                </span>
                <h4 class="mb-0">{{ d.flag }} {{ d.title }}</h4>
                <small class="text-muted-theme">{{ d.country }} · {{ d.duration }}</small>
              </div>
              <div class="text-end">
                <span class="price-old d-block tabular-nums">{{ formatPrice(d.originalPrice) }}</span>
                <strong class="fs-4 tabular-nums remise-price">{{ formatPrice(d.price) }}</strong>
              </div>
            </div>

            <div class="surface-glass p-3 mb-3 small flex-grow-1">
              <div class="fw-bold mb-1">How this remise works:</div>
              <p class="text-muted-theme mb-2">{{ d.remise.how }}</p>
              <span class="badge rounded-pill bg-success-subtle text-success tabular-nums">
                You save {{ formatPrice(d.savings) }} ({{ d.remise.percent }}%)
              </span>
            </div>

            <div class="d-flex gap-2 mt-auto">
              <button type="button" class="btn btn-aurora btn-sm flex-grow-1" @click="flyTo(d.slug)">
                ✈️ Fly to deal
              </button>
              <router-link
                :to="{ path: '/booking', query: { trip: d.title } }"
                class="btn btn-outline-secondary btn-sm"
              >
                Book
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Add Your Country/Destination Rating + Reviews Listed Below -->
    <section id="rate-trip" class="testi py-5">
      <div class="container">
        <div class="text-center mb-4">
          <span class="eyebrow-pill mb-2">Traveler Voices</span>
          <h2 class="mb-1">Rate a Destination &amp; Read Reviews</h2>
          <p class="small text-muted-theme mb-0">
            Add your own rating for any country — it appears directly in the reviews below.
          </p>
        </div>

        <!-- User Review Composer -->
        <div class="card-glass card-static p-4 p-md-5 mb-5 text-start mx-auto" style="max-width: 820px">
          <h4 class="mb-3">✍️ Add your rating</h4>
          <form @submit.prevent="submitReview">
            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <label class="form-label small fw-bold" for="rev-trip">Destination / Country</label>
                <select id="rev-trip" v-model="reviewForm.trip" class="form-select" required>
                  <option disabled value="">-- Choose a country --</option>
                  <option v-for="d in destinations" :key="d.slug" :value="d.title">
                    {{ d.flag }} {{ d.title }} ({{ d.country }})
                  </option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold" for="rev-name">Your name</label>
                <input
                  id="rev-name"
                  v-model.trim="reviewForm.name"
                  type="text"
                  class="form-control"
                  placeholder="e.g. Yassine"
                  required
                />
              </div>
            </div>

            <div class="mb-3">
              <span class="form-label small fw-bold d-block">Your rating</span>
              <div class="d-flex align-items-center gap-1">
                <button
                  v-for="s in 5"
                  :key="s"
                  type="button"
                  class="star-btn"
                  :class="{ active: s <= (hoverStar || reviewForm.stars) }"
                  :aria-label="s + ' stars'"
                  @mouseenter="hoverStar = s"
                  @mouseleave="hoverStar = 0"
                  @click="reviewForm.stars = s"
                >
                  ★
                </button>
                <span class="small text-muted-theme ms-2 tabular-nums">
                  {{ reviewForm.stars }} / 5
                </span>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label small fw-bold" for="rev-text">Your experience</label>
              <textarea
                id="rev-text"
                v-model.trim="reviewForm.text"
                rows="2"
                class="form-control"
                placeholder="Share what you loved about this destination…"
                required
              ></textarea>
            </div>

            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <button type="submit" class="btn btn-aurora px-4">Publish rating ↓</button>
              <span v-if="reviewSaved" class="small text-success fw-semibold">
                ✅ Rating added below!
              </span>
            </div>
          </form>
        </div>

        <!-- Existing + Newly Submitted Reviews Below -->
        <div class="row g-4">
          <div v-for="t in reviews" :key="t.id || t.name + t.trip" class="col-12 col-md-4">
            <div
              class="card-glass card-static h-100 p-4 text-start d-flex flex-column review-card"
              :class="{ 'review-user-new': t.isUser }"
            >
              <div class="d-flex justify-content-between align-items-center mb-3 gap-2">
                <div class="testi-stars" :aria-label="t.stars + ' out of 5 stars'">
                  {{ '★'.repeat(t.stars) }}{{ '☆'.repeat(5 - t.stars) }}
                </div>
                <div class="d-flex gap-1">
                  <span v-if="t.isUser" class="badge rounded-pill bg-success">New</span>
                  <span class="badge rounded-pill trip-tag">{{ t.trip }}</span>
                </div>
              </div>
              <p class="mb-4 flex-grow-1 quote-text">“{{ t.text }}”</p>
              <div class="pt-3 border-top d-flex align-items-center gap-2">
                <span class="avatar-dot">{{ (t.name || 'T')[0].toUpperCase() }}</span>
                <div>
                  <strong class="d-block lh-1">{{ t.name }}</strong>
                  <small class="text-muted-theme">
                    {{ t.isUser ? 'Community Review' : 'Verified Traveler' }}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import destinations from '@/data/destinations'
import { imageFallback } from '@/utils/imageFallback'

export default {
  name: 'HomeView',
  data() {
    return {
      destinations,
      titre: 'Discover the world in 3D motion.',
      sousTitre: 'Handpicked destinations, transparent remises, and instant flight previews.',
      quickQuery: '',
      quickTier: 'all',
      popular: destinations.slice(0, 3),
      hoverStar: 0,
      reviewSaved: false,
      reviewForm: {
        trip: destinations[0]?.title || '',
        name: '',
        stars: 5,
        text: '',
      },
    }
  },
  computed: {
    remiseDeals() {
      return this.destinations.filter((d) => d.remise)
    },
    reviews() {
      return this.$store.state.reviews
    },
  },
  methods: {
    imageFallback,
    flyTo(slug) {
      this.$store.dispatch('flyToDestination', { slug, router: this.$router })
    },
    formatPrice(price) {
      const { symbol, rate } = this.$store.getters.currencyInfo
      return `${symbol}${(price * rate).toFixed(0)}`
    },
    searchNow() {
      const query = {}
      if (this.quickQuery) query.q = this.quickQuery
      if (this.quickTier && this.quickTier !== 'all') query.tier = this.quickTier
      this.$router.push({ path: '/destinations', query })
    },
    submitReview() {
      if (!this.reviewForm.trip || !this.reviewForm.name || !this.reviewForm.text) return
      this.$store.commit('addReview', { ...this.reviewForm })
      this.reviewForm.name = ''
      this.reviewForm.text = ''
      this.reviewForm.stars = 5
      this.reviewSaved = true
      setTimeout(() => {
        this.reviewSaved = false
      }, 3000)
    },
  },
}
</script>

<style scoped>
.hero-glass {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: var(--shadow-3d);
  background:
    linear-gradient(120deg, rgba(6, 14, 34, 0.88) 10%, rgba(12, 34, 78, 0.72) 60%, rgba(2, 132, 199, 0.45) 100%),
    url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80')
      center/cover #07132b;
}

.hero-eyebrow {
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.3);
}

.hero-sub {
  max-width: 560px;
  color: rgba(241, 245, 249, 0.9);
}

.quick-search {
  background: rgba(7, 19, 43, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 18px;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.32);
}

.quick-input::placeholder {
  color: rgba(226, 232, 240, 0.72);
}

.quick-input:focus,
.quick-select:focus {
  box-shadow: none;
}

.quick-select option {
  color: #081229;
}

@media (min-width: 768px) {
  .border-md-start {
    border-left: 1px solid rgba(255, 255, 255, 0.18) !important;
  }
}

.hero-stats {
  color: rgba(203, 213, 225, 0.9);
}

.editorial-link {
  color: var(--primary);
  font-weight: 700;
  text-decoration: none;
}

.editorial-link:hover {
  text-decoration: underline;
}

.bento-hero {
  min-height: 410px;
}

.bento-hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100% !important;
  object-fit: cover;
}

.bento-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(4, 10, 24, 0.9) 8%, rgba(4, 10, 24, 0.32) 58%, transparent 100%);
  pointer-events: none;
}

.bento-hero-body {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2rem;
}

.bento-desc {
  max-width: 480px;
  color: rgba(241, 245, 249, 0.92);
}

.glass-chip {
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.28);
  font-size: 0.76rem;
  font-weight: 600;
}

.bento-side-media {
  overflow: hidden;
}

.bento-side-img {
  width: 100%;
  height: 100% !important;
  min-height: 185px;
  object-fit: cover;
}

.side-remise {
  position: absolute;
  top: 10px;
  left: 10px;
}

.bento-side-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.price-accent {
  color: var(--primary);
}

.remise-price {
  color: var(--remise);
}

.testi {
  background: var(--bg-subtle);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--line);
}

.star-btn {
  background: none;
  border: none;
  padding: 0 2px;
  font-size: 1.65rem;
  line-height: 1;
  color: var(--line);
  cursor: pointer;
  transition:
    transform 0.16s ease,
    color 0.16s ease;
}

.star-btn:hover {
  transform: scale(1.2);
}

.star-btn.active {
  color: var(--star);
}

.review-card {
  animation: reviewPop 0.35s ease;
}

.review-user-new {
  border-color: rgba(16, 185, 129, 0.55);
}

.testi-stars {
  color: var(--star);
  letter-spacing: 0.08em;
}

.trip-tag {
  background: var(--primary-soft);
  color: var(--primary);
  font-weight: 600;
}

.quote-text {
  font-size: 1rem;
  line-height: 1.65;
}

.avatar-dot {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-2));
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@keyframes reviewPop {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
