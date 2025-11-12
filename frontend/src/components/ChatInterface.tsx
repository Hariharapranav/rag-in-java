import { useState, useRef, useEffect, FormEvent, ChangeEvent } from 'react'
import { askQuestion } from '../services/api'

interface Document {
  type: 'pdf' | 'url'
  name?: string
  url?: string
  id: number | string
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatInterfaceProps {
  documents: Document[]
  isProcessing: boolean
}

function ChatInterface({ documents, isProcessing }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I can help you answer questions based on the documents you upload or URLs you add. Upload a PDF or add a URL to get started!',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    if (documents.length === 0) {
      alert('Please upload a PDF or add a URL first!')
      return
    }

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await askQuestion(userMessage)
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: response },
      ])
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full min-h-[600px]">
      <div className="flex justify-between items-center pb-4 border-b-2 border-gray-200 mb-5">
        <h2 className="text-2xl font-bold text-gray-800">💬 Chat</h2>
        {documents.length > 0 && (
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
            {documents.length} document{documents.length > 1 ? 's' : ''} loaded
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-5 bg-white rounded-xl mb-5 flex flex-col gap-4 max-h-[500px]">
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={`flex max-w-[80%] animate-fade-in ${
              message.role === 'user' ? 'self-end justify-end' : 'self-start justify-start'
            }`}
          >
            <div className={`px-4 py-3 rounded-2xl ${
              message.role === 'user'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-md'
                : 'bg-gray-100 text-gray-800 rounded-bl-md'
            }`}>
              {message.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex self-start justify-start max-w-[80%]">
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-gray-100">
              <div className="flex gap-1.5 py-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 bg-white p-4 rounded-xl shadow-lg">
        <input
          type="text"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          placeholder="Ask a question about your documents..."
          disabled={isLoading || isProcessing || documents.length === 0}
          className={`flex-1 px-4 py-3 border-2 rounded-full text-base transition-colors ${
            isLoading || isProcessing || documents.length === 0
              ? 'bg-gray-100 cursor-not-allowed border-gray-200'
              : 'border-gray-300 focus:border-indigo-500 focus:outline-none'
          }`}
        />
        <button
          type="submit"
          disabled={isLoading || isProcessing || !input.trim() || documents.length === 0}
          className={`bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-200 whitespace-nowrap ${
            isLoading || isProcessing || !input.trim() || documents.length === 0
              ? 'opacity-60 cursor-not-allowed'
              : 'hover:shadow-lg hover:-translate-y-0.5'
          }`}
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default ChatInterface

