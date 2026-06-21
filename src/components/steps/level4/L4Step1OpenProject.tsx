import { FolderOpen, CheckCircle2, Zap, Filter, TrendingUp, Target } from 'lucide-react';

const L4Step1OpenProject: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-rose-100 p-3 rounded-xl">
          <FolderOpen className="h-8 w-8 text-rose-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Open Project & Prepare for Interactivity</h2>
          <p className="text-gray-500">Enhance your dashboard with interactive features</p>
        </div>
      </div>

      {/* Previous Levels Complete */}
      <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <CheckCircle2 className="h-8 w-8" />
          <div>
            <h3 className="text-xl font-bold">Levels 1, 2 & 3 Complete!</h3>
            <p className="text-purple-100">Data imported, cleaned, and visualized</p>
          </div>
        </div>
        <p className="text-purple-50">
          Your dashboard has professional visualizations showing sales by category, store, and product details. 
          Now it's time to add interactivity to make it truly powerful!
        </p>
      </div>

      {/* Open Project Steps */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Open Your Power BI Project</h3>
        <ol className="space-y-4">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-rose-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
            <div>
              <p className="text-gray-700 font-medium">Open Retail_Sales_Dashboard.pbix</p>
              <p className="text-gray-500 text-sm mt-1">Your file should have the "Sales Overview" page from Level 3</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-rose-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
            <div>
              <p className="text-gray-700 font-medium">Verify existing visualizations</p>
              <p className="text-gray-500 text-sm mt-1">Check that bar chart, column chart, and table are working correctly</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-rose-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
            <div>
              <p className="text-gray-700 font-medium">Switch to Report View</p>
              <p className="text-gray-500 text-sm mt-1">We'll be creating a new interactive page</p>
            </div>
          </li>
        </ol>
      </div>

      {/* What You'll Create in Level 4 */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Zap className="h-5 w-5 mr-2 text-amber-500" />
          Level 4 Overview: Interactive Features
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Filter className="h-5 w-5 text-blue-600" />
              <h4 className="font-semibold text-gray-800">Slicers</h4>
            </div>
            <p className="text-sm text-gray-600">Dynamic filters for Category, Store, and Date</p>
          </div>
          
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="h-5 w-5 text-green-600" />
              <h4 className="font-semibold text-gray-800">KPI Cards</h4>
            </div>
            <p className="text-sm text-gray-600">Total Sales, Quantity, Stores, Products</p>
          </div>
          
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              <h4 className="font-semibold text-gray-800">Top Products Chart</h4>
            </div>
            <p className="text-sm text-gray-600">Bar chart showing top 10 products by sales</p>
          </div>
          
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-amber-600" />
              <h4 className="font-semibold text-gray-800">Sales Trend</h4>
            </div>
            <p className="text-sm text-gray-600">Line chart showing sales over time</p>
          </div>
        </div>
      </div>

      {/* Current Dashboard Status */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Your Current Dashboard</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-rose-600">23</p>
            <p className="text-sm text-gray-500">Clean Rows</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-rose-600">3</p>
            <p className="text-sm text-gray-500">Visuals Created</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-rose-600">1</p>
            <p className="text-sm text-gray-500">Report Page</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-rose-600">0</p>
            <p className="text-sm text-gray-500">Interactive Filters</p>
          </div>
        </div>
      </div>

      {/* Why Interactivity Matters */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-5">
        <h4 className="font-medium text-rose-800 mb-3">Why Add Interactivity?</h4>
        <ul className="text-sm text-rose-700 space-y-2">
          <li className="flex items-start space-x-2">
            <span className="text-rose-500">→</span>
            <span>Users can explore data themselves without modifying the report</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-rose-500">→</span>
            <span>Filters help focus on specific categories, stores, or time periods</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-rose-500">→</span>
            <span>KPIs provide at-a-glance metrics for quick insights</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-rose-500">→</span>
            <span>Interactive dashboards are more engaging and useful</span>
          </li>
        </ul>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Ready to Add Interactivity</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dashboard is ready for interactive features. Let's start by creating a new report page!
        </p>
      </div>
    </div>
  );
};

export default L4Step1OpenProject;
