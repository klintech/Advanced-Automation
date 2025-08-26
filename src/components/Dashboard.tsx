import React from 'react';
import { Activity, Bot, Webhook, Globe, AlertTriangle, TrendingUp } from 'lucide-react';
import { useAgentContext } from '../context/AgentContext';

export const Dashboard: React.FC = () => {
  const { agents, webhooks, apiIntegrations } = useAgentContext();

  const activeAgents = agents.filter(a => a.status === 'active').length;
  const errorAgents = agents.filter(a => a.status === 'error').length;
  const totalWebhookCalls = webhooks.reduce((sum, w) => sum + w.totalCalls, 0);
  const connectedAPIs = apiIntegrations.filter(a => a.status === 'connected').length;

  const stats = [
    { title: 'Active Agents', value: activeAgents, total: agents.length, icon: Bot, color: 'blue' },
    { title: 'Webhook Calls', value: totalWebhookCalls, icon: Webhook, color: 'green' },
    { title: 'API Connections', value: connectedAPIs, total: apiIntegrations.length, icon: Globe, color: 'purple' },
    { title: 'Error Agents', value: errorAgents, icon: AlertTriangle, color: 'red' },
  ];

  const recentActivity = [
    { id: 1, message: 'Data Sync Agent completed successfully', time: '2 minutes ago', type: 'success' },
    { id: 2, message: 'New webhook endpoint created: /api/orders', time: '15 minutes ago', type: 'info' },
    { id: 3, message: 'API Monitor Agent encountered an error', time: '3 hours ago', type: 'error' },
    { id: 4, message: 'Python script executed: generate_daily_report.py', time: '1 hour ago', type: 'success' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Dashboard</h2>
        <p className="text-gray-400">Monitor your AI agents and automation workflows</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-600',
            green: 'bg-green-600',
            purple: 'bg-purple-600',
            red: 'bg-red-600',
          };

          return (
            <div key={index} className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {stat.value}
                    {stat.total && <span className="text-gray-500 text-lg">/{stat.total}</span>}
                  </p>
                </div>
                <div className={`${colorClasses[stat.color]} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-700 bg-opacity-50">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-400' :
                  activity.type === 'error' ? 'bg-red-400' : 'bg-blue-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-white">{activity.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold text-white">Performance Metrics</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Agent Success Rate</span>
                <span className="text-white">94%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">API Response Time</span>
                <span className="text-white">245ms</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Webhook Delivery</span>
                <span className="text-white">98%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};