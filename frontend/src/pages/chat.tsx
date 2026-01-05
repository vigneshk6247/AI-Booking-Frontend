import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

interface Message {
    role: 'user' | 'assistant'
    content: string
    timestamp?: Date
}

export default function Chat() {
    const router = useRouter()
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState<any>(null)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Check authentication
        const token = localStorage.getItem('access_token')
        const userData = localStorage.getItem('user')

        if (!token) {
            router.push('/login')
            return
        }

        if (userData) {
            setUser(JSON.parse(userData))
        }

        // Load chat history
        loadHistory()
    }, [router])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const loadHistory = async () => {
        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat/history`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                const data = await response.json()
                if (data.history && data.history.length > 0) {
                    setMessages(data.history.map((msg: any) => ({
                        ...msg,
                        timestamp: new Date()
                    })))
                }
            }
        } catch (error) {
            console.error('Error loading history:', error)
        }
    }

    const sendMessage = async () => {
        if (!input.trim()) return

        const userMessage: Message = {
            role: 'user',
            content: input,
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        setInput('')
        setLoading(true)

        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ message: input }),
            })

            const data = await response.json()

            const assistantMessage: Message = {
                role: 'assistant',
                content: data.message,
                timestamp: new Date()
            }

            setMessages(prev => [...prev, assistantMessage])
        } catch (error) {
            console.error('Error sending message:', error)
            const errorMessage: Message = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date()
            }
            setMessages(prev => [...prev, errorMessage])
        } finally {
            setLoading(false)
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    const clearHistory = async () => {
        try {
            const token = localStorage.getItem('access_token')
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat/history`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })
            setMessages([])
        } catch (error) {
            console.error('Error clearing history:', error)
        }
    }

    const logout = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('user')
        router.push('/login')
    }

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <h1 className="text-xl font-bold text-gray-900">AI Booking</h1>
                    {user && (
                        <p className="text-sm text-gray-600 mt-1">{user.email}</p>
                    )}
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/chat" className="block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                        💬 Chat
                    </Link>
                    <Link href="/bookings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                        📅 My Bookings
                    </Link>
                    {user?.role === 'admin' && (
                        <Link href="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                            ⚙️ Admin
                        </Link>
                    )}
                </nav>

                <div className="p-4 border-t border-gray-200 space-y-2">
                    <button
                        onClick={clearHistory}
                        className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg text-sm"
                    >
                        🗑️ Clear History
                    </button>
                    <button
                        onClick={logout}
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 rounded-lg text-sm"
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="bg-white border-b border-gray-200 p-4">
                    <h2 className="text-lg font-semibold text-gray-900">Book Appointments</h2>
                    <p className="text-sm text-gray-600">Ask me anything about bookings, availability, or your appointments</p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-500 mt-12">
                            <div className="text-6xl mb-4">💬</div>
                            <h3 className="text-xl font-semibold mb-2">Start a conversation</h3>
                            <p>Try: "I want to book a haircut tomorrow at 2pm"</p>
                        </div>
                    )}

                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-2xl px-4 py-3 rounded-2xl ${message.role === 'user'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-900 border border-gray-200'
                                    }`}
                            >
                                <p className="whitespace-pre-wrap">{message.content}</p>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl">
                                <div className="flex space-x-2">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="bg-white border-t border-gray-200 p-4">
                    <div className="max-w-4xl mx-auto flex space-x-4">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                            disabled={loading}
                        />
                        <button
                            onClick={sendMessage}
                            disabled={loading || !input.trim()}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
