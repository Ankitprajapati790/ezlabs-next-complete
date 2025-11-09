import React from 'react'

const thumbs = new Array(7).fill(0).map((_, i) => ({ id: i, title: `Preview ${i + 1}` }))

export default function TopThumbnails() {
  return (
    <div className="thumbs-wrap" aria-hidden="true">
      <div className="thumbs-inner">
        {thumbs.map(t => (
          <div key={t.id} className="thumb" role="presentation" tabIndex={0}>
            <div className="thumb-preview" aria-hidden="true">{t.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
