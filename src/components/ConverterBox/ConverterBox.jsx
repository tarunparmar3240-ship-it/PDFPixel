// ConverterBox.jsx — Responsive version
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Converter from '../../assets/converter.png'

function ConverterBox() {
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()
  // ... (handleFileSelect function same rahega)

  return (
    <div className='bg-white max-w-6xl mx-auto rounded-3xl flex items-center justify-center my-6 px-4'>
      <div className='border-dashed border w-full max-w-5xl p-6 md:p-16 flex flex-col items-center justify-center gap-6'>
        <img width={150} md={{width: 200}} src={Converter} alt="converter" />
        <div className='text-center space-y-2'>
          <h1 className='text-3xl md:text-5xl font-semibold'>PDF Converter For Pixel</h1>
          <p className='text-sm md:text-md text-gray-600'>Optimize your PDFs with our PixelPDF converter online</p>
        </div>

        <button
          onClick={() => document.getElementById('file-input')?.click()}
          className='bg-[#4D64FF] px-8 md:px-12 py-3 md:py-4 rounded-2xl text-white text-lg hover:bg-[#3b50cc] transition'
        >
          Choose a file
        </button>
        {/* ... input ... */}
      </div>
    </div>
  )
}


export default ConverterBox;
