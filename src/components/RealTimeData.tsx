import React, { useState, useEffect } from 'react';

interface DataPoint {
  timestamp: string;
  value: number;
  prediction: number;
  confidence: number;
}

const RealTimeData: React.FC = () => {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const value = Math.random() * 100;
      const prediction = value + (Math.random() - 0.5) * 10;
      const confidence = Math.random() * 20 + 80; // 80-100%

      const newPoint: DataPoint = {
        timestamp: now.toLocaleTimeString(),
        value: Number(value.toFixed(2)),
        prediction: Number(prediction.toFixed(2)),
        confidence: Number(confidence.toFixed(1))
      };

      setDataPoints(prev => [...prev.slice(-9), newPoint]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden">
        {dataPoints.map((point, index) => (
          <div
            key={`${point.timestamp}-${index}`}
            className={`flex justify-between items-center p-3 rounded-lg mb-2 transition-all duration-500 ${
              index === dataPoints.length - 1 
                ? 'bg-blue-600/20 border-l-4 border-blue-400 animate-pulse' 
                : 'bg-gray-700/30'
            }`}
          >
            <div className="flex-1">
              <div className="text-sm text-gray-400">{point.timestamp}</div>
              <div className="flex space-x-4">
                <span className="text-white">Actual: {point.value}</span>
                <span className="text-blue-400">Predicted: {point.prediction}</span>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-sm font-medium ${
                point.confidence > 95 ? 'text-green-400' : 
                point.confidence > 90 ? 'text-yellow-400' : 'text-orange-400'
              }`}>
                {point.confidence}%
              </div>
              <div className="text-xs text-gray-400">confidence</div>
            </div>
          </div>
        ))}
      </div>
      
      {dataPoints.length === 0 && (
        <div className="text-center text-gray-400 py-8">
          Waiting for data stream...
        </div>
      )}
    </div>
  );
};

export default RealTimeData;