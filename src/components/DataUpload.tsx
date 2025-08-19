import React, { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

interface DataUploadProps {
  setIsProcessing: (processing: boolean) => void;
}

const DataUpload: React.FC<DataUploadProps> = ({ setIsProcessing }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [analysisResults, setAnalysisResults] = useState<any>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      processFiles(files);
    }
  };

  const processFiles = (files: File[]) => {
    setIsProcessing(true);
    const fileNames = files.map(file => file.name);
    setUploadedFiles(prev => [...prev, ...fileNames]);

    // Simulate processing
    setTimeout(() => {
      setAnalysisResults({
        totalRows: Math.floor(Math.random() * 10000) + 1000,
        features: Math.floor(Math.random() * 20) + 5,
        quality: Math.floor(Math.random() * 20) + 80,
        predictions: Math.floor(Math.random() * 1000) + 500
      });
      setIsProcessing(false);
    }, 3000);
  };

  const generateSampleData = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setUploadedFiles(['sample_dataset.csv']);
      setAnalysisResults({
        totalRows: 5247,
        features: 12,
        quality: 94,
        predictions: 847
      });
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Data Upload & Processing</h2>
        <p className="text-gray-400">Upload your datasets for analysis and prediction modeling</p>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          isDragOver 
            ? 'border-blue-400 bg-blue-400/10' 
            : 'border-gray-600 hover:border-gray-500'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold mb-2">Drop your files here</h3>
        <p className="text-gray-400 mb-4">Supports CSV, JSON, Excel files up to 100MB</p>
        
        <div className="flex justify-center space-x-4">
          <label className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg cursor-pointer transition-colors duration-200">
            Browse Files
            <input
              type="file"
              multiple
              accept=".csv,.json,.xlsx"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
          <button
            onClick={generateSampleData}
            className="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Use Sample Data
          </button>
        </div>
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Uploaded Files
          </h3>
          <div className="space-y-2">
            {uploadedFiles.map((fileName, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>{fileName}</span>
                </div>
                <span className="text-sm text-gray-400">Ready for analysis</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysisResults && (
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Data Analysis Results
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">{analysisResults.totalRows.toLocaleString()}</div>
              <div className="text-gray-400">Total Rows</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{analysisResults.features}</div>
              <div className="text-gray-400">Features</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">{analysisResults.quality}%</div>
              <div className="text-gray-400">Data Quality</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">{analysisResults.predictions}</div>
              <div className="text-gray-400">Predictions Generated</div>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-medium">Data processing completed successfully</span>
            </div>
            <p className="text-gray-300 mt-2">Your dataset has been analyzed and is ready for machine learning model training.</p>
          </div>
        </div>
      )}

      {/* Data Quality Insights */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Data Quality Insights</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
            <span>Missing Values</span>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">0.3%</span>
              <CheckCircle className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
            <span>Data Consistency</span>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">98.7%</span>
              <CheckCircle className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
            <span>Outlier Detection</span>
            <div className="flex items-center space-x-2">
              <span className="text-yellow-400">2.1%</span>
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataUpload;