'use client'

import { useState, useEffect } from 'react'

export default function FileUpload() {
  const [files, setFiles] = useState<string[]>([])

  // Charger depuis localStorage
  useEffect(() => {
    const stored = localStorage.getItem('files')
    if (stored) {
      setFiles(JSON.parse(stored))
    }
  }, [])

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem('files', JSON.stringify(files))
  }, [files])

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return

    const newFiles = Array.from(e.target.files).map(file => file.name)
    setFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (name: string) => {
    setFiles(files.filter(file => file !== name))
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow mt-6">
      <h3 className="text-lg font-semibold mb-4">📁 Stockage</h3>

      <input
        type="file"
        multiple
        onChange={handleUpload}
        className="mb-4"
      />

      <ul className="space-y-2">
        {files.map((file, index) => (
          <li key={index} className="flex justify-between items-center bg-gray-100 p-2 rounded">
            <span>{file}</span>
            <button
              onClick={() => removeFile(file)}
              className="text-red-500 hover:underline"
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}