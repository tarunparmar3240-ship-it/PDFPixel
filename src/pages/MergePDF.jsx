// MergePDF.jsx
// WHY: Pehla REAL PDF tool. FileDropzone se files lenge, pdf-lib se merge karenge,
//      downloadPdf utility se download karega (duplicate code hataya).
// HOW: PDFDocument.create() -> copyPages -> addPage -> save -> downloadPdf utility.
// WHEN: /merge-pdf route pe.

import { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function MergePDF() {
  const [files, setFiles] = useState([])
  const [isMerging, setIsMerging] = useState(false)

  const handleMerge = async () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files to merge.")
      return
    }

    setIsMerging(true)
    try {
      const mergedPdf = await PDFDocument.create()

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await PDFDocument.load(arrayBuffer)
        const pageIndices = pdf.getPageIndices()
        const copiedPages = await mergedPdf.copyPages(pdf, pageIndices)
        copiedPages.forEach((page) => mergedPdf.addPage(page))
      }

      const mergedPdfBytes = await mergedPdf.save()
      downloadPdf(mergedPdfBytes, 'merged.pdf')
    } catch (error) {
      console.error('Merge failed:', error)
      alert('Something went wrong. Make sure all files are valid PDFs.')
    } finally {
      setIsMerging(false)
    }
  }

  // Empty state: koi file select nahi ki hui
  if (files.length === 0) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h1 className="text-4xl font-semibold text-gray-900">Merge PDF</h1>
        <p className="mt-3 text-gray-600">Combine multiple PDF files into one.</p>

        <div className="mt-10">
          <FileDropzone onFilesChange={setFiles} />
        </div>

        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50">
          <p className="text-gray-500">Select 2 or more PDF files to start merging.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Merge PDF</h1>
      <p className="mt-3 text-gray-600">Combine multiple PDF files into one.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} />
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={handleMerge}
          disabled={isMerging}
          className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
        >
          {isMerging ? 'Merging...' : 'Merge PDFs'}
        </button>
      </div>
    </section>
  )
}

export default MergePDF