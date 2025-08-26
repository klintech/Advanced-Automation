import React, { useState } from 'react';
import { Globe, Plus, Key, Shield, Activity, AlertCircle } from 'lucide-react';
import { useAgentContext } from '../context/AgentContext';

export const APIIntegrations: React.FC = () => {
  const { apiIntegrations, addAPIIntegration } = useAgentContext();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-400 bg-green-400';
      case 'disconnected': return 'text-gray-400 bg-gray-400';
      case 'error': return 'text-red-400 bg-red-400';
      default: return 'text-gray-400 bg-gray-400';
    }
  };

  const getAuthIcon = (authType: string) => {
    switch (authType) {
      case 'bearer': return <Shield className="w-4 h-4" />;
      case 'apikey': return <Key className="w-4 h-4" />;
      case 'oauth': return <Shield className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">API Integrations</h2>
          <p className="text-gray-400">Connect and manage external API services</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Integration</span>
        </button>
      </div>

      {/* API Integrations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {apiIntegrations.map((api) => (
          <div key={api.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{api.name}</h3>
                  <p className="text-sm text-gray-400">{api.baseUrl}</p>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(api.status).split(' ')[1]} bg-opacity-20`}>
                <div className={`w-full h-full rounded-full ${getStatusColor(api.status).split(' ')[1]}`}></div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Status:</span>
                <span className={`capitalize ${getStatusColor(api.status).split(' ')[0]}`}>{api.status}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Auth Type:</span>
                <div className="flex items-center space-x-1">
                  {getAuthIcon(api.authType)}
                  <span className="text-gray-300 capitalize">{api.authType}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Last Used:</span>
                <span className="text-gray-300">{api.lastUsed}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Rate Limit:</span>
                <span className="text-gray-300">{api.rateLimitRemaining}/5000</span>
              </div>
            </div>

            {/* Rate Limit Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">Rate Limit Usage</span>
                <span className="text-gray-400">{Math.round((1 - api.rateLimitRemaining/5000) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    api.rateLimitRemaining > 2500 ? 'bg-green-600' :
                    api.rateLimitRemaining > 1000 ? 'bg-yellow-600' : 'bg-red-600'
                  }`} 
                  style={{ width: `${(1 - api.rateLimitRemaining/5000) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm flex items-center space-x-2 transition-colors">
                <Activity className="w-4 h-4" />
                <span>Test Connection</span>
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg text-sm transition-colors">
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Popular APIs Section */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-4">Popular API Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Stripe', desc: 'Payment processing', auth: 'bearer', popular: true },
            { name: 'SendGrid', desc: 'Email delivery', auth: 'apikey', popular: true },
            { name: 'Twilio', desc: 'SMS & Voice', auth: 'bearer', popular: true },
            { name: 'Slack', desc: 'Team collaboration', auth: 'oauth', popular: false },
            { name: 'GitHub', desc: 'Code repository', auth: 'oauth', popular: false },
            { name: 'OpenAI', desc: 'AI/ML services', auth: 'bearer', popular: true },
          ].map((template, index) => (
            <div key={index} className="bg-gray-700 p-4 rounded-lg border border-gray-600 hover:border-blue-500 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-white">{template.name}</h4>
                {template.popular && (
                  <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">Popular</span>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-2">{template.desc}</p>
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                {getAuthIcon(template.auth)}
                <span className="capitalize">{template.auth}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create API Integration Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Add API Integration</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addAPIIntegration({
                name: formData.get('name') as string,
                baseUrl: formData.get('baseUrl') as string,
                authType: formData.get('authType') as 'none' | 'bearer' | 'apikey' | 'oauth',
                status: 'disconnected',
                lastUsed: 'Never',
                rateLimitRemaining: 5000
              });
              setShowCreateModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Service Name</label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="e.g., Stripe API"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Base URL</label>
                  <input
                    name="baseUrl"
                    type="url"
                    required
                    placeholder="https://api.service.com/v1"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Authentication Type</label>
                  <select
                    name="authType"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="none">None</option>
                    <option value="bearer">Bearer Token</option>
                    <option value="apikey">API Key</option>
                    <option value="oauth">OAuth 2.0</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center space-x-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Add Integration
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};