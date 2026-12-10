
import './globals.css'
import { Inter } from 'next/font/google'
import DashboardLayout from '@/components/layout/DashboardLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AQUA-S | Smart Aquaculture',
  description: 'Smart Aquaculture Monitoring and Management System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  )
}
