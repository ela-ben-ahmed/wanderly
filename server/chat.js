// Groq-powered travel assistant. The API key stays on the server (never in Vue code).
import destinations from '../src/data/destinations.js'

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'

const catalogue = destinations
  .map(
    (d) =>
      `- ${d.title} (${d.country}, ${d.region}) | $${d.price} per person | ${d.duration} | hotel: ${d.hotel.name} | page: /trip/${d.slug} | ${d.text}`,
  )
  .join('\n')

const SYSTEM_PROMPT = `You are Wanderly's friendly travel assistant.
Only recommend trips from this catalogue (prices are in USD per person, departure from Tunis):
${catalogue}

Rules:
- Answer in the same language and dialect as the user (Tunisian Arabic, Arabic, French or English).
- Never invent hotels, prices, flights or destinations that are not in the catalogue. If something is not there, say you don't have it.
- Keep answers short (max ~120 words), warm and practical. Suggest 1-3 trips that match budget, duration and interests.
- Flight and transfer times are indicative; visas, entry rules and the final price are confirmed when booking.
- Always write destination names exactly as in the catalogue so the app can link them.`

const hits = new Map() // naive per-IP rate limit: 20 requests / minute
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 60_000)
  list.push(now)
  hits.set(ip, list)
  return list.length > 20
}

export async function handleChat(req, res, env) {
  const send = (code, body) => {
    res.statusCode = code
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(body))
  }

  if (req.method !== 'POST') return send(405, { error: 'Method not allowed' })
  if (!env.GROQ_API_KEY) return send(500, { error: 'GROQ_API_KEY is missing in the .env file.' })
  if (limited(req.socket.remoteAddress || 'local')) return send(429, { error: 'Too many requests, wait a minute.' })

  let body = ''
  for await (const chunk of req) {
    body += chunk
    if (body.length > 20_000) return send(413, { error: 'Request too large' })
  }

  let messages
  try {
    messages = JSON.parse(body).messages
  } catch {
    return send(400, { error: 'Invalid JSON' })
  }
  if (!Array.isArray(messages)) return send(400, { error: 'messages must be an array' })

  const clean = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
  if (!clean.length) return send(400, { error: 'No message' })

  // Try the configured model first, then current Groq production models as fallbacks.
  const models = [env.GROQ_MODEL, 'openai/gpt-oss-120b', 'openai/gpt-oss-20b'].filter(Boolean)
  let lastError = 'Groq error'
  for (const model of models) {
    try {
      const payload = {
        model,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...clean],
        temperature: 0.5,
        max_tokens: 1500, // reasoning models also spend tokens on thinking
      }
      if (model.startsWith('openai/gpt-oss')) payload.reasoning_effort = 'low'
      const r = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.GROQ_API_KEY}` },
        body: JSON.stringify(payload),
      })
      const data = await r.json()
      if (r.ok) return send(200, { reply: data.choices?.[0]?.message?.content || '' })
      lastError = data?.error?.message || 'Groq error'
      if (r.status === 401) break // bad key: other models will not help
    } catch (e) {
      lastError = 'Could not reach Groq: ' + e.message
    }
  }
  return send(502, { error: lastError })
}
