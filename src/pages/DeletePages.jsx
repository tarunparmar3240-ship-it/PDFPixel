// DeletePages.jsx
// WHY: User PDF se unwanted pages hata sakta hai.
//      pdf-lib ka removePage() method directly pages delete karta hai.
//      downloadPdf utility use ki hai taaki download code duplicate na ho.
// HOW: FileDropzone se 1 file lo -> PDFDocument.load -> user input se page
//      indices nikalo -> removePage() -> save -> downloadPdf.
// WHEN: Jab user /delete-pages route par aata hai.

import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function DeletePages() {
  const [files, setFiles] = useState([])
  const [isDeleting, setIsDeleting] = useState(false)
  // User input: "1-3, 5" format mein (1-indexed, zero-indexed mein convert karenge)
  const [pageRange, setPageRange] = useState('')

  const handleDelete = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file.")
      return
    }
    if (!pageRange.trim()) {
      alert("Enter page range to delete (e.g., 1-3, 5)")
      return
    }

    setIsDeleting(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const totalPages = pdf.getPageCount()

      // Parse range -> zero-indexed indices
      const toDelete = new Set()
      pageRange.split(',').forEach(part => {
        const [start, end] = part.trim().split('-').map(n => parseInt(n, 10))
        if (isNaN(start)) return
        const s = Math.max(1, start)
        const e = end ? Math.min(totalPages, end) : s
        for (let i = s; i <= e; i++) toDelete.add(i - 1)
      })

      if (toDelete.size === 0) {
        alert("No valid pages. Total pages: " + totalPages)
        return
      }
      if (toDelete.size >= totalPages) {
        alert("Cannot delete all pages.")
        return
      }

      // Remove pages (reverse order so indices don't shift mid-delete)
      Array.from(toDelete)
        .sort((a, b) => b - a)
        .forEach(idx => pdf.removePage(idx))

      const bytes = await pdf.save()
      downloadPdf(bytes, 'deleted-pages.pdf')
    } catch (error) {
      console.error('Delete failed:', error)
      alert('Delete failed. Check console.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Delete Pages</h1>
      <p className="mt-3 text-gray-600">Remove pages you don't need.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 0 ? (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select a PDF file to delete pages from.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <input
            type="text"
            value={pageRange}
            onChange={e => setPageRange(e.target.value)}
            placeholder="Pages to delete: 1-3, 5, 7-9"
            className="w-full max-w-md rounded-lg border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:ring-[#4D64FF]"
          />
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-xl bg-red-600 px-10 py-4 text-lg text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? 'Deleting...' : 'Delete Pages'}
          </button>
        </div>
      )}
    </section>
  )
}

export default DeletePages