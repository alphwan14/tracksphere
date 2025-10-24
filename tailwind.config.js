/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,ts,jsx,tsx}",
      "./pages/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          // Your beautiful tracking color palette
          primary: {
            50: '#f0f9ff',   // Light blue - signal strength
            100: '#e0f2fe',  // Soft blue - weak signal
            200: '#bae6fd',  // Medium blue - moderate signal
            300: '#7dd3fc',  // Strong blue - good signal
            400: '#38bdf8',  // Bright blue - strong signal
            500: '#0ea5e9',  // Primary blue - optimal signal
            600: '#0284c7',  // Deep blue - tracking active
            700: '#0369a1',  // Dark blue - tracking progress
            800: '#075985',  // Darker blue - tracking complete
            900: '#0c4a6e',  // Deepest blue - tracking history
          },
          success: {
            50: '#f0fdf4',   // Light green - movement detected
            100: '#dcfce7',  // Soft green - slow movement
            200: '#bbf7d0',  // Medium green - moderate movement
            300: '#86efac',  // Strong green - fast movement
            400: '#4ade80',  // Bright green - optimal movement
            500: '#22c55e',  // Primary green - tracking active
            600: '#16a34a',  // Deep green - tracking progress
            700: '#15803d',  // Dark green - tracking complete
            800: '#166534',  // Darker green - tracking history
            900: '#14532d',  // Deepest green - tracking archive
          },
          warning: {
            50: '#fffbeb',   // Light amber - low battery
            100: '#fef3c7',  // Soft amber - battery warning
            200: '#fde68a',  // Medium amber - battery low
            300: '#fcd34d',  // Strong amber - battery critical
            400: '#fbbf24',  // Bright amber - alert
            500: '#f59e0b',  // Primary amber - warning
            600: '#d97706',  // Deep amber - critical
            700: '#b45309',  // Dark amber - urgent
            800: '#92400e',  // Darker amber - emergency
            900: '#78350f',  // Deepest amber - critical alert
          },
          tracking: {
            signal: {
              weak: '#fbbf24',      // Weak signal - amber
              moderate: '#22c55e',  // Moderate signal - green
              strong: '#0ea5e9',    // Strong signal - blue
              excellent: '#8b5cf6', // Excellent signal - purple
            },
            status: {
              offline: '#6b7280',   // Offline - gray
              online: '#22c55e',    // Online - green
              moving: '#0ea5e9',    // Moving - blue
              stationary: '#f59e0b', // Stationary - amber
              alert: '#ef4444',     // Alert - red
            },
            battery: {
              critical: '#ef4444',  // Critical - red
              low: '#f59e0b',       // Low - amber
              medium: '#22c55e',    // Medium - green
              high: '#0ea5e9',      // High - blue
            }
          }
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
      },
    },
    plugins: [],
  }