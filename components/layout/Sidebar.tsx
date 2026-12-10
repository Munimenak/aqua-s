
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Activity,
  BarChart3,
  Bell,
  Database,
  Droplets,
  Fish,
  Gauge,
  Lightbulb,
  Settings,
  SlidersHorizontal,
  Waves,
  Cpu,
  Utensils,
} from 'lucide-react'

const menuItems = [
  { label: 'Dashboard', href: '/', icon: Gauge },
  { label: 'Live Monitoring', href: '/monitoring', icon: Activity },
  { label: 'Analitik', href: '/analitik', icon: BarChart3 },
  { label: 'Perangkat', href: '/perangkat', icon: Cpu },
  { label: 'Manajemen Air', href: '/manajemen-air', icon: Droplets },
  { label: 'Auto Feeder', href: '/auto-feeder', icon: Utensils },
  { label: 'Kontrol Lampu', href: '/kontrol-lampu', icon: Lightbulb },
  { label: 'Alarm', href: '/alarm', icon: Bell },
  { label: 'Riwayat Data', href: '/riwayat-data', icon: Database },
  { label: 'Pengaturan', href: '/pengaturan', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="aqua-sidebar">
      <div className="aqua-sidebar-brand">
        <div className="aqua-brand-icon">
          <Fish size={22} />
        </div>
        <div>
          <h1>AQUA-S</h1>
          <p>SMART AQUACULTURE</p>
        </div>
      </div>

      <div className="aqua-menu-label">MAIN MENU</div>

      <nav className="aqua-sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`aqua-nav-item ${active ? 'active' : ''}`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="aqua-sidebar-footer">
        <div className="aqua-admin-avatar">A</div>
        <div>
          <strong>Administrator</strong>
          <span>System Operator</span>
        </div>
      </div>
    </aside>
  )
}
