import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { 
  TruckIcon,
  MapPinIcon,
  BoltIcon,
  CogIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  ChartBarIcon,
  BellIcon,
  PlusIcon,
  ArrowLeftIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'
// Vehicle-specific features by tier
const vehicleTiers = {
  track: {
    price: 500,
    name: 'Track',
    features: [
      'Real-time GPS Tracking',
      'Trip History & Reports',
      'Speed Monitoring',
      'Basic Alerts',
      '7-day Data Retention'
    ],
    color: '#3B82F6'
  },
  control: {
    price: 800,
    name: 'Control', 
    features: [
      'All Track features',
      'Fuel Level Monitoring',
      'Geofencing',
      'Driver Behavior Scoring',
      'Maintenance Alerts',
      '30-day Data Retention'
    ],
    color: '#10B981'
  },
  command: {
    price: 1200, 
    name: 'Command',
    features: [
      'All Control features',
      'Remote Ignition Control',
      'Live Cabin Audio',
      'Advanced Analytics',
      'Number of Passengers',
      '90-day Data Retention',
      'Priority Support'
    ],
    color: '#8B5CF6'
  }
}

const vehicleFeatures = {
  overview: [
    { name: 'Live GPS Tracking', icon: MapPinIcon, tier: 'track' },
    { name: 'Fuel Monitoring', icon: BoltIcon, tier: 'control' }, // Using BoltIcon for fuel
    { name: 'Geofencing', icon: ShieldCheckIcon, tier: 'control' },
    { name: 'Driver Behavior', icon: UserGroupIcon, tier: 'control' },
    { name: 'Remote Control', icon: CogIcon, tier: 'command' },
    { name: 'Passenger Counting', icon: UserGroupIcon, tier: 'command' },
    { name: 'Maintenance Alerts', icon: WrenchScrewdriverIcon, tier: 'control' }
  ],
  alerts: [
    'Speeding Alerts',
    'Geofence Violations', 
    'Fuel Theft Detection',
    'Maintenance Reminders',
    'Ignition Alerts',
    'Driver Behavior Warnings'
  ]
}

export default function VehicleDashboard() {
  const router = useRouter()
  const { category } = router.query
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [activeTier, setActiveTier] = useState<'track' | 'control' | 'command'>('track')
  const [hasActiveDevice, setHasActiveDevice] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (!category) {
    return <div>Loading...</div>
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
        <title>TrackSphere • Vehicles Dashboard</title>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => router.push('/dashboard')}
            style={{
              background: 'none',
              border: 'none',
              color: isDarkMode ? '#CBD5E1' : '#475569',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px'
            }}
          >
            <ArrowLeftIcon style={{ width: '20px', height: '20px' }} />
          </button>
          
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
              <TruckIcon style={{ width: '20px', height: '20px', color: 'white' }} />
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
                Vehicles Tracking
              </h1>
              <p style={{ 
                margin: 0, 
                color: isDarkMode ? '#94A3B8' : '#64748B', 
                fontSize: '12px',
                fontWeight: '500'
              }}>
                Advanced vehicle monitoring & management
              </p>
            </div>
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
      <main style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Tier Selection */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            margin: '0 0 20px 0',
            color: isDarkMode ? '#F8FAFC' : '#1E293B'
          }}>
            Choose Your Plan
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '16px'
          }}>
            {Object.entries(vehicleTiers).map(([tierKey, tier]) => (
              <motion.div
                key={tierKey}
                onClick={() => setActiveTier(tierKey as any)}
                style={{
                  background: isDarkMode 
                    ? 'rgba(255, 255, 255, 0.05)'
                    : 'rgba(255, 255, 255, 0.8)',
                  border: `2px solid ${activeTier === tierKey ? tier.color : isDarkMode ? '#374151' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  padding: '24px',
                  backdropFilter: 'blur(10px)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                whileHover={{ scale: 1.02 }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '60px',
                  height: '60px',
                  background: `${tier.color}20`,
                  borderRadius: '0 16px 0 50px'
                }} />
                
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  margin: '0 0 8px 0',
                  color: tier.color
                }}>
                  {tier.name}
                </h3>
                
                <div style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  margin: '0 0 16px 0',
                  color: isDarkMode ? '#F8FAFC' : '#1E293B'
                }}>
                  KSh {tier.price}
                  <span style={{ 
                    fontSize: '14px', 
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontWeight: 'normal'
                  }}>/month</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {tier.features.map((feature, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      fontSize: '14px',
                      color: isDarkMode ? '#CBD5E1' : '#4B5563'
                    }}>
                      <div style={{
                        width: '16px',
                        height: '16px',
                        background: tier.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          background: 'white',
                          borderRadius: '50%'
                        }} />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  style={{
                    width: '100%',
                    background: activeTier === tierKey ? tier.color : 'transparent',
                    color: activeTier === tierKey ? 'white' : tier.color,
                    border: `2px solid ${tier.color}`,
                    padding: '12px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    marginTop: '20px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    if (activeTier !== tierKey) {
                      e.currentTarget.style.background = tier.color
                      e.currentTarget.style.color = 'white'
                    }
                  }}
                  onMouseOut={(e) => {
                    if (activeTier !== tierKey) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = tier.color
                    }
                  }}
                >
                  {activeTier === tierKey ? 'Selected' : 'Select Plan'}
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            margin: '0 0 20px 0',
            color: isDarkMode ? '#F8FAFC' : '#1E293B'
          }}>
            Available Features
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            {vehicleFeatures.overview.map((feature, index) => {
              const Icon = feature.icon
              const tierData = vehicleTiers[feature.tier as keyof typeof vehicleTiers]
              const isAvailable = ['track', 'control', 'command'].indexOf(activeTier) >= 
                                ['track', 'control', 'command'].indexOf(feature.tier as any)
              
              return (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  style={{
                    background: isDarkMode 
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(255, 255, 255, 0.8)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#E5E7EB'}`,
                    borderRadius: '12px',
                    padding: '20px',
                    backdropFilter: 'blur(10px)',
                    opacity: isAvailable ? 1 : 0.5
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: `${tierData.color}20`,
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon style={{ width: '20px', height: '20px', color: tierData.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ 
                        fontSize: '16px', 
                        fontWeight: '600', 
                        margin: '0 0 4px 0',
                        color: isDarkMode ? '#F8FAFC' : '#1E293B'
                      }}>
                        {feature.name}
                      </h4>
                      <div style={{ 
                        fontSize: '12px', 
                        color: tierData.color,
                        fontWeight: '500',
                        textTransform: 'capitalize'
                      }}>
                        {feature.tier} Tier
                      </div>
                    </div>
                    {!isAvailable && (
                      <div style={{
                        background: '#6B7280',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        fontSize: '10px',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}>
                        Upgrade
                      </div>
                    )}
                  </div>
                  
                  <p style={{ 
                    fontSize: '14px', 
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    margin: 0,
                    lineHeight: '1.5'
                  }}>
                    {feature.name === 'Live GPS Tracking' && 'Real-time location tracking with history'}
                    {feature.name === 'Fuel Monitoring' && 'Monitor fuel levels and consumption'}
                    {feature.name === 'Geofencing' && 'Create virtual boundaries with alerts'}
                    {feature.name === 'Driver Behavior' && 'Monitor driving patterns and safety'}
                    {feature.name === 'Remote Control' && 'Remote ignition and door control'}
                    {feature.name === 'Passenger Counting' && 'Track number of passengers in vehicle'}
                    {feature.name === 'Maintenance Alerts' && 'Get notified for vehicle maintenance needs'}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Device Activation CTA */}
        {!hasActiveDevice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: isDarkMode 
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(255, 255, 255, 0.8)',
              border: `2px dashed ${isDarkMode ? '#374151' : '#D1D5DB'}`,
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px auto'
            }}>
              <TruckIcon style={{ width: '32px', height: '32px', color: isDarkMode ? '#9CA3AF' : '#6B7280' }} />
            </div>
            <h3 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              margin: '0 0 12px 0',
              color: isDarkMode ? '#F8FAFC' : '#1E293B'
            }}>
              Activate Vehicle Tracking
            </h3>
            <p style={{ 
              fontSize: '16px', 
              color: isDarkMode ? '#94A3B8' : '#64748B',
              margin: '0 0 24px 0',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6'
            }}>
              Add and activate a vehicle tracking device to start using all the {activeTier} tier features. 
              Connect your device to unlock real-time monitoring and advanced analytics.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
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
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <PlusIcon style={{ width: '18px', height: '18px' }} />
                Add Vehicle Device
              </button>
              
              <button
                style={{
                  background: 'transparent',
                  color: isDarkMode ? '#CBD5E1' : '#475569',
                  border: `2px solid ${isDarkMode ? '#374151' : '#D1D5DB'}`,
                  padding: '14px 28px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                View Device Compatibility
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}