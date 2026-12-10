'use client'

import { useEffect, useState } from 'react'
import { sensors, actuators } from '@/lib/config'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [currentDate, setCurrentDate] = useState('')
  const [dbData, setDbData] = useState<any>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    setCurrentDate(
      new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
      }).format(new Date())
    )

    const fetchData = async () => {
      if (!supabase) return
      const { data, error } = await supabase
        .from('sensor_readings')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (data && !error) {
        setDbData(data)
        setIsConnected(true)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  const getSensorValue = (sensorName: string) => {
    if (!dbData) return '--'
    if (sensorName === 'Suhu Air') return dbData.temperature?.toFixed(1)
    if (sensorName === 'Kekeruhan Air') return dbData.turbidity?.toFixed(1)
    if (sensorName === 'Jarak Permukaan Air') return dbData.water_distance?.toFixed(1)
    return '--' 
  }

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
          <span className={`aqua-status-dot ${isConnected ? '' : 'offline'}`} />
          {isConnected ? 'Perangkat Terhubung' : 'Menunggu koneksi perangkat'}
        </div>
      </section>

      <section className="aqua-section">
        <div className="aqua-section-heading">
          <div><h2>Parameter Kualitas Air</h2><p>Data pembacaan sensor pada kolam budidaya</p></div>
          <div className="aqua-update">Pembaruan: {dbData ? new Date(dbData.created_at).toLocaleTimeString('id-ID') : 'menunggu data'}</div>
        </div>
        <div className="aqua-sensor-grid">
          {sensors.map((sensor) => {
            const Icon = sensor.icon
            const value = getSensorValue(sensor.name)
            const hasData = value !== '--'
            return (
              <article className="aqua-sensor-card" key={sensor.name}>
                <div className="aqua-card-top">
                  <div className={`aqua-sensor-icon ${sensor.color}`}><Icon size={19} /></div>
                  <span className={hasData ? "aqua-status ok" : "aqua-no-data"}>{hasData ? 'LIVE' : 'Belum tersedia'}</span>
                </div>
                <div className="aqua-sensor-name">{sensor.name}</div>
                <div className="aqua-sensor-value">{value}<span>{hasData ? sensor.unit : ''}</span></div>
                <div className="aqua-sensor-description">{sensor.detail}</div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="aqua-main-grid">
        <div className="aqua-panel">
          <div className="aqua-panel-heading">
            <div><h2>Grafik Monitoring Kualitas Air</h2><p>Riwayat pembacaan parameter sensor</p></div>
            <span className="aqua-panel-tag">{isConnected ? 'LIVE' : 'MENUNGGU DATA'}</span>
          </div>
          <div className="aqua-chart-area">
            <div className="aqua-chart-empty">
              <span style={{ fontSize: 30 }}>{isConnected ? '📈' : '📊'}</span>
              <strong>{isConnected ? 'Data Masuk' : 'Belum ada data monitoring'}</strong>
              <span>{isConnected ? 'Grafik garis lengkap dapat ditambahkan menggunakan library Recharts.' : 'Grafik akan ditampilkan setelah perangkat mengirimkan data sensor.'}</span>
            </div>
          </div>
        </div>
        <div className="aqua-panel">
          <div className="aqua-panel-heading">
            <div><h2>Kontrol Aktuator</h2><p>Status perangkat keluaran AQUA-S</p></div>
            <span className="aqua-panel-tag">PERANGKAT</span>
          </div>
          <div className="aqua-actuator-list">
            {actuators.map((actuator) => {
              const Icon = actuator.icon
              return (
                <div className="aqua-actuator-item" key={actuator.name}>
                  <div className="aqua-actuator-left">
                    <div className="aqua-actuator-icon"><Icon size={18} /></div>
                    <div><strong>{actuator.name}</strong><span>{actuator.detail}</span></div>
                  </div>
                  <span className="aqua-actuator-pending">{isConnected ? 'Siaga' : 'Menunggu koneksi'}</span>
                </div>
              )
            })}
          </div>
          <div className="aqua-control-note">Kontrol aktuator akan tersedia setelah koneksi perangkat berhasil terhubung.</div>
        </div>
      </section>

      <section className="aqua-bottom-grid">
        <div className="aqua-panel">
          <div className="aqua-panel-heading"><div><h2>Status Perangkat</h2><p>Kondisi konektivitas perangkat sistem</p></div></div>
          {['ESP32 DevKit V1', 'Sensor kualitas air', 'Modul aktuator'].map((name, i) => (
            <div className="aqua-device-row" key={name}>
              <span>{name}</span>
              <span className={`aqua-status-text ${isConnected ? 'online-text' : 'offline-text'}`}>{isConnected ? 'Terhubung' : 'Menunggu koneksi'}</span>
            </div>
          ))}
        </div>
        <div className="aqua-panel">
          <div className="aqua-panel-heading"><div><h2>Aktivitas Sistem</h2><p>Catatan aktivitas terbaru AQUA-S</p></div></div>
          <div className="aqua-empty-activity">{isConnected ? 'Sistem berjalan normal. Menerima data sensor.' : 'Belum ada aktivitas yang tercatat.'}</div>
        </div>
      </section>
    </div>
  )
}
