// PDFToImage.jsx
// WHY: User PDF ki har page ko image (PNG/JPG) mein convert karna chahte hai.
// HOW: pdf.js library se PDF load -> canvas par render -> toDataURL -> download.
// WHEN: Jab user /pdf-to-image route par aata hai.

import { useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs'
// ?url tells Vite to give us the packaged worker file's URL (handles bundling/hashing).
// pdf.js v4+ ka worker alag chalta hai; workerSrc set karna zaroori hai warna
// "No GlobalWorkerOptions.workerSrc specified" error aata hai.
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import FileDropzone from '../components/FileDropzone/FileDropzone'

// Worker ko ek baar globally point karo — module load hote hi.
pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

function PDFToImage() {
  const [files, setFiles] = useState([])
  const [isRendering, setIsRendering] = useState(false)
  const [selectedPage, setSelectedPage] = useState(1)
  const [dpi, setDPI] = useState(150)
  const [format, setFormat] = useState('png')
  const [totalPages, setTotalPages] = useState(1)

  const handleRender = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file.")
      return
    }

    setIsRendering(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()

      // FIXED: pdfjsLib.getDocument use karo
      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(arrayBuffer)
      }).promise

      setTotalPages(pdf.numPages)

      const pageNum = Math.min(Math.max(selectedPage, 1), pdf.numPages)
      const page = await pdf.getPage(pageNum)

      const dpiNum = Math.max(1, Math.min(300, dpi))
      const viewport = page.getViewport({ scale: dpiNum / 72 })

      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      canvas.width = viewport.width
      canvas.height = viewport.height

      await page.render({
        canvasContext: ctx,
        viewport: viewport
      }).promise

      const dataURL = canvas.toDataURL(`image/${format}`)
      const link = document.createElement('a')
      link.download = `page-${pageNum}.${format}`
      link.href = dataURL
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Render failed:', error)
      alert('Failed to render PDF as image. Check console.')
    } finally {
      setIsRendering(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">PDF to Image</h1>
      <p className="mt-3 text-gray-600">Save every page as an image.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 1 && (
        <>
        <div className="mt-8 space-y-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select page
          </label>
          <input
            type="range"
            min="1"
            max={totalPages}
            value={selectedPage}
            onChange={e => setSelectedPage(parseInt(e.target.value))}
            className="w-full max-w-md h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#4D64FF]"
          />
          <p className="text-xs text-gray-500">
            Page {selectedPage} of {totalPages}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            DPI (quality)
          </label>
          <input
            type="range"
            min="72"
            max="300"
            value={dpi}
            onChange={e => setDPI(parseInt(e.target.value))}
            className="w-full max-w-md h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#4D64FF]"
          />
          <p className="text-xs text-gray-500">
            Higher DPI = better quality but larger file
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Format
          </label>
          <select
            value={format}
            onChange={e => setFormat(e.target.value)}
            className="w-full max-w-md rounded-lg border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:ring-[#4D64FF]"
          >
            <option value="png">PNG (recommended, lossless)</option>
            <option value="jpeg">JPEG (smaller, lossy)</option>
          </select>
        </div>

        <button
          onClick={handleRender}
          disabled={isRendering}
          className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
        >
          {isRendering ? 'Rendering...' : 'Render to Image'}
        </button>
      </>
      )}
    </section>
  )
}

export default PDFToImage