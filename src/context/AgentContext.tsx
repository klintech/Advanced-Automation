import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface Agent {
  id: string;
  name: string;
  type: 'webhook' | 'api' | 'python' | 'process';
  status: 'active' | 'inactive' | 'error';
  lastRun: string;
  runsCount: number;
  description: string;
  config: any;
  createdAt: string;
}

export interface WebhookEndpoint {
  id: string;
  name: string;
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  status: 'active' | 'inactive';
  lastTriggered: string;
  totalCalls: number;
}

export interface APIIntegration {
  id: string;
  name: string;
  baseUrl: string;
  authType: 'none' | 'bearer' | 'apikey' | 'oauth';
  status: 'connected' | 'disconnected' | 'error';
  lastUsed: string;
  rateLimitRemaining: number;
}

interface AgentContextType {
  agents: Agent[];
  webhooks: WebhookEndpoint[];
  apiIntegrations: APIIntegration[];
  loading: boolean;
}

const AgentContext = createContext<AgentContextType | null>(null);

export const useAgentContext = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgentContext must be used within an AgentProvider');
  }
  return context;
};

export const AgentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookEndpoint[]>([]);
  const [apiIntegrations, setAPIIntegrations] = useState<APIIntegration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [agentsRes, webhooksRes, apiRes] = await Promise.all([
        fetch('http://localhost:4000/api/agents'),
        fetch('http://localhost:4000/api/webhooks'),
        fetch('http://localhost:4000/api/api-integrations'),
      ]);
      setAgents(await agentsRes.json());
      setWebhooks(await webhooksRes.json());
      setAPIIntegrations(await apiRes.json());
      setLoading(false);
    };
    fetchAll();
  }, []);

  return (
    <AgentContext.Provider value={{ agents, webhooks, apiIntegrations, loading }}>
      {children}
    </AgentContext.Provider>
  );
};