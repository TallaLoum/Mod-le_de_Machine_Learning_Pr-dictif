import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, Database, AlertCircle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import DataUpload from './components/DataUpload';
import ModelConfig from './components/ModelConfig';
import Predictions from './components/Predictions';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isProcessing, setIsProcessing] = useState(false);
  const [modelAccuracy, setModelAccuracy] = useState(94.7);

  // Simulate real-time processing
  useEffect(() => {
    const interval = setInterval(() => {
      setModelAccuracy(prev => {
        const variation = (Math.random() - 0.5) * 0.2;
        return Math.max(90, Math.min(99, prev + variation));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Brain },
    { id: 'data', label: 'Data Upload', icon: Database },
    { id: 'predictions', label: 'Predictions', icon: TrendingUp },
    { id: 'config', label: 'Model Config', icon: AlertCircle }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard modelAccuracy={modelAccuracy} isProcessing={isProcessing} />;
      case 'data':
        return <DataUpload setIsProcessing={setIsProcessing} />;
      case 'predictions':
        return <Predictions modelAccuracy={modelAccuracy} />;
      case 'config':
        return <ModelConfig />;
      default:
        return <Dashboard modelAccuracy={modelAccuracy} isProcessing={isProcessing} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-800/50 border-r border-gray-700 min-h-screen">
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-xl">ML Predictor</h1>
                <p className="text-gray-400 text-sm">AI Analytics Platform</p>
              </div>
            </div>
          </div>
          
          <nav className="p-4">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 mb-2 ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Status Indicator */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-300">Model Status</span>
                <div className={`w-3 h-3 rounded-full ${isProcessing ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></div>
              </div>
              <div className="text-lg font-bold">{modelAccuracy.toFixed(1)}%</div>
              <div className="text-xs text-gray-400">Accuracy Rate</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;