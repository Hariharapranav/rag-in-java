import { useState } from 'react'
import DocumentUpload from './components/DocumentUpload'
import ChatInterface from './components/ChatInterface'

interface Document {
  type: 'pdf' | 'url'
  name?: string
  url?: string
  id: number | string
}

function App() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const handleDocumentAdded = (docInfo: Document) => {
    setDocuments(prev => [...prev, docInfo])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-5">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[calc(100vh-40px)] flex flex-col">
        <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-8 text-center">
          <h1 className="text-4xl font-bold mb-2">📚 RAG Chat</h1>
          <p className="text-lg opacity-90">Upload documents or add URLs to start asking questions</p>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          <div className="lg:col-span-1">
            <DocumentUpload 
              onDocumentAdded={handleDocumentAdded}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </div>

          <div className="lg:col-span-2">
            <ChatInterface 
              documents={documents}
              isProcessing={isProcessing}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

