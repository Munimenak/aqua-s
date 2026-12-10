import {
  Activity, Droplets, Gauge, Lightbulb, Thermometer, Utensils, Waves,
  type LucideIcon,
} from 'lucide-react'

export type Sensor = {
  name: string
  detail: string
  unit: string
  icon: LucideIcon
  color: 'orange' | 'green' | 'cyan' | 'purple' | 'blue'
}

export type Actuator = { name: string; detail: string; icon: LucideIcon }

export const sensors: Sensor[] = [
  { name: 'Suhu Air', detail: 'Sensor suhu DS18B20', unit: '°C', icon: Thermometer, color: 'orange' },
  { name: 'pH Air', detail: 'Sensor pH', unit: 'pH', icon: Droplets, color: 'green' },
  { name: 'Kekeruhan Air', detail: 'Sensor turbidity', unit: 'NTU', icon: Waves, color: 'cyan' },
  { name: 'TDS Air', detail: 'Sensor TDS', unit: 'ppm', icon: Activity, color: 'purple' },
  { name: 'Jarak Permukaan Air', detail: 'Sensor ultrasonik JSN-SR05', unit: 'cm', icon: Gauge, color: 'blue' },
]

export const actuators: Actuator[] = [
  { name: 'Solenoid Pembuangan Maksimum', detail: 'Pembuangan air berlebih', icon: Droplets },
  { name: 'Solenoid Pembuangan Endapan', detail: 'Pembuangan endapan', icon: Droplets },
  { name: 'Solenoid Pengisian Air', detail: 'Pengisian air kolam', icon: Droplets },
  { name: 'Automatic Feeder', detail: 'Servo pemberi pakan', icon: Utensils },
  { name: 'Lighting System', detail: 'Lampu penerangan kolam', icon: Lightbulb },
]
