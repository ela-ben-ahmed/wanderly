<template>
  <Transition name="sky-fade">
    <div v-if="flight" class="plane-overlay no-print" role="status" aria-live="polite">
      <div class="sky-backdrop"></div>

      <!-- Curved Flight Path & Glowing Contrail -->
      <svg class="flight-svg" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="trailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(56, 189, 248, 0.05)" />
            <stop offset="60%" stop-color="rgba(56, 189, 248, 0.65)" />
            <stop offset="100%" stop-color="#ffffff" />
          </linearGradient>
        </defs>
        <path
          d="M 80 420 Q 480 120 920 110"
          fill="none"
          stroke="url(#trailGrad)"
          stroke-width="4"
          stroke-dasharray="10 10"
          class="flight-path-line"
        />
      </svg>

      <!-- Animated Flying Airplane -->
      <div class="plane-runner" aria-hidden="true">
        <svg class="plane-icon" viewBox="0 0 64 64" width="76" height="76">
          <defs>
            <linearGradient id="planeBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#7dd3fc" />
            </linearGradient>
          </defs>
          <path
            d="M58 14 L38 54 L30 37 L12 31 Z"
            fill="url(#planeBody)"
            stroke="rgba(255,255,255,0.65)"
            stroke-width="1.5"
          />
          <path d="M30 37 L58 14 L25 34 Z" fill="#38bdf8" />
        </svg>
        <span class="plane-glow"></span>
      </div>

      <!-- Boarding Card -->
      <div class="boarding-glass text-center text-white">
        <div class="small text-uppercase fw-bold tracking-wide mb-1 text-info">
          ✈️ Boarding Now · TUN → {{ flight.title }}
        </div>
        <h2 class="display-6 fw-bold mb-2">{{ flight.flag }} {{ flight.title }}</h2>
        <div class="small opacity-75 mb-3">{{ flight.country }}</div>
        <div class="flight-progress">
          <div class="flight-progress-bar"></div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
export default {
  name: 'PlaneTransition',
  computed: {
    flight() {
      return this.$store.state.planeFlight
    },
  },
}
</script>

<style scoped>
.plane-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow: hidden;
}

.sky-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 75% 20%, rgba(2, 132, 199, 0.55), rgba(4, 8, 20, 0.88));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.flight-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.flight-path-line {
  stroke-dashoffset: 1000;
  animation: drawTrail 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.plane-runner {
  position: absolute;
  left: 6%;
  bottom: 14%;
  pointer-events: none;
  animation: planeFly 0.95s cubic-bezier(0.32, 0.08, 0.24, 1) forwards;
}

.plane-icon {
  filter: drop-shadow(0 12px 24px rgba(56, 189, 248, 0.65));
  transform: rotate(-12deg);
}

.plane-glow {
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.55), transparent 70%);
  filter: blur(12px);
  z-index: -1;
}

.boarding-glass {
  position: relative;
  z-index: 2;
  min-width: min(380px, 92vw);
  padding: 26px 32px;
  border-radius: 24px;
  background: rgba(10, 22, 48, 0.68);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(125, 211, 252, 0.38);
  box-shadow:
    0 28px 60px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  animation: cardPop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.flight-progress {
  height: 6px;
  width: 100%;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.flight-progress-bar {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #38bdf8, #818cf8, #fb7185);
  animation: progressFill 0.9s ease forwards;
}

.sky-fade-enter-active,
.sky-fade-leave-active {
  transition: opacity 0.28s ease;
}

.sky-fade-enter-from,
.sky-fade-leave-to {
  opacity: 0;
}

@keyframes planeFly {
  0% {
    transform: translate(0, 0) scale(0.7) rotate(8deg);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  65% {
    transform: translate(48vw, -42vh) scale(1.25) rotate(-6deg);
    opacity: 1;
  }
  100% {
    transform: translate(82vw, -68vh) scale(0.88) rotate(-14deg);
    opacity: 0.95;
  }
}

@keyframes drawTrail {
  from {
    stroke-dashoffset: 1000;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes progressFill {
  from {
    width: 10%;
  }
  to {
    width: 100%;
  }
}

@keyframes cardPop {
  from {
    opacity: 0;
    transform: scale(0.92) translateY(14px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
