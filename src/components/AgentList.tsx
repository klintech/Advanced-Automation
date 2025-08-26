import React, { useState } from 'react';
import { Bot, Play, Pause, Trash2, Plus, Settings, Clock } from 'lucide-react';
import { useAgentContext } from '../context/AgentContext';

export const AgentList: React.FC = () => {
  const { agents, addAgent, updateAgent, deleteAgent } = useAgentContext();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400';
      case 'inactive': return 'text-gray-400 bg-gray-400';
      case 'error': return 'text-red-400 bg-red-400';
      default: return 'text-gray-400 bg-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'webhook': return '🔗';
      case 'api': return '🌐';
      case 'python': return '🐍';
      case 'process': return '⚙️';
      default: return '🤖';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">AI Agents</h2>
          <p className="text-gray-400">Manage your automation agents</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Agent</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50 hover:bg-opacity-70 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(agent.type)}</div>
                <div>
                  <h3 className="font-semibold text-white">{agent.name}</h3>
                  <p className="text-sm text-gray-400 capitalize">{agent.type} Agent</p>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(agent.status).split(' ')[1]} bg-opacity-20`}>
                <div className={`w-full h-full rounded-full ${getStatusColor(agent.status).split(' ')[1]}`}></div>
              </div>
            </div>

            <p className="text-gray-300 text-sm mb-4">{agent.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Status:</span>
                <span className={`capitalize ${getStatusColor(agent.status).split(' ')[0]}`}>{agent.status}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Last Run:</span>
                <span className="text-gray-300">{agent.lastRun}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total Runs:</span>
                <span className="text-gray-300">{agent.runsCount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                onClick={() => updateAgent(agent.id, { status: agent.status === 'active' ? 'inactive' : 'active' })}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  agent.status === 'active' 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {agent.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{agent.status === 'active' ? 'Pause' : 'Start'}</span>
              </button>
              <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-4 h-4" />
              </button>
              <button 
                onClick={() => deleteAgent(agent.id)}
                className="p-1.5 text-red-400 hover:text-red-300 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Agent Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Create New Agent</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addAgent({
                name: formData.get('name') as string,
                type: formData.get('type') as 'webhook' | 'api' | 'python' | 'process',
                status: 'inactive',
                lastRun: 'Never',
                runsCount: 0,
                description: formData.get('description') as string,
                config: {}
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
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                  <select
                    name="type"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="webhook">Webhook</option>
                    <option value="api">API</option>
                    <option value="python">Python</option>
                    <option value="process">Process</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                  <textarea
                    name="description"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Create Agent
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