<template>
  <div class="chat-root no-print">
    <Transition name="chat-pop" mode="out-in">
      <button
        v-if="!open"
        key="fab"
        type="button"
        class="chat-fab"
        title="Travel concierge"
        aria-label="Open travel concierge"
        @click="open = true"
      >
        <span aria-hidden="true">💬</span>
        <span class="d-none d-sm-inline small fw-bold">Concierge</span>
      </button>

      <div v-else key="panel" class="chat-panel card-glass card-static">
        <div class="chat-head d-flex justify-content-between align-items-center px-3 py-3 text-white">
          <div class="d-flex align-items-center gap-2">
            <span class="online-dot"></span>
            <div class="text-start">
              <strong class="d-block lh-1">Wanderly Concierge</strong>
              <small class="opacity-75" style="font-size: 0.72rem">AI Travel Advisor</small>
            </div>
          </div>
          <button
            type="button"
            class="btn btn-sm close-btn"
            aria-label="Close assistant"
            @click="open = false"
          >
            ✕
          </button>
        </div>

        <div ref="list" class="chat-list px-3 py-3">
          <div
            v-for="(m, i) in messages"
            :key="i"
            class="mb-2 msg-item"
            :class="m.role === 'user' ? 'text-end' : 'text-start'"
          >
            <div class="bubble" :class="m.role">{{ m.content }}</div>
            <div
              v-if="m.role === 'assistant' && linksFor(m.content).length"
              class="mt-1 d-flex flex-wrap gap-1"
            >
              <button
                v-for="d in linksFor(m.content)"
                :key="d.slug"
                type="button"
                class="btn btn-sm btn-outline-secondary rounded-pill"
                @click="flyTo(d.slug)"
              >
                ✈️ {{ d.flag }} {{ d.title }}
              </button>
            </div>
          </div>

          <div v-if="loading" class="text-start mb-2">
            <div class="bubble assistant typing-dots" aria-label="Assistant is typing">
              <span></span><span></span><span></span>
            </div>
          </div>
          <div v-if="error" class="small text-danger">{{ error }}</div>
        </div>

        <div class="p-2 d-flex gap-2 border-top chat-input-bar">
          <input
            v-model.trim="input"
            type="text"
            class="form-control"
            maxlength="500"
            placeholder="Ask about trips, budget, dates…"
            @keyup.enter="send"
          />
          <button
            type="button"
            class="btn btn-aurora px-3"
            aria-label="Send message"
            :disabled="loading || !input"
            @click="send"
          >
            ➤
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script>
import destinations from '@/data/destinations'

export default {
  name: 'ChatWidget',
  data() {
    return {
      open: false,
      input: '',
      loading: false,
      error: '',
      messages: [
        {
          role: 'assistant',
          content: 'مرحبا! 👋 Hi! Tell me your budget, trip length or what you like (sea, culture, mountains…) and I will suggest a trip.',
        },
      ],
    }
  },
  methods: {
    linksFor(text) {
      const t = text.toLowerCase()
      return destinations.filter((d) => t.includes(d.title.toLowerCase()))
    },
    flyTo(slug) {
      this.open = false
      this.$store.dispatch('flyToDestination', { slug, router: this.$router })
    },
    async send() {
      if (!this.input || this.loading) return
      this.error = ''
      this.messages.push({ role: 'user', content: this.input })
      this.input = ''
      this.loading = true
      this.scroll()
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: this.messages.slice(1) }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Request failed')
        this.messages.push({ role: 'assistant', content: data.reply })
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
        this.scroll()
      }
    },
    scroll() {
      this.$nextTick(() => {
        const el = this.$refs.list
        if (el) el.scrollTop = el.scrollHeight
      })
    },
  },
}
</script>

<style scoped>
.chat-fab {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1040;
  height: 52px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: linear-gradient(135deg, var(--navy) 0%, var(--primary) 100%);
  color: #ffffff;
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-shadow: var(--shadow-glow);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.chat-fab:hover {
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 16px 34px -6px rgba(2, 132, 199, 0.55);
}

.chat-panel {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1040;
  width: min(390px, calc(100vw - 24px));
  height: min(540px, calc(100vh - 36px));
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-3d-hover);
  transform-origin: bottom right;
}

.chat-head {
  background: linear-gradient(135deg, var(--navy) 0%, #0284c7 100%);
}

.online-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.25);
}

.close-btn {
  width: 30px;
  height: 30px;
  padding: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

.chat-list {
  flex: 1;
  overflow-y: auto;
}

.chat-input-bar {
  background: var(--surface);
}

.msg-item {
  animation: msgIn 0.2s ease;
}

.bubble {
  display: inline-block;
  max-width: 90%;
  padding: 9px 13px;
  border-radius: 14px;
  white-space: pre-wrap;
  text-align: start;
  font-size: 0.92rem;
}

.bubble.user {
  background: linear-gradient(135deg, var(--primary), var(--primary-2));
  color: #fff;
  border-bottom-right-radius: 4px;
}

.bubble.assistant {
  background: var(--bg-subtle);
  color: var(--ink);
  border: 1px solid var(--glass-border);
  border-bottom-left-radius: 4px;
}

.typing-dots {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 12px 14px;
}

.typing-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary);
  animation: dotBounce 1.1s infinite ease-in-out;
}

.typing-dots span:nth-child(2) {
  animation-delay: 0.15s;
}

.typing-dots span:nth-child(3) {
  animation-delay: 0.3s;
}

.chat-pop-enter-active,
.chat-pop-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.chat-pop-enter-from,
.chat-pop-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(10px);
}

@keyframes msgIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes dotBounce {
  0%,
  80%,
  100% {
    opacity: 0.35;
    transform: translateY(0);
  }
  40% {
    opacity: 1;
    transform: translateY(-4px);
  }
}
</style>
