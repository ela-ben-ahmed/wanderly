<template>
  <div class="oneday-cloud-wrap no-print">
    <button
      type="button"
      class="oneday-cloud-btn"
      title="OneDay — Masjid Al-Aqsa, Jerusalem (Click to fly to Palestine)"
      aria-label="OneDay dream cloud — Masjid Al-Aqsa, Jerusalem. Click to fly to Palestine."
      @click="flyToPalestine"
    >
      <!-- Hover Tooltip -->
      <span class="cloud-tooltip">✈️ OneDay · القدس 🇵🇸</span>

      <!-- 3D Transparent Round Cloud Shape -->
      <span class="cloud-orb">
        <span class="cloud-puff puff-top" aria-hidden="true"></span>
        <span class="cloud-puff puff-left" aria-hidden="true"></span>
        <span class="cloud-puff puff-right" aria-hidden="true"></span>

        <span class="cloud-glass-core">
          <!-- Soft Radial Photo Mist -->
          <img
            src="/posters/palestine.jpg"
            alt=""
            aria-hidden="true"
            class="cloud-mist-img"
            @error="hideMist"
          />

          <!-- Dreamy Reflection of Masjid Al-Aqsa -->
          <svg
            class="aqsa-mini-svg"
            viewBox="0 0 140 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="miniDome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.72" />
              </linearGradient>
              <linearGradient id="miniWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.86" />
                <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.38" />
              </linearGradient>
              <linearGradient id="miniReflet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fde68a" stop-opacity="0.42" />
                <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
              </linearGradient>
            </defs>

            <!-- Crescent -->
            <line x1="70" y1="6" x2="70" y2="13" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round" />
            <path d="M72 6a3 3 0 1 0 0 5a2.2 2.2 0 1 1 0-5z" fill="#fef08a" />

            <!-- Golden Dome & Shrine -->
            <path d="M51 34 C51 18, 60 12, 70 12 C80 12, 89 18, 89 34 Z" fill="url(#miniDome)" />
            <rect x="50" y="34" width="40" height="7" rx="1.5" fill="url(#miniWall)" />
            <path d="M32 41 L108 41 L113 56 L27 56 Z" fill="url(#miniWall)" />

            <!-- Horizon & Mirrored Reflet -->
            <line x1="22" y1="58" x2="118" y2="58" stroke="rgba(255,255,255,0.45)" stroke-width="1" stroke-dasharray="3 3" />
            <g class="mini-reflet">
              <path d="M32 60 L108 60 L111 70 L29 70 Z" fill="url(#miniReflet)" />
              <path d="M51 70 C51 84, 60 89, 70 89 C80 89, 89 84, 89 70 Z" fill="url(#miniReflet)" />
            </g>
          </svg>

          <!-- OneDay Label & Tiny logo.svg Crest -->
          <span class="oneday-label-row">
            <img src="@/assets/logo.svg" alt="" width="16" height="16" class="mini-logo" />
            <span class="oneday-word">OneDay</span>
          </span>
        </span>
      </span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'OneDayBlock',
  methods: {
    flyToPalestine() {
      this.$store.dispatch('flyToDestination', {
        slug: 'palestine',
        router: this.$router,
      })
    },
    hideMist(e) {
      e.target.style.display = 'none'
    },
  },
}
</script>

<style scoped>
.oneday-cloud-wrap {
  position: fixed;
  left: 18px;
  bottom: 16px;
  z-index: 1039;
}

.oneday-cloud-btn {
  position: relative;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  perspective: 800px;
  animation: cloudBob 5s ease-in-out infinite;
}

.cloud-tooltip {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 10px);
  transform: translateX(-50%) translateY(6px);
  white-space: nowrap;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(7, 19, 43, 0.84);
  backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 700;
  border: 1px solid rgba(125, 211, 252, 0.35);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.oneday-cloud-btn:hover .cloud-tooltip,
