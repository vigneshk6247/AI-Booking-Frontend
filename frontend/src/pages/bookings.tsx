import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

interface Booking {
    id: number
    service_name: string
    booking_date: string
    start_time: string
    end_time: string
    status: string
    user_notes?: string
}

export default function Bookings() {
    const router = useRouter()
    const [bookings, setBookings] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<any>(null)

    useEffect(() => {
        const token = localStorage.getItem('access_token')
        const userData = localStorage.getItem('user')

        if (!token) {
            router.push('/login')
            return
        }

        if (userData) {
            setUser(JSON.parse(userData))
        }

        loadBookings()
    }, [router])

    const loadBookings = async () => {
        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                const data = await response.json()
                setBookings(data)
            }
        } catch (error) {
            console.error('Error loading bookings:', error)
        } finally {
            setLoading(false)
        }
    }

    const cancelBooking = async (id: number) => {
        if (!confirm('Are you sure you want to cancel this booking?')) return

        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                loadBookings() // Reload bookings
                alert('Booking cancelled successfully')
            }
        } catch (error) {
            console.error('Error cancelling booking:', error)
            alert('Failed to cancel booking')
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-800'
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            case 'cancelled': return 'bg-red-100 text-red-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <h1 className="text-xl font-bold text-gray-900">AI Booking System</h1>
                    {user && (
                        <p className="text-sm text-gray-600 mt-1">{user.email}</p>
                    )}
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/chat" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                        💬 Chat
                    </Link>
                    <Link href="/bookings" className="block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                        📅 My Bookings
                    </Link>
                    {user?.role === 'admin' && (
                        <Link href="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                            ⚙️ Admin
                        </Link>
                    )}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button
                        onClick={() => {
                            localStorage.removeItem('access_token')
                            localStorage.removeItem('user')
                            router.push('/login')
                        }}
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 rounded-lg text-sm"
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
                        <p className="text-gray-600">View and manage your appointments</p>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="mt-4 text-gray-600">Loading bookings...</p>
                        </div>
                    ) : bookings.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl shadow">
                            <div className="text-6xl mb-4">📅</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookings yet</h3>
                            <p className="text-gray-600 mb-6">Start by booking your first appointment</p>
                            <Link
                                href="/chat"
                                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                            >
                                Book Now
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((booking) => (
                                <div key={booking.id} className="bg-white rounded-xl shadow p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                                {booking.service_name}
                                            </h3>
                                            <p className="text-gray-600">
                                                📅 {new Date(booking.booking_date).toLocaleDateString('en-US', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                            <p className="text-gray-600">
                                                🕐 {booking.start_time} - {booking.end_time}
                                            </p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </div>

                                    {booking.user_notes && (
                                        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                            <p className="text-sm text-gray-700">
                                                <span className="font-medium">Notes:</span> {booking.user_notes}
                                            </p>
                                        </div>
                                    )}

                                    {booking.status !== 'cancelled' && (
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() => cancelBooking(booking.id)}
                                                className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition"
                                            >
                                                Cancel Booking
                                            </button>
                                            <button
                                                onClick={() => router.push('/chat')}
                                                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition"
                                            >
                                                Reschedule
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
