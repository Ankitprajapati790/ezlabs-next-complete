const EXTERNAL_API = 'https://vernanbackend.ezlab.in/api/contact-us/'

export async function POST(request) {
  try {
    const body = await request.json()

    // Basic server-side validation mirroring front-end
    if (!body.name || !body.email || !body.phone || !body.message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    }

    // Proxy the request to external API server-side to avoid CORS and expose no client key
    const res = await fetch(EXTERNAL_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const text = await res.text()
    const contentType = res.headers.get('content-type') || ''

    // Pass through the response status and body
    return new Response(text, {
      status: res.status,
      headers: { 'Content-Type': contentType || 'application/json' }
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server error', details: err.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
  }
}
