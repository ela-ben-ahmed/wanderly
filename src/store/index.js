import { createStore } from 'vuex'

// نحفظ الحجوزات في المتصفح حتى لا تضيع عند تحديث الصفحة
const KEY = 'wanderly-bookings'
function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch (e) {
    return []
  }
}
function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch (e) {
    /* ignore */
  }
}

export default createStore({
  state: { bookings: load() },
  getters: {
    bookingCount: (state) => state.bookings.length,
  },
  mutations: {
    addBooking(state, booking) {
      state.bookings.push({ id: Date.now(), ...booking })
      save(state.bookings)
    },
    removeBooking(state, id) {
      state.bookings = state.bookings.filter((b) => b.id !== id)
      save(state.bookings)
    },
  },
})
