'use client'

import { useEffect, useState } from 'react'
import { sensors, actuators } from '@/lib/config'

export default function Home() {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    setCurrentDate(
      new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(new Date())
    )
  }, [])

  return (
    <div className="aqua-dashboard">
      <section className="aqua-welcome">
        <div>
          <div className="aqua-eyebrow">SMART AQUACULTURE SYSTEM</div>
          <h1>Dashboard Monitoring AQUA-S</h1>
          <p>Pantau kondisi kualitas air dan perangkat kolam budidaya secara terpusat.</p>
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
          <div className="aqua-update">Pembaruan: menunggu data</div>
        </div>

        <div className="aqua-sensor-grid">
          {sensors.map((sensor) => {
            const Icon = sensor.icon
            return (
              <article className="aqua-sensor-card" key={sensor.name}>
                <div className="aqua-card-top">
                  <div className={`aqua-sensor-icon ${sensor.color}`}>
                    <Icon size={19} />
                  </div>
                  <span className="aqua-no-data">Belum tersedia</span>
                </div>
                <div className="aqua-sensor-name">{sensor.name}</div>
                <div className="aqua-sensor-value">
                  --<span>{sensor.unit}</span>
                </div>
                <div className="aqua-sensor-description">{sensor.detail}</div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="aqua-main-grid">
        <div className="aqua-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Grafik Monitoring Kualitas Air</h2>
              <p>Riwayat pembacaan parameter sensor</p>
            </div>
            <span className="aqua-panel-tag">MENUNGGU DATA</span>
          </div>

          <div className="aqua-chart-area">
            <div className="aqua-chart-empty">
              <span style={{ fontSize: 30 }}>📊</span>
              <strong>Belum ada data monitoring</strong>
              <span>Grafik akan ditampilkan setelah perangkat mengirimkan data sensor.</span>
            </div>
          </div>

          <div className="aqua-chart-legend">
            <span><i className="legend-blue" />Suhu</span>
            <span><i className="legend-green" />pH</span>
            <span><i className="legend-cyan" />Kekeruhan</span>
            <span><i className="legend-purple" />TDS</span>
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
            {actuators.map((actuator) => {
              const Icon = actuator.icon
              return (
                <div className="aqua-actuator-item" key={actuator.name}>
                  <div className="aqua-actuator-left">
                    <div className="aqua-actuator-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <strong>{actuator.name}</strong>
                      <span>{actuator.detail}</span>
                    </div>
                  </div>
                  <span className="aqua-actuator-pending">Menunggu koneksi</span>
                </div>
              )
            })}
          </div>

          <div className="aqua-control-note">
            Kontrol aktuator akan tersedia setelah koneksi perangkat berhasil terhubung.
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
          {['ESP32 DevKit V1', 'Sensor kualitas air', 'Modul aktuator'].map((name, i) => (
            <div className="aqua-device-row" key={name}>
              <span>{name}</span>
              <span className="aqua-status-text offline-text">
                {i === 0 ? 'Menunggu koneksi' : 'Belum tersedia'}
              </span>
            </div>
          ))}
        </div>

        <div className="aqua-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Aktivitas Sistem</h2>
              <p>Catatan aktivitas terbaru AQUA-S</p>
            </div>
          </div>
          <div className="aqua-empty-activity">Belum ada aktivitas yang tercatat.</div>
        </div>
      </section>
    </div>
  )
}
