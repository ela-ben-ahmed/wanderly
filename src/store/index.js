import { createStore } from 'vuex'
import destinations from '@/data/destinations'

const BOOKINGS_KEY = 'wanderly-bookings'
const WISHLIST_KEY = 'wanderly-wishlist'
const PREFS_KEY = 'wanderly-prefs'
const REVIEWS_KEY = 'wanderly-reviews'

const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  TND: { symbol: 'TND ', rate: 3.1 },
}

const DEFAULT_REVIEWS = [
  {
    id: 1,
    name: 'Sara',
    trip: 'Santorini',
    stars: 5,
    text: 'Everything was perfectly organized. The sunsets were unreal!',
    isUser: false,
  },
  {
    id: 2,
    name: 'Omar',
    trip: 'Swiss Alps',
    stars: 5,
    text: 'Easy booking and a wonderful hotel. I will travel with them again.',
    isUser: false,
  },
  {
    id: 3,
    name: 'Lina',
    trip: 'Bali',
    stars: 4,
    text: 'Great value and friendly guides. A trip I will never forget.',
    isUser: false,
  },
]

function calcTotalUsd(booking) {
  const dest = destinations.find((d) => d.title === booking.trip)
  const travelers = booking.travelers || 1
  const base = dest ? dest.price * travelers : 0
  const ins = booking.insurance ? 50 * travelers : 0
  const pick = booking.pickup ? 40 : 0
  return base + ins + pick
}

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch (e) {
    return fallback
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    /* ignore */
  }
}

const initialPrefs = loadJson(PREFS_KEY, { currency: 'USD', darkMode: false })

export default createStore({
  state: {
    bookings: loadJson(BOOKINGS_KEY, []),
    wishlist: loadJson(WISHLIST_KEY, []),
    reviews: loadJson(REVIEWS_KEY, DEFAULT_REVIEWS),
    currency: initialPrefs.currency,
    darkMode: initialPrefs.darkMode,
    planeFlight: null,
  },
  getters: {
    bookingCount: (state) => state.bookings.length,
    wishlistCount: (state) => state.wishlist.length,
    currencyInfo: (state) => CURRENCY_RATES[state.currency] || CURRENCY_RATES.USD,
  },
  mutations: {
    addBooking(state, booking) {
      const id = Date.now()
      const totalUsd = booking.totalUsd ?? calcTotalUsd(booking)
      state.bookings.push({
        id,
        refCode: `WND-${String(id).slice(-6)}`,
        ...booking,
        totalUsd,
      })
      saveJson(BOOKINGS_KEY, state.bookings)
    },
    updateBooking(state, updated) {
      const idx = state.bookings.findIndex((b) => b.id === updated.id)
      if (idx !== -1) {
        const merged = { ...state.bookings[idx], ...updated }
        merged.totalUsd = calcTotalUsd(merged)
        state.bookings[idx] = merged
        state.bookings = [...state.bookings]
        saveJson(BOOKINGS_KEY, state.bookings)
      }
    },
    removeBooking(state, id) {
      state.bookings = state.bookings.filter((b) => b.id !== id)
      saveJson(BOOKINGS_KEY, state.bookings)
    },
    toggleWishlist(state, title) {
      if (state.wishlist.includes(title)) {
        state.wishlist = state.wishlist.filter((t) => t !== title)
      } else {
        state.wishlist.push(title)
      }
      saveJson(WISHLIST_KEY, state.wishlist)
    },
    addReview(state, review) {
      state.reviews.unshift({
        id: Date.now(),
        isUser: true,
        ...review,
      })
      saveJson(REVIEWS_KEY, state.reviews)
    },
    setCurrency(state, currency) {
      if (CURRENCY_RATES[currency]) {
        state.currency = currency
        saveJson(PREFS_KEY, { currency: state.currency, darkMode: state.darkMode })
      }
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode
      saveJson(PREFS_KEY, { currency: state.currency, darkMode: state.darkMode })
    },
    startPlaneFlight(state, destination) {
      state.planeFlight = destination
    },
    endPlaneFlight(state) {
      state.planeFlight = null
    },
  },
  actions: {
    flyToDestination({ state, commit }, { slug, router }) {
      const dest = destinations.find((d) => d.slug === slug)
      const target = `/trip/${slug}`
      if (!dest) {
        router.push(target)
        return
      }
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reducedMotion || state.planeFlight) {
        router.push(target)
        return
      }

      commit('startPlaneFlight', {
        slug: dest.slug,
        title: dest.title,
        country: dest.country,
        flag: dest.flag,
      })

      setTimeout(() => {
        router.push(target)
        setTimeout(() => {
          commit('endPlaneFlight')
        }, 280)
      }, 920)
    },
  },
})
