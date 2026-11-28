// downloadPdf.js
// WHY: Har tool page (MergePDF, SplitPDF, RotatePDF, etc.) mein same download code
//      duplicate tha (Blob + createObjectURL + <a>.click). Ek utility se code reuse
//      hoga aur future mein koi change karna aasan ho jayega.
// HOW: Bytes ko Blob mein convert karta hai, temporary ObjectURL banta hai,
//      hidden <a> tag ke zariye trigger karta hai, phir cleanup karta hai.
// WHEN: Kisi bhi tool page par jab file download karni ho.

export default function downloadPdf(bytes, filename = 'output.pdf') {
  const blob = new Blob([bytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

