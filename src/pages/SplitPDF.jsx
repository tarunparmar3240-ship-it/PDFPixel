// SplitPDF.jsx
// WHY: PDF split karna chahte hain — user selected pages extract kar ke
//      naya PDF bana sake, ya har page ko alag-alag PDF bana sake.
// HOW: FileDropzone se file lenge, pdf-lib se pages extract karenge.
//      Do modes: "Extract pages" (range) ya "Split into single pages".
//      downloadPdf utility use ki hai taaki download code duplicate na ho.
// WHEN: Jab user /split-pdf route par aata hai.

import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function SplitPDF() {
  const [files, setFiles] = useState([])
  const [isSplitting, setIsSplitting] = useState(false)
  // Mode: 'range' = specific pages, 'all' = each page separate PDF
  const [mode, setMode] = useState('range')
  // Range input for 'range' mode
  const [pageRange, setPageRange] = useState('')

  const downloadBlob = (bytes, filename) => {
    downloadPdf(bytes, filename)
  }

  const handleSplit = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file to split.")
      return
    }
    if (mode === 'range' && !pageRange.trim()) {
      alert("Enter page range (e.g., 1-3, 5, 7-9)")
      return
    }

    setIsSplitting(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const totalPages = pdf.getPageCount()

      // Parse page range string (e.g., "1-3, 5" -> [0,1,2,4] zero-indexed)
      const getPageIndices = () => {
        if (mode === 'all') return pdf.getPageIndices()
        const indices = new Set()
        pageRange.split(',').forEach(part => {
          const [start, end] = part.trim().split('-').map(n => parseInt(n, 10))
          if (isNaN(start)) return
          const s = Math.max(1, start)
          const e = end ? Math.min(totalPages, end) : s
          for (let i = s; i <= e; i++) indices.add(i - 1) // zero-indexed
        })
        return Array.from(indices).sort((a, b) => a - b)
      }

      const indices = getPageIndices()
      if (indices.length === 0) {
        alert("No valid pages in range. Total pages: " + totalPages)
        return
      }

      if (mode === 'all') {
        // Each page as separate PDF
        for (const idx of indices) {
          const newPdf = await PDFDocument.create()
          const [copied] = await newPdf.copyPages(pdf, [idx])
          newPdf.addPage(copied)
          const bytes = await newPdf.save()
          downloadBlob(bytes, `page-${idx + 1}.pdf`)
        }
      } else {
        // Single PDF with selected pages
        const newPdf = await PDFDocument.create()
        const copied = await newPdf.copyPages(pdf, indices)
        copied.forEach(p => newPdf.addPage(p))
        const bytes = await newPdf.save()
        downloadBlob(bytes, 'split.pdf')
      }
    } catch (error) {
      console.error('Split failed:', error)
      alert('Split failed. Check console.')
    } finally {
      setIsSplitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Split PDF</h1>
      <p className="mt-3 text-gray-600">Extract pages or split into separate files.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 0 ? (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select a PDF file to split.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {/* Mode selector */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="range"
                checked={mode === 'range'}
                onChange={() => setMode('range')}
                className="text-[#4D64FF]"
              />
              Extract specific pages (e.g., 1-3, 5)
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="all"
                checked={mode === 'all'}
                onChange={() => setMode('all')}
                className="text-[#4D64FF]"
              />
              Split into single pages
            </label>
          </div>

          {/* Page range input (only for 'range' mode) */}
          {mode === 'range' && (
            <input
              type="text"
              value={pageRange}
              onChange={e => setPageRange(e.target.value)}
              placeholder="Page range: 1-3, 5, 7-9"
              className="w-full max-w-md rounded-lg border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:ring-[#4D64FF]"
            />
          )}

          <button
            onClick={handleSplit}
            disabled={isSplitting}
            className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
          >
            {isSplitting ? 'Splitting...' : 'Split PDF'}
          </button>
        </div>
      )}
    </section>
  )
}

export default SplitPDF