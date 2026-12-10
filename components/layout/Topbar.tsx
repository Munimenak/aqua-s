'use client'

import { Bell, Search, UserCircle } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="aqua-topbar">
      <div className="aqua-topbar-title">
        <h2>Dashboard Monitoring</h2>
        <p>Monitoring dan manajemen sistem akuakultur</p>
      </div>

      <div className="aqua-topbar-actions">
        <div className="aqua-pond-selector">
          Kolam Utama
        </div>

        <button className="aqua-icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="aqua-icon-button" aria-label="Notifications">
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
