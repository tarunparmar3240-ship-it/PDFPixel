import { useState } from 'react';

function ToolPage({ title, description }) {
  const [files, setFiles] = useState([])

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">{title}</h1>
      <p className="mt-3 text-gray-600">{description}</p>

      <div className="mt-10 rounded-2xl border-2 border-dashed border-gray-300 bg-white p-10 text-center">
        <p className="text-gray-500">Drop your files here (coming soon)</p>
        <button className="mt-6 rounded-xl bg-[#4D64FF] px-6 py-3 text-white">
          Choose files
        </button>
      </div>

      {files.length > 0 && (
        <ul className="mt-6 space-y-2">
          {files.map((f, i) => (
            <li key={i} className="text-sm text-gray-700">{f.name}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ToolPage