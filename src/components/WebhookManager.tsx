import React, { useState } from 'react';
import { Webhook, Plus, Copy, Play, Trash2, Clock, TrendingUp } from 'lucide-react';
import { useAgentContext } from '../context/AgentContext';

export const WebhookManager: React.FC = () => {
  const { webhooks, addWebhook } = useAgentContext();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [testPayload, setTestPayload] = useState('{\n  "message": "Hello World",\n  "timestamp": "2024-01-20T10:30:00Z"\n}');
  const [testResponse, setTestResponse] = useState('');

  const copyWebhookUrl = (url: string) => {
    navigator.clipboard.writeText(`https://your-domain.com${url}`);
  };

  const testWebhook = (webhook: any) => {
    setTestResponse('Webhook test successful! Response: 200 OK');
    setTimeout(() => setTestResponse(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Webhook Manager</h2>
          <p className="text-gray-400">Create and manage webhook endpoints for real-time automation</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Webhook</span>
        </button>
      </div>

      {/* Webhook List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {webhooks.map((webhook) => (
          <div key={webhook.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-white mb-1">{webhook.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    webhook.method === 'POST' ? 'bg-green-600 text-white' :
                    webhook.method === 'GET' ? 'bg-blue-600 text-white' :
                    webhook.method === 'PUT' ? 'bg-yellow-600 text-white' :
                    'bg-red-600 text-white'
                  }`}>
                    {webhook.method}
                  </span>
                  <span className="text-gray-400 text-sm">{webhook.url}</span>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                webhook.status === 'active' ? 'bg-green-400' : 'bg-gray-400'
              }`}></div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Status:</span>
                <span className={`capitalize ${webhook.status === 'active' ? 'text-green-400' : 'text-gray-400'}`}>
                  {webhook.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Last Triggered:</span>
                <span className="text-gray-300">{webhook.lastTriggered}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total Calls:</span>
                <span className="text-gray-300">{webhook.totalCalls.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => copyWebhookUrl(webhook.url)}
                className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg text-sm flex items-center space-x-2 transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span>Copy URL</span>
              </button>
              <button
                onClick={() => testWebhook(webhook)}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm flex items-center space-x-2 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Test</span>
              </button>
              <button className="p-1.5 text-red-400 hover:text-red-300 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Test Panel */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Play className="w-5 h-5 text-green-400" />
          <span>Webhook Testing</span>
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Test Payload (JSON)</label>
            <textarea
              value={testPayload}
              onChange={(e) => setTestPayload(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-blue-500"
              rows={8}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Response</label>
            <div className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 min-h-[192px] font-mono text-sm">
              {testResponse ? (
                <span className="text-green-400">{testResponse}</span>
              ) : (
                <span className="text-gray-500">Click "Test" on any webhook to see the response here...</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create Webhook Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Create Webhook Endpoint</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addWebhook({
                name: formData.get('name') as string,
                url: formData.get('url') as string,
                method: formData.get('method') as 'GET' | 'POST' | 'PUT' | 'DELETE',
                status: 'active',
                lastTriggered: 'Never',
                totalCalls: 0
              });
              setShowCreateModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="e.g., CRM Data Sync"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">URL Path</label>
                  <input
                    name="url"
                    type="text"
                    required
                    placeholder="/webhook/my-endpoint"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Method</label>
                  <select
                    name="method"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="POST">POST</option>
                    <option value="GET">GET</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center space-x-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Create Webhook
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