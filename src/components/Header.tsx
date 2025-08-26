import React from 'react';
import { Bot, Bell, Settings, User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Agent.ai</h1>
            <p className="text-sm text-gray-400">Advanced Automation</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="bg-gray-700 backdrop-blur-sm bg-opacity-50 px-4 py-2 rounded-lg">
            <span className="text-sm text-gray-300">Status:</span>
            <span className="text-sm text-green-400 ml-2 font-medium">All Systems Operational</span>
          </div>
          
          <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>
          
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};