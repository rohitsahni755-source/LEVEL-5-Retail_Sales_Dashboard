import { FileText, CheckCircle2, Plus, ArrowRight, Layout } from 'lucide-react';

const L3Step2CreatePage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <FileText className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Create Report Page</h2>
          <p className="text-gray-500">Set up a dedicated "Sales Overview" page for your visualizations</p>
        </div>
      </div>

      {/* Create New Page */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Plus className="h-5 w-5 mr-2 text-blue-600" />
          Create a New Report Page
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Look at the bottom of Power BI Desktop</p>
              <p className="text-sm text-gray-500">You'll see page tabs (like Excel sheets)</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click the + icon to add a new page</p>
              <p className="text-sm text-gray-500">Or right-click on existing page → New Page</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Double-click the new page tab</p>
              <p className="text-sm text-gray-500">This allows you to rename it</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Type "Sales Overview" and press Enter</p>
              <p className="text-sm text-green-600">Your page is now named professionally</p>
            </div>
          </div>
        </div>
      </div>

      {/* Page Layout Planning */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Layout className="h-5 w-5 mr-2 text-violet-600" />
          Plan Your Dashboard Layout
        </h3>
        
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="aspect-video bg-white rounded-lg border-2 border-dashed border-gray-300 p-4">
            <div className="h-full grid grid-cols-2 gap-4">
              {/* Top Row */}
              <div className="bg-blue-100 rounded-lg p-3 flex items-center justify-center border border-blue-200">
                <div className="text-center">
                  <div className="text-2xl mb-1">📊</div>
                  <p className="text-xs font-medium text-blue-700">Bar Chart</p>
                  <p className="text-xs text-blue-500">Sales by Category</p>
                </div>
              </div>
              <div className="bg-purple-100 rounded-lg p-3 flex items-center justify-center border border-purple-200">
                <div className="text-center">
                  <div className="text-2xl mb-1">📈</div>
                  <p className="text-xs font-medium text-purple-700">Column Chart</p>
                  <p className="text-xs text-purple-500">Sales by Store</p>
                </div>
              </div>
              
              {/* Bottom Row */}
              <div className="col-span-2 bg-amber-100 rounded-lg p-3 flex items-center justify-center border border-amber-200">
                <div className="text-center">
                  <div className="text-2xl mb-1">📋</div>
                  <p className="text-xs font-medium text-amber-700">Table Visual</p>
                  <p className="text-xs text-amber-500">Product Name, Category, Quantity Sold, Total Sales</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-3">Suggested layout: 2 charts on top, table at bottom</p>
        </div>
      </div>

      {/* Page Settings */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
        <h3 className="font-semibold text-gray-800 mb-4">Optional: Adjust Page Settings</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-violet-700 mb-2">Page Size</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select the canvas (click empty area)</li>
              <li>2. Go to Format pane → Page information</li>
              <li>3. Choose: 16:9 (default) or Custom</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-violet-700 mb-2">Canvas Background</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Format pane → Canvas background</li>
              <li>2. Choose a light color (e.g., #F8F9FA)</li>
              <li>3. Set transparency as needed</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Page Tabs Reference */}
      <div className="bg-gray-900 rounded-xl p-4">
        <p className="text-gray-400 text-sm mb-3">Your page tabs should look like this:</p>
        <div className="flex items-center space-x-1">
          <div className="bg-gray-700 text-gray-300 px-4 py-2 rounded-t-lg text-sm">
            Page 1
          </div>
          <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg text-sm font-medium">
            Sales Overview
          </div>
          <div className="bg-gray-800 text-gray-400 px-3 py-2 rounded-t-lg text-sm">
            +
          </div>
        </div>
        <div className="bg-gray-800 h-8 rounded-b-lg"></div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Page Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          You now have a dedicated "Sales Overview" page. This is where all your Level 3 visualizations will be created.
        </p>
      </div>
    </div>
  );
};

export default L3Step2CreatePage;
