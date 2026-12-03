// downloadPdf.jsx
// WHY: Har tool page mein same download code duplicate tha.
//      Ab ye custom mimeType support karta hai (PDFs aur images dono ke liye).
export default function downloadPdf(bytes, filename = 'output.pdf', mimeType = 'application/pdf') {
  const blob = new Blob([bytes], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
