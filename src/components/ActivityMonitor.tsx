import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, Clock, Filter, TrendingUp } from 'lucide-react';

interface ActivityLog {
  id: number;
  timestamp: string;
  agent: string;
  action: string;
  status: 'success' | 'error' | 'warning' | 'info';
  duration: number;
  details: string;
}

export const ActivityMonitor: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([
    { id: 1, timestamp: '2024-01-20T14:30:25Z', agent: 'Data Sync Agent', action: 'Webhook Processing', status: 'success', duration: 245, details: 'Processed 1,247 records successfully' },
    { id: 2, timestamp: '2024-01-20T14:28:15Z', agent: 'API Monitor', action: 'Health Check', status: 'error', duration: 5000, details: 'Connection timeout to external service' },
    { id: 3, timestamp: '2024-01-20T14:25:42Z', agent: 'Report Generator', action: 'Python Execution', status: 'success', duration: 3200, details: 'Generated daily analytics report' },
    { id: 4, timestamp: '2024-01-20T14:23:10Z', agent: 'Payment Processor', action: 'Webhook Processing', status: 'success', duration: 180, details: 'Processed payment confirmation' },
    { id: 5, timestamp: '2024-01-20T14:20:33Z', agent: 'Data Sync Agent', action: 'API Call', status: 'warning', duration: 1200, details: 'Rate limit approaching (90% used)' },
  ]);

  const [filter, setFilter] = useState<string>('all');
  const [realTimeUpdates, setRealTimeUpdates] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (!realTimeUpdates) return;

    const interval = setInterval(() => {
      const newLog: ActivityLog = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        agent: ['Data Sync Agent', 'API Monitor', 'Report Generator'][Math.floor(Math.random() * 3)],
        action: ['Webhook Processing', 'API Call', 'Python Execution'][Math.floor(Math.random() * 3)],
        status: ['success', 'error', 'warning', 'info'][Math.floor(Math.random() * 4)] as any,
        duration: Math.floor(Math.random() * 5000) + 100,
        details: 'Live activity update - ' + Date.now()
      };
      setLogs(prev => [newLog, ...prev.slice(0, 49)]); // Keep only last 50 logs
    }, 3000);

    return () => clearInterval(interval);
  }, [realTimeUpdates]);

  const filteredLogs = logs.filter(log => filter === 'all' || log.status === filter);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'error': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default: return <Clock className="w-4 h-4 text-blue-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-600 text-white';
      case 'error': return 'bg-red-600 text-white';
      case 'warning': return 'bg-yellow-600 text-white';
      default: return 'bg-blue-600 text-white';
    }
  };

  const formatDuration = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const stats = {
    total: logs.length,
    success: logs.filter(l => l.status === 'success').length,
    errors: logs.filter(l => l.status === 'error').length,
    warnings: logs.filter(l => l.status === 'warning').length,
    avgDuration: logs.length > 0 ? Math.round(logs.reduce((sum, l) => sum + l.duration, 0) / logs.length) : 0
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Activity Monitor</h2>
          <p className="text-gray-400">Real-time monitoring of agent activities and system events</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setRealTimeUpdates(!realTimeUpdates)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
              realTimeUpdates ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'
            } text-white`}
          >
            <div className={`w-2 h-2 rounded-full ${realTimeUpdates ? 'bg-white animate-pulse' : 'bg-gray-400'}`} />
            <span>{realTimeUpdates ? 'Live' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Events</p>
              <p className="text-2xl font-bold text-white">{stats.total}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Success</p>
              <p className="text-2xl font-bold text-green-400">{stats.success}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Errors</p>
              <p className="text-2xl font-bold text-red-400">{stats.errors}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Warnings</p>
              <p className="text-2xl font-bold text-yellow-400">{stats.warnings}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Avg Duration</p>
              <p className="text-2xl font-bold text-white">{formatDuration(stats.avgDuration)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 backdrop-blur-sm bg-opacity-50">
        <div className="flex items-center space-x-4">
          <Filter className="w-5 h-5 text-gray-400" />
          <div className="flex space-x-2">
            {['all', 'success', 'error', 'warning', 'info'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg backdrop-blur-sm bg-opacity-50">
        <div className="bg-gray-700 px-6 py-4 border-b border-gray-600">
          <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <span>Activity Log</span>
            {realTimeUpdates && (
              <div className="flex items-center space-x-2 ml-auto">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-green-400">Live Updates</span>
              </div>
            )}
          </h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">No activities match the current filter</p>
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="border-b border-gray-700 last:border-b-0 p-4 hover:bg-gray-700 hover:bg-opacity-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getStatusIcon(log.status)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-white">{log.agent}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-300">{log.action}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}>
                          {log.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-1">{log.details}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{formatTime(log.timestamp)}</span>
                        <span>Duration: {formatDuration(log.duration)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};