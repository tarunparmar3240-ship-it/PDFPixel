// ImageToPDF.jsx
// WHY: User images (JPG/PNG) ko ek PDF mein convert karna chahte hai.
//      Browser mein directly process hota hai — koi server needed nahi.
// HOW: FileDropzone se images lenge → har image ko FileReader se dataURL mein
//      convert karo → jsPDF addImage() se har ek image ek page bana kar save karo.
//      downloadPdf utility use ki hai taaki download code duplicate na ho.
//      Async/await use kiya hai taaki sab images load ho kar add ho jayein,
//      phir PDF save ho (warna blank PDF download hoti hai).
// WHEN: Jab user /image-to-pdf route par aata hai.

import { useState } from 'react'
import { jsPDF } from 'jspdf'
import FileDropzone from '../components/FileDropzone/FileDropzone'
import downloadPdf from '../utils/downloadPdf'

function readFileAsDataURL(file) {
  // FileReader ek async Web API hai — Promise mein wrap karne se await possible hota hai
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = (e) => reject(e)
    reader.readAsDataURL(file)
  })
}

function ImageToPDF() {
  const [files, setFiles] = useState([])
  const [isConverting, setIsConverting] = useState(false)

  const handleConvert = async () => {
    if (files.length === 0) {
      alert("Please select at least 1 image.")
      return
    }
    setIsConverting(true)
    try {
      const pdf = new jsPDF()
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()

      // Har image ko ek-ek karke load karo (async, sequence mein)
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const dataURL = await readFileAsDataURL(file)

        await new Promise((resolve) => {
          const img = new Image()
          img.onload = () => {
            // Aspect ratio maintain karte hue image ko page pe fit karo
            const imgWidth = img.width
            const imgHeight = img.height
            const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight)
            const drawnWidth = imgWidth * ratio
            const drawnHeight = imgHeight * ratio

            // Center the image on the page
            const x = (pageWidth - drawnWidth) / 2
            const y = (pageHeight - drawnHeight) / 2

            // Pehli image pehle page pe, baaki images ke liye naya page add karo
            if (i > 0) {
              pdf.addPage()
            }

            pdf.addImage(img, 'PNG', x, y, drawnWidth, drawnHeight)
            resolve()
          }
          img.onerror = () => reject(new Error("Failed to load image"))
          img.src = dataURL
        })
      }

      // Sab images add hone ke baad hi PDF save karo
      const pdfOutput = pdf.output('arraybuffer')
      downloadPdf(pdfOutput, 'images.pdf')
    } catch (error) {
      console.error('Convert failed:', error)
      alert('Conversion failed. Check console.')
    } finally {
      setIsConverting(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Image to PDF</h1>
      <p className="mt-3 text-gray-600">Turn JPG and PNG into a PDF.</p>

      <div className="mt-10">
        <FileDropzone onFilesChange={setFiles} accept="image/*" multiple={true} />
      </div>

      {files.length > 0 ? (
        <div className="mt-8">
          <p className="text-sm text-gray-600">
            {files.length} image{'s'.repeat(files.length !== 1)} selected
          </p>
          <button
            onClick={handleConvert}
            disabled={isConverting}
            className="rounded-xl bg-[#4D64FF] px-10 py-4 text-lg text-white hover:bg-[#3b50cc] disabled:opacity-50"
          >
            {isConverting ? 'Converting...' : 'Convert to PDF'}
          </button>
        </div>
      ) : (
        <div className="mt-8 p-8 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
          <p className="text-gray-500">Select 1 or more images to convert to PDF.</p>
        </div>
      )}
    </section>
  )
}

export default ImageToPDF