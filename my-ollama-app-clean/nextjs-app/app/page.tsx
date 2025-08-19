'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User } from 'lucide-react'
import { motion } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      })

      const data = await response.json()
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message,
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠️ Oops! Something went wrong.' },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Animated background orbs */}
      <motion.div
        className="absolute -top-20 -left-20 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-40 right-10 w-[30rem] h-[30rem] bg-blue-500/30 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-1/3 w-72 h-72 bg-purple-500/20 rounded-full blur-2xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 py-6 flex flex-col flex-1 z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center text-white mb-6"
        >
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-400 to-blue-500 bg-clip-text text-transparent animate-text-shimmer">
            ⚡ Hyper AI Chat ⚡
          </h1>
          <p className="text-lg text-white/70 mt-2 font-light tracking-wide">
            Gen‑Z Vibes • Futuristic UI • Neon Aesthetics
          </p>
        </motion.div>

        {/* Chatbox */}
        <div className="flex-1 bg-white/10 backdrop-blur-xl rounded-3xl p-6 flex flex-col overflow-y-auto shadow-2xl border border-white/20">
          {messages.length === 0 ? (
            <div className="text-center text-white/60 py-20">
              <Bot size={60} className="mx-auto mb-4 animate-bounce" />
              <p className="text-2xl font-semibold">Start your futuristic convo 💫</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`flex items-start space-x-2 mb-5 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <Bot size={20} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-xs lg:max-w-xl px-5 py-4 rounded-2xl shadow-xl whitespace-pre-wrap transition-transform transform hover:scale-[1.05] duration-300 cursor-pointer backdrop-blur-md ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'bg-gradient-to-r from-gray-900 to-gray-800 text-white border border-white/10'
                  }`}
                >
                  {message.content}
                </div>
                {message.role === 'user' && (
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <User size={20} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))
          )}

          {isLoading && (
            <div className="flex items-center space-x-3 animate-pulse">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div className="bg-gray-800/80 text-white px-4 py-2 rounded-xl flex space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="mt-6 flex space-x-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your neon thoughts here..."
            className="flex-1 bg-white/20 text-white placeholder-white/50 px-5 py-3 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-pink-400 backdrop-blur-md shadow-lg"
            rows={1}
            disabled={isLoading}
          />
          <motion.button
            whileHover={{ scale: 1.15, rotate: 3 }}
            whileTap={{ scale: 0.95, rotate: -3 }}
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-gradient-to-r from-pink-500 to-purple-600 disabled:from-gray-500 disabled:to-gray-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl transition flex items-center"
          >
            <Send size={22} className="mr-2" />
            Send
          </motion.button>
        </div>
      </div>
    </main>
  )
}
