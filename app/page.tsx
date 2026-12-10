"use client";

import { useState } from "react";

type Sensor = {
  name: string;
  value: string;
  unit: string;
  description: string;
  icon: string;
  color: string;
};

type Actuator = {
  name: string;
  description: string;
  icon: string;
};

const sensors: Sensor[] = [
  {
    name: "Suhu Air",
    value: "--",
    unit: "°C",
    description: "Sensor DS18B20",
    icon: "🌡️",
    color: "orange",
  },
  {
    name: "pH Air",
    value: "--",
    unit: "pH",
    description: "Sensor pH",
    icon: "🧪",
    color: "green",
  },
  {
    name: "Kekeruhan Air",
    value: "--",
    unit: "NTU",
    description: "Sensor turbidity",
    icon: "💧",
    color: "cyan",
  },
  {
    name: "Total Dissolved Solids",
    value: "--",
    unit: "ppm",
    description: "Sensor TDS",
    icon: "⚗️",
    color: "purple",
  },
  {
    name: "Ketinggian Air",
    value: "--",
    unit: "cm",
    description: "Sensor ultrasonik JSN-SR05",
    icon: "📏",
    color: "blue",
  },
];

const actuators: Actuator[] = [
  {
    name: "Solenoid Valve 1",
    description: "Katup otomatis 1",
    icon: "🚰",
  },
  {
    name: "Solenoid Valve 2",
    description: "Katup otomatis 2",
    icon: "🚰",
  },
  {
    name: "Solenoid Valve 3",
    description: "Katup otomatis 3",
    icon: "🚰",
  },
  {
    name: "Automatic Feeder",
    description: "Servo pemberi pakan",
    icon: "🐟",
  },
  {
    name: "Lampu Kolam",
    description: "Lampu penerangan",
    icon: "💡",
  },
];

