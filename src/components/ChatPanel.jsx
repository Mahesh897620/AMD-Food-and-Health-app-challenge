import { useState, useRef, useEffect } from 'react'
import { X, Send, Loader2, MessageCircle } from 'lucide-react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { useNutrition } from '../context/NutritionContext'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_ANTHROPIC_API_KEY || ''
const genAI = new GoogleGenerativeAI(API_KEY)

export default function ChatPanel({ isOpen, onClose }) {
  const { userProfile } = useNutrition()
  
  const SYSTEM_PROMPT = `
You are NutriSense, a friendly AI nutritionist. Help users with food choices, healthy eating habits, meal planning, and nutrition questions.
The user's name is ${userProfile?.name || 'there'}. Their core health goal is to ${userProfile?.goal?.replace('_', ' ') || 'eat healthier'}.
Keep responses concise (2-4 sentences max). Be encouraging and practical. Focus on Indian dietary context when relevant.
`

  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm your NutriSense AI Nutritionist. How can I help you eat healthier today?" }
  ])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen])

  const handleSend = async (e) => {
    e.preventDefault()
    
    if (!inputText.trim() || isLoading) return

    if (!API_KEY) {
      setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Missing API Key! Please set VITE_ANTHROPIC_API_KEY in your .env.local file.' }])
      return
    }

    const newUserMessage = { role: 'user', content: inputText.trim() }
    const updatedMessages = [...messages, newUserMessage]
    
    setMessages(updatedMessages)
    setInputText('')
    setIsLoading(true)

    try {
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        systemInstruction: SYSTEM_PROMPT 
      })

      const history = updatedMessages.slice(1, -1).map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))

      const chat = model.startChat({ history })
      const result = await chat.sendMessage(newUserMessage.content)
      
      const responseText = result.response.text()

      setMessages(prev => [...prev, { role: 'assistant', content: responseText }])
    } catch (err) {
      console.error('Chat error:', err)
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error connecting to my brain. Please try again in a moment.' }])
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-24 right-6 w-[350px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100vh-120px)] bg-card border border-app rounded-2xl shadow-2xl flex flex-col overflow-hidden z-[100] animate-slide-up origin-bottom-right">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <MessageCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white leading-tight">Navi AI</h3>
            <p className="text-xs text-primary-100 opacity-90">Nutritionist</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          aria-label="Close Chat"
          className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-app-secondary custom-scrollbar">
        {messages.map((msg, index) => {
          const isUser = msg.role === 'user'
          return (
            <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                {!isUser && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shrink-0 mb-1">
                    <span className="text-[10px] text-white font-bold">AI</span>
                  </div>
                )}
                
                <div 
                  className={`px-4 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                    isUser 
                      ? 'bg-primary-500 text-white rounded-br-none' 
                      : 'bg-card text-app border border-app rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </div>
          )
        })}
        
        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[85%] flex-row items-end gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shrink-0 mb-1">
                <span className="text-[10px] text-white font-bold">AI</span>
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-bl-none bg-card border border-app shadow-sm flex items-center gap-1.5 h-[38px]">
                <div className="w-1.5 h-1.5 rounded-full bg-app-muted animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 rounded-full bg-app-muted animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 rounded-full bg-app-muted animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-card border-t border-app">
        <form onSubmit={handleSend} className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about healthy eating..."
            disabled={isLoading}
            className="flex-1 bg-app-secondary border border-app rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none overflow-hidden max-h-32"
            rows="1"
            aria-label="Message input"
            style={{ minHeight: '44px' }}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            aria-label="Send Message"
            className="w-11 h-11 shrink-0 rounded-full bg-primary-500 text-white flex items-center justify-center disabled:opacity-50 disabled:bg-app disabled:text-app-muted hover:bg-primary-600 transition-colors"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="ml-0.5" />}
          </button>
        </form>
      </div>
    </div>
  )
}
