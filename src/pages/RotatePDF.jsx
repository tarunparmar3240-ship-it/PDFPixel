// RotatePDF.jsx
// WHY: User PDF ki pages ko rotate karna chahte hai (90/180/270 degree).
//      pdf-lib ki setRotation method use karke in-memory rotation karo.
//      downloadPdf utility use ki hai taaki download code duplicate na ho.
// HOW: FileDropzone se 1 file lo -> PDFDocument.load -> har page par
//      setRotation(angle) -> save -> downloadPdf.
// WHEN: Jab user /rotate-pdf route par aata hai.

import { useState } from 'react'
import { PDFDocument, degrees } from 'pdf-lib'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function RotatePDF() {
  const [files, setFiles] = useState([])
  const [isRotating, setIsRotating] = useState(false)
  // Rotation angle in degrees (0, 90, 180, 270)
  const [angle, setAngle] = useState(90)

  const handleRotate = async () => {
    if (files.length !== 1) {
      alert("Please select exactly 1 PDF file to rotate.")
      return
    }

    setIsRotating(true)
    try {
      const file = files[0]
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const pages = pdf.getPages()

      // Har page par rotation apply karo
      pages.forEach((page) => {
        page.setRotation(degrees(angle))
      })

      const rotatedPdfBytes = await pdf.save()
      downloadPdf(rotatedPdfBytes, 'rotated.pdf')
    } catch (error) {
      console.error('Rotate failed:', error)
      alert('Rotation failed. Check console.')
    } finally {
      setIsRotating(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Rotate PDF</h1>
      <p className="mt-3 text-gray-600">Turn pages the right way up.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} multiple={false} />
      </div>

      {files.length === 0 ? (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select a PDF file to rotate.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Rotation angle
          </label>
          <div className="mt-2 flex gap-4">
            {[90, 180, 270].map((deg) => (
              <label key={deg} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rotation"
                  value={deg}
                  checked={angle === deg}
                  onChange={() => setAngle(deg)}
                  className="text-[#4D64FF]"
                />
                {deg}°
              </label>
            ))}
          </div>

          <button
            onClick={handleRotate}
            disabled={isRotating}
            className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
          >
            {isRotating ? 'Rotating...' : 'Rotate PDF'}
          </button>
        </div>
      )}
    </section>
  )
}

export default RotatePDF