import React, { useState } from 'react';
import { Play, Save, FileText, Code, Terminal, Clock } from 'lucide-react';

export const PythonExecutor: React.FC = () => {
  const [code, setCode] = useState(`# Python Script Executor
import requests
import json
from datetime import datetime

def fetch_data():
    """Fetch data from an external API"""
    response = requests.get('https://api.github.com/users/octocat')
    return response.json()

def process_data(data):
    """Process the fetched data"""
    result = {
        'username': data.get('login'),
        'name': data.get('name'),
        'public_repos': data.get('public_repos'),
        'followers': data.get('followers'),
        'processed_at': datetime.now().isoformat()
    }
    return result

if __name__ == "__main__":
    print("Starting data processing...")
    data = fetch_data()
    result = process_data(data)
    print(f"Processing complete: {json.dumps(result, indent=2)}")
`);
  
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [savedScripts, setSavedScripts] = useState([
    { id: 1, name: 'Data Sync Script', lastRun: '2 hours ago', status: 'success' },
    { id: 2, name: 'Report Generator', lastRun: '1 day ago', status: 'success' },
    { id: 3, name: 'API Health Check', lastRun: '3 hours ago', status: 'error' },
  ]);

  const executeScript = async () => {
    setIsRunning(true);
    setOutput('Starting Python execution...\n');
    
    // Simulate script execution
    setTimeout(() => {
      setOutput(prev => prev + `
Starting data processing...
Processing complete: {
  "username": "octocat",
  "name": "The Octocat",
  "public_repos": 8,
  "followers": 9321,
  "processed_at": "${new Date().toISOString()}"
}

Execution completed successfully in 2.3 seconds.
`);
      setIsRunning(false);
    }, 2000);
  };

  const saveScript = () => {
    const name = prompt('Enter script name:');
    if (name) {
      setSavedScripts(prev => [...prev, {
        id: Date.now(),
        name,
        lastRun: 'Never',
        status: 'saved'
      }]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Python Script Executor</h2>
          <p className="text-gray-400">Write and execute Python scripts with real-time output</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={saveScript}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Script</span>
          </button>
          <button
            onClick={executeScript}
            disabled={isRunning}
            className="bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            {isRunning ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Running...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Execute</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Code Editor */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-lg overflow-hidden backdrop-blur-sm bg-opacity-50">
          <div className="bg-gray-700 px-4 py-2 flex items-center justify-between border-b border-gray-600">
            <div className="flex items-center space-x-2">
              <Code className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white">Python Editor</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-400">Python 3.11</span>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-96 bg-gray-800 text-white font-mono text-sm p-4 focus:outline-none resize-none"
            placeholder="Write your Python code here..."
          />
        </div>

        {/* Saved Scripts */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>Saved Scripts</span>
          </h3>
          <div className="space-y-3">
            {savedScripts.map((script) => (
              <div key={script.id} className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm font-medium">{script.name}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    script.status === 'success' ? 'bg-green-400' :
                    script.status === 'error' ? 'bg-red-400' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{script.lastRun}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Output Terminal */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden backdrop-blur-sm bg-opacity-50">
        <div className="bg-gray-700 px-4 py-2 flex items-center space-x-2 border-b border-gray-600">
          <Terminal className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium text-white">Output</span>
          <div className="flex space-x-1 ml-auto">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
        </div>
        <div className="p-4 min-h-48">
          <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">
            {output || 'Click "Execute" to run your Python script and see the output here...'}
          </pre>
        </div>
      </div>

      {/* Python Environment Info */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 backdrop-blur-sm bg-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-4">Python Environment</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Python Version</div>
            <div className="text-white font-semibold">3.11.7</div>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Available Packages</div>
            <div className="text-white font-semibold">requests, json, datetime</div>
          </div>
          <div className="bg-gray-700 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Execution Timeout</div>
            <div className="text-white font-semibold">30 seconds</div>
          </div>
        </div>
      </div>
    </div>
  );
};