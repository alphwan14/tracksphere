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
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  ChevronDownIcon,
  SignalIcon
} from '@heroicons/react/24/outline'

const loginSchema = z.object({
  email: z.string().email('Invalid email address').optional(),
  phone: z.string().min(5, 'Phone number is required').optional(),
  countryCode: z.string().default('+1'),
  password: z.string().min(1, 'Password is required'),
}).refine((data) => data.email || data.phone, {
  message: 'Please provide either email or phone',
  path: ['email']
})

type LoginForm = z.infer<typeof loginSchema>

const countryCodes = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+254', flag: '🇰🇪', name: 'Kenya' },
]

export default function Login() {
  const router = useRouter()
  const { requestOtp, verifyOtp, signInWithGoogle, loading } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [stage, setStage] = useState<'credentials' | 'otp'>('credentials')
  const [channel, setChannel] = useState<'email' | 'phone' | null>(null)
  const [identifier, setIdentifier] = useState<{ email?: string; phone?: string }>({})
  const [code, setCode] = useState('')
  
  const dropdownRef = useRef<HTMLDivElement>(null)
  const form = useForm<LoginForm>({ 
    resolver: zodResolver(loginSchema),
    defaultValues: {
      countryCode: '+1'
    }
  })

  // Check screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCountryDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const onSubmit = async (data: LoginForm) => {
    try {
      const loginData = {
        email: data.email,
        phone: data.phone ? `${data.countryCode}${data.phone}` : undefined
      }
      const res = await requestOtp(loginData)
      setIdentifier(loginData)
      setChannel(res.channel)
      setStage('otp')
      toast.success(`Verification code sent via ${res.channel}`)
    } catch (e: any) {
      toast.error(e?.message || 'Failed to send verification code')
    }
  }

  const verifyCode = async () => {
    try {
      await verifyOtp({ ...identifier, code })
      toast.success('Successfully verified!')
      router.replace('/dashboard')
    } catch (e: any) {
      toast.error(e?.message || 'Invalid verification code')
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
      padding: isMobile ? '10px' : '20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', sans-serif"
    }}>
      
      {/* Subtle Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: isDarkMode 
          ? `radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.1) 0%, transparent 50%)`
          : `radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)`,
      }}></div>

      <Head>
        <title>TrackSphere • Sign In</title>
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes pulse-glow {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
            }
            50% { 
              box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
            }
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </Head>
      <Toaster position="top-center" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          display: isMobile ? 'block' : 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          maxWidth: isMobile ? '400px' : '1000px',
          width: '100%',
          minHeight: isMobile ? 'auto' : '600px',
          maxHeight: isMobile ? '90vh' : 'auto',
          background: isDarkMode 
            ? 'rgba(15, 23, 42, 0.9)'
            : 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
          backdropFilter: 'blur(10px)',
          border: isDarkMode 
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : '1px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Left Side - Professional Branding */}
        {!isMobile && (
          <div style={{
            background: isDarkMode
              ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.9) 100%)'
              : 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(16, 185, 129, 0.04) 100%)',
            color: isDarkMode ? '#F8FAFC' : '#1E293B',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative'
          }}>
            
            <div>
              {/* Logo */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: isDarkMode
                    ? 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)'
                    : 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '12px'
                }}>
                  <SignalIcon style={{ 
                    width: '24px', 
                    height: '24px', 
                    color: 'white' 
                  }} />
                </div>
                <div>
                  <h1 style={{ 
                    fontSize: '24px', 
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
              <h2 style={{ 
                fontSize: '32px', 
                fontWeight: 'bold', 
                marginBottom: '16px',
                lineHeight: '1.2'
              }}>
                Welcome Back to
                <br />
                <span style={{ 
                  background: isDarkMode
                    ? 'linear-gradient(135deg, #10B981 0%, #34D399 100%)'
                    : 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  TrackSphere
                </span>
              </h2>
              
              <p style={{ 
                fontSize: '16px', 
                color: isDarkMode ? '#CBD5E1' : '#475569', 
                lineHeight: '1.5',
                marginBottom: '30px'
              }}>
                Sign in to access your real-time tracking dashboard and continue monitoring your assets, vehicles, and shipments.
              </p>

              {/* Professional Features */}
              <div style={{ display: 'grid', gap: '12px' }}>
                {[
                  { icon: '📊', text: 'Live tracking dashboard' },
                  { icon: '🚨', text: 'Real-time alerts' },
                  { icon: '📈', text: 'Advanced analytics' },
                  { icon: '🔒', text: 'Secure enterprise access' }
                ].map((feature, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px'
                  }}>
                    <span style={{ fontSize: '18px' }}>{feature.icon}</span>
                    <span style={{ 
                      fontSize: '14px', 
                      color: isDarkMode ? '#E2E8F0' : '#475569',
                      fontWeight: '500'
                    }}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Right Side - Compact Login Form */}
        <div style={{ 
          padding: isMobile ? '30px 25px' : '40px',
          background: isDarkMode 
            ? 'rgba(255, 255, 255, 0.02)'
            : 'rgba(255, 255, 255, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ width: '100%' }}>
            {isMobile && (
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px', justifyContent: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: isDarkMode
                    ? 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)'
                    : 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '10px'
                }}>
                  <SignalIcon style={{ 
                    width: '20px', 
                    height: '20px', 
                    color: 'white' 
                  }} />
                </div>
                <div>
                  <h1 style={{ 
                    fontSize: '20px', 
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
                </div>
              </div>
            )}

            <div style={{ textAlign: isMobile ? 'center' : 'left', marginBottom: '30px' }}>
              <h2 style={{ 
                fontSize: isMobile ? '24px' : '28px', 
                fontWeight: 'bold', 
                color: isDarkMode ? '#F8FAFC' : '#1E293B',
                marginBottom: '8px'
              }}>
                {stage === 'credentials' ? 'Sign In' : 'Enter Verification Code'}
              </h2>
              <p style={{ 
                color: isDarkMode ? '#94A3B8' : '#64748B', 
                fontSize: isMobile ? '14px' : '15px' 
              }}>
                {stage === 'credentials' 
                  ? 'Access your tracking dashboard' 
                  : `We sent a code to your ${channel}`
                }
              </p>
            </div>

            {stage === 'credentials' ? (
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Email */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Email Address
                    </label>
                    <div style={{ position: 'relative' }}>
                      <EnvelopeIcon style={{
                        position: 'absolute',
                        left: '12px',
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
                          padding: '14px 14px 14px 40px',
                          border: `2px solid ${form.formState.errors.email ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.2s ease',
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
                      <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <span style={{ 
                      color: isDarkMode ? '#64748B' : '#94A3B8', 
                      fontSize: '13px',
                      fontWeight: '500'
                    }}>
                      or
                    </span>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Phone Number
                    </label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <div style={{ position: 'relative', flex: '0 0 100px' }} ref={dropdownRef}>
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
                            transition: 'all 0.2s ease',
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
                            transition: 'transform 0.2s ease'
                          }} />
                        </button>

                        <AnimatePresence>
                          {showCountryDropdown && (
                            <motion.div
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                right: 0,
                                background: isDarkMode ? '#1E293B' : 'white',
                                border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                                borderRadius: '10px',
                                marginTop: '5px',
                                maxHeight: '150px',
                                overflowY: 'auto',
                                zIndex: 1000,
                                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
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
                                    padding: '10px 12px',
                                    border: 'none',
                                    background: form.watch('countryCode') === country.code 
                                      ? (isDarkMode ? '#3B82F6' : '#1D4ED8')
                                      : 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    textAlign: 'left',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.2s ease',
                                    color: form.watch('countryCode') === country.code ? 'white' : (isDarkMode ? '#F8FAFC' : '#1E293B')
                                  }}
                                  onMouseOver={(e) => {
                                    if (form.watch('countryCode') !== country.code) {
                                      e.currentTarget.style.background = isDarkMode ? '#334155' : '#F1F5F9'
                                    }
                                  }}
                                >
                                  <span style={{ fontSize: '16px' }}>{country.flag}</span>
                                  <span style={{ fontWeight: '500' }}>
                                    {country.code}
                                  </span>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div style={{ position: 'relative', flex: 1 }}>
                        <DevicePhoneMobileIcon style={{
                          position: 'absolute',
                          left: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '18px',
                          height: '18px',
                          color: isDarkMode ? '#64748B' : '#94A3B8'
                        }} />
                        <input
                          type="tel"
                          {...form.register('phone')}
                          placeholder="Phone number"
                          style={{
                            width: '100%',
                            padding: '14px 14px 14px 40px',
                            border: `2px solid ${form.formState.errors.phone ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                            borderRadius: '10px',
                            fontSize: '14px',
                            transition: 'all 0.2s ease',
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
                      <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '6px'
                    }}>
                      Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <LockClosedIcon style={{
                        position: 'absolute',
                        left: '12px',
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
                          padding: '14px 45px 14px 40px',
                          border: `2px solid ${form.formState.errors.password ? '#EF4444' : isDarkMode ? '#334155' : '#E2E8F0'}`,
                          borderRadius: '10px',
                          fontSize: '14px',
                          transition: 'all 0.2s ease',
                          background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                          color: isDarkMode ? '#F8FAFC' : '#1E293B',
                          fontWeight: '500',
                          letterSpacing: '1px',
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
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: isDarkMode ? '#64748B' : '#94A3B8',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px'
                        }}
                      >
                        {showPassword ? 
                          <EyeSlashIcon style={{ width: '18px', height: '18px' }} /> : 
                          <EyeIcon style={{ width: '18px', height: '18px' }} />
                        }
                      </button>
                    </div>
                    {form.formState.errors.password && (
                      <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px', fontWeight: '500' }}>
                        {form.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    fontSize: '13px'
                  }}>
                    <label style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      color: isDarkMode ? '#CBD5E1' : '#475569',
                      cursor: 'pointer'
                    }}>
                      <input type="checkbox" style={{ cursor: 'pointer' }} />
                      Remember me
                    </label>
                    <a 
                      href="#" 
                      style={{ 
                        color: '#3B82F6', 
                        textDecoration: 'none',
                        fontWeight: '500'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                      Forgot password?
                    </a>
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
                    marginTop: '20px',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
                    opacity: loading ? 0.7 : 1
                  }}
                  whileHover={!loading ? { scale: 1.02 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                >
                  {loading ? (
                    <>
                      <div style={{
                        width: '16px',
                        height: '16px',
                        border: '2px solid transparent',
                        borderTop: '2px solid white',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }}></div>
                      Sending Code...
                    </>
                  ) : (
                    <>
                      Continue to Verification
                      <ArrowRightIcon style={{ width: '16px', height: '16px' }} />
                    </>
                  )}
                </motion.button>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  margin: '20px 0',
                  color: isDarkMode ? '#334155' : '#CBD5E1'
                }}>
                  <div style={{ 
                    flex: 1, 
                    height: '1px', 
                    background: isDarkMode ? '#334155' : '#E2E8F0' 
                  }}></div>
                  <span style={{ 
                    padding: '0 12px', 
                    fontSize: '13px', 
                    fontWeight: '500', 
                    color: isDarkMode ? '#64748B' : '#94A3B8' 
                  }}>
                    or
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
                    transition: 'all 0.2s ease',
                    opacity: loading ? 0.7 : 1
                  }}
                  whileHover={!loading ? { 
                    background: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : '#F8FAFC'
                  } : {}}
                >
                  <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign in with Google
                </motion.button>

                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                  <p style={{ 
                    color: isDarkMode ? '#94A3B8' : '#64748B', 
                    fontSize: '14px' 
                  }}>
                    Don't have an account?{' '}
                    <a 
                      href="/signup" 
                      style={{ 
                        color: '#3B82F6', 
                        textDecoration: 'none',
                        fontWeight: '600'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                      Sign up here
                    </a>
                  </p>
                </div>
              </form>
            ) : (
              /* OTP Verification Stage */
              <div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ 
                      color: isDarkMode ? '#94A3B8' : '#64748B', 
                      fontSize: '14px',
                      marginBottom: '5px'
                    }}>
                      Enter the 6-digit code sent to your {channel}
                    </p>
                    <p style={{ 
                      color: '#3B82F6', 
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      Use <strong>123456</strong> for demo
                    </p>
                  </div>

                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      color: isDarkMode ? '#F1F5F9' : '#334155',
                      marginBottom: '8px',
                      textAlign: 'center'
                    }}>
                      Verification Code
                    </label>
                    <input
                      inputMode="numeric"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      style={{
                        width: '100%',
                        padding: '16px',
                        border: `2px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                        borderRadius: '12px',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        textAlign: 'center',
                        letterSpacing: '8px',
                        transition: 'all 0.2s ease',
                        background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'white',
                        color: isDarkMode ? '#F8FAFC' : '#1E293B',
                        outline: 'none'
                      }}
                      placeholder="000000"
                      onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                      onBlur={(e) => e.target.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0'}
                    />
                  </div>

                  <motion.button
                    onClick={verifyCode}
                    disabled={loading || code.length !== 6}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '16px',
                      borderRadius: '12px',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: (loading || code.length !== 6) ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      opacity: (loading || code.length !== 6) ? 0.7 : 1
                    }}
                    whileHover={(!loading && code.length === 6) ? { scale: 1.02 } : {}}
                    whileTap={(!loading && code.length === 6) ? { scale: 0.98 } : {}}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign In'}
                  </motion.button>

                  <button
                    onClick={() => setStage('credentials')}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      fontSize: '14px',
                      cursor: 'pointer',
                      padding: '10px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = isDarkMode ? '#CBD5E1' : '#475569'}
                    onMouseOut={(e) => e.currentTarget.style.color = isDarkMode ? '#94A3B8' : '#64748B'}
                  >
                    Use different email or phone
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Dark Mode Toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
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
          zIndex: 1000
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isDarkMode ? '🌙' : '☀️'}
      </motion.button>
    </div>
  )
}