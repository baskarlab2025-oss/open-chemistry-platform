import type { Handler } from '@netlify/functions'
const RENDER_API = 'https://api.render.com/v1'
export const handler: Handler = async () => {
  try {
    const explicit = process.env.BACKEND_URL
    if (explicit) return { statusCode: 200, body: JSON.stringify({ backend_base_url: explicit }) }
    const serviceId = process.env.RENDER_SERVICE_ID
    const apiKey = process.env.RENDER_API_KEY
    if (!serviceId || !apiKey) return { statusCode: 200, body: JSON.stringify({ backend_base_url: null, reason: 'Missing env' }) }
    const resp = await fetch(`${RENDER_API}/services/${serviceId}`, { headers: { Authorization: `Bearer ${apiKey}` } })
    const j = await resp.json()
    const url = j.service?.url || j.url || null
    return { statusCode: 200, body: JSON.stringify({ backend_base_url: url }) }
  } catch (e:any) {
    return { statusCode: 200, body: JSON.stringify({ backend_base_url: null, error: e.message }) }
  }
}
