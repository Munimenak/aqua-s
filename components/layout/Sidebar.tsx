
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Activity,
  ChartNoAxesCombined,
  Cpu,
  Waves,
  Utensils,
  Lightbulb,
  Bell,
  History,
  Settings,
  Fish,
  ChevronLeft,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Live Monitoring', href: '/monitoring', icon: Activity },
  { name: 'Analytics', href: '/analytics', icon: ChartNoAxesCombined },
  { name: 'Device Management', href: '/devices', icon: Cpu },
  { name: 'Water Management', href: '/water-management', icon: Waves },
  { name: 'Automatic Feeder', href: '/feeder', icon: Utensils },
  { name: 'Lighting Control', href: '/lighting', icon: Lightbulb },
  { name: 'Alerts & Notifications', href: '/alerts', icon: Bell },
  { name: 'Historical Data', href: '/history', icon: History },
  { name: 'System Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Fish size={25} />
        </div>
        <div>
          <h1>AQUA-S</h1>
          <p>SMART AQUACULTURE</p>
        </div>
      </div>

      <div className="sidebar-section-label">MAIN MENU</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${active ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-device">
          <div className="device-indicator" />
          <div>
            <strong>ESP32 Device</strong>
            <p>Connection status</p>
          </div>
        </div>
        <div className="sidebar-version">AQUA-S Dashboard v1.0</div>
      </div>
    </aside>
  )
}
