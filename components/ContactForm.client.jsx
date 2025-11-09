'use client'
import React, { useState } from 'react'

const API_ROUTE = '/api/contact' // server-side proxy route

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [serverMessage, setServerMessage] = useState('')

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!re.test(form.email)) e.email = 'Enter a valid email'
    }
    if (!form.phone.trim()) e.phone = 'Phone is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerMessage('')
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length) return

    setStatus('loading')
    try {
      const res = await fetch(API_ROUTE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (res.ok) {
        await res.json()
        setServerMessage('Form Submitted')
        setStatus('success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        const txt = await res.text()
        setServerMessage('Server error: ' + (txt || res.statusText))
        setStatus('error')
      }
    } catch (err) {
      setServerMessage('Network error: ' + err.message)
      setStatus('error')
    }
  }

  function updateField(k, v) {
    setForm(prev => ({ ...prev, [k]: v }))
    setErrors(prev => ({ ...prev, [k]: undefined }))
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate aria-live="polite">
      <div className="row">
        <label style={{ flex: 1 }} htmlFor="name">
          <span>Name</span>
          <input id="name" name="name" value={form.name} onChange={e => updateField('name', e.target.value)} placeholder="Your name" aria-required="true" />
          {errors.name && <div className="error" role="alert">{errors.name}</div>}
        </label>
        <label style={{ flex: 1 }} htmlFor="email">
          <span>Email</span>
          <input id="email" name="email" type="email" value={form.email} onChange={e => updateField('email', e.target.value)} placeholder="you@example.com" aria-required="true" />
          {errors.email && <div className="error" role="alert">{errors.email}</div>}
        </label>
      </div>

      <label htmlFor="phone">
        <span>Phone</span>
        <input id="phone" name="phone" value={form.phone} onChange={e => updateField('phone', e.target.value)} placeholder="Mobile or phone" aria-required="true" />
        {errors.phone && <div className="error" role="alert">{errors.phone}</div>}
      </label>

      <label htmlFor="message">
        <span>Message</span>
        <textarea id="message" name="message" value={form.message} onChange={e => updateField('message', e.target.value)} rows={5} placeholder="Tell us about your project" aria-required="true" />
        {errors.message && <div className="error" role="alert">{errors.message}</div>}
      </label>

      <div className="actions">
        <button type="submit" className="btn" disabled={status === 'loading'} aria-disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending...' : 'Send Message'}
        </button>
        <button type="button" className="btn ghost" onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setErrors({}); setServerMessage(''); setStatus('idle') }}>
          Reset
        </button>
      </div>

      {serverMessage && (
        <div className={`server-message ${status === 'success' ? 'success' : 'error'}`} role="status" aria-live="polite">
          {serverMessage}
        </div>
      )}
    </form>
  )
}
