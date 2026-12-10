'use client'

import { usePathname } from 'next/navigation'
import { Bell, Search, UserCircle } from 'lucide-react'

const titles: Record<string, string> = {
  '/': 'Dashboard Monitoring',
  '/monitoring': 'Live Monitoring',
  '/analitik': 'Analitik',
  '/perangkat': 'Perangkat',
  '/manajemen-air': 'Manajemen Air',
  '/auto-feeder': 'Auto Feeder',
  '/kontrol-lampu': 'Kontrol Lampu',
  '/alarm': 'Alarm',
  '/riwayat-data': 'Riwayat Data',
  '/pengaturan': 'Pengaturan',
}

export default function Topbar() {
  const pathname = usePathname()

  return (
    <header className="aqua-topbar">
      <div className="aqua-topbar-title">
        <h2>{titles[pathname] ?? 'AQUA-S'}</h2>
        <p>Monitoring dan manajemen sistem akuakultur</p>
      </div>

      <div className="aqua-topbar-actions">
        <div className="aqua-pond-selector">Kolam Utama</div>

        <button className="aqua-icon-button" aria-label="Cari">
          <Search size={19} />
        </button>

        <button className="aqua-icon-button" aria-label="Notifikasi">
          <Bell size={19} />
        </button>

        <div className="aqua-profile">
          <UserCircle size={30} />
          <div>
            <strong>Administrator</strong>
            <span>System Operator</span>
          </div>
        </div>
      </div>
    </header>
  )
}
