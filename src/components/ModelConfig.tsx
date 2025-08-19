import React, { useState } from 'react';
import { Settings, Zap, Shield, Cpu, Save, RefreshCw } from 'lucide-react';

const ModelConfig: React.FC = () => {
  const [config, setConfig] = useState({
    algorithm: 'tensorflow',
    learningRate: 0.001,
    epochs: 100,
    batchSize: 32,
    validationSplit: 0.2,
    dropoutRate: 0.3,
    patience: 10,
    optimizer: 'adam'
  });

  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);

  const handleConfigChange = (key: string, value: string | number) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const startTraining = () => {
    setIsTraining(true);
    setTrainingProgress(0);
    
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTraining(false);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 200);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Model Configuration</h2>
        <p className="text-gray-400">Configure and train your machine learning models</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Model Settings */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Model Parameters
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Algorithm</label>
              <select
                value={config.algorithm}
                onChange={(e) => handleConfigChange('algorithm', e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="tensorflow">TensorFlow Deep Neural Network</option>
                <option value="sklearn">Scikit-learn Random Forest</option>
                <option value="xgboost">XGBoost Gradient Boosting</option>
                <option value="lstm">LSTM Recurrent Neural Network</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Learning Rate</label>
              <input
                type="number"
                step="0.0001"
                min="0.0001"
                max="0.1"
                value={config.learningRate}
                onChange={(e) => handleConfigChange('learningRate', parseFloat(e.target.value))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Epochs</label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={config.epochs}
                  onChange={(e) => handleConfigChange('epochs', parseInt(e.target.value))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Batch Size</label>
                <input
                  type="number"
                  min="1"
                  max="256"
                  value={config.batchSize}
                  onChange={(e) => handleConfigChange('batchSize', parseInt(e.target.value))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Validation Split</label>
              <input
                type="range"
                min="0.1"
                max="0.4"
                step="0.05"
                value={config.validationSplit}
                onChange={(e) => handleConfigChange('validationSplit', parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-sm text-gray-400 mt-1">{(config.validationSplit * 100).toFixed(0)}%</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Dropout Rate</label>
              <input
                type="range"
                min="0"
                max="0.8"
                step="0.1"
                value={config.dropoutRate}
                onChange={(e) => handleConfigChange('dropoutRate', parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-sm text-gray-400 mt-1">{(config.dropoutRate * 100).toFixed(0)}%</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Optimizer</label>
              <select
                value={config.optimizer}
                onChange={(e) => handleConfigChange('optimizer', e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="adam">Adam</option>
                <option value="sgd">SGD</option>
                <option value="rmsprop">RMSprop</option>
                <option value="adagrad">Adagrad</option>
              </select>
            </div>
          </div>
        </div>

        {/* Training Status */}
        <div className="space-y-6">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              Training Status
            </h3>

            {isTraining ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Progress</span>
                  <span className="text-white font-bold">{trainingProgress.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${trainingProgress}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-400">
                  Epoch {Math.floor((trainingProgress / 100) * config.epochs)} of {config.epochs}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center py-4">
                  <Cpu className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-400">Ready to start training</p>
                </div>
                <button
                  onClick={startTraining}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Start Training</span>
                </button>
              </div>
            )}
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Model Performance
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Accuracy</span>
                <span className="text-green-400 font-bold">94.7%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Precision</span>
                <span className="text-blue-400 font-bold">92.3%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Recall</span>
                <span className="text-purple-400 font-bold">91.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">F1-Score</span>
                <span className="text-orange-400 font-bold">92.0%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Settings */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-6">Advanced Configuration</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-gray-300">Regularization</h4>
            <div>
              <label className="block text-sm text-gray-400 mb-1">L1 Regularization</label>
              <input type="number" step="0.001" className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white" defaultValue={0.01} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">L2 Regularization</label>
              <input type="number" step="0.001" className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white" defaultValue={0.01} />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-300">Data Augmentation</h4>
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <label className="text-sm text-gray-400">Noise Injection</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" />
              <label className="text-sm text-gray-400">Feature Scaling</label>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-300">Monitoring</h4>
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <label className="text-sm text-gray-400">Early Stopping</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <label className="text-sm text-gray-400">Learning Rate Decay</label>
            </div>
          </div>
        </div>
      </div>

      {/* Save Configuration */}
      <div className="flex justify-end space-x-4">
        <button className="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg transition-colors duration-200">
          Reset to Defaults
        </button>
        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>Save Configuration</span>
        </button>
      </div>
    </div>
  );
};

export default ModelConfig;