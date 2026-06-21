import React, { useState } from 'react';
import { Database, Download, FileSpreadsheet, ArrowRight, CheckCircle2 } from 'lucide-react';
import { sampleDataset } from '../../data/sampleDataset';

const Step2ImportDataset: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const downloadCSV = () => {
    const headers = Object.keys(sampleDataset[0]);
    const csvContent = [
      headers.join(','),
      ...sampleDataset.map(row => 
        headers.map(header => {
          const value = row[header as keyof typeof row];
          if (value === null) return '';
          if (typeof value === 'string' && value.includes(',')) return `"${value}"`;
          return value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Retail_Sales_Data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <Database className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Import Dataset</h2>
          <p className="text-gray-500">Download and import the retail sales dataset into Power BI</p>
        </div>
      </div>

      {/* Download Section */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Download className="h-5 w-5 mr-2 text-amber-600" />
          Download Sample Dataset
        </h3>
        <p className="text-gray-600 mb-4">
          Click the button below to download the retail sales dataset in CSV format. Save it to your <code className="bg-white px-2 py-1 rounded">Dataset/</code> folder.
        </p>
        <button
          onClick={downloadCSV}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            downloaded 
              ? 'bg-green-500 text-white'
              : 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-200'
          }`}
        >
          {downloaded ? (
            <>
              <CheckCircle2 className="h-5 w-5" />
              <span>Downloaded Successfully!</span>
            </>
          ) : (
            <>
              <Download className="h-5 w-5" />
              <span>Download Retail_Sales_Data.csv</span>
            </>
          )}
        </button>
        <p className="text-sm text-gray-500 mt-3">
          File contains {sampleDataset.length} rows of sample retail sales data
        </p>
      </div>

      {/* Import Instructions */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <FileSpreadsheet className="h-5 w-5 mr-2 text-blue-600" />
          Import Data into Power BI
        </h3>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click "Get Data" in the Home ribbon</p>
              <p className="text-sm text-gray-500">Or use keyboard shortcut: Ctrl + G</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select "Text/CSV" from the data sources</p>
              <p className="text-sm text-gray-500">You can also use Excel if your data is in .xlsx format</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Browse to your Dataset folder</p>
              <p className="text-sm text-gray-500">Select "Retail_Sales_Data.csv" and click Open</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Review the preview dialog</p>
              <p className="text-sm text-gray-500">Check that columns and data appear correctly</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Click "Transform Data"</p>
              <p className="text-sm text-green-600">This opens Power Query Editor for data exploration</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Important</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          Always click "Transform Data" instead of "Load" when first importing data. This allows you to explore and clean the data in Power Query Editor before loading it into your model.
        </p>
      </div>
    </div>
  );
};

export default Step2ImportDataset;
