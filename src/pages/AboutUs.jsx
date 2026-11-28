// AboutUs.jsx
// WHY: Navbar "About Us" link needs a real page. Users should know who built PixelPDF and why.
// HOW: Simple company/about page in English.
// WHEN: Rendered when user visits /about.

function AboutUs() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900 mb-8">About PixelPDF</h1>
      <p className="mb-6 text-gray-700 leading-relaxed">
        PixelPDF is a free, browser-based PDF toolkit that requires no signup or account. All tools run inside your browser, which means your files always stay safe on your own device.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
      <p className="mb-6 text-gray-700 leading-relaxed">
        To make PDF editing simple and accessible — no software to install, no account needed, no cost. Just open your browser and get started.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Features</h2>
      <ul className="mb-6 list-disc list-inside text-gray-700 space-y-2">
        <li>Client-side processing (files never go to a server)</li>
        <li>No signup or login required</li>
        <li>Completely free to use</li>
        <li>Mobile-friendly</li>
        <li>8+ PDF tools available</li>
      </ul>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact</h2>
      <p className="mb-6 text-gray-700">
        <a href="mailto:tarunparmar3240@gmail.com" className="text-[#4D64FF] hover:underline">
          tarunparmar3240@gmail.com
        </a>
      </p>
    </section>
  )
}

export default AboutUs