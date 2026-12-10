
import {
  Thermometer,
  Droplets,
  Activity,
  Waves,
  Cpu,
  Clock,
} from 'lucide-react'

const sensorCards = [
  {
    title: 'Water Temperature',
    value: '--',
    unit: '°C',
    icon: Thermometer,
    description: 'DS18B20 Sensor',
  },
  {
    title: 'Water pH',
    value: '--',
    unit: 'pH',
    icon: Droplets,
    description: 'pH Sensor',
  },
  {
    title: 'Water Turbidity',
    value: '--',
    unit: '',
    icon: Activity,
    description: 'Turbidity Sensor',
  },
  {
    title: 'Water TDS',
    value: '--',
    unit: 'ppm',
    icon: Waves,
    description: 'TDS Sensor',
  },
]

export default function DashboardPage() {
  return (
    <div className="page-container">
      <section className="welcome-section">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Dashboard Monitoring</h1>
          <p>
            Monitor and manage your aquaculture system from one place.
          </p>
        </div>

        <div className="connection-status">
          <span className="status-dot offline" />
          <span>Waiting for device connection</span>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <h2>Water Quality Overview</h2>
          <p>Latest sensor measurements</p>
        </div>
        <span className="update-label">
          <Clock size={15} />
          Waiting for data
        </span>
      </section>

      <section className="sensor-grid">
        {sensorCards.map((sensor) => {
          const Icon = sensor.icon

          return (
            <article className="sensor-card" key={sensor.title}>
              <div className="sensor-card-top">
                <div className="sensor-icon">
                  <Icon size={21} />
                </div>
                <span className="sensor-status">No data</span>
              </div>

              <p className="sensor-title">{sensor.title}</p>

              <div className="sensor-value">
                {sensor.value}
                <span>{sensor.unit}</span>
              </div>

              <p className="sensor-description">
                {sensor.description}
              </p>
            </article>
          )
        })}
      </section>

      <section className="dashboard-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h2>Water Quality Analytics</h2>
              <p>Sensor measurement trends</p>
            </div>
            <span className="panel-tag">LIVE DATA</span>
          </div>

          <div className="empty-chart">
            <Activity size={35} />
            <strong>Waiting for sensor data</strong>
            <span>
              Historical and real-time charts will appear here.
            </span>
          </div>
        </article>

        <article className="panel device-panel">
          <div className="panel-heading">
            <div>
              <h2>System Status</h2>
              <p>Device overview</p>
            </div>
            <Cpu size={21} />
          </div>

          <div className="device-status-row">
            <span>ESP32 Controller</span>
            <span className="status-text offline-text">Offline</span>
          </div>

          <div className="device-status-row">
            <span>Sensors</span>
            <span className="status-text">Waiting</span>
          </div>

          <div className="device-status-row">
            <span>Actuators</span>
            <span className="status-text">Waiting</span>
          </div>

          <div className="device-note">
            Device information will update after the ESP32 is connected.
          </div>
        </article>
      </section>

      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent Activity</h2>
            <p>Latest system events</p>
          </div>
        </div>

        <div className="empty-activity">
          No activity recorded yet.
        </div>
      </section>
    </div>
  )
}
