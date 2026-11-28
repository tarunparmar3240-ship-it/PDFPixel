// Tools.jsx
// WHY: There are 8 tools but they only show on the home page. A dedicated
//      "/tools" page is important for SEO and lets users see all tools at once.
// HOW: Tool cards grid — same data as Home.jsx but on a dedicated page.
// WHEN: Rendered when user visits /tools.

const tools = [
  { name: 'Merge PDF', desc: 'Combine many PDFs into one', icon: '📑', href: '/merge-pdf' },
  { name: 'Split PDF', desc: 'Separate one PDF into pages', icon: '✂️', href: '/split-pdf' },
  { name: 'Image to PDF', desc: 'Turn JPG and PNG into a PDF', icon: '🖼️', href: '/image-to-pdf' },
  { name: 'PDF to Image', desc: 'Save every page as an image', icon: '📷', href: '/pdf-to-image' },
  { name: 'Rotate PDF', desc: 'Turn pages the right way up', icon: '🔄', href: '/rotate-pdf' },
  { name: 'Delete Pages', desc: 'Remove pages you don’t need', icon: '🗑️', href: '/delete-pages' },
  { name: 'Reorder Pages', desc: 'Drag pages into a new order', icon: '↕️', href: '/reorder-pages' },
  { name: 'Add Page Numbers', desc: 'Number every page in one go', icon: '🔢', href: '/page-numbers' },
]

function Tools() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900 mb-4">All Free PDF Tools</h1>
      <p className="mb-12 text-gray-600">
        Use all tools for free right in your browser. No signup required, no files sent to a server.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <a
            key={tool.name}
            href={tool.href}
            className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:shadow-md hover:border-[#4D64FF] border-transparent"
          >
            <div className="flex h-32 items-center justify-center rounded-xl bg-[#f9f6f1] text-5xl mb-4">
              <span aria-hidden="true">{tool.icon}</span>
            </div>
            <h3 className="text-base font-medium text-gray-900">{tool.name}</h3>
            <p className="mt-2 text-sm text-gray-600">{tool.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Tools