import React, { useState } from 'react';
import { Bell, Droplets, Calendar, Package, AlertTriangle, Plus, Trash2 } from 'lucide-react';

export default function FishFeederApp() {
  // Water sensor states: 'normal', 'near', 'critical'
  const [waterSensorStatus, setWaterSensorStatus] = useState('normal');
  const [foodRemaining, setFoodRemaining] = useState(450);
  const [schedules, setSchedules] = useState([
    { id: 1, time: '08:00', amount: 5, enabled: true },
    { id: 2, time: '14:00', amount: 5, enabled: true },
    { id: 3, time: '20:00', amount: 5, enabled: true }
  ]);
  const [feedingLogs, setFeedingLogs] = useState([
    { id: 1, date: '2026-02-04', time: '08:00', amount: 5, status: 'completed' },
    { id: 2, date: '2026-02-03', time: '20:00', amount: 5, status: 'completed' },
    { id: 3, date: '2026-02-03', time: '14:00', amount: 5, status: 'completed' },
    { id: 4, date: '2026-02-03', time: '08:00', amount: 5, status: 'completed' }
  ]);

  const minFoodLevel = 100;
  
  const getWaterStatusConfig = () => {
    switch(waterSensorStatus) {
      case 'critical':
        return {
          bg: 'bg-red-600',
          text: 'text-white',
          icon: 'text-white',
          indicator: 'bg-white',
          message: '🚨 CRITICAL: Water level below minimum sensor! Refill immediately to prevent harm to fish.',
          label: 'CRITICALLY LOW',
          showAlert: true
        };
      case 'near':
        return {
          bg: 'bg-yellow-500',
          text: 'text-white',
          icon: 'text-white',
          indicator: 'bg-yellow-200',
          message: '⚠️ WARNING: Water level approaching minimum sensor. Please refill soon.',
          label: 'NEAR MINIMUM',
          showAlert: true
        };
      default:
        return {
          bg: 'bg-white',
          text: 'text-gray-800',
          icon: 'text-blue-600',
          indicator: 'bg-blue-600',
          message: '✓ Water level is normal and safe.',
          label: 'NORMAL LEVEL',
          showAlert: false
        };
    }
  };

  const waterConfig = getWaterStatusConfig();

  const addSchedule = () => {
    const newSchedule = {
      id: Date.now(),
      time: '12:00',
      amount: 5,
      enabled: true
    };
    setSchedules([...schedules, newSchedule]);
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const toggleSchedule = (id) => {
    setSchedules(schedules.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">AquaFeed Pro</h1>
              <p className="text-gray-600">Smart Fish Feeder Control</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Bell className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Water Level Sensor Alert */}
          <div className={`rounded-lg shadow-lg p-6 ${waterConfig.bg}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Droplets className={`w-6 h-6 ${waterConfig.icon}`} />
                <h2 className={`text-xl font-semibold ${waterConfig.text}`}>Water Sensor</h2>
              </div>
              {waterConfig.showAlert && (
                <AlertTriangle className={`w-6 h-6 ${waterConfig.icon} animate-pulse`} />
              )}
            </div>
            
            {/* Sensor Visual Indicator */}
            <div className="mb-4">
              <div className="relative bg-gray-200 rounded-lg h-40 overflow-hidden">
                {/* Water tank visualization */}
                <div className="absolute bottom-0 w-full bg-gradient-to-t from-blue-400 to-blue-300 transition-all duration-500"
                  style={{ 
                    height: waterSensorStatus === 'normal' ? '80%' : 
                           waterSensorStatus === 'near' ? '35%' : '15%' 
                  }}>
                </div>
                
                {/* Minimum level sensor line */}
                <div className="absolute w-full border-t-4 border-dashed border-red-600" 
                  style={{ bottom: '30%' }}>
                  <span className="absolute right-2 -top-6 text-xs font-bold text-red-600 bg-white px-2 py-1 rounded">
                    MIN SENSOR
                  </span>
                </div>
              </div>
            </div>

            {/* Status Display */}
            <div className="text-center mb-3">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                waterSensorStatus === 'critical' ? 'bg-white text-red-600' :
                waterSensorStatus === 'near' ? 'bg-white text-yellow-600' :
                'bg-blue-100 text-blue-800'
              } font-bold`}>
                <div className={`w-3 h-3 rounded-full ${waterConfig.indicator} ${
                  waterConfig.showAlert ? 'animate-pulse' : ''
                }`}></div>
                {waterConfig.label}
              </div>
            </div>

            {/* Alert Message */}
            <div className={`text-sm ${waterConfig.text} text-center font-medium`}>
              {waterConfig.message}
            </div>
          </div>

          {/* Food Container Status */}
          <div className={`rounded-lg shadow-lg p-6 ${
            foodRemaining < minFoodLevel 
              ? 'bg-orange-500 text-white' 
              : 'bg-white'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Package className={`w-6 h-6 ${
                  foodRemaining < minFoodLevel ? 'text-white' : 'text-green-600'
                }`} />
                <h2 className={`text-xl font-semibold ${
                  foodRemaining < minFoodLevel ? 'text-white' : 'text-gray-800'
                }`}>Food Container</h2>
              </div>
              {foodRemaining < minFoodLevel && (
                <AlertTriangle className="w-6 h-6 animate-pulse" />
              )}
            </div>
            <div className="text-center">
              <p className={`text-4xl font-bold ${
                foodRemaining < minFoodLevel ? 'text-white' : 'text-green-600'
              }`}>
                {foodRemaining}g
              </p>
              <p className={`text-sm ${
                foodRemaining < minFoodLevel ? 'text-white' : 'text-gray-600'
              }`}>
                Remaining in funnel
              </p>
            </div>
            {foodRemaining < minFoodLevel && (
              <p className="text-sm mt-3 font-semibold text-center">⚠️ Food running low! Refill soon.</p>
            )}
          </div>
        </div>

        {/* Feeding Schedule */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-800">Feeding Schedule</h2>
            </div>
            <button 
              onClick={addSchedule}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Schedule
            </button>
          </div>
          
          <div className="space-y-3">
            {schedules.map(schedule => (
              <div 
                key={schedule.id}
                className={`flex items-center justify-between p-4 rounded-lg border-2 transition ${
                  schedule.enabled 
                    ? 'border-purple-200 bg-purple-50' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <input 
                    type="checkbox" 
                    checked={schedule.enabled}
                    onChange={() => toggleSchedule(schedule.id)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {schedule.time}
                    </p>
                    <p className="text-sm text-gray-600">
                      Amount: {schedule.amount}g
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => deleteSchedule(schedule.id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Feeding Logs */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Feeding History</h2>
          </div>
          
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {feedingLogs.map(log => (
              <div 
                key={log.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {log.date} at {log.time}
                  </p>
                  <p className="text-sm text-gray-600">
                    Amount: {log.amount}g
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Controls */}
        <div className="bg-gray-800 text-white rounded-lg shadow-lg p-6 mt-4">
          <h3 className="text-lg font-semibold mb-4">Demo Controls</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 font-medium">Water Sensor Status</label>
              <div className="space-y-2">
                <button
                  onClick={() => setWaterSensorStatus('normal')}
                  className={`w-full px-4 py-2 rounded-lg transition ${
                    waterSensorStatus === 'normal' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Normal Level (Above Sensor)
                </button>
                <button
                  onClick={() => setWaterSensorStatus('near')}
                  className={`w-full px-4 py-2 rounded-lg transition ${
                    waterSensorStatus === 'near' 
                      ? 'bg-yellow-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Near Minimum Sensor
                </button>
                <button
                  onClick={() => setWaterSensorStatus('critical')}
                  className={`w-full px-4 py-2 rounded-lg transition ${
                    waterSensorStatus === 'critical' 
                      ? 'bg-red-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Below Minimum Sensor (Critical)
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-2">Food Remaining: {foodRemaining}g</label>
              <input 
                type="range" 
                min="0" 
                max="500" 
                value={foodRemaining}
                onChange={(e) => setFoodRemaining(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}