'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Activity, Bell, Clock, Droplets, Lightbulb, RefreshCw } from 'lucide-react'
import { sensors, actuators } from '@/lib/config'
import { supabase } from '@/lib/supabase'

const pages: Record<string, { title: string; subtitle: string }> = {
  monitoring: { title: 'Live Monitoring', subtitle: 'Pemantauan parameter kualitas air secara real-time' },
  analitik: { title: 'Analitik Kualitas Air', subtitle: 'Analisis dan evaluasi data sensor kolam' },
  perangkat: { title: 'Manajemen Perangkat', subtitle: 'Informasi sensor, ESP32, dan aktuator AQUA-S' },
  'manajemen-air': { title: 'Manajemen Air', subtitle: 'Pemantauan dan pengelolaan sirkulasi air kolam' },
  'auto-feeder': { title: 'Automatic Feeder', subtitle: 'Pengaturan jadwal pemberian pakan otomatis' },
  'kontrol-lampu': { title: 'Kontrol Lampu', subtitle: 'Pengelolaan pencahayaan kolam' },
  alarm: { title: 'Manajemen Alarm', subtitle: 'Peringatan dan kondisi sistem AQUA-S' },
  'riwayat-data': { title: 'Riwayat Data', subtitle: 'Rekaman pembacaan sensor dan aktivitas sistem' },
  pengaturan: { title: 'Pengaturan Sistem', subtitle: 'Konfigurasi dan preferensi dashboard AQUA-S' },
}

export default function SectionPage() {
  const pathname = usePathname()
  const section = pathname.split('/').filter(Boolean)[0] || ''
  const page = pages[section]

  const [data, setData] = useState<any[]>([])
  const [current, setCurrent] = useState<any>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      if (!supabase) return
      const { data: dbData } = await supabase
        .from('sensor_readings')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (dbData && dbData.length > 0) {
        setData(dbData)
        setCurrent(dbData[0])
        setIsConnected(true)
      }
    }
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  if (!page) return <div className="aqua-page">Halaman tidak ditemukan</div>

  return (
    <div className="aqua-page" key={`${section}-${refreshKey}`}>
      <div className="aqua-page-header">
        <div>
          <div className="aqua-eyebrow">AQUA-S SYSTEM</div>
          <h1>{page.title}</h1>
          <p>{page.subtitle}</p>
        </div>
        <div className="aqua-connection-badge">
          <span style={{ backgroundColor: isConnected ? '#22c55e' : '#ea580c' }} />
          {isConnected ? 'ESP32 Terhubung' : 'Menunggu koneksi ESP32'}
        </div>
      </div>

      <div className="aqua-page-toolbar">
        <span>
          <span className="aqua-live-dot" style={{ backgroundColor: isConnected ? '#22c55e' : '#ea580c' }} />
          {isConnected ? 'Menerima data live' : 'Sistem menunggu koneksi perangkat'}
        </span>
        <button onClick={() => setRefreshKey((v) => v + 1)}>
          <RefreshCw size={15} /> Segarkan tampilan
        </button>
      </div>

      {section === 'monitoring' && (
        <div className="aqua-sensor-grid">
          {sensors.map((sensor) => {
            const Icon = sensor.icon
            let val = '--'
            if (current) {
              if (sensor.name === 'Suhu Air') val = `${current.temperature?.toFixed(1) ?? '--'}`
              else if (sensor.name === 'Kekeruhan Air') val = `${current.turbidity?.toFixed(1) ?? '--'}`
              else if (sensor.name === 'Jarak Permukaan Air') val = `${current.water_distance?.toFixed(1) ?? '--'}`
            }
            return (
              <div className="aqua-panel aqua-sensor-card" key={sensor.name}>
                <div className="aqua-sensor-icon"><Icon size={19} /></div>
                <span className="aqua-muted">{sensor.name}</span>
                <div className="aqua-sensor-value">{val} <small>{sensor.unit}</small></div>
                <span className="aqua-sensor-detail">{sensor.detail}</span>
                <span className={`aqua-status ${val !== '--' ? 'ok' : 'neutral'}`}>{val !== '--' ? 'Live' : 'No Data'}</span>
              </div>
            )
          })}
        </div>
      )}

      {section === 'riwayat-data' && (
        <div className="aqua-panel aqua-section-panel">
          <div className="aqua-panel-heading">
            <div><h2>Riwayat Pembacaan Sensor</h2><p>Data historis yang diterima dari ESP32</p></div>
            <Clock size={20} />
          </div>
          <div className="aqua-table-wrap">
            <table className="aqua-table">
              <thead>
                <tr><th>Waktu</th><th>Suhu</th><th>pH</th><th>Kekeruhan</th><th>TDS</th><th>Jarak Air</th></tr>
              </thead>
              <tbody>
                {data.length > 0 ? data.map((row, i) => (
                  <tr key={i}>
                    <td>{new Date(row.created_at).toLocaleString('id-ID')}</td>
                    <td>{row.temperature?.toFixed(1) ?? '--'} °C</td>
                    <td>{row.ph?.toFixed(1) ?? '--'}</td>
                    <td>{row.turbidity?.toFixed(1) ?? '--'} %</td>
                    <td>{row.tds?.toFixed(0) ?? '--'} ppm</td>
                    <td>{row.water_distance?.toFixed(1) ?? '--'} cm</td>
                  </tr>
                )) : (
                  <tr><td colSpan={6} className="aqua-table-empty">Belum ada riwayat data.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section === 'perangkat' && (
        <>
          <div className="aqua-stat-grid">
            <div className="aqua-panel aqua-stat-card"><span>Controller</span><strong>1</strong><small>ESP32 DevKit V1</small></div>
            <div className="aqua-panel aqua-stat-card"><span>Total Sensor</span><strong>{sensors.length}</strong><small>Terdaftar</small></div>
            <div className="aqua-panel aqua-stat-card"><span>Total Aktuator</span><strong>{actuators.length}</strong><small>Terdaftar</small></div>
            <div className="aqua-panel aqua-stat-card"><span>Koneksi</span><strong>{isConnected ? 'ON' : '--'}</strong><small>{isConnected ? 'Terhubung' : 'Belum terhubung'}</small></div>
          </div>
          <div className="aqua-panel aqua-section-panel">
            <h2>Sensor Terpasang</h2>
            <div className="aqua-table-wrap">
              <table className="aqua-table">
                <thead><tr><th>Nama Sensor</th><th>Jenis</th><th>Satuan</th><th>Status</th></tr></thead>
                <tbody>
                  {sensors.map((sensor) => (
                    <tr key={sensor.name}>
                      <td>{sensor.name}</td><td>{sensor.detail}</td><td>{sensor.unit}</td>
                      <td><span className={`aqua-status ${isConnected ? 'ok' : 'neutral'}`}>{isConnected ? 'Aktif' : 'Menunggu'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {['analitik', 'manajemen-air', 'auto-feeder', 'kontrol-lampu', 'alarm', 'pengaturan'].includes(section) && (
        <div className="aqua-panel aqua-section-panel">
          <div className="aqua-panel-heading"><div><h2>Informasi</h2><p>Fitur ini akan tersedia pada pembaruan berikutnya.</p></div></div>
          <div className="aqua-empty-state"><Activity size={30} /><strong>Dalam Pengembangan</strong><span>Halaman ini belum dikonfigurasi untuk mengambil data sensor.</span></div>
        </div>
      )}
    </div>
  )
}
