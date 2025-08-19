import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, AlertCircle, Download, RefreshCw } from 'lucide-react';

interface PredictionProps {
  modelAccuracy: number;
}

interface Prediction {
  id: string;
  timestamp: string;
  input: string;
  predicted: number;
  confidence: number;
  category: 'high' | 'medium' | 'low';
}

const Predictions: React.FC<PredictionProps> = ({ modelAccuracy }) => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h');

  const generatePredictions = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newPredictions: Prediction[] = Array.from({ length: 10 }, (_, i) => {
        const confidence = Math.random() * 30 + 70;
        return {
          id: `pred-${Date.now()}-${i}`,
          timestamp: new Date(Date.now() - Math.random() * 3600000).toLocaleString(),
          input: `Dataset_${i + 1}`,
          predicted: Math.random() * 1000 + 100,
          confidence: Number(confidence.toFixed(1)),
          category: confidence > 90 ? 'high' : confidence > 80 ? 'medium' : 'low'
        };
      });
      setPredictions(newPredictions);
      setIsGenerating(false);
    }, 2000);
  };

  useEffect(() => {
    generatePredictions();
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'high': return 'text-green-400 bg-green-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'low': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const exportPredictions = () => {
    const csv = [
      ['ID', 'Timestamp', 'Input', 'Predicted Value', 'Confidence', 'Category'],
      ...predictions.map(p => [p.id, p.timestamp, p.input, p.predicted, p.confidence, p.category])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `predictions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold mb-2">Prediction Analysis</h2>
          <p className="text-gray-400">Real-time predictions and trend analysis</p>
        </div>
        
        <div className="flex space-x-3">
          <select 
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          
          <button
            onClick={generatePredictions}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          
          <button
            onClick={exportPredictions}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">{predictions.length}</span>
          </div>
          <div className="text-gray-400">Total Predictions</div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-green-400" />
            <span className="text-2xl font-bold">{modelAccuracy.toFixed(1)}%</span>
          </div>
          <div className="text-gray-400">Model Accuracy</div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <AlertCircle className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-bold">
              {predictions.filter(p => p.category === 'high').length}
            </span>
          </div>
          <div className="text-gray-400">High Confidence</div>
        </div>
      </div>

      {/* Predictions Table */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-xl font-semibold">Recent Predictions</h3>
        </div>
        
        <div className="overflow-x-auto">
          {isGenerating ? (
            <div className="p-8 text-center">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-400" />
              <p className="text-gray-400">Generating new predictions...</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Timestamp</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Input</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Predicted Value</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Confidence</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Category</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((prediction, index) => (
                  <tr key={prediction.id} className={`${index % 2 === 0 ? 'bg-gray-700/25' : 'bg-transparent'} hover:bg-gray-700/50 transition-colors`}>
                    <td className="px-6 py-4 text-sm text-gray-300">{prediction.timestamp}</td>
                    <td className="px-6 py-4 text-sm text-white">{prediction.input}</td>
                    <td className="px-6 py-4 text-sm text-white font-mono">{prediction.predicted.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-white">{prediction.confidence}%</span>
                        <div className="w-16 bg-gray-600 rounded-full h-2">
                          <div 
                            className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${prediction.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(prediction.category)}`}>
                        {prediction.category.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Prediction Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Confidence Distribution</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-green-400">High (90-100%)</span>
              <span className="text-white">{predictions.filter(p => p.category === 'high').length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-yellow-400">Medium (80-90%)</span>
              <span className="text-white">{predictions.filter(p => p.category === 'medium').length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-red-400">Low (70-80%)</span>
              <span className="text-white">{predictions.filter(p => p.category === 'low').length}</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Average Confidence</span>
              <span className="text-white font-bold">
                {predictions.length > 0 
                  ? (predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length).toFixed(1)
                  : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Processing Speed</span>
              <span className="text-white font-bold">1.2s/prediction</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Success Rate</span>
              <span className="text-white font-bold">99.7%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;