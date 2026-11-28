// Contact.jsx
// WHY: The "Contact" link needs a proper page with a working form.
// HOW: Simple controlled form. Since there is no backend, submitting opens the
//      user's email client with the message pre-filled (mailto fallback).
// WHEN: Rendered when user visits /contact.

import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — open the user's email client with the message pre-filled.
    const subject = encodeURIComponent(`PixelPDF contact from ${form.name || 'visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:tarunparmar3240@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900 mb-4 text-center">Contact Us</h1>
      <p className="mb-10 text-center text-gray-700 leading-relaxed">
        Have a question, suggestion, or feedback? Send us a message.
      </p>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Your message"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[#4D64FF] px-6 py-3 text-white hover:bg-[#3b50cc] transition"
        >
          Send Message
        </button>

        {sent && (
          <p className="text-sm text-green-600 text-center">
            Your email app should open now. If not, email us directly at tarunparmar3240@gmail.com
          </p>
        )}
      </form>
    </section>
  )
}

export default Contact