const navigation = [
  { label: "Dashboard", icon: "▦" },
  { label: "Monitoring Sensor", icon: "◉" },
  { label: "Analitik", icon: "▥" },
  { label: "Manajemen Perangkat", icon: "⚙" },
  { label: "Manajemen Kolam", icon: "▤" },
  { label: "Alarm & Notifikasi", icon: "♧" },
  { label: "Jadwal Pemberian Pakan", icon: "◷" },
  { label: "Pengaturan", icon: "☷" },
];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const currentDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="dashboard-shell">
      <aside className="aqua-sidebar">
        <div className="aqua-brand">
          <div className="aqua-brand-icon">
            <span style={{ fontSize: 23 }}>🐟</span>
          </div>

          <div>
            <h1>AQUA-S</h1>
            <p>SMART AQUACULTURE</p>
          </div>
        </div>

        <div className="aqua-menu-label">MENU UTAMA</div>

        <nav className="aqua-nav">
          {navigation.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`aqua-nav-item ${
                activeMenu === item.label ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.label)}
              style={{
                width: "100%",
                border: "none",
                background:
                  activeMenu === item.label ? undefined : "transparent",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span style={{ width: 20, textAlign: "center" }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="aqua-sidebar-footer">
          <div className="aqua-admin">
            <div className="aqua-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Pengelola AQUA-S</span>
            </div>
          </div>

          <div className="aqua-version">AQUA-S Dashboard v1.0</div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="aqua-topbar">
          <div className="aqua-topbar-title">
            <h2>{activeMenu}</h2>
            <p>Sistem Monitoring Smart Aquaculture</p>
          </div>

          <div className="aqua-topbar-actions">
            <div className="aqua-pond-selector">Kolam Utama ▾</div>

            <div className="aqua-icon-button" title="Notifikasi">
              ♧
            </div>

            <div className="aqua-profile">
              <div className="aqua-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="aqua-dashboard">
            <section className="aqua-welcome">
              <div>
                <div className="aqua-eyebrow">SMART AQUACULTURE SYSTEM</div>
                <h1>Dashboard Monitoring AQUA-S</h1>
                <p>
                  Pantau kondisi kualitas air dan perangkat kolam budidaya
                  secara terpusat.
                </p>
                <p>{currentDate}</p>
              </div>

              <div className="aqua-connection">
                <span className="aqua-status-dot offline" />
                Menunggu koneksi perangkat
              </div>
            </section>

            <section className="aqua-section">
              <div className="aqua-section-heading">
                <div>
                  <h2>Parameter Kualitas Air</h2>
                  <p>Data pembacaan sensor pada kolam budidaya</p>
                </div>

                <div className="aqua-update">
                  Pembaruan: menunggu data
                </div>
              </div>

              <div className="aqua-sensor-grid">
                {sensors.map((sensor) => (
                  <article className="aqua-sensor-card" key={sensor.name}>
                    <div className="aqua-card-top">
                      <div className={`aqua-sensor-icon ${sensor.color}`}>
                        <span style={{ fontSize: 19 }}>{sensor.icon}</span>
                      </div>

                      <span className="aqua-no-data">Belum tersedia</span>
                    </div>

                    <div className="aqua-sensor-name">{sensor.name}</div>

                    <div className="aqua-sensor-value">
                      {sensor.value}
                      <span>{sensor.unit}</span>
                    </div>

                    <div className="aqua-sensor-description">
                      {sensor.description}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="aqua-main-grid">
              <div className="aqua-panel">
                <div className="aqua-panel-heading">
                  <div>
                    <h2>Grafik Monitoring Kualitas Air</h2>
                    <p>Riwayat pembacaan parameter sensor</p>
                  </div>

                  <span className="aqua-panel-tag">REAL-TIME</span>
                </div>

                <div className="aqua-chart-area">
                  <div className="aqua-chart-empty">
                    <span style={{ fontSize: 30 }}>📊</span>
                    <strong>Belum ada data monitoring</strong>
                    <span>
                      Grafik akan ditampilkan setelah perangkat mengirimkan
                      data sensor.
                    </span>
                  </div>
                </div>

                <div className="aqua-chart-legend">
                  <span>
                    <i className="legend-blue" />
                    Suhu
                  </span>
                  <span>
                    <i className="legend-green" />
                    pH
                  </span>
                  <span>
                    <i className="legend-cyan" />
                    Kekeruhan
                  </span>
                  <span>
                    <i className="legend-purple" />
                    TDS
                  </span>
                </div>
              </div>

              <div className="aqua-panel">
                <div className="aqua-panel-heading">
                  <div>
                    <h2>Kontrol Aktuator</h2>
                    <p>Status perangkat keluaran AQUA-S</p>
                  </div>
                  <span className="aqua-panel-tag">PERANGKAT</span>
                </div>

                <div className="aqua-actuator-list">
                  {actuators.map((actuator) => (
                    <div className="aqua-actuator-item" key={actuator.name}>
                      <div className="aqua-actuator-left">
                        <div className="aqua-actuator-icon">
                          <span style={{ fontSize: 18 }}>
                            {actuator.icon}
                          </span>
                        </div>

                        <div>
                          <strong>{actuator.name}</strong>
                          <span>{actuator.description}</span>
                        </div>
                      </div>

                      <span className="aqua-actuator-pending">
                        Menunggu koneksi
                      </span>
                    </div>
                  ))}
                </div>

                <div className="aqua-control-note">
                  Kontrol aktuator akan tersedia setelah koneksi perangkat
                  berhasil terhubung.
                </div>
              </div>
            </section>

            <section className="aqua-bottom-grid">
              <div className="aqua-panel">
                <div className="aqua-panel-heading">
                  <div>
                    <h2>Status Perangkat</h2>
                    <p>Kondisi konektivitas perangkat sistem</p>
                  </div>
                </div>

                <div className="aqua-device-row">
                  <span>ESP32 DevKit V1</span>
                  <span className="aqua-status-text offline-text">
                    Menunggu koneksi
                  </span>
                </div>

                <div className="aqua-device-row">
                  <span>Sensor kualitas air</span>
                  <span className="aqua-status-text offline-text">
                    Belum tersedia
                  </span>
                </div>

                <div className="aqua-device-row">
                  <span>Modul aktuator</span>
                  <span className="aqua-status-text offline-text">
                    Belum tersedia
                  </span>
                </div>
              </div>

              <div className="aqua-panel">
                <div className="aqua-panel-heading">
                  <div>
                    <h2>Aktivitas Sistem</h2>
                    <p>Catatan aktivitas terbaru AQUA-S</p>
                  </div>
                </div>

                <div className="aqua-empty-activity">
                  Belum ada aktivitas yang tercatat.
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
