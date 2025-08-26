import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AgentList } from './components/AgentList';
import { WebhookManager } from './components/WebhookManager';
import { APIIntegrations } from './components/APIIntegrations';
import { PythonExecutor } from './components/PythonExecutor';
import { ProcessBuilder } from './components/ProcessBuilder';
import { ActivityMonitor } from './components/ActivityMonitor';
import { AgentProvider } from './context/AgentContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'agents':
        return <AgentList />;
      case 'webhooks':
        return <WebhookManager />;
      case 'apis':
        return <APIIntegrations />;
      case 'python':
        return <PythonExecutor />;
      case 'processes':
        return <ProcessBuilder />;
      case 'activity':
        return <ActivityMonitor />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AgentProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <div className="flex">
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
          <main className="flex-1 p-6">
            {renderCurrentView()}
          </main>
        </div>
      </div>
    </AgentProvider>
  );
}

export default App;