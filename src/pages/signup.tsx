import Head from 'next/head'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuthStore } from '../store/auth'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster, toast } from 'react-hot-toast'
import { 
  ArrowRightIcon, 
  EnvelopeIcon, 
  DevicePhoneMobileIcon, 
  UserIcon, 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  ChevronDownIcon,
  SignalIcon
} from '@heroicons/react/24/outline'

const signupSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Phone number is required'),
  countryCode: z.string().default('+1'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  company: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type SignupForm = z.infer<typeof signupSchema>

const countryCodes = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+34', flag: '🇪🇸', name: 'Spain' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
]

// Tracking device types with icons and colors
const trackingDevices = [
  { type: 'vehicle', icon: '🚚', color: '#3B82F6', name: 'Vehicle Tracker' },
  { type: 'parcel', icon: '📦', color: '#10B981', name: 'Parcel Tracker' },
  { type: 'person', icon: '👤', color: '#F59E0B', name: 'Personal Tracker' },
  { type: 'asset', icon: '🏢', color: '#8B5CF6', name: 'Asset Tracker' },
  { type: 'pet', icon: '🐕', color: '#EC4899', name: 'Pet Tracker' },
]

export default function Signup() {
  const router = useRouter()
  const { requestOtp, signInWithGoogle, loading } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const form = useForm<SignupForm>({ 
    resolver: zodResolver(signupSchema),
    defaultValues: {
      countryCode: '+1'
    }
  })

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCountryDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const onSubmit = async (data: SignupForm) => {
    try {
      const fullPhone = `${data.countryCode}${data.phone}`
      await requestOtp({ email: data.email, phone: fullPhone })
      toast.success('Account created! Verification code sent.')
      setTimeout(() => router.push('/login'), 2000)
    } catch (e: any) {
      toast.error(e?.message || 'Failed to create account')
    }
  }

  const selectedCountry = countryCodes.find(country => country.code === form.watch('countryCode'))

  return (
    <div style={{
      minHeight: '100vh',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #0B1120 0%, #1E293B 50%, #334155 100%)'
        : 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 50%, #E2E8F0 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', sans-serif"
    }}>
      
      {/* Enhanced Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: isDarkMode 
          ? `radial-gradient(circle at 20% 80%, rgba(37, 99, 235, 0.1) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.05) 0%, transparent 50%),
             radial-gradient(circle at 40% 40%, rgba(139, 92, 246, 0.07) 0%, transparent 50%)`
          : `radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.03) 0%, transparent 50%)`,
      }}></div>

      {/* Animated Grid Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(${isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(226, 232, 240, 0.6)'} 1px, transparent 1px),
          linear-gradient(90deg, ${isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(226, 232, 240, 0.6)'} 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        animation: 'gridMove 20s linear infinite',
        opacity: 0.3
      }}></div>

      <Head>
        <title>TrackSphere • Create Account</title>
        <style>{`
          @keyframes gridMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(50px, 50px); }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
          
          @keyframes pulse-glow {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
              transform: scale(1);
            }
            50% { 
              box-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
              transform: scale(1.05);
            }
          }
          
          @keyframes signal-wave {
            0% { 
              transform: scale(0.8);
              opacity: 1;
            }
            100% { 
              transform: scale(3);
              opacity: 0;
            }
          }

          @keyframes moveAcross {
            0% { transform: translateX(-100px) translateY(0); }
            25% { transform: translateX(25vw) translateY(-50px); }
            50% { transform: translateX(50vw) translateY(0); }
            75% { transform: translateX(75vw) translateY(50px); }
            100% { transform: translateX(100vw) translateY(0); }
          }

          .tracking-device {
            animation: moveAcross 15s linear infinite;
          }

          @media (max-width: 768px) {
            .tracking-device {
              display: none;
            }
            .signal-waves {
              display: none;
            }
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </Head>
      <Toaster position="top-center" />

      {/* Moving Tracking Devices - Hidden on mobile */}
      {trackingDevices.map((device, index) => (
        <motion.div
          key={device.type}
          className="tracking-device"
          style={{
            position: 'absolute',
            top: `${20 + index * 15}%`,
            left: '-50px',
            background: isDarkMode 
              ? `linear-gradient(135deg, ${device.color}20, ${device.color}10)`
              : `linear-gradient(135deg, ${device.color}30, ${device.color}15)`,
            border: `2px solid ${device.color}40`,
            borderRadius: '16px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backdropFilter: 'blur(10px)',
            zIndex: 1,
            animationDelay: `${index * 2}s`
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.5 }}
        >
          <span style={{ fontSize: '20px' }}>{device.icon}</span>
          <span style={{ 
            fontSize: '12px', 
            fontWeight: '600',
            color: isDarkMode ? '#F8FAFC' : '#1E293B',
            whiteSpace: 'nowrap'
          }}>
            {device.name}
          </span>
          <div style={{
            width: '8px',
            height: '8px',
            background: device.color,
            borderRadius: '50%',
            animation: 'pulse-glow 2s ease-in-out infinite'
          }}></div>
        </motion.div>
      ))}

      {/* Signal Waves - Hidden on mobile */}
      <div className="signal-waves" style={{
        position: 'absolute',
        top: '50%',
        left: '25%',
        transform: 'translate(-50%, -50%)',
        width: '100px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {[0, 1, 2].map((wave) => (
          <div
            key={wave}
            style={{
              position: 'absolute',
              width: '100px',
              height: '100px',
              border: `2px solid ${isDarkMode ? '#3B82F6' : '#1D4ED8'}`,
              borderRadius: '50%',
              animation: `signal-wave 3s ease-out infinite ${wave * 1}s`,
              opacity: 0
            }}
          />
        ))}
        <div style={{
          width: '20px',
          height: '20px',
          background: isDarkMode ? '#3B82F6' : '#1D4ED8',
          borderRadius: '50%',
          animation: 'pulse-glow 2s ease-in-out infinite'
        }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)',
          maxWidth: '1200px',
          width: '100%',
          minHeight: '700px',
          background: isDarkMode 
            ? 'rgba(15, 23, 42, 0.8)'
            : 'rgba(255, 255, 255, 0.9)',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 32px 64px rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(20px)',
          border: isDarkMode 
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : '1px solid rgba(255, 255, 255, 0.3)',
          zIndex: 10
        }}
        className="signup-container"
      >
        {/* Left Side - Ultimate Branding & Tracking Visualization */}
        <div className="brand-section" style={{
          background: isDarkMode
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
          color: isDarkMode ? '#F8FAFC' : '#1E293B',
          padding: '40px 30px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          
          {/* Background Pattern */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 30%, ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'} 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, ${isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)'} 0%, transparent 50%)
            `,
            opacity: 0.5
          }}></div>

          <div style={{ position: 'relative', zIndex: 2 }}>
            {/* Logo & Header */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: isDarkMode
                  ? 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)'
                  : 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '14px',
                animation: 'pulse-glow 3s ease-in-out infinite',
                boxShadow: isDarkMode 
                  ? '0 8px 32px rgba(59, 130, 246, 0.3)'
                  : '0 8px 32px rgba(59, 130, 246, 0.2)'
              }}>
                <SignalIcon style={{ 
                  width: '24px', 
                  height: '24px', 
                  color: 'white' 
                }} />
              </div>
              <div>
                <h1 style={{ 
                  fontSize: '28px', 
                  fontWeight: 'bold', 
                  margin: 0,
                  background: isDarkMode
                    ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)'
                    : 'linear-gradient(135deg, #1E40AF 0%, #1D4ED8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  TrackSphere
                </h1>
                <p style={{ 
                  margin: 0, 
                  color: isDarkMode ? '#94A3B8' : '#64748B', 
                  fontSize: '13px',
                  fontWeight: '500'
                }}>
                  Universal Tracking Platform
                </p>
              </div>
            </div>

            {/* Main Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ 
                fontSize: '36px', 
                fontWeight: 'bold', 
                marginBottom: '20px',
                lineHeight: '1.1'
              }}
            >
              Track Anything,
              <br />
              <span style={{ 
                background: isDarkMode
                  ? 'linear-gradient(135deg, #10B981 0%, #34D399 100%)'
                  : 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Anywhere
              </span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{ 
                fontSize: '16px', 
                color: isDarkMode ? '#CBD5E1' : '#475569', 
                lineHeight: '1.6',
                marginBottom: '40px',
                fontWeight: '400'
              }}
            >
              Join the world's most advanced tracking platform. Monitor vehicles, parcels, assets, 
              and people in real-time with enterprise-grade precision and global coverage.
            </motion.p>

            {/* Features Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '15px',
                marginBottom: '40px'
              }}
            >
              {[
                { icon: '🚚', title: 'Vehicle Tracking', desc: 'Real-time fleet monitoring' },
                { icon: '📦', title: 'Parcel Tracking', desc: 'End-to-end logistics' },
                { icon: '👥', title: 'Person Tracking', desc: 'Safety & security' },
                { icon: '🏢', title: 'Asset Management', desc: 'Smart inventory tracking' },
                { icon: '🌍', title: 'Global Coverage', desc: 'Worldwide tracking' },
                { icon: '⚡', title: 'Real-time', desc: '<3 second updates' },
                { icon: '🔒', title: 'Enterprise Security', desc: 'Military-grade encryption' },
                { icon: '📊', title: 'Live Analytics', desc: 'AI-powered insights' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px',
                    background: isDarkMode 
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(255, 255, 255, 0.5)',
                    padding: '14px',
                    borderRadius: '10px',
                    backdropFilter: 'blur(10px)',
                    border: isDarkMode 
                      ? '1px solid rgba(255, 255, 255, 0.1)'
                      : '1px solid rgba(255, 255, 255, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    background: isDarkMode 
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'rgba(255, 255, 255, 0.7)',
                    borderColor: isDarkMode ? '#3B82F6' : '#1D4ED8'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{feature.icon}</span>
                  <div>
                    <div style={{ 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F8FAFC' : '#1E293B',
                      marginBottom: '2px'
                    }}>
                      {feature.title}
                    </div>
                    <div style={{ 
                      fontSize: '11px', 
                      color: isDarkMode ? '#94A3B8' : '#64748B'
                    }}>
                      {feature.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Footer Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '15px',
              background: isDarkMode 
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(255, 255, 255, 0.3)',
              padding: '18px',
              borderRadius: '14px',
              backdropFilter: 'blur(10px)',
              border: isDarkMode 
                ? '1px solid rgba(255, 255, 255, 0.1)'
                : '1px solid rgba(255, 255, 255, 0.2)',
              position: 'relative',
              zIndex: 2
            }}
          >
            {[
              { number: '10K+', label: 'Active Companies' },
              { number: '500K+', label: 'Tracking Devices' },
              { number: '150+', label: 'Countries' },
              { number: '99.9%', label: 'Uptime SLA' }
            ].map((stat, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold',
                  background: isDarkMode
                    ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)'
                    : 'linear-gradient(135deg, #1E40AF 0%, #1D4ED8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '2px'
                }}>
                  {stat.number}
                </div>
                <div style={{ 
                  fontSize: '11px', 
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontWeight: '500'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side - Enhanced Signup Form */}
        <div className="form-section" style={{ 
          padding: '40px 30px', 
          background: isDarkMode 
            ? 'rgba(255, 255, 255, 0.02)'
            : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'auto'
        }}>
          <div style={{ maxWidth: '400px', margin: '0 auto', width: '100%' }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h2 style={{ 
                  fontSize: '28px', 
                  fontWeight: 'bold', 
                  color: isDarkMode ? '#F8FAFC' : '#1E293B',
                  marginBottom: '6px'
                }}>
                  Create Account
                </h2>
                <p style={{ 
                  color: isDarkMode ? '#94A3B8' : '#64748B', 
                  fontSize: '15px' 
                }}>
                  Join the tracking revolution
                </p>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {/* Full Name */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Full Name *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <UserIcon style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '18px',
                        height: '18px',
                        color: isDarkMode ? '#64748B' : '#94A3B8'
                      }} />
                      <input
                        type="text"
                        {...form.register('fullName')}
                        placeholder="John Doe"
                        style={{
                          width: '100%',
                          padding: '14px 14px 14px 42px',
                          border: `2px solid ${form.formState.errors.fullName ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.3s ease',
                          background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                          color: isDarkMode ? '#F8FAFC' : '#1E293B',
                          fontWeight: '500',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                        onBlur={(e) => e.target.style.borderColor = form.formState.errors.fullName ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}
                      />
                    </div>
                    {form.formState.errors.fullName && (
                      <p style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Email Address *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <EnvelopeIcon style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '18px',
                        height: '18px',
                        color: isDarkMode ? '#64748B' : '#94A3B8'
                      }} />
                      <input
                        type="email"
                        {...form.register('email')}
                        placeholder="john@company.com"
                        style={{
                          width: '100%',
                          padding: '14px 14px 14px 42px',
                          border: `2px solid ${form.formState.errors.email ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.3s ease',
                          background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                          color: isDarkMode ? '#F8FAFC' : '#1E293B',
                          fontWeight: '500',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                        onBlur={(e) => e.target.style.borderColor = form.formState.errors.email ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}
                      />
                    </div>
                    {form.formState.errors.email && (
                      <p style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Phone Number with Country Code */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Phone Number *
                    </label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {/* Country Code Selector */}
                      <div style={{ position: 'relative', flex: '0 0 110px' }} ref={dropdownRef}>
                        <button
                          type="button"
                          onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                          style={{
                            width: '100%',
                            padding: '14px 10px',
                            border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                            borderRadius: '10px',
                            background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: '500',
                            color: isDarkMode ? '#F8FAFC' : '#1E293B',
                            transition: 'all 0.3s ease',
                            outline: 'none'
                          }}
                          onFocus={(e) => e.currentTarget.style.borderColor = '#3B82F6'}
                          onBlur={(e) => e.currentTarget.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0'}
                        >
                          <span>{selectedCountry?.flag} {selectedCountry?.code}</span>
                          <ChevronDownIcon style={{ 
                            width: '14px', 
                            height: '14px', 
                            color: isDarkMode ? '#64748B' : '#94A3B8',
                            transform: showCountryDropdown ? 'rotate(180deg)' : 'rotate(0)',
                            transition: 'transform 0.3s ease'
                          }} />
                        </button>

                        <AnimatePresence>
                          {showCountryDropdown && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                right: 0,
                                background: isDarkMode ? '#1E293B' : 'white',
                                border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                                borderRadius: '10px',
                                marginTop: '6px',
                                maxHeight: '180px',
                                overflowY: 'auto',
                                zIndex: 1000,
                                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
                              }}
                            >
                              {countryCodes.map((country) => (
                                <button
                                  key={country.code}
                                  type="button"
                                  onClick={() => {
                                    form.setValue('countryCode', country.code)
                                    setShowCountryDropdown(false)
                                  }}
                                  style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    border: 'none',
                                    background: form.watch('countryCode') === country.code 
                                      ? (isDarkMode ? '#3B82F6' : '#1D4ED8')
                                      : 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    textAlign: 'left',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    transition: 'all 0.2s ease',
                                    color: form.watch('countryCode') === country.code ? 'white' : (isDarkMode ? '#F8FAFC' : '#1E293B')
                                  }}
                                  onMouseOver={(e) => {
                                    if (form.watch('countryCode') !== country.code) {
                                      e.currentTarget.style.background = isDarkMode ? '#334155' : '#F1F5F9'
                                    }
                                  }}
                                  onMouseOut={(e) => {
                                    if (form.watch('countryCode') !== country.code) {
                                      e.currentTarget.style.background = 'transparent'
                                    }
                                  }}
                                >
                                  <span style={{ fontSize: '16px' }}>{country.flag}</span>
                                  <span style={{ fontWeight: '500' }}>
                                    {country.code}
                                  </span>
                                  <span style={{ 
                                    fontSize: '11px', 
                                    color: form.watch('countryCode') === country.code ? 'rgba(255,255,255,0.8)' : (isDarkMode ? '#94A3B8' : '#64748B'),
                                    marginLeft: 'auto'
                                  }}>
                                    {country.name}
                                  </span>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Phone Number Input */}
                      <div style={{ position: 'relative', flex: 1 }}>
                        <DevicePhoneMobileIcon style={{
                          position: 'absolute',
                          left: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '18px',
                          height: '18px',
                          color: isDarkMode ? '#64748B' : '#94A3B8'
                        }} />
                        <input
                          type="tel"
                          {...form.register('phone')}
                          placeholder="712 345 678"
                          style={{
                            width: '100%',
                            padding: '14px 14px 14px 42px',
                            border: `2px solid ${form.formState.errors.phone ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                            borderRadius: '10px',
                            fontSize: '14px',
                            transition: 'all 0.3s ease',
                            background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                            color: isDarkMode ? '#F8FAFC' : '#1E293B',
                            fontWeight: '500',
                            outline: 'none'
                          }}
                          onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                          onBlur={(e) => e.target.style.borderColor = form.formState.errors.phone ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}
                        />
                      </div>
                    </div>
                    {form.formState.errors.phone && (
                      <p style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <LockClosedIcon style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '18px',
                        height: '18px',
                        color: isDarkMode ? '#64748B' : '#94A3B8'
                      }} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        {...form.register('password')}
                        placeholder="••••••••"
                        style={{
                          width: '100%',
                          padding: '14px 46px 14px 42px',
                          border: `2px solid ${form.formState.errors.password ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.3s ease',
                          background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                          color: isDarkMode ? '#F8FAFC' : '#1E293B',
                          fontWeight: '500',
                          letterSpacing: '2px',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                        onBlur={(e) => e.target.style.borderColor = form.formState.errors.password ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: isDarkMode ? '#64748B' : '#94A3B8',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = isDarkMode ? '#334155' : '#F1F5F9'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        {showPassword ? 
                          <EyeSlashIcon style={{ width: '18px', height: '18px' }} /> : 
                          <EyeIcon style={{ width: '18px', height: '18px' }} />
                        }
                      </button>
                    </div>
                    {form.formState.errors.password && (
                      <p style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Confirm Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <LockClosedIcon style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '18px',
                        height: '18px',
                        color: isDarkMode ? '#64748B' : '#94A3B8'
                      }} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        {...form.register('confirmPassword')}
                        placeholder="••••••••"
                        style={{
                          width: '100%',
                          padding: '14px 46px 14px 42px',
                          border: `2px solid ${form.formState.errors.confirmPassword ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.3s ease',
                          background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                          color: isDarkMode ? '#F8FAFC' : '#1E293B',
                          fontWeight: '500',
                          letterSpacing: '2px',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                        onBlur={(e) => e.target.style.borderColor = form.formState.errors.confirmPassword ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        style={{
                          position: 'absolute',
                          right: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: isDarkMode ? '#64748B' : '#94A3B8',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = isDarkMode ? '#334155' : '#F1F5F9'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        {showConfirmPassword ? 
                          <EyeSlashIcon style={{ width: '18px', height: '18px' }} /> : 
                          <EyeIcon style={{ width: '18px', height: '18px' }} />
                        }
                      </button>
                    </div>
                    {form.formState.errors.confirmPassword && (
                      <p style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                  {/* Company (Optional) */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Company <span style={{ color: isDarkMode ? '#64748B' : '#94A3B8', fontWeight: 'normal' }}>(Optional)</span>
                    </label>
                    <input
                      type="text"
                      {...form.register('company')}
                      placeholder="Your company name"
                      style={{
                        width: '100%',
                        padding: '14px',
                        border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                        borderRadius: '10px',
                        fontSize: '14px',
                        transition: 'all 0.3s ease',
                        background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                        color: isDarkMode ? '#F8FAFC' : '#1E293B',
                        fontWeight: '500',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                      onBlur={(e) => e.target.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0'}
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    marginTop: '25px',
                    transition: 'all 0.4s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 8px 30px rgba(59, 130, 246, 0.4)',
                    opacity: loading ? 0.7 : 1
                  }}
                  whileHover={!loading ? { 
                    scale: 1.02,
                    boxShadow: '0 12px 40px rgba(59, 130, 246, 0.6)'
                  } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                >
                  {loading ? (
                    <>
                      <div style={{
                        width: '14px',
                        height: '14px',
                        border: '2px solid transparent',
                        borderTop: '2px solid white',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }}></div>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRightIcon style={{ width: '16px', height: '16px' }} />
                    </>
                  )}
                </motion.button>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  margin: '25px 0',
                  color: isDarkMode ? '#334155' : '#CBD5E1'
                }}>
                  <div style={{ 
                    flex: 1, 
                    height: '1px', 
                    background: isDarkMode ? '#334155' : '#E2E8F0' 
                  }}></div>
                  <span style={{ 
                    padding: '0 14px', 
                    fontSize: '13px', 
                    fontWeight: '500', 
                    color: isDarkMode ? '#64748B' : '#94A3B8' 
                  }}>
                    or continue with
                  </span>
                  <div style={{ 
                    flex: 1, 
                    height: '1px', 
                    background: isDarkMode ? '#334155' : '#E2E8F0' 
                  }}></div>
                </div>

                <motion.button
                  type="button"
                  onClick={async () => { 
                    await signInWithGoogle(); 
                    router.replace('/dashboard'); 
                  }}
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                    color: isDarkMode ? '#F8FAFC' : '#334155',
                    border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                    padding: '14px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease',
                    opacity: loading ? 0.7 : 1
                  }}
                  whileHover={!loading ? { 
                    background: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : '#F8FAFC',
                    borderColor: '#3B82F6'
                  } : {}}
                >
                  <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign up with Google
                </motion.button>

                <div style={{ textAlign: 'center', marginTop: '25px' }}>
                  <p style={{ 
                    color: isDarkMode ? '#94A3B8' : '#64748B', 
                    fontSize: '14px' 
                  }}>
                    Already have an account?{' '}
                    <a 
                      href="/login" 
                      style={{ 
                        color: '#3B82F6', 
                        textDecoration: 'none',
                        fontWeight: '600',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                      Sign in here
                    </a>
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Dark Mode Toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: isDarkMode 
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(59, 130, 246, 0.1)',
          border: isDarkMode 
            ? '1px solid rgba(255, 255, 255, 0.2)'
            : '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: '10px',
          padding: '10px',
          cursor: 'pointer',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          transition: 'all 0.3s ease'
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isDarkMode ? '🌙' : '☀️'}
      </motion.button>

      <style jsx global>{`
        @media (max-width: 1024px) {
          .signup-container {
            grid-template-columns: 1fr !important;
            max-width: 600px !important;
            min-height: auto !important;
          }
          
          .brand-section {
            padding: 40px 30px !important;
          }
          
          .form-section {
            padding: 40px 30px !important;
          }
        }
        
        @media (max-width: 768px) {
          .signup-container {
            grid-template-columns: 1fr !important;
            border-radius: 20px !important;
            margin: 10px !important;
          }
          
          .brand-section {
            padding: 30px 20px !important;
            display: none !important;
          }
          
          .form-section {
            padding: 30px 20px !important;
          }
        }
        
        @media (max-width: 480px) {
          body {
            padding: 10px !important;
          }
          
          .signup-container {
            margin: 5px !important;
            border-radius: 16px !important;
          }
          
          .form-section {
            padding: 25px 15px !important;
          }
        }
        
        @media (max-width: 360px) {
          .form-section {
            padding: 20px 12px !important;
          }
        }
      `}</style>
    </div>
  )
}