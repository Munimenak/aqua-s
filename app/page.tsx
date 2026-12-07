'use client'

import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Thermometer, Droplets, TestTube, Waves, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// Tipe data untuk sensor
type SensorData = {
  id: number
  created_at: string
  suhu: number
  ph: number
  turbidity: number
  tds: number
}

export default function Dashboard() {
  const [data, setData] = useState<SensorData[]>([])
  const [current, setCurrent] = useState<SensorData | null>(null)
  const [loading, setLoading] = useState(true)

  // Fungsi mengambil data dari Supabase
  const fetchData = async () => {
    setLoading(true)
    const { data: dbData, error } = await supabase
      .from('sensor_data')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10) // Ambil 10 data terakhir

    if (error) {
      console.error('Error fetching data:', error)
    } else if (dbData && dbData.length > 0) {
      // Balik urutan agar grafik berjalan dari kiri ke kanan (waktu terlama ke terbaru)
      const sortedData = [...dbData].reverse()
      setData(sortedData)
      setCurrent(sortedData[sortedData.length - 1]) // Data paling akhir
    }
    setLoading(false)
  }

  // Polling data setiap 5 detik (untuk mode LIVE tanpa reload)
  useEffect(() => {
    fetchData() // Ambil data pertama kali
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  // Format waktu untuk grafik
  const chartData = data.map(item => ({
    ...item,
    time: new Date(item.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  }))

  return (
    <div className="min-h-screen p-6 md:p-8 bg-slate-50">
      {/* Header */}
      <header className="mb-8 flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ocean-900">AQUA-S</h1>
          <p className="text-slate-500 text-sm mt-1">Smart Aquaculture Monitoring System</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
          {loading ? (
             <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          )}
          {current ? 'Live Mode' : 'Menunggu Data...'}
        </div>
      </header>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-100"><Thermometer className="w-6 h-6 text-blue-500" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Suhu Air</p>
            <p className="text-2xl font-bold text-ocean-900">{current?.suhu ?? '--'} °C</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-100"><TestTube className="w-6 h-6 text-green-500" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">pH Air</p>
            <p className="text-2xl font-bold text-ocean-900">{current?.ph ?? '--'}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-teal-100"><Waves className="w-6 h-6 text-teal-500" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Kekeruhan</p>
            <p className="text-2xl font-bold text-ocean-900">{current?.turbidity ?? '--'} NTU</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-100"><Droplets className="w-6 h-6 text-purple-500" /></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">TDS</p>
            <p className="text-2xl font-bold text-ocean-900">{current?.tds ?? '--'} ppm</p>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-ocean-900 mb-6">Grafik Kualitas Air (10 Data Terakhir)</h2>
        <div className="h-[300px] w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">
              Belum ada data di database. Silakan kirim data dari ESP32.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
