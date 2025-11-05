'use client'
import React from 'react'
import { motion } from 'framer-motion'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left side - Branding */}
        <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:p-12 lg:bg-gradient-to-br from-primary-900 to-primary-800 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse-soft"></div>
              </div>
              <span className="text-xl font-bold">TrackSphere</span>
            </div>

            <motion.h1 
              className="text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Universal Tracking Cloud Platform
            </motion.h1>
            
            <motion.p 
              className="text-primary-100 text-lg mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Connect people, assets, and logistics into one simple system. One platform, multiple tracking modes.
            </motion.p>

            {/* Animated tracking visualization */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="flex items-center space-x-4 text-primary-200">
                <div className="relative">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-white rounded-full animate-signal"></div>
                </div>
                <span>Real-time location tracking</span>
              </div>
              <div className="flex items-center space-x-4 text-primary-200">
                <div className="relative">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-white rounded-full animate-signal" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <span>Multi-device support</span>
              </div>
              <div className="flex items-center space-x-4 text-primary-200">
                <div className="relative">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-white rounded-full animate-signal" style={{ animationDelay: '1s' }}></div>
                </div>
                <span>Enterprise-grade security</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-primary-200 text-sm"
          >
            © 2024 TrackSphere. Universal tracking platform.
          </motion.div>
        </div>

        {/* Right side - Auth form */}
        <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20">
          <div className="mx-auto w-full max-w-md">
            <div className="lg:hidden mb-8 text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse-soft"></div>
                </div>
                <span className="text-2xl font-bold text-neutral-900">TrackSphere</span>
              </div>
              <p className="text-neutral-600">Universal Tracking Cloud Platform</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl border border-neutral-100 p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-neutral-900">{title}</h2>
                {subtitle && <p className="mt-2 text-neutral-600">{subtitle}</p>}
              </div>
              
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}