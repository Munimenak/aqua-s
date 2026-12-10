'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Activity,
  BarChart3,
  Cpu,
  Waves,
  Utensils,
  Lightbulb,
  Bell,
  History,
  Settings,
  Fish,
} from 'lucide-react'

const menus = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Live Monitoring', href: '/monitoring', icon: Activity },
  { name: 'Analitik', href: '/analytics', icon: BarChart3 },
  { name: 'Perangkat', href: '/devices', icon: Cpu },
  { name: 'Manajemen Air', href: '/water-management', icon: Waves },
  { name: 'Auto Feeder', href: '/feeder', icon: Utensils },
  { name: 'Kontrol Lampu', href: '/lighting', icon: Lightbulb },
  { name: 'Alarm', href: '/alerts', icon: Bell },
  { name: 'Riwayat Data', href: '/history', icon: History },
  { name: 'Pengaturan', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="aqua-sidebar">
      <div className="aqua-brand">
        <div className="aqua-brand-icon">
          <Fish size={25} />
        </div>
        <div>
          <h1>AQUA-S</h1>
          <p>SMART AQUACULTURE</p>
        </div>
      </div>

      <div className="aqua-menu-label">MAIN MENU</div>

      <nav className="aqua-nav">
        {menus.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`aqua-nav-item ${active ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="aqua-sidebar-footer">
        <div className="aqua-admin">
          <div className="aqua-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>System Operator</span>
          </div>
        </div>
        <span className="aqua-version">AQUA-S Dashboard v2.0</span>
      </div>
    </aside>
  )
}
