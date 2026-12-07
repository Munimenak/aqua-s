'use client'

import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Thermometer, Droplets, TestTube, Waves } from 'lucide-react'

// Data Simulasi untuk TAHAP 1
const initialData = [
  { time: '08:00', suhu: 28, ph: 7.2, turbidity: 15, tds: 250 },
  { time: '10:00', suhu: 28.5, ph: 7.1, turbidity: 18, tds: 260 },
  { time: '12:00', suhu: 29, ph: 7.3, turbidity: 20, tds: 255 },
  { time: '14:00', suhu: 29.5, ph: 7.2, turbidity: 25, tds: 270 },
  { time: '16:00', suhu: 28.8, ph: 7.4, turbidity: 22, tds: 265 },
]

export default function Dashboard() {
  const [data, setData] = useState(initialData)
  const [current, setCurrent] = useState(initialData[initialData.length - 1])

  // Simulasi update data (Hanya untuk DEMO)
  useEffect(() => {
    const interval = setInterval(() => {
      const last = data[data.length - 1]
      const newData = {
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        suhu: +(last.suhu + (Math.random() - 0.5)).toFixed(1),
        ph: +(last.ph + (Math.random() - 0.5) * 0.1).toFixed(2),
        turbidity: Math.floor(last.turbidity + (Math.random() - 0.5) * 3),
        tds: Math.floor(last.tds + (Math.random() - 0.5) * 10),
      }
      setData(prev => [...prev.slice(-9), newData])
      setCurrent(newData)
    }, 3000)
    return () => clearInterval(interval)
  }, [data])

  const sensorCards = [
    { title: 'Suhu Air', value: `${current.suhu} °C`, icon: <Thermometer className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-100' },
    { title: 'pH Air', value: `${current.ph}`, icon: <TestTube className="w-6 h-6 text-green-500" />, bg: 'bg-green-100' },
    { title: 'Kekeruhan', value: `${current.turbidity} NTU`, icon: <Waves className="w-6 h-6 text-teal-500" />, bg: 'bg-teal-100' },
    { title: 'TDS', value: `${current.tds} ppm`, icon: <Droplets className="w-6 h-6 text-purple-500" />, bg: 'bg-purple-100' },
  ]

  return (
    <div className="min-h-screen p-6 md:p-8 bg-slate-50">
      {/* Header */}
      <header className="mb-8 flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ocean-900">AQUA-S</h1>
          <p className="text-slate-500 text-sm mt-1">Smart Aquaculture Monitoring System</p>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Demo Mode
        </div>
      </header>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {sensorCards.map((sensor, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${sensor.bg}`}>
              {sensor.icon}
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{sensor.title}</p>
              <p className="text-2xl font-bold text-ocean-900">{sensor.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-ocean-900 mb-6">Grafik Kualitas Air</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSuhu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="suhu" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSuhu)" strokeWidth={2} />
              <Area type="monotone" dataKey="ph" stroke="#22c55e" fillOpacity={0} strokeWidth={2} />
              <Area type="monotone" dataKey="tds" stroke="#a855f7" fillOpacity={0} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
