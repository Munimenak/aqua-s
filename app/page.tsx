'use client'

import {
  Thermometer,
  Droplets,
  Activity,
  Waves,
  Gauge,
  ArrowUpRight,
  Clock,
  Cpu,
  Utensils,
  Lightbulb,
  RefreshCw,
  WavesIcon,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const sensors = [
  {
    name: 'Suhu Air',
    value: '--',
    unit: '°C',
    icon: Thermometer,
    color: 'orange',
    description: 'DS18B20 Temperature Sensor',
  },
  {
    name: 'pH Air',
    value: '--',
    unit: 'pH',
    icon: Droplets,
    color: 'green',
    description: 'pH Sensor',
  },
  {
    name: 'Kekeruhan Air',
    value: '--',
    unit: '%',
    icon: Activity,
    color: 'cyan',
    description: 'Turbidity Sensor',
  },
  {
    name: 'TDS Air',
    value: '--',
    unit: 'ppm',
    icon: Waves,
    color: 'purple',
    description: 'TDS Sensor',
  },
  {
    name: 'Jarak Permukaan Air',
    value: '--',
    unit: 'cm',
    icon: Gauge,
    color: 'blue',
    description: 'Ultrasonic JSN Sensor',
  },
]

const actuators = [
  {
    name: 'Solenoid Pembuangan Maksimum',
    description: 'Pembuangan air berlebih',
    icon: WavesIcon,
  },
  {
    name: 'Solenoid Pembuangan Endapan',
    description: 'Pembuangan sedimentasi',
    icon: Droplets,
  },
  {
    name: 'Solenoid Pengisian Air',
    description: 'Pengisian air kolam',
    icon: RefreshCw,
  },
  {
    name: 'Automatic Feeder',
    description: 'Pengaturan pemberian pakan',
    icon: Utensils,
  },
  {
    name: 'Lighting System',
    description: 'Kontrol pencahayaan kolam',
    icon: Lightbulb,
  },
]

export default function DashboardPage() {
  return (
    <div className="aqua-dashboard">

      {/* HEADER */}
      <section className="aqua-welcome">
        <div>
          <span className="aqua-eyebrow">SYSTEM OVERVIEW</span>
          <h1>Selamat Datang di AQUA-S</h1>
          <p>
            Smart Aquaculture Monitoring and Management System
          </p>
        </div>

        <div className="aqua-connection">
          <span className="aqua-status-dot offline" />
          <span>Menunggu koneksi ESP32</span>
        </div>
      </section>

      {/* SENSOR CARDS */}
      <section className="aqua-section">
        <div className="aqua-section-heading">
          <div>
            <h2>Water Quality Overview</h2>
            <p>Pemantauan parameter kualitas air kolam</p>
          </div>

          <span className="aqua-update">
            <Clock size={15} />
            Belum ada data
          </span>
        </div>

        <div className="aqua-sensor-grid">
          {sensors.map((sensor) => {
            const Icon = sensor.icon

            return (
              <article className="aqua-sensor-card" key={sensor.name}>
                <div className="aqua-card-top">
                  <div className={`aqua-sensor-icon ${sensor.color}`}>
                    <Icon size={22} />
                  </div>

                  <span className="aqua-no-data">No Data</span>
                </div>

                <p className="aqua-sensor-name">{sensor.name}</p>

                <div className="aqua-sensor-value">
                  {sensor.value}
                  <span>{sensor.unit}</span>
                </div>

                <p className="aqua-sensor-description">
                  {sensor.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* CHART AND ACTUATORS */}
      <section className="aqua-main-grid">

        {/* CHART */}
        <article className="aqua-panel aqua-chart-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Grafik Kualitas Air</h2>
              <p>Riwayat pembacaan sensor</p>
            </div>

            <span className="aqua-panel-tag">LIVE MONITORING</span>
          </div>

          <div className="aqua-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="temperature"
                  stroke="#2563eb"
                  fill="#2563eb"
                  fillOpacity={0.15}
                />
              </AreaChart>
            </ResponsiveContainer>

            <div className="aqua-chart-empty">
              <Activity size={35} />
              <strong>Menunggu data sensor</strong>
              <span>
                Grafik akan ditampilkan setelah ESP32 mengirimkan data.
              </span>
            </div>
          </div>

          <div className="aqua-chart-legend">
            <span><i className="legend-blue" /> Suhu</span>
            <span><i className="legend-green" /> pH</span>
            <span><i className="legend-cyan" /> Turbidity</span>
            <span><i className="legend-purple" /> TDS</span>
          </div>
        </article>

        {/* ACTUATORS */}
        <article className="aqua-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Kontrol Aktuator</h2>
              <p>Manajemen perangkat AQUA-S</p>
            </div>

            <Cpu size={22} />
          </div>

          <div className="aqua-actuator-list">
            {actuators.map((actuator) => {
              const Icon = actuator.icon

              return (
                <div className="aqua-actuator-item" key={actuator.name}>
                  <div className="aqua-actuator-left">
                    <div className="aqua-actuator-icon">
                      <Icon size={20} />
                    </div>

                    <div>
                      <strong>{actuator.name}</strong>
                      <span>{actuator.description}</span>
                    </div>
                  </div>

                  <span className="aqua-actuator-pending">
                    Menunggu
                  </span>
                </div>
              )
            })}
          </div>

          <div className="aqua-control-note">
            Kontrol aktuator akan diaktifkan setelah integrasi komunikasi
            dengan ESP32 selesai.
          </div>
        </article>
      </section>

      {/* BOTTOM SECTION */}
      <section className="aqua-bottom-grid">

        <article className="aqua-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Status Sistem</h2>
              <p>Kondisi perangkat utama</p>
            </div>
            <Cpu size={22} />
          </div>

          <div className="aqua-device-row">
            <span>ESP32 Controller</span>
            <span className="aqua-status-text offline-text">Offline</span>
          </div>

          <div className="aqua-device-row">
            <span>Sensor</span>
            <span className="aqua-status-text">Menunggu</span>
          </div>

          <div className="aqua-device-row">
            <span>Aktuator</span>
            <span className="aqua-status-text">Menunggu</span>
          </div>

          <div className="aqua-device-row">
            <span>Database</span>
            <span className="aqua-status-text">Belum diperiksa</span>
          </div>
        </article>

        <article className="aqua-panel">
          <div className="aqua-panel-heading">
            <div>
              <h2>Riwayat Aktivitas</h2>
              <p>Aktivitas terbaru sistem</p>
            </div>
            <Clock size={22} />
          </div>

          <div className="aqua-empty-activity">
            Belum ada aktivitas yang tercatat.
          </div>
        </article>

      </section>
    </div>
  )
}
