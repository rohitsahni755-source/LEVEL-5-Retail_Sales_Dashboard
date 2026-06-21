import { FolderOpen, CheckCircle2, LayoutDashboard, BarChart3, Table } from 'lucide-react';

const L3Step1OpenProject: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-violet-100 p-3 rounded-xl">
          <FolderOpen className="h-8 w-8 text-violet-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Open Project & Prepare for Visualization</h2>
          <p className="text-gray-500">Resume work on your cleaned Retail Sales Dashboard</p>
        </div>
      </div>

      {/* Level 2 Completion Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <CheckCircle2 className="h-8 w-8" />
          <div>
            <h3 className="text-xl font-bold">Levels 1 & 2 Complete!</h3>
            <p className="text-emerald-100">Data imported, cleaned, and validated</p>
          </div>
        </div>
        <p className="text-emerald-50">
          Your dataset is now clean with 23 rows, proper data types, and a calculated Total Sales column. 
          It's time to bring your data to life with visualizations!
        </p>
      </div>

      {/* Open Project Steps */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Open Your Power BI Project</h3>
        <ol className="space-y-4">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
            <div>
              <p className="text-gray-700 font-medium">Open Retail_Sales_Dashboard.pbix</p>
              <code className="text-sm bg-white px-2 py-1 rounded text-violet-600 mt-1 inline-block">
                Retail_Sales_Dashboard/Retail_Sales_Dashboard.pbix
              </code>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
            <div>
              <p className="text-gray-700 font-medium">Switch to Report View</p>
              <p className="text-gray-500 text-sm mt-1">Click the Report icon on the left sidebar (first icon)</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
            <div>
              <p className="text-gray-700 font-medium">Verify your data is loaded</p>
              <p className="text-gray-500 text-sm mt-1">Check the Fields pane on the right - you should see your table with all columns</p>
            </div>
          </li>
        </ol>
      </div>

      {/* What You'll Create */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Level 3 Overview: Visualizations to Create</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center space-x-2 mb-3">
              <BarChart3 className="h-6 w-6 text-blue-600" />
              <h4 className="font-semibold text-gray-800">Bar Chart</h4>
            </div>
            <p className="text-sm text-gray-600">Sales by Product Category</p>
            <p className="text-xs text-blue-600 mt-2">Horizontal bars, sorted by value</p>
          </div>
          
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center space-x-2 mb-3">
              <BarChart3 className="h-6 w-6 text-purple-600 rotate-90" />
              <h4 className="font-semibold text-gray-800">Column Chart</h4>
            </div>
            <p className="text-sm text-gray-600">Sales by Store Name</p>
            <p className="text-xs text-purple-600 mt-2">Vertical columns, store comparison</p>
          </div>
          
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center space-x-2 mb-3">
              <Table className="h-6 w-6 text-amber-600" />
              <h4 className="font-semibold text-gray-800">Data Table</h4>
            </div>
            <p className="text-sm text-gray-600">Product Sales Details</p>
            <p className="text-xs text-amber-600 mt-2">Product, Category, Qty, Sales</p>
          </div>
        </div>
      </div>

      {/* Data Summary */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Your Cleaned Dataset Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-violet-600">23</p>
            <p className="text-sm text-gray-500">Total Rows</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-violet-600">11</p>
            <p className="text-sm text-gray-500">Columns</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-violet-600">3</p>
            <p className="text-sm text-gray-500">Categories</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-violet-600">5</p>
            <p className="text-sm text-gray-500">Stores</p>
          </div>
        </div>
      </div>

      {/* Power BI Views Reference */}
      <div className="bg-violet-50 border border-violet-200 rounded-xl p-5">
        <h4 className="font-medium text-violet-800 mb-3 flex items-center">
          <LayoutDashboard className="h-5 w-5 mr-2" />
          Power BI Desktop Views
        </h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">📊</div>
            <p className="text-sm font-medium text-gray-700">Report View</p>
            <p className="text-xs text-violet-600">Create visuals here</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">📋</div>
            <p className="text-sm font-medium text-gray-700">Data View</p>
            <p className="text-xs text-gray-500">View table data</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">🔗</div>
            <p className="text-sm font-medium text-gray-700">Model View</p>
            <p className="text-xs text-gray-500">Table relationships</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Ready to Visualize</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Make sure you're in Report View with the Fields pane visible on the right. You'll drag fields from this pane to create your visualizations.
        </p>
      </div>
    </div>
  );
};

export default L3Step1OpenProject;
