import React, { useState, useEffect } from 'react';

const TrendChart: React.FC = () => {
  const [data, setData] = useState<number[]>([]);

  useEffect(() => {
    // Generate initial data
    const initialData = Array.from({ length: 20 }, (_, i) => 
      Math.sin(i * 0.5) * 30 + 70 + Math.random() * 10
    );
    setData(initialData);

    // Update data periodically
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        const lastValue = newData[newData.length - 1] || 70;
        const newValue = lastValue + (Math.random() - 0.5) * 10;
        newData.push(Math.max(30, Math.min(100, newValue)));
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue || 1;

  return (
    <div className="w-full h-64">
      <svg className="w-full h-full" viewBox="0 0 400 200">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="0"
            y1={i * 40}
            x2="400"
            y2={i * 40}
            stroke="#374151"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
        ))}

        {/* Trend line */}
        <polyline
          points={data.map((value, index) => {
            const x = (index / (data.length - 1)) * 400;
            const y = 200 - ((value - minValue) / range) * 200;
            return `${x},${y}`;
          }).join(' ')}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Area fill */}
        <polygon
          points={`0,200 ${data.map((value, index) => {
            const x = (index / (data.length - 1)) * 400;
            const y = 200 - ((value - minValue) / range) * 200;
            return `${x},${y}`;
          }).join(' ')} 400,200`}
          fill="url(#areaGradient)"
        />

        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0.05)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default TrendChart;