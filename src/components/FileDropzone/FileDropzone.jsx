import React, { useRef, useState } from 'react'

const FileDropzone = ({accept = 'application/pdf', multiple = true, onFilesChange}) => {
    // files = currently selected File objects (browser native File type)
    const [files, setFiles] = useState([]);
    // isDragging = visual highlight state while user drags over the box
    const [isDragging, setInDragging] = useState(false);
    // hidden input ref - we trigger .click() programmatically from the styled button
    const inputRef = useRef(null)

    // --- Core logic: merge new selection with existing (avoid duplicates by name+size) ---
  const addFiles = (incoming) => {
    const list = Array.from(incoming || [])
    const merged = [...files]
    list.forEach((f) => {
      if (!merged.some((x) => x.name === f.name && x.size === f.size)) {
        merged.push(f)
      }
    })
    setFiles(merged)
    onFilesChange?.(merged)
  }

  const removeFile = (index) => {
    const next = files.filter((_, i) => i !== index)
    setFiles(next)
    onFilesChange?.(next)
  }

   // --- Drag handlers ---
  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true) }
  const onDragLeave = () => setIsDragging(false)
  const onDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <div className="w-full">
      {/* Drop area */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition
          ${isDragging ? 'border-[#4D64FF] bg-blue-50' : 'border-gray-300 bg-white hover:border-[#4D64FF]'}`}
      >
        <p className="text-lg text-gray-700">
          Drag & drop files here, or <span className="text-[#4D64FF] underline">browse</span>
        </p>
        <p className="mt-2 text-sm text-gray-500">Supported: PDF (max 100MB)</p>
        {/* Hidden native file input — triggered by clicking the box */}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => { addFiles(e.target.files); e.target.value = '' }}
        />
      </div>

      {/* Selected files list */}
      {files.length > 0 && (
        <ul className="mt-6 space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-2">
              <span className="truncate text-sm text-gray-700">{f.name} ({(f.size / 1024 / 1024).toFixed(2)} MB)</span>
              <button
                onClick={() => removeFile(i)}
                className="ml-4 text-red-500 hover:text-red-700"
                aria-label="Remove file"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FileDropzone