import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Optimize font loading
const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // Use font-display: swap for better performance
  variable: '--font-inter',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tariquehayat.vercel.app'), // Update with your actual domain
  title: {
    default: 'Tarique Hayat - Backend Developer | Java Spring Boot Expert',
    template: '%s | Tarique Hayat'
  },
  description: 'Senior Backend Developer with 3+ years of experience in Java, Spring Boot, Microservices, AWS Cloud, Docker, Kubernetes, and DevOps. Specialized in building scalable enterprise applications and distributed systems. Currently available for opportunities in Hyderabad, Kolkata, and Delhi.',
  keywords: [
    'Backend Developer',
    'Java Developer',
    'Spring Boot Developer',
    'Microservices Architect',
    'AWS Certified',
    'DevOps Engineer',
    'Kubernetes Expert',
    'Docker Containerization',
    'Java Enterprise Developer',
    'REST API Development',
    'Distributed Systems',
    'Cloud Native Applications',
    'CI/CD Pipeline',
    'Jenkins',
    'Kafka',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Software Engineer India',
    'Backend Architect',
    'Full Stack Java Developer'
  ],
  authors: [{ name: 'Tarique Hayat', url: 'https://tariquehayat.vercel.app' }],
  creator: 'Tarique Hayat',
  publisher: 'Tarique Hayat',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tariquehayat.vercel.app',
    title: 'Tarique Hayat - Senior Backend Developer | Java Spring Boot Microservices Expert',
    description: 'Experienced Backend Developer specializing in Java, Spring Boot, Microservices Architecture, AWS Cloud, and DevOps. Building scalable enterprise solutions with 3+ years of proven expertise.',
    siteName: 'Tarique Hayat Portfolio',
    images: [
      {
        url: '/images/og-image.jpg', // You'll need to create this
        width: 1200,
        height: 630,
        alt: 'Tarique Hayat - Backend Developer Portfolio',
        type: 'image/jpeg',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tarique Hayat - Backend Developer | Java Spring Boot Expert',
    description: '3+ years experienced Backend Developer specializing in Java, Spring Boot, Microservices, AWS, and DevOps. Building scalable enterprise applications.',
    creator: '@tariquehayat', // Update with your actual Twitter handle
    images: ['/images/og-image.jpg'], // Same as OG image
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://tariquehayat.vercel.app',
  },
  verification: {
    google: 'your-google-verification-code', // Add after setting up Google Search Console
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  category: 'technology',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0ea5e9',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Tarique Hayat',
    url: 'https://tariquehayat.vercel.app',
    image: 'https://tariquehayat.vercel.app/images/profile.jpeg',
    sameAs: [
      'https://github.com/tariquehayat',
      'https://linkedin.com/in/tarique-hayat',
    ],
    jobTitle: 'Senior Backend Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Available for Opportunities'
    },
    knowsAbout: [
      'Java',
      'Spring Boot',
      'Microservices',
      'AWS',
      'Docker',
      'Kubernetes',
      'DevOps',
      'REST APIs',
      'Kafka',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Jenkins',
      'CI/CD'
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Your University Name' // Update this
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad, Kolkata, Delhi',
      addressCountry: 'India'
    },
    email: 'hayattarique3@gmail.com',
    description: 'Senior Backend Developer with 3+ years of experience in Java, Spring Boot, Microservices, AWS Cloud, Docker, Kubernetes, and DevOps. Specialized in building scalable enterprise applications.',
  }

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preconnect to improve font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
