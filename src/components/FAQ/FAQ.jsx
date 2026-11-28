import { useState } from 'react'

const faqs = [
  {
    q: 'Are my files uploaded to a server?',
    a: 'No. Every tool runs inside your browser, so your PDFs and images never leave your device.',
  },
  {
    q: 'Is PixelPDF free to use?',
    a: 'Yes. All tools are free, and you don’t need to sign up or create an account.',
  },
  {
    q: 'How do I merge PDF files?',
    a: 'Open the Merge PDF tool, select two or more PDFs, and download the combined file. The pages follow the order you selected.',
  },
  {
    q: 'Can I combine images into a PDF?',
    a: 'Yes. Use the Image to PDF tool to turn one or more images into a single PDF, with one image per page.',
  },
  {
    q: 'What image formats are supported?',
    a: 'JPG, JPEG and PNG work with Image to PDF. PDF to Image saves your pages as PNG or JPG.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'There is no fixed limit. Because everything runs on your device, very large files can be slow on older phones and computers.',
  },
  {
    q: 'Does it work on my phone?',
    a: 'Yes. PixelPDF works in any modern mobile browser, with nothing to install.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-center text-3xl font-semibold text-gray-900 sm:text-4xl">
        Frequently Asked Questions
      </h2>

      <div className="mt-12 border-t border-gray-300">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div key={item.q} className="border-b border-gray-300">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-1 py-6 text-left text-lg text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`text-3xl leading-none font-light transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>

              {isOpen && (
                <p id={`faq-panel-${i}`} className="px-1 pb-6 leading-relaxed text-gray-600">
                  {item.a}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