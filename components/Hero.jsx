import React from 'react'

export default function Hero() {
  return (
    <div className="hero-block">
      <h2>Design • Build • Ship</h2>
      <p className="lead">We built this simplified page to match the Figma layout: large headline, thumbnail previews, and a clear contact area. The contact form posts to our secure server-side proxy to avoid CORS.</p>

      <div className="hero-card" aria-hidden>
        <div className="card-title">EZ Labs UI — Preview</div>
        <div className="card-body">Small preview tiles replicating the Figma artboards in a simplified form.</div>
      </div>
    </div>
  )
}
