
'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Droplets,
  Lightbulb,
  RefreshCw,
  Settings,
  Thermometer,
  Waves,
  Gauge,
  Utensils,
  BarChart3,
} from 'lucide-react'

const pages: Record<string, { title: string; subtitle: string }> = {
  monitoring: {
    title: 'Live Monitoring',
    subtitle: 'Pemantauan parameter kualitas air secara real-time',
  },
  analitik: {
    title: 'Analitik Kualitas Air',
    subtitle: 'Analisis dan evaluasi data sensor kolam',
  },
  perangkat: {
    title: 'Manajemen Perangkat',
    subtitle: 'Informasi sensor, ESP32, dan aktuator AQUA-S',
  },
  'manajemen-air': {
    title: 'Manajemen Air',
    subtitle: 'Pemantauan dan pengelolaan sirkulasi air kolam',
  },
  'auto-feeder': {
    title: 'Automatic Feeder',
    subtitle: 'Pengaturan jadwal pemberian pakan otomatis',
  },
  'kontrol-lampu': {
    title: 'Kontrol Lampu',
    subtitle: 'Pengelolaan pencahayaan kolam',
  },
  alarm: {
    title: 'Manajemen Alarm',
    subtitle: 'Peringatan dan kondisi sistem AQUA-S',
  },
  'riwayat-data': {
    title: 'Riwayat Data',
    subtitle: 'Rekaman pembacaan sensor dan aktivitas sistem',
  },
  pengaturan: {
    title: 'Pengaturan Sistem',
    subtitle: 'Konfigurasi dan preferensi dashboard AQUA-S',
  },
}

const sensors = [
  {
    name: 'Suhu Air',
    detail: 'DS18B20 Temperature Sensor',
    unit: '°C',
    icon: Thermometer,
  },
  {
    name: 'pH Air',
    detail: 'pH Sensor',
    unit: 'pH',
    icon: Droplets,
  },
  {
    name: 'Kekeruhan Air',
    detail: 'Turbidity Sensor',
    unit: '%',
    icon: Waves,
  },
  {
    name: 'TDS Air',
    detail: 'TDS Sensor',
    unit: 'ppm',
    icon: Activity,
  },
  {
    name: 'Jarak Permukaan Air',
    detail: 'Ultrasonic Sensor',
    unit: 'cm',
    icon: Gauge,
  },
]

const actuators = [
  {
    name: 'Solenoid Pembuangan Maksimum',
    detail: 'Pembuangan air berlebih',
  },
  {
    name: 'Solenoid Pembuangan Endapan',
    detail: 'Pembuangan endapan',
  },
  {
    name: 'Solenoid Pengisian Air',
    detail: 'Pengisian air kolam',
  },
  {
    name: 'Automatic Feeder',
    detail: 'Pengaturan pemberian pakan',
  },
  {
    name: 'Lighting System',
    detail: 'Kontrol pencahayaan kolam',
  },
]

function PageHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle: string
}) {
  return (
    <div className="aqua-page-header">
      <div>
        <div className="aqua-eyebrow">AQUA-S SYSTEM</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="aqua-connection-badge">
        <span />
        Menunggu koneksi ESP32
      </div>
    </div>
  )
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="aqua-empty-state">
      <Activity size={30} />
      <strong>{text}</strong>
      <span>Informasi akan ditampilkan setelah data tersedia.</span>
    </div>
  )
}

function SensorCards() {
  return (
    <div className="aqua-sensor-grid">
      {sensors.map((sensor) => {
        const Icon = sensor.icon

        return (
          <div
            className="aqua-panel aqua-sensor-card"
            key={sensor.name}
          >
            <div className="aqua-sensor-icon">
              <Icon size={19} />
            </div>

            <span className="aqua-muted">{sensor.name}</span>

            <div className="aqua-sensor-value">
              -- <small>{sensor.unit}</small>
            </div>

            <span className="aqua-sensor-detail">
              {sensor.detail}
            </span>

            <span className="aqua-status neutral">No Data</span>
          </div>
        )
      })}
    </div>
  )
}

function MonitoringPage() {
  return (
    <>
      <SensorCards />

      <div className="aqua-panel aqua-section-panel">
        <div className="aqua-panel-heading">
          <div>
            <h2>Monitoring Sensor</h2>
            <p>Pembacaan parameter kualitas air kolam</p>
          </div>

          <span className="aqua-status neutral">
            Menunggu data
          </span>
        </div>

        <EmptyState text="Belum ada data sensor" />
      </div>
    </>
  )
}