.oneday-cloud-btn:focus-visible .cloud-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.cloud-orb {
  position: relative;
  display: block;
  width: 144px;
  height: 112px;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.oneday-cloud-btn:hover .cloud-orb,
.oneday-cloud-btn:focus-visible .cloud-orb {
  transform: translateY(-5px) scale(1.07) rotateX(6deg);
}

.oneday-cloud-btn:active .cloud-orb {
  transform: scale(0.96);
}

/* Round Cloud Puffs */
.cloud-puff {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.82), rgba(224, 242, 254, 0.35));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.78);
  pointer-events: none;
}

.dark-theme .cloud-puff {
  background: radial-gradient(circle at 35% 30%, rgba(186, 230, 253, 0.28), rgba(15, 32, 68, 0.36));
  border-color: rgba(186, 230, 253, 0.34);
}

.puff-top {
  width: 72px;
  height: 72px;
  top: 0;
  left: 36px;
}

.puff-left {
  width: 58px;
  height: 58px;
  top: 22px;
  left: 10px;
}

.puff-right {
  width: 60px;
  height: 60px;
  top: 20px;
  right: 10px;
}

/* Main Translucent Round Cloud Core */
.cloud-glass-core {
  position: absolute;
  left: 4px;
  right: 4px;
  bottom: 0;
  height: 92px;
  border-radius: 999px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.72) 0%,
    rgba(224, 242, 254, 0.48) 60%,
    rgba(186, 230, 253, 0.36) 100%
  );
  backdrop-filter: blur(22px) saturate(165%);
  -webkit-backdrop-filter: blur(22px) saturate(165%);
  border: 1.5px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    0 20px 40px -10px rgba(2, 132, 199, 0.38),
    0 6px 16px rgba(15, 23, 42, 0.14),
    inset 0 3px 10px rgba(255, 255, 255, 0.92),
    inset 0 -6px 14px rgba(125, 211, 252, 0.28);
}

.dark-theme .cloud-glass-core {
  background: linear-gradient(
    145deg,
    rgba(30, 58, 108, 0.62) 0%,
    rgba(15, 32, 68, 0.5) 60%,
    rgba(56, 189, 248, 0.2) 100%
  );
  border-color: rgba(186, 230, 253, 0.42);
  box-shadow:
    0 20px 44px -10px rgba(0, 0, 0, 0.65),
    0 0 26px rgba(56, 189, 248, 0.25),
    inset 0 2px 10px rgba(255, 255, 255, 0.2);
}

.cloud-mist-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.22;
  filter: blur(1.5px);
  mask-image: radial-gradient(circle, black 35%, transparent 80%);
  -webkit-mask-image: radial-gradient(circle, black 35%, transparent 80%);
  pointer-events: none;
}

.aqsa-mini-svg {
  position: relative;
  z-index: 2;
  width: 96px;
  height: auto;
  margin-top: -2px;
  filter: drop-shadow(0 4px 10px rgba(245, 158, 11, 0.28));
}

.mini-reflet {
  animation: miniShimmer 3.8s ease-in-out infinite;
}

.oneday-label-row {
  position: relative;
  z-index: 3;
  margin-top: -12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.dark-theme .oneday-label-row {
  background: rgba(7, 19, 43, 0.58);
  border-color: rgba(125, 211, 252, 0.3);
}

.mini-logo {
  border-radius: 5px;
}

.oneday-word {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.88rem;
  letter-spacing: -0.01em;
  background: linear-gradient(135deg, #07132b 0%, #0284c7 60%, #d97706 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark-theme .oneday-word {
  background: linear-gradient(135deg, #ffffff 0%, #7dd3fc 60%, #fde68a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@keyframes cloudBob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

@keyframes miniShimmer {
  0%,
  100% {
    opacity: 0.65;
  }
  50% {
    opacity: 0.95;
  }
}

@media (max-width: 576px) {
  .oneday-cloud-wrap {
    left: 12px;
    bottom: 12px;
  }
  .cloud-orb {
    width: 124px;
    height: 98px;
  }
  .puff-top {
    width: 60px;
    height: 60px;
    left: 32px;
  }
  .puff-left,
  .puff-right {
    width: 48px;
    height: 48px;
  }
  .cloud-glass-core {
    height: 80px;
  }
  .aqsa-mini-svg {
    width: 82px;
  }
}
</style>
