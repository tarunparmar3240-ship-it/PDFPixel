const tools = [
  { name: 'Merge PDF', desc: 'Combine many PDFs into one', icon: '📑', href: '/merge-pdf' },
  { name: 'Split PDF', desc: 'Separate one PDF into pages', icon: '✂️', href: '/split-pdf' },
  { name: 'Image to PDF', desc: 'Turn JPG and PNG into a PDF', icon: '🖼️', href: '/image-to-pdf' },
  { name: 'PDF to Image', desc: 'Save every page as an image', icon: '📷', href: '/pdf-to-image' },
  { name: 'Rotate PDF', desc: 'Turn pages the right way up', icon: '🔄', href: '/rotate-pdf' },
  { name: 'Delete pages', desc: 'Remove pages you don’t need', icon: '🗑️', href: '/delete-pages' },
  { name: 'Reorder pages', desc: 'Drag pages into a new order', icon: '↕️', href: '/reorder-pages' },
  { name: 'Add page numbers', desc: 'Number every page in one go', icon: '🔢', href: '/page-numbers' },
]

import { Link } from 'react-router-dom'

function ToolCards() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center text-3xl font-semibold text-gray-900 sm:text-4xl">
        Free PDF tools, right in your browser
      </h2>
      <p className="mt-3 text-center text-gray-600">
        Your files never leave your device.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <Link
            key={tool.name}
            to={tool.href}
            className="rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-black/5 transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <h3 className="px-3 pt-3 pb-4 text-center text-base font-medium text-gray-900">
              {tool.name}
            </h3>
            <div className="flex h-32 items-center justify-center rounded-xl bg-[#f9f6f1] text-5xl">
              <span aria-hidden="true">{tool.icon}</span>
            </div>
            <p className="px-3 py-3 text-center text-sm text-gray-600">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ToolCards