function AnalyticsPage() {
  return (
    <>
      <div className="aqua-stat-grid">
        {['Suhu Air', 'pH Air', 'Kekeruhan', 'TDS'].map((name) => (
          <div className="aqua-panel aqua-stat-card" key={name}>
            <span>{name}</span>
            <strong>--</strong>
            <small>Belum ada data</small>
          </div>
        ))}
      </div>

      <div className="aqua-panel aqua-section-panel">
        <div className="aqua-panel-heading">
          <div>
            <h2>Grafik Analitik</h2>
            <p>Riwayat perubahan parameter kualitas air</p>
          </div>
        </div>

        <EmptyState text="Grafik belum tersedia" />
      </div>

      <div className="aqua-panel aqua-section-panel">
        <h2>Ringkasan Statistik</h2>

        <div className="aqua-table-wrap">
          <table className="aqua-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Minimum</th>
                <th>Maksimum</th>
                <th>Rata-rata</th>
              </tr>
            </thead>

            <tbody>
              {sensors.map((sensor) => (
                <tr key={sensor.name}>
                  <td>{sensor.name}</td>
                  <td>--</td>
                  <td>--</td>
                  <td>--</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function DevicesPage() {
  return (
    <>
      <div className="aqua-stat-grid">
        <div className="aqua-panel aqua-stat-card">
          <span>Controller</span>
          <strong>1</strong>
          <small>ESP32 DevKit V1</small>
        </div>

        <div className="aqua-panel aqua-stat-card">
          <span>Total Sensor</span>
          <strong>5</strong>
          <small>Terdaftar</small>
        </div>

        <div className="aqua-panel aqua-stat-card">
          <span>Total Aktuator</span>
          <strong>5</strong>
          <small>Terdaftar</small>
        </div>

        <div className="aqua-panel aqua-stat-card">
          <span>Koneksi</span>
          <strong>--</strong>
          <small>Belum terhubung</small>
        </div>
      </div>

      <div className="aqua-panel aqua-section-panel">
        <h2>Sensor Terpasang</h2>

        <div className="aqua-table-wrap">
          <table className="aqua-table">
            <thead>
              <tr>
                <th>Nama Sensor</th>
                <th>Jenis</th>
                <th>Satuan</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {sensors.map((sensor) => (
                <tr key={sensor.name}>
                  <td>{sensor.name}</td>
                  <td>{sensor.detail}</td>
                  <td>{sensor.unit}</td>
                  <td>
                    <span className="aqua-status neutral">
                      Menunggu
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="aqua-panel aqua-section-panel">
        <h2>Aktuator Terpasang</h2>

        <div className="aqua-table-wrap">
          <table className="aqua-table">
            <thead>
              <tr>
                <th>Nama Aktuator</th>
                <th>Fungsi</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {actuators.map((actuator) => (
                <tr key={actuator.name}>
                  <td>{actuator.name}</td>
                  <td>{actuator.detail}</td>
                  <td>
                    <span className="aqua-status neutral">
                      Menunggu
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function WaterManagementPage() {
  return (
    <>
      <div className="aqua-info-banner">
        <Droplets size={20} />

        <div>
          <strong>Manajemen Sirkulasi Air</strong>
          <p>
            Kontrol belum terhubung ke ESP32. Pengoperasian aktuator
            dari dashboard belum diaktifkan.
          </p>
        </div>
      </div>

      <div className="aqua-actuator-grid">
        {actuators.slice(0, 3).map((item) => (
          <div
            className="aqua-panel aqua-actuator-card"
            key={item.name}
          >
            <Droplets size={22} />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>

            <span className="aqua-status neutral">
              Belum terhubung
            </span>

            <button disabled>
              Kontrol belum tersedia
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

function FeederPage() {
  const [time, setTime] = useState('08:00')
  const [amount, setAmount] = useState('10')

  return (
    <div className="aqua-panel aqua-section-panel">
      <div className="aqua-panel-heading">
        <div>
          <h2>Jadwal Pemberian Pakan</h2>
          <p>Pengaturan jadwal feeder AQUA-S</p>
        </div>

        <span className="aqua-status neutral">
          Belum terhubung
        </span>
      </div>

      <div className="aqua-form-grid">
        <label>
          Waktu pemberian pakan
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </label>

        <label>
          Jumlah pakan (gram)
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
      </div>

      <button className="aqua-primary-button" disabled>
        Simpan Jadwal (menunggu integrasi)
      </button>

      <p className="aqua-help-text">
        Pengaturan ini belum dikirim ke perangkat. Jadwal belum
        disimpan atau dijalankan oleh ESP32.
      </p>
    </div>
  )
}

function LightingPage() {
  return (
    <div className="aqua-panel aqua-actuator-card">
      <Lightbulb size={30} />

      <h2>Lighting System</h2>
      <p>Pengendalian lampu kolam AQUA-S</p>

      <span className="aqua-status neutral">
        Status belum diketahui
      </span>

      <button disabled>
        Kontrol lampu belum tersedia
      </button>

      <p className="aqua-help-text">
        Kontrol akan diaktifkan setelah komunikasi dashboard dan
        ESP32 tersedia.
      </p>
    </div>
  )
}

function AlarmPage() {
  return (
    <div className="aqua-panel aqua-section-panel">
      <div className="aqua-panel-heading">
        <div>
          <h2>Daftar Peringatan</h2>
          <p>Notifikasi kondisi sensor dan perangkat</p>
        </div>

        <Bell size={20} />
      </div>

      <EmptyState text="Belum ada alarm tercatat" />
    </div>
  )
}

function HistoryPage() {
  return (
    <div className="aqua-panel aqua-section-panel">
      <div className="aqua-panel-heading">
        <div>
          <h2>Riwayat Pembacaan Sensor</h2>
          <p>Data historis yang diterima dari ESP32</p>
        </div>

        <Clock size={20} />
      </div>

      <div className="aqua-table-wrap">
        <table className="aqua-table">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Suhu</th>
              <th>pH</th>
              <th>Kekeruhan</th>
              <th>TDS</th>
              <th>Jarak Air</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan={6} className="aqua-table-empty">
                Belum ada riwayat data.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsPage() {
  const [notifications, setNotifications] = useState(false)
  const [refresh, setRefresh] = useState('5')

  return (
    <div className="aqua-settings-grid">
      <div className="aqua-panel aqua-section-panel">
        <h2>Preferensi Dashboard</h2>

        <label className="aqua-setting-row">
          <span>
            <strong>Notifikasi browser</strong>
            <small>Preferensi tampilan notifikasi</small>
          </span>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) =>
              setNotifications(event.target.checked)
            }
          />
        </label>

        <label className="aqua-setting-row">
          <span>
            <strong>Interval penyegaran</strong>
            <small>Frekuensi pembaruan tampilan</small>
          </span>

          <select
            value={refresh}
            onChange={(event) => setRefresh(event.target.value)}
          >
            <option value="2">2 detik</option>
            <option value="5">5 detik</option>
            <option value="10">10 detik</option>
            <option value="30">30 detik</option>
          </select>
        </label>

        <p className="aqua-help-text">
          Preferensi ini masih bersifat lokal pada halaman dan belum
          mengubah konfigurasi ESP32.
        </p>
      </div>

      <div className="aqua-panel aqua-section-panel">
        <h2>Informasi Sistem</h2>

        <div className="aqua-setting-row">
          <span>Nama sistem</span>
          <strong>AQUA-S</strong>
        </div>

        <div className="aqua-setting-row">
          <span>Controller</span>
          <strong>ESP32 DevKit V1</strong>
        </div>

        <div className="aqua-setting-row">
          <span>Database</span>
          <strong>Supabase</strong>
        </div>

        <div className="aqua-setting-row">
          <span>Status koneksi</span>
          <strong>Belum diperiksa</strong>
        </div>
      </div>
    </div>
  )
}

export default function SectionPage() {
  const pathname = usePathname()
  const [refreshKey, setRefreshKey] = useState(0)

  const section = pathname.split('/').filter(Boolean)[0] || ''
  const page = pages[section]

  if (!page) {
    return (
      <div className="aqua-page">
        <PageHeader
          title="Halaman tidak ditemukan"
          subtitle="Menu yang diminta tidak tersedia."
        />
      </div>
    )
  }

  return (
    <div className="aqua-page" key={`${section}-${refreshKey}`}>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
      />

      <div className="aqua-page-toolbar">
        <span>
          <span className="aqua-live-dot" />
          Sistem menunggu koneksi perangkat
        </span>

        <button onClick={() => setRefreshKey((value) => value + 1)}>
          <RefreshCw size={15} />
          Segarkan tampilan
        </button>
      </div>

      {section === 'monitoring' && <MonitoringPage />}
      {section === 'analitik' && <AnalyticsPage />}
      {section === 'perangkat' && <DevicesPage />}
      {section === 'manajemen-air' && <WaterManagementPage />}
      {section === 'auto-feeder' && <FeederPage />}
      {section === 'kontrol-lampu' && <LightingPage />}
      {section === 'alarm' && <AlarmPage />}
      {section === 'riwayat-data' && <HistoryPage />}
      {section === 'pengaturan' && <SettingsPage />}
    </div>
  )
}
