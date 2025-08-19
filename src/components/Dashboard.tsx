import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, Zap, Target, Clock } from 'lucide-react';
import MetricCard from './MetricCard';
import TrendChart from './TrendChart';
import RealTimeData from './RealTimeData';

interface DashboardProps {
  modelAccuracy: number;
  isProcessing: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ modelAccuracy, isProcessing }) => {
  const [predictions, setPredictions] = useState(1247);
  const [dataPoints, setDataPoints] = useState(45623);
  const [processingSpeed, setProcessingSpeed] = useState(234.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setPredictions(prev => prev + Math.floor(Math.random() * 3));
      setDataPoints(prev => prev + Math.floor(Math.random() * 10));
      setProcessingSpeed(prev => prev + (Math.random() - 0.5) * 10);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      title: 'Model Accuracy',
      value: `${modelAccuracy.toFixed(1)}%`,
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'blue'
    },
    {
      title: 'Predictions Today',
      value: predictions.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Data Points',
      value: dataPoints.toLocaleString(),
      change: '+8.2%',
      trend: 'up',
      icon: Activity,
      color: 'purple'
    },
    {
      title: 'Processing Speed',
      value: `${processingSpeed.toFixed(1)}ms`,
      change: '-5.1%',
      trend: 'down',
      icon: Zap,
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Analytics Dashboard</h2>
        <p className="text-gray-400">Machine Learning Model Performance Overview</p>
        {isProcessing && (
          <div className="mt-4 bg-yellow-900/20 border border-yellow-700 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-yellow-400 animate-spin" />
              <span className="text-yellow-400">Processing new data...</span>
            </div>
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Prediction Trends</h3>
          <TrendChart />
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Real-Time Data Stream</h3>
          <RealTimeData />
        </div>
      </div>

      {/* Model Performance */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Model Performance Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">96.3%</div>
            <div className="text-gray-400">Precision</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">94.8%</div>
            <div className="text-gray-400">Recall</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">95.5%</div>
            <div className="text-gray-400">F1-Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;