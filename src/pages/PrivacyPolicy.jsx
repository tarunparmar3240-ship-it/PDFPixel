// PrivacyPolicy.jsx
// WHY: Navbar and Footer "Privacy Policy" link was 404. Public site needs a
//      privacy policy, and Google AdSense/ads require it. Highlights the USP:
//      "files never leave your device."
// HOW: Simple React component with privacy sections in English.
// WHEN: Rendered when user visits /privacy-policy.

function PrivacyPolicy() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900 mb-8">Privacy Policy</h1>
      <p className="mb-6 text-gray-700">
        Last updated: November 2026
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Your Data</h2>
      <p className="mb-6 text-gray-700 leading-relaxed">
        PixelPDF does not use any server to process your files. All processing
        happens in your browser (client-side). None of your files are uploaded to
        our servers, and we do not have access to your PDFs or images.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. What We Don't Collect</h2>
      <ul className="mb-6 list-disc list-inside text-gray-700 space-y-2">
        <li>We do not collect any content of your PDF files or images.</li>
        <li>We do not ask for any personal information (name, email, phone, etc.).</li>
        <li>We do not use cookies or trackers.</li>
        <li>We do not share data with third parties.</li>
      </ul>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. File Size Limit</h2>
      <p className="mb-6 text-gray-700 leading-relaxed">
        Since processing happens on your device, there is no fixed file size limit.
        However, very large files (over 100MB) may be slow on older devices.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Contact</h2>
      <p className="mb-6 text-gray-700">
        If you have any questions, contact us at:
        <br />
        <a href="mailto:tarunparmar3240@gmail.com" className="text-[#4D64FF] hover:underline">
          tarunparmar3240@gmail.com
        </a>
      </p>
    </section>
  )
}

export default PrivacyPolicy