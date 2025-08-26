import React from 'react';
import { BarChart3, Bot, Globe, Code, Workflow, Activity, Webhook } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'agents', label: 'Agents', icon: Bot },
  { id: 'webhooks', label: 'Webhooks', icon: Webhook },
  { id: 'apis', label: 'API Integrations', icon: Globe },
  { id: 'python', label: 'Python Executor', icon: Code },
  { id: 'processes', label: 'Process Builder', icon: Workflow },
  { id: 'activity', label: 'Activity Monitor', icon: Activity },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-64 bg-gray-800 border-r border-gray-700 p-4">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};