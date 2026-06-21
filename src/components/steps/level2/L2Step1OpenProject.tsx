import { FolderOpen, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

const L2Step1OpenProject: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <FolderOpen className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Open Existing Project</h2>
          <p className="text-gray-500">Resume work on your Retail Sales Dashboard project</p>
        </div>
      </div>

      {/* Level 1 Completion Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <CheckCircle2 className="h-8 w-8" />
          <div>
            <h3 className="text-xl font-bold">Level 1 Complete!</h3>
            <p className="text-green-100">Data Understanding & Import</p>
          </div>
        </div>
        <p className="text-green-50">
          You've successfully imported the dataset, identified data quality issues, and organized your project. 
          Now it's time to clean and prepare the data for analysis.
        </p>
      </div>

      {/* Open Project Steps */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2 text-blue-600" />
          Open Your Power BI Project
        </h3>
        <ol className="space-y-4">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
            <div>
              <p className="text-gray-700 font-medium">Navigate to your project folder</p>
              <code className="text-sm bg-white px-2 py-1 rounded text-blue-600 mt-1 inline-block">
                Retail_Sales_Dashboard/Retail_Sales_Dashboard.pbix
              </code>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
            <div>
              <p className="text-gray-700 font-medium">Double-click to open in Power BI Desktop</p>
              <p className="text-gray-500 text-sm mt-1">Or use File → Open → Browse</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
            <div>
              <p className="text-gray-700 font-medium">Open Power Query Editor</p>
              <p className="text-gray-500 text-sm mt-1">Click <strong>Transform Data</strong> in the Home ribbon</p>
            </div>
          </li>
        </ol>
      </div>

      {/* What You'll Do in Level 2 */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Level 2 Overview: Data Cleaning & Preparation</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { task: "Remove duplicate rows", icon: "🔄" },
            { task: "Handle missing values", icon: "⚠️" },
            { task: "Standardize text formatting", icon: "📝" },
            { task: "Fix date formats", icon: "📅" },
            { task: "Verify data types", icon: "🔢" },
            { task: "Create calculated columns", icon: "➕" },
            { task: "Validate cleaned data", icon: "✓" },
            { task: "Document all changes", icon: "📋" },
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <span className="text-xl">{item.icon}</span>
              <span className="text-gray-700">{item.task}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Issues to Address */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <div className="flex items-center space-x-2 mb-3">
          <AlertCircle className="h-5 w-5 text-amber-600" />
          <span className="font-semibold text-amber-800">Issues Identified in Level 1</span>
        </div>
        <ul className="text-sm text-amber-700 space-y-2">
          <li>• <strong>3 Missing Values:</strong> Sales Amount (Row 7), Quantity (Row 14), Product ID (Row 21)</li>
          <li>• <strong>1 Duplicate Record:</strong> Row 15 duplicates Row 1</li>
          <li>• <strong>3 Inconsistent Names:</strong> "north", "EAST", "office supplies pro"</li>
          <li>• <strong>2 Invalid Dates:</strong> "01-20-2024", "Invalid"</li>
        </ul>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Ready to Begin</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Make sure Power Query Editor is open before proceeding to the next step. All cleaning operations will be performed in Power Query.
        </p>
      </div>
    </div>
  );
};

export default L2Step1OpenProject;
