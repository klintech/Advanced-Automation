import React, { useState } from 'react';
import { Workflow, Plus, Play, Save, ArrowRight, Settings, Trash2 } from 'lucide-react';

interface ProcessNode {
  id: string;
  type: 'start' | 'action' | 'condition' | 'end';
  label: string;
  config: any;
  position: { x: number; y: number };
}

interface ProcessConnection {
  from: string;
  to: string;
  condition?: string;
}

export const ProcessBuilder: React.FC = () => {
  const [processes, setProcesses] = useState([
    { id: 1, name: 'Customer Onboarding', status: 'active', nodes: 5, lastRun: '2 hours ago' },
    { id: 2, name: 'Invoice Processing', status: 'draft', nodes: 8, lastRun: 'Never' },
    { id: 3, name: 'Data Validation', status: 'active', nodes: 6, lastRun: '1 day ago' },
  ]);

  const [selectedProcess, setSelectedProcess] = useState<number | null>(null);
  const [nodes, setNodes] = useState<ProcessNode[]>([
    { id: '1', type: 'start', label: 'Start', config: {}, position: { x: 100, y: 100 } },
    { id: '2', type: 'action', label: 'Webhook Trigger', config: { url: '/webhook/customer' }, position: { x: 300, y: 100 } },
    { id: '3', type: 'condition', label: 'Validate Data', config: { field: 'email' }, position: { x: 500, y: 100 } },
    { id: '4', type: 'action', label: 'Send Welcome Email', config: { template: 'welcome' }, position: { x: 700, y: 50 } },
    { id: '5', type: 'action', label: 'Log Error', config: { level: 'error' }, position: { x: 700, y: 150 } },
    { id: '6', type: 'end', label: 'End', config: {}, position: { x: 900, y: 100 } },
  ]);

  const [connections, setConnections] = useState<ProcessConnection[]>([
    { from: '1', to: '2' },
    { from: '2', to: '3' },
    { from: '3', to: '4', condition: 'valid' },
    { from: '3', to: '5', condition: 'invalid' },
    { from: '4', to: '6' },
    { from: '5', to: '6' },
  ]);

  const nodeTypes = [
    { type: 'start', label: 'Start', color: 'bg-green-600', icon: '🚀' },
    { type: 'action', label: 'Action', color: 'bg-blue-600', icon: '⚡' },
    { type: 'condition', label: 'Condition', color: 'bg-yellow-600', icon: '❓' },
    { type: 'end', label: 'End', color: 'bg-red-600', icon: '🏁' },
  ];

  const getNodeColor = (type: string) => {
    const nodeType = nodeTypes.find(nt => nt.type === type);
    return nodeType?.color || 'bg-gray-600';
  };

  const getNodeIcon = (type: string) => {
    const nodeType = nodeTypes.find(nt => nt.type === type);
    return nodeType?.icon || '🔧';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Process Builder</h2>
          <p className="text-gray-400">Design and manage automated workflows</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Save className="w-4 h-4" />
            <span>Save Process</span>
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Play className="w-4 h-4" />
            <span>Test Run</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Process List */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Workflow className="w-5 h-5 text-blue-400" />
            <span>Processes</span>
          </h3>
          <div className="space-y-3 mb-4">
            {processes.map((process) => (
              <div
                key={process.id}
                onClick={() => setSelectedProcess(process.id)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedProcess === process.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm font-medium">{process.name}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    process.status === 'active' ? 'bg-green-400' :
                    process.status === 'draft' ? 'bg-yellow-400' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="text-xs text-gray-400">
                  {process.nodes} nodes • {process.lastRun}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm flex items-center justify-center space-x-2 transition-colors">
            <Plus className="w-4 h-4" />
            <span>New Process</span>
          </button>
        </div>

        {/* Visual Process Builder */}
        <div className="lg:col-span-3 bg-gray-800 border border-gray-700 rounded-lg overflow-hidden backdrop-blur-sm bg-opacity-50">
          <div className="bg-gray-700 px-4 py-2 flex items-center justify-between border-b border-gray-600">
            <div className="flex items-center space-x-2">
              <Workflow className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white">Process Flow</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-1 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Canvas */}
          <div className="relative bg-gray-900 min-h-96 overflow-auto">
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: 'radial-gradient(circle, #374151 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>
            </div>
            
            {/* Connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map((conn, index) => {
                const fromNode = nodes.find(n => n.id === conn.from);
                const toNode = nodes.find(n => n.id === conn.to);
                if (!fromNode || !toNode) return null;
                
                return (
                  <line
                    key={index}
                    x1={fromNode.position.x + 60}
                    y1={fromNode.position.y + 25}
                    x2={toNode.position.x}
                    y2={toNode.position.y + 25}
                    stroke="#6B7280"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                );
              })}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
                </marker>
              </defs>
            </svg>
            
            {/* Nodes */}
            {nodes.map((node) => (
              <div
                key={node.id}
                className={`absolute w-32 h-12 ${getNodeColor(node.type)} rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2`}
                style={{
                  left: node.position.x,
                  top: node.position.y,
                }}
              >
                <span className="text-lg">{getNodeIcon(node.type)}</span>
                <span className="text-white text-sm font-medium truncate">{node.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Node Palette */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-4">Node Palette</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nodeTypes.map((nodeType) => (
            <div
              key={nodeType.type}
              className={`${nodeType.color} p-4 rounded-lg cursor-pointer hover:opacity-80 transition-opacity flex flex-col items-center space-y-2`}
            >
              <span className="text-2xl">{nodeType.icon}</span>
              <span className="text-white text-sm font-medium">{nodeType.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Process Templates */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-4">Process Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Customer Onboarding', desc: 'Welcome new users and set up accounts', nodes: 8 },
            { name: 'Order Processing', desc: 'Handle e-commerce order fulfillment', nodes: 12 },
            { name: 'Lead Qualification', desc: 'Score and route sales leads', nodes: 6 },
          ].map((template, index) => (
            <div key={index} className="bg-gray-700 p-4 rounded-lg border border-gray-600 hover:border-blue-500 transition-colors cursor-pointer">
              <h4 className="font-medium text-white mb-2">{template.name}</h4>
              <p className="text-sm text-gray-400 mb-3">{template.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{template.nodes} nodes</span>
                <button className="text-blue-400 hover:text-blue-300 text-sm transition-colors">
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};