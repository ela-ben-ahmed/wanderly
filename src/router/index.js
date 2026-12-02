import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/destinations',
    name: 'destinations',
    component: () => import('../views/Destinations.vue'),
  },
  { path: '/featured', name: 'featured', redirect: '/trip/santorini' },
  {
    path: '/trip/:slug',
    name: 'trip',
    component: () => import('../views/TripDetail.vue'),
  },
  {
    path: '/booking',
    name: 'booking',
    component: () => import('../views/Booking.vue'),
  },
  {
    path: '/my-bookings',
    name: 'my-bookings',
    component: () => import('../views/MyBookings.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notfound',
    component: () => import('../views/NotFound.vue'),
  },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
