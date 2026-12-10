
'use client'

import { Bell, Menu, Search, UserCircle } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu" aria-label="Menu">
          <Menu size={22} />
        </button>

        <div>
          <h2>Smart Aquaculture Dashboard</h2>
          <p>Monitoring and Management System</p>
        </div>
      </div>

      <div className="topbar-actions">
        <button className="topbar-icon" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="topbar-icon" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="topbar-profile">
          <UserCircle size={29} />
          <div>
            <strong>Administrator</strong>
            <span>System Operator</span>
          </div>
        </div>
      </div>
    </header>
  )
}
