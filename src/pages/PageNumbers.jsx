// PageNumbers.jsx
// WHY: User PDF ki har page par page number add karna chahte hai.
//      pdf-lib ka drawText() use karke text overlay karo.
// HOW: FileDropzone se file lenge -> PDFDocument.load -> har page par
//      drawText(pageNumber) position + font size ke saath -> save -> downloadPdf.
// WHEN: Jab user /page-numbers route par aata hai.

import { useState } from 'react'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function PageNumbers() {
  const [files, setFiles] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  // Position options
  const [position, setPosition] = useState('bottom-center') // 'bottom-center', 'bottom-right', 'top-center', 'top-right'
  const [fontSize, setFontSize] = useState(12)

  const handleAddNumbers = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file.")
      return
    }

    setIsAdding(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const pages = pdf.getPages()
      const totalPages = pages.length

      // Embed standard font (Helvetica)
      const font = await pdf.embedFont(StandardFonts.Helvetica)

      pages.forEach((page, index) => {
        const pageNum = index + 1
        const text = `${pageNum}`

        // Measure text width for centering
        const textWidth = font.widthOfTextAtSize(text, fontSize)
        const { width, height } = page.getSize()

        // Calculate position based on selection
        let x, y
        const margin = 30 // margin from edge

        switch (position) {
          case 'bottom-center':
            x = (width - textWidth) / 2
            y = margin
            break
          case 'bottom-right':
            x = width - textWidth - margin
            y = margin
            break
          case 'top-center':
            x = (width - textWidth) / 2
            y = height - margin - fontSize
            break
          case 'top-right':
            x = width - textWidth - margin
            y = height - margin - fontSize
            break
          default:
            x = (width - textWidth) / 2
            y = margin
        }

        // Draw page number on page
        page.drawText(text, {
          x,
          y,
          size: fontSize,
          font,
          color: rgb(0, 0, 0), // black
        })
      })

      const bytes = await pdf.save()
      downloadPdf(bytes, 'page-numbered.pdf')
    } catch (error) {
      console.error('Add page numbers failed:', error)
      alert('Failed to add page numbers. Check console.')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Add Page Numbers</h1>
      <p className="mt-3 text-gray-600">Number every page in one go.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 0 ? (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select a PDF file to add page numbers.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Position
            </label>
            <select
              value={position}
              onChange={e => setPosition(e.target.value)}
              className="w-full max-w-md rounded-lg border-gray-300 px-4 py-2 focus:border-[#4D64FF] focus:ring-[#4D64FF]"
            >
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Size: {fontSize}
            </label>
            <input
              type="range"
              min="8"
              max="24"
              value={fontSize}
              onChange={e => setFontSize(parseInt(e.target.value))}
              className="w-full max-w-md h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#4D64FF]"
            />
          </div>

          <button
            onClick={handleAddNumbers}
            disabled={isAdding}
            className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
          >
            {isAdding ? 'Adding Numbers...' : 'Add Page Numbers'}
          </button>
        </div>
      )}
    </section>
  )
}

export default PageNumbers