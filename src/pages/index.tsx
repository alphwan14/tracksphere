import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuthStore } from '../store/auth'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    // Send users to onboarding; authenticated users to dashboard
    if (isAuthenticated) router.replace('/dashboard')
    else router.replace('/login')
  }, [isAuthenticated, router])

  return (
    <>
      <Head>
        <title>TrackSphere - Universal Tracking Platform</title>
        <meta name="description" content="Track vehicles, fleets, containers, buses, parcels, pets, and more" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🎯</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">TrackSphere</h1>
              </div>
              <nav className="flex space-x-8">
                <a href="#" className="text-gray-600 hover:text-primary-600 font-medium">Dashboard</a>
                <a href="#" className="text-gray-600 hover:text-primary-600 font-medium">Devices</a>
                <a href="#" className="text-gray-600 hover:text-primary-600 font-medium">Analytics</a>
                <a href="#" className="text-gray-600 hover:text-primary-600 font-medium">Settings</a>
              </nav>
              <Link href="/login" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Sign In
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Universal Tracking Platform
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Track vehicles, fleets, containers, buses, parcels, pets, and more with one simple platform. 
              Advanced features made easy for everyone.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="text-2xl font-bold text-primary-600">100 KES</div>
                <div className="text-gray-600">per month</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="text-2xl font-bold text-success-600">5+</div>
                <div className="text-gray-600">Device Types</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="text-2xl font-bold text-warning-600">&lt;3s</div>
                <div className="text-gray-600">Real-time Updates</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="text-2xl font-bold text-tracking-status-online">24/7</div>
                <div className="text-gray-600">Monitoring</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Get Started - Track Your First Device
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                View Demo
              </button>
            </div>
          </div>

          {/* Features Preview */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="w-12 h
              -12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary-600 text-xl">🚗</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Vehicle Tracking</h3>
              <p className="text-gray-600">Real-time GPS tracking with fuel monitoring and driver behavior analytics.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-success-600 text-xl">📦</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Parcel Tracking</h3>
              <p className="text-gray-600">End-to-end logistics tracking with temperature and shock monitoring.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-warning-600 text-xl">👤</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Personal Safety</h3>
              <p className="text-gray-600">Wearable trackers with SOS buttons and geofencing for loved ones.</p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}