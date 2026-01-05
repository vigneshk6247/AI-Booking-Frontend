import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

interface AdminBooking {
    id: number
    user_email: string
    service_name: string
    booking_date: string
    start_time: string
    status: string
}

export default function Admin() {
    const router = useRouter()
    const [user, setUser] = useState<any>(null)
    const [bookings, setBookings] = useState<AdminBooking[]>([])
    const [activeTab, setActiveTab] = useState<'bookings' | 'hours' | 'blackout'>('bookings')
    const [loading, setLoading] = useState(true)

    // Working hours form
    const [hoursForm, setHoursForm] = useState({
        weekday: 0,
        start_time: '09:00',
        end_time: '17:00',
    })

    // Blackout form
    const [blackoutForm, setBlackoutForm] = useState({
        start_date: '',
        end_date: '',
        reason: '',
    })

    useEffect(() => {
        const token = localStorage.getItem('access_token')
        const userData = localStorage.getItem('user')

        if (!token) {
            router.push('/login')
            return
        }

        if (userData) {
            const parsedUser = JSON.parse(userData)
            setUser(parsedUser)

            if (parsedUser.role !== 'admin') {
                router.push('/chat')
                return
            }
        }

        loadBookings()
    }, [router])

    const loadBookings = async () => {
        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/bookings`, {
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

    const setWorkingHours = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/working-hours`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(hoursForm),
            })

            if (response.ok) {
                alert('Working hours updated successfully')
            } else {
                throw new Error('Failed to update working hours')
            }
        } catch (error) {
            console.error('Error setting working hours:', error)
            alert('Failed to update working hours')
        }
    }

    const addBlackoutDates = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem('access_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/blackout-dates`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(blackoutForm),
            })

            if (response.ok) {
                alert('Blackout dates added successfully')
                setBlackoutForm({ start_date: '', end_date: '', reason: '' })
            } else {
                throw new Error('Failed to add blackout dates')
            }
        } catch (error) {
            console.error('Error adding blackout dates:', error)
            alert('Failed to add blackout dates')
        }
    }

    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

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
                    <Link href="/chat" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                        💬 Chat
                    </Link>
                    <Link href="/bookings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                        📅 My Bookings
                    </Link>
                    <Link href="/admin" className="block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                        ⚙️ Admin
                    </Link>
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
                <div className="max-w-6xl mx-auto p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
                        <p className="text-gray-600">Manage bookings, hours, and availability</p>
                    </div>

                    {/* Tabs */}
                    <div className="flex space-x-4 mb-6 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`px-4 py-2 font-medium border-b-2 transition ${activeTab === 'bookings'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            All Bookings
                        </button>
                        <button
                            onClick={() => setActiveTab('hours')}
                            className={`px-4 py-2 font-medium border-b-2 transition ${activeTab === 'hours'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Working Hours
                        </button>
                        <button
                            onClick={() => setActiveTab('blackout')}
                            className={`px-4 py-2 font-medium border-b-2 transition ${activeTab === 'blackout'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Blackout Dates
                        </button>
                    </div>

                    {/* Bookings Tab */}
                    {activeTab === 'bookings' && (
                        <div className="bg-white rounded-xl shadow overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {bookings.map((booking) => (
                                        <tr key={booking.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.user_email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.service_name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.booking_date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.start_time}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 text-xs rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-red-100 text-red-800'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Working Hours Tab */}
                    {activeTab === 'hours' && (
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-xl font-semibold mb-6">Set Working Hours</h2>
                            <form onSubmit={setWorkingHours} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Day of Week
                                    </label>
                                    <select
                                        value={hoursForm.weekday}
                                        onChange={(e) => setHoursForm({ ...hoursForm, weekday: parseInt(e.target.value) })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        {weekdays.map((day, index) => (
                                            <option key={index} value={index}>{day}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Start Time
                                        </label>
                                        <input
                                            type="time"
                                            value={hoursForm.start_time}
                                            onChange={(e) => setHoursForm({ ...hoursForm, start_time: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            End Time
                                        </label>
                                        <input
                                            type="time"
                                            value={hoursForm.end_time}
                                            onChange={(e) => setHoursForm({ ...hoursForm, end_time: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                                >
                                    Update Working Hours
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Blackout Dates Tab */}
                    {activeTab === 'blackout' && (
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-xl font-semibold mb-6">Add Blackout Dates</h2>
                            <form onSubmit={addBlackoutDates} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            value={blackoutForm.start_date}
                                            onChange={(e) => setBlackoutForm({ ...blackoutForm, start_date: e.target.value })}
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            value={blackoutForm.end_date}
                                            onChange={(e) => setBlackoutForm({ ...blackoutForm, end_date: e.target.value })}
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Reason
                                    </label>
                                    <input
                                        type="text"
                                        value={blackoutForm.reason}
                                        onChange={(e) => setBlackoutForm({ ...blackoutForm, reason: e.target.value })}
                                        required
                                        placeholder="e.g., Holiday, Maintenance"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                                >
                                    Add Blackout Dates
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
