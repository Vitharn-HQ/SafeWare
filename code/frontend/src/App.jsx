import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Home, Lock, Camera, AlertTriangle, Activity, Bell, Thermometer, Wifi } from 'lucide-react'

function App() {
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [devices, setDevices] = useState([
    { id: 1, name: 'Front Door', type: 'lock', status: 'locked', battery: 85 },
    { id: 2, name: 'Back Door', type: 'lock', status: 'locked', battery: 72 },
    { id: 3, name: 'Living Room', type: 'camera', status: 'active', battery: 90 },
    { id: 4, name: 'Kitchen', type: 'camera', status: 'active', battery: 68 },
    { id: 5, name: 'Motion Sensor', type: 'sensor', status: 'armed', battery: 95 },
    { id: 6, name: 'Thermostat', type: 'thermostat', status: 'normal', battery: 80 },
  ])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    let interval
    if (isMonitoring) {
      interval = setInterval(() => {
        const anomaly = Math.random() > 0.9
        if (anomaly) {
          const newAlert = {
            id: Date.now(),
            type: ['Motion Detected', 'Door Opened', 'Unknown Device'][Math.floor(Math.random() * 3)],
            device: devices[Math.floor(Math.random() * devices.length)].name,
            severity: Math.random() > 0.5 ? 'high' : 'medium',
            time: new Date().toLocaleTimeString()
          }
          setAlerts(prev => [...prev.slice(-4), newAlert])
        }
      }, 3000)
    }
    return () => clearInterval(interval)
  }, [isMonitoring, devices])

  const getDeviceIcon = (type) => {
    switch(type) {
      case 'lock': return Lock
      case 'camera': return Camera
      case 'sensor': return Activity
      case 'thermostat': return Thermometer
      default: return Shield
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'locked': return 'text-green-400'
      case 'active': return 'text-green-400'
      case 'armed': return 'text-blue-400'
      case 'normal': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const getSeverityColor = (severity) => {
    return severity === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            SafeWare
          </motion.h1>
          <p className="text-gray-400 text-lg">Smart Home Security Dashboard with AI Anomaly Detection</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-400" />
                Security Status
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: isMonitoring ? [1, 1.05, 1] : 1 }}
                  transition={{ duration: 2, repeat: isMonitoring ? Infinity : 0 }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4"
                >
                  <Shield className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-2xl font-bold text-green-400">Secure</div>
                <div className="text-gray-400 text-sm">All systems normal</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Network</span>
                  </div>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">AI Monitoring</span>
                  </div>
                  <span className={isMonitoring ? 'text-green-400' : 'text-gray-400'} text-sm">
                    {isMonitoring ? 'Active' : 'Paused'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Alerts</span>
                  </div>
                  <span className="text-purple-400 text-sm">{alerts.length}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Recent Alerts
              </h2>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <AnimatePresence>
                  {alerts.length === 0 ? (
                    <div className="text-center text-gray-500 py-4">
                      <Shield className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No alerts</p>
                    </div>
                  ) : (
                    alerts.map((alert) => (
                      <motion.div
                        key={alert.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
                      >
                        <div className="font-medium">{alert.type}</div>
                        <div className="text-sm opacity-70">{alert.device}</div>
                        <div className="text-xs opacity-50">{alert.time}</div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Home className="w-5 h-5 text-indigo-400" />
                Connected Devices
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {devices.map((device) => {
                  const Icon = getDeviceIcon(device.type)
                  return (
                    <motion.div
                      key={device.id}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5 text-indigo-400" />
                          <span className="font-medium">{device.name}</span>
                        </div>
                        <span className={`text-sm capitalize ${getStatusColor(device.status)}`}>
                          {device.status}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Type</span>
                          <span className="capitalize">{device.type}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Battery</span>
                          <span className={device.battery > 50 ? 'text-green-400' : 'text-yellow-400'}>
                            {device.battery}%
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                          <motion.div
                            className={`h-2 rounded-full ${device.battery > 50 ? 'bg-green-500' : 'bg-yellow-500'}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${device.battery}%` }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-indigo-400">{devices.length}</div>
            <div className="text-gray-400 text-sm">Connected Devices</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{alerts.length}</div>
            <div className="text-gray-400 text-sm">Total Alerts</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">AI</div>
            <div className="text-gray-400 text-sm">Anomaly Detection</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-blue-400">24/7</div>
            <div className="text-gray-400 text-sm">Monitoring</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
