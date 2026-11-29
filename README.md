# Wanderly – Travel & Tourism

Vue 3 + Vite + Vue Router + Vuex + Bootstrap 5.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Format Code with Prettier

```sh
npm run format
```

## Structure

- `src/data/destinations.js` → add or edit destinations (images are Unsplash links)
- `src/views/` → Home, Destinations, Featured Trip, Booking, My Bookings, 404
- `src/components/` → BookingForm, BookingConfirmation
- `src/store/` → Vuex store (bookings saved in localStorage)
- `src/assets/main.css` → global styles
