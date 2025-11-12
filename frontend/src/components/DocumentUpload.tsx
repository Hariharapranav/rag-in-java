import { useState, ChangeEvent, FormEvent } from 'react'
import { uploadPDF, addURL } from '../services/api'

interface Document {
  type: 'pdf' | 'url'
  name?: string
  url?: string
  id: number | string
}

interface DocumentUploadProps {
  onDocumentAdded: (docInfo: Document) => void
  isProcessing: boolean
  setIsProcessing: (value: boolean) => void
}

function DocumentUpload({ onDocumentAdded, isProcessing, setIsProcessing }: DocumentUploadProps) {
  const [url, setUrl] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<Document[]>([])

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file')
      return
    }

    setIsProcessing(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await uploadPDF(formData)
      const docInfo: Document = {
        type: 'pdf',
        name: file.name,
        id: response.id || Date.now(),
      }
      
      setUploadedFiles(prev => [...prev, docInfo])
      onDocumentAdded(docInfo)
      alert('PDF uploaded successfully!')
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload PDF. Please try again.')
    } finally {
      setIsProcessing(false)
      e.target.value = ''
    }
  }

  const handleUrlSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!url.trim()) {
      alert('Please enter a valid URL')
      return
    }

    setIsProcessing(true)
    try {
      const response = await addURL(url)
      const docInfo: Document = {
        type: 'url',
        url: url,
        id: response.id || Date.now(),
      }
      
      setUploadedFiles(prev => [...prev, docInfo])
      onDocumentAdded(docInfo)
      setUrl('')
      alert('URL added successfully!')
    } catch (error) {
      console.error('URL error:', error)
      alert('Failed to add URL. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 h-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Add Documents</h2>
      
      <div className="bg-white p-5 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">📄 Upload PDF</h3>
        <label className="block cursor-pointer">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={isProcessing}
            className="hidden"
          />
          <div className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg text-center font-semibold transition-all duration-200 ${
            isProcessing 
              ? 'opacity-60 cursor-not-allowed' 
              : 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer'
          }`}>
            {isProcessing ? 'Uploading...' : 'Choose PDF File'}
          </div>
        </label>
      </div>

      <div className="relative text-center my-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative">
          <span className="bg-gray-50 px-4 text-gray-500 font-semibold">OR</span>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">🔗 Add URL</h3>
        <form onSubmit={handleUrlSubmit} className="flex flex-col gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/article"
            disabled={isProcessing}
            className={`w-full px-4 py-3 border-2 rounded-lg text-base transition-colors ${
              isProcessing 
                ? 'bg-gray-100 cursor-not-allowed border-gray-200' 
                : 'border-gray-300 focus:border-indigo-500 focus:outline-none'
            }`}
          />
          <button
            type="submit"
            disabled={isProcessing || !url.trim()}
            className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
              isProcessing || !url.trim()
                ? 'opacity-60 cursor-not-allowed'
                : 'hover:shadow-lg hover:-translate-y-0.5'
            }`}
          >
            {isProcessing ? 'Adding...' : 'Add URL'}
          </button>
        </form>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="bg-white p-5 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Added Documents</h3>
          <ul className="space-y-2">
            {uploadedFiles.map((file) => (
              <li 
                key={file.id}
                className="px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-600"
              >
                {file.type === 'pdf' ? '📄' : '🔗'} {file.name || file.url}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default DocumentUpload

