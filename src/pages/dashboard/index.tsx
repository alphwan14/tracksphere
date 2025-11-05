import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { 
  TruckIcon,
  CubeIcon,
  UserGroupIcon,
  BuildingStorefrontIcon,
  HeartIcon,
  SignalIcon,
  MapPinIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

const trackingCategories = [
  {
    id: 'vehicles',
    name: 'Vehicles',
    description: 'Cars, trucks, motorcycles & fleet vehicles',
    icon: TruckIcon,
    color: '#3B82F6',
    features: ['Real-time GPS', 'Fuel Monitoring', 'Geofencing', 'Driver Behavior'],
    tiers: {
      track: { price: 500, features: ['Live Tracking', 'Trip History'] },
      control: { price: 800, features: ['Fuel Monitoring', 'Geofencing'] },
      command: { price: 1200, features: ['Driver Behavior', 'Remote Control'] }
    }
  },
  {
    id: 'mobility',
    name: 'Mobility',
    description: 'Motorcycles, tuktuks, bicycles & personal transport',
    icon: BuildingStorefrontIcon,
    color: '#10B981',
    features: ['Anti-theft Alerts', 'Ride Analytics', 'Maintenance Tracking'],
    tiers: {
      track: { price: 300, features: ['Live Location', 'Theft Alerts'] },
      control: { price: 500, features: ['Ride Analytics', 'Maintenance'] },
      command: { price: 800, features: ['Remote Lock', 'Usage Reports'] }
    }
  },
  {
    id: 'parcels',
    name: 'Parcels',
    description: 'Packages, shipments & logistics tracking',
    icon: CubeIcon,
    color: '#8B5CF6',
    features: ['Delivery ETA', 'Temperature Monitoring', 'Shock Detection'],
    tiers: {
      track: { price: 200, features: ['Live Tracking', 'Delivery Updates'] },
      control: { price: 400, features: ['Temperature Alerts', 'Route Optimization'] },
      command: { price: 600, features: ['Condition Monitoring', 'Advanced Analytics'] }
    }
  },
  {
    id: 'persons',
    name: 'Persons',
    description: 'People tracking for safety & security',
    icon: UserGroupIcon,
    color: '#EC4899',
    features: ['SOS Alerts', 'Safe Zones', 'Activity Monitoring'],
    tiers: {
      track: { price: 400, features: ['Live Location', 'SOS Button'] },
      control: { price: 600, features: ['Safe Zones', 'Activity Reports'] },
      command: { price: 900, features: ['Health Monitoring', 'Advanced Safety'] }
    }
  },
  {
    id: 'assets',
    name: 'Assets',
    description: 'Equipment, machinery & valuable assets',
    icon: BuildingStorefrontIcon,
    color: '#F59E0B',
    features: ['Tamper Alerts', 'Utilization Tracking', 'Maintenance Alerts'],
    tiers: {
      track: { price: 350, features: ['Location Tracking', 'Tamper Alerts'] },
      control: { price: 550, features: ['Utilization Reports', 'Maintenance'] },
      command: { price: 850, features: ['Predictive Maintenance', 'Advanced Security'] }
    }
  },
  {
    id: 'pets',
    name: 'Pets',
    description: 'Pet tracking for safety and peace of mind',
    icon: HeartIcon,
    color: '#EF4444',
    features: ['Activity Monitoring', 'Safe Zones', 'Health Tracking'],
    tiers: {
      track: { price: 250, features: ['Live Location', 'Activity Tracking'] },
      control: { price: 450, features: ['Safe Zones', 'Health Alerts'] },
      command: { price: 700, features: ['Advanced Health', 'Behavior Analysis'] }
    }
  }
]

export default function Dashboard() {
  const router = useRouter()
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [hasActiveDevice, setHasActiveDevice] = useState(false) // Will come from backend

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleCategorySelect = (categoryId: string) => {
    router.push(`/dashboard/${categoryId}`)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #0B1120 0%, #1E293B 50%, #334155 100%)'
        : 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 50%, #E2E8F0 100%)',
      color: isDarkMode ? '#F8FAFC' : '#1E293B',
      fontFamily: "'Inter', sans-serif"
    }}>
      <Head>
        <title>TrackSphere • Choose Category</title>
      </Head>

      {/* Header */}
      <header style={{
        background: isDarkMode 
          ? 'rgba(15, 23, 42, 0.8)'
          : 'rgba(255, 255, 255, 0.8)',
        borderBottom: isDarkMode 
          ? '1px solid rgba(255, 255, 255, 0.1)'
          : '1px solid rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <SignalIcon style={{ width: '20px', height: '20px', color: 'white' }} />
          </div>
          <div>
            <h1 style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              margin: 0,
              background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              TrackSphere
            </h1>
            <p style={{ 
              margin: 0, 
              color: isDarkMode ? '#94A3B8' : '#64748B', 
              fontSize: '12px',
              fontWeight: '500'
            }}>
              Universal Tracking Platform
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              background: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(59, 130, 246, 0.1)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              color: isDarkMode ? '#CBD5E1' : '#475569'
            }}
          >
            {isDarkMode ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '40px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Welcome Section */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              fontSize: isMobile ? '32px' : '48px', 
              fontWeight: 'bold', 
              marginBottom: '16px',
              background: isDarkMode
                ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)'
                : 'linear-gradient(135deg, #1E40AF 0%, #1D4ED8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Choose Your Tracking Category
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ 
              fontSize: isMobile ? '16px' : '18px', 
              color: isDarkMode ? '#94A3B8' : '#64748B',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}
          >
            Select the type of tracking you need. Each category has specialized features 
            and tier-based pricing to match your requirements.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {trackingCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleCategorySelect(category.id)}
                style={{
                  background: isDarkMode 
                    ? 'rgba(255, 255, 255, 0.05)'
                    : 'rgba(255, 255, 255, 0.8)',
                  border: isDarkMode 
                    ? '1px solid rgba(255, 255, 255, 0.1)'
                    : '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '20px',
                  padding: '32px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                whileHover={{ 
                  scale: 1.02,
                  borderColor: category.color
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Gradient */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '100px',
                  height: '100px',
                  background: `radial-gradient(circle, ${category.color}20 0%, transparent 70%)`,
                  borderRadius: '50%',
                  transform: 'translate(30px, -30px)'
                }} />

                {/* Category Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', position: 'relative', zIndex: 2 }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: `${category.color}20`,
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon style={{ width: '28px', height: '28px', color: category.color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      fontSize: '20px', 
                      fontWeight: 'bold', 
                      margin: '0 0 4px 0',
                      color: isDarkMode ? '#F8FAFC' : '#1E293B'
                    }}>
                      {category.name}
                    </h3>
                    <p style={{ 
                      margin: 0, 
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      fontSize: '14px'
                    }}>
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Features List */}
                <div style={{ marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                  <h4 style={{ 
                    fontSize: '14px', 
                    fontWeight: '600', 
                    margin: '0 0 12px 0',
                    color: isDarkMode ? '#E2E8F0' : '#374151'
                  }}>
                    Key Features:
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {category.features.slice(0, 3).map((feature, featureIndex) => (
                      <div key={featureIndex} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        fontSize: '14px',
                        color: isDarkMode ? '#CBD5E1' : '#4B5563'
                      }}>
                        <div style={{
                          width: '4px',
                          height: '4px',
                          background: category.color,
                          borderRadius: '50%'
                        }} />
                        {feature}
                      </div>
                    ))}
                    {category.features.length > 3 && (
                      <div style={{ 
                        fontSize: '12px', 
                        color: isDarkMode ? '#94A3B8' : '#9CA3AF',
                        fontStyle: 'italic'
                      }}>
                        +{category.features.length - 3} more features
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing Tiers */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h4 style={{ 
                    fontSize: '14px', 
                    fontWeight: '600', 
                    margin: '0 0 12px 0',
                    color: isDarkMode ? '#E2E8F0' : '#374151'
                  }}>
                    Subscription Tiers:
                  </h4>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {Object.entries(category.tiers).map(([tier, data]) => (
                      <div key={tier} style={{
                        background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '500',
                        textTransform: 'capitalize',
                        color: isDarkMode ? '#CBD5E1' : '#4B5563'
                      }}>
                        {tier}: KSh {data.price}/mo
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div style={{ 
                  marginTop: '20px', 
                  position: 'relative', 
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ 
                    fontSize: '12px', 
                    color: isDarkMode ? '#94A3B8' : '#9CA3AF',
                    fontWeight: '500'
                  }}>
                    {hasActiveDevice ? 'Ready to track' : 'Add device to start'}
                  </span>
                  <button
                    style={{
                      background: category.color,
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(1)'}
                  >
                    <MapPinIcon style={{ width: '16px', height: '16px' }} />
                    Explore {category.name}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Onboarding CTA */}
        {!hasActiveDevice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              background: isDarkMode 
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(255, 255, 255, 0.8)',
              border: `2px dashed ${isDarkMode ? '#374151' : '#D1D5DB'}`,
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              marginTop: '48px',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div style={{ 
              width: '64px', 
              height: '64px', 
              background: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px auto'
            }}>
              <PlusIcon style={{ width: '28px', height: '28px', color: isDarkMode ? '#9CA3AF' : '#6B7280' }} />
            </div>
            <h3 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              margin: '0 0 12px 0',
              color: isDarkMode ? '#F8FAFC' : '#1E293B'
            }}>
              Ready to Start Tracking?
            </h3>
            <p style={{ 
              fontSize: '16px', 
              color: isDarkMode ? '#94A3B8' : '#64748B',
              margin: '0 0 24px 0',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Add your first tracking device to unlock all features and start monitoring in real-time.
            </p>
            <button
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                color: 'white',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                margin: '0 auto',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <PlusIcon style={{ width: '18px', height: '18px' }} />
              Add Your First Device
            </button>
          </motion.div>
        )}
      </main>
    </div>
  )
}