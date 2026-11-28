// ReorderPages.jsx
// WHY: User PDF ki pages ka order badalna chahte hai (e.g., page 3 pehle, page 1 baad mein).
//      pdf-lib ka copyPages + addPage use karke naya order banayega.
// HOW: FileDropzone se file lenge -> PDFDocument.load -> user input se naya order parse karo ->
//      copyPages + addPage usi order mein -> save -> downloadPdf.
// WHEN: Jab user /reorder-pages route par aata hai.

import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function ReorderPages() {
  const [files, setFiles] = useState([])
  const [isReordering, setIsReordering] = useState(false)
  // User input: "3, 1, 2" means new order: old page 3, old page 1, old page 2
  const [pageOrder, setPageOrder] = useState('')

  const handleReorder = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file.")
      return
    }
    if (!pageOrder.trim()) {
      alert("Enter new page order (e.g., 3, 1, 2)")
      return
    }

    setIsReordering(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const totalPages = pdf.getPageCount()

      // Parse comma-separated order string -> zero-indexed indices
      const inputIndices = pageOrder
        .split(',')
        .map(s => parseInt(s.trim(), 10))
        .filter(n => !isNaN(n))

      // Validate: all pages 1..totalPages present exactly once
      if (inputIndices.length !== totalPages) {
        alert(`You must include all ${totalPages} pages exactly once.`)
        return
      }
      const sortedCopy = [...inputIndices].sort((a, b) => a - b)
      for (let i = 1; i <= totalPages; i++) {
        if (sortedCopy[i - 1] !== i) {
          alert(`Page order must contain every page 1-${totalPages} exactly once.`)
          return
        }
      }

      const indices = inputIndices.map(n => n - 1) // to zero-indexed

      // Build new PDF with pages in new order
      const newPdf = await PDFDocument.create()
      const copied = await newPdf.copyPages(pdf, indices)
      copied.forEach((page) => newPdf.addPage(page))

      const bytes = await newPdf.save()
      downloadPdf(bytes, 'reordered.pdf')
    } catch (error) {
      console.error('Reorder failed:', error)
      alert('Reorder failed. Check console.')
    } finally {
      setIsReordering(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Reorder Pages</h1>
      <p className="mt-3 text-gray-600">Drag pages into a new order.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 0 ? (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select a PDF file to reorder.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <input
            type="text"
            value={pageOrder}
            onChange={e => setPageOrder(e.target.value)}
            placeholder="New order: 3, 1, 2 (comma separated)"
            className="w-full max-w-md rounded-lg border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:ring-[#4D64FF]"
          />
          <p className="text-xs text-gray-500">
            Example: "3, 1, 2" puts old page 3 first, then old page 1, then old page 2.
          </p>
          <button
            onClick={handleReorder}
            disabled={isReordering}
            className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
          >
            {isReordering ? 'Reordering...' : 'Reorder Pages'}
          </button>
        </div>
      )}
    </section>
  )
}

export default ReorderPages