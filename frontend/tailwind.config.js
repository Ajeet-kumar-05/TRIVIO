/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
  	extend: {
      // Trivio Brand Colors
      colors: {
        trivio: {
          // Primary: Trust Blues
          'indigo': '#1e40af',
          'indigo-dark': '#1e3a8a',
          'blue': '#3b82f6',
          'blue-light': '#60a5fa',
          
          // Secondary: Neutrals
          'slate': '#64748b',
          'gray-light': '#f1f5f9',
          
          // Accent: Verification & Premium
          'emerald': '#10b981',
          'black': '#0f172a',
        },
        
        // Keep shadcn variables for components
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: '#1e40af', // Trivio Indigo
          foreground: '#ffffff'
        },
        secondary: {
          DEFAULT: '#f1f5f9', // Trivio Light Gray
          foreground: '#0f172a'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: '#10b981', // Trivio Emerald
          foreground: '#ffffff'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: '#1e40af', // Trivio Indigo
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        }
      },
      
      // Trivio Typography
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      
  		borderRadius: {
  			lg: '12px',
  			md: '8px',
  			sm: '6px'
  		},
  		
  		// Trivio Shadows
  		boxShadow: {
  		  'trivio-sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
  		  'trivio-md': '0 4px 12px rgba(0, 0, 0, 0.15)',
  		  'trivio-lg': '0 10px 30px rgba(0, 0, 0, 0.2)',
  		},
  		
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};