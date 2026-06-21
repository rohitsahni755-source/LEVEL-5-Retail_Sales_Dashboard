import { FileText, CheckCircle2, Plus, Layout, Lightbulb } from 'lucide-react';

const L4Step2CreatePage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <FileText className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Create Interactive Insights Page</h2>
          <p className="text-gray-500">Set up a new page for interactive elements</p>
        </div>
      </div>

      {/* Create New Page */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Plus className="h-5 w-5 mr-2 text-blue-600" />
          Create New Report Page
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
            <div>
              <p className="font-medium text-gray-800">Right-click on the page tabs at the bottom</p>
              <p className="text-sm text-gray-500">Or click the + icon next to existing tabs</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
            <div>
              <p className="font-medium text-gray-800">Select "New Page"</p>
              <p className="text-sm text-gray-500">A blank page will be added</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <div>
              <p className="font-medium text-gray-800">Double-click the page tab to rename</p>
              <p className="text-sm text-gray-500">Enter: <strong>"Interactive Insights"</strong></p>
            </div>
          </div>
        </div>
      </div>

      {/* Page Layout Planning */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Layout className="h-5 w-5 mr-2 text-rose-600" />
          Plan Your Interactive Page Layout
        </h3>
        
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="aspect-video bg-white rounded-lg border-2 border-dashed border-gray-300 p-3">
            {/* Top Row - Slicers */}
            <div className="flex space-x-2 mb-3">
              <div className="flex-1 bg-blue-100 rounded p-2 text-center border border-blue-200">
                <span className="text-xs font-medium text-blue-700">🔽 Category Slicer</span>
              </div>
              <div className="flex-1 bg-blue-100 rounded p-2 text-center border border-blue-200">
                <span className="text-xs font-medium text-blue-700">🔽 Store Slicer</span>
              </div>
              <div className="flex-1 bg-blue-100 rounded p-2 text-center border border-blue-200">
                <span className="text-xs font-medium text-blue-700">📅 Date Slicer</span>
              </div>
            </div>
            
            {/* KPI Row */}
            <div className="flex space-x-2 mb-3">
              <div className="flex-1 bg-green-100 rounded p-2 text-center border border-green-200">
                <span className="text-xs font-medium text-green-700">💰 Total Sales</span>
              </div>
              <div className="flex-1 bg-green-100 rounded p-2 text-center border border-green-200">
                <span className="text-xs font-medium text-green-700">📦 Quantity</span>
              </div>
              <div className="flex-1 bg-green-100 rounded p-2 text-center border border-green-200">
                <span className="text-xs font-medium text-green-700">🏪 Stores</span>
              </div>
              <div className="flex-1 bg-green-100 rounded p-2 text-center border border-green-200">
                <span className="text-xs font-medium text-green-700">📋 Products</span>
              </div>
            </div>
            
            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-purple-100 rounded p-3 h-20 flex items-center justify-center border border-purple-200">
                <span className="text-xs font-medium text-purple-700">📊 Top 10 Products</span>
              </div>
              <div className="bg-amber-100 rounded p-3 h-20 flex items-center justify-center border border-amber-200">
                <span className="text-xs font-medium text-amber-700">📈 Sales Trend</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-gray-500 mt-3">Recommended layout: Slicers → KPIs → Charts</p>
      </div>

      {/* Page Tabs Preview */}
      <div className="bg-gray-900 rounded-xl p-4">
        <p className="text-gray-400 text-sm mb-3">Your page tabs should look like this:</p>
        <div className="flex items-center space-x-1">
          <div className="bg-gray-700 text-gray-300 px-4 py-2 rounded-t-lg text-sm">
            Sales Overview
          </div>
          <div className="bg-rose-600 text-white px-4 py-2 rounded-t-lg text-sm font-medium">
            Interactive Insights
          </div>
          <div className="bg-gray-800 text-gray-400 px-3 py-2 rounded-t-lg text-sm">
            +
          </div>
        </div>
        <div className="bg-gray-800 h-8 rounded-b-lg"></div>
      </div>

      {/* Page Design Tips */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Lightbulb className="h-5 w-5 mr-2 text-amber-600" />
          Design Tips for Interactive Pages
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-medium text-gray-700 mb-2">Slicer Placement</h4>
            <p className="text-sm text-gray-600">Place slicers at the top or left side for easy access. Users expect filters before content.</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-medium text-gray-700 mb-2">KPI Visibility</h4>
            <p className="text-sm text-gray-600">KPIs should be prominent and show key metrics at a glance. Use cards for best impact.</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-medium text-gray-700 mb-2">Chart Balance</h4>
            <p className="text-sm text-gray-600">Balance charts evenly. Two medium charts work better than one large one.</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-medium text-gray-700 mb-2">White Space</h4>
            <p className="text-sm text-gray-600">Don't overcrowd. Leave breathing room between elements for clarity.</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Page Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your "Interactive Insights" page is ready. Now let's add slicers for dynamic filtering!
        </p>
      </div>
    </div>
  );
};

export default L4Step2CreatePage;
