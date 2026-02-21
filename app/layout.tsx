import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tarique Hayat - Backend Developer | Java | Spring Boot | Microservices',
  description: '3+ years experienced Backend Developer specializing in Java, Spring Boot, Microservices, AWS, and DevOps. Available for opportunities in Hyderabad, Kolkata, and Delhi.',
  keywords: ['Backend Developer', 'Java Developer', 'Spring Boot', 'Microservices', 'AWS', 'DevOps', 'Kubernetes', 'Docker'],
  authors: [{ name: 'Tarique Hayat' }],
  openGraph: {
    title: 'Tarique Hayat - Backend Developer',
    description: 'Backend Developer with 3+ years experience in Java, Spring Boot, and Microservices',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
