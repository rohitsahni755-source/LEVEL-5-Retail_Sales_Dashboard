import { MessageSquare, CheckCircle2, ArrowRight, Info, Layers } from 'lucide-react';

const L4Step8Tooltips: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <MessageSquare className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Enable Enhanced Tooltips</h2>
          <p className="text-gray-500">Add detailed information on hover for all charts</p>
        </div>
      </div>

      {/* Tooltip Benefits */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Info className="h-5 w-5 mr-2 text-indigo-600" />
          Why Enhanced Tooltips?
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-2">Standard Tooltip</h4>
            <div className="bg-gray-800 text-white p-3 rounded-lg text-sm">
              <p>Product: Standing Desk</p>
              <p>Total Sales: $27,500</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">Shows only fields in the visual</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border-2 border-indigo-300">
            <h4 className="font-medium text-indigo-700 mb-2">Enhanced Tooltip</h4>
            <div className="bg-gray-800 text-white p-3 rounded-lg text-sm">
              <p><strong>Standing Desk</strong></p>
              <p>Total Sales: $27,500</p>
              <p>Quantity Sold: 11</p>
              <p>Category: Furniture</p>
              <p>Avg Price: $2,500</p>
            </div>
            <p className="text-xs text-indigo-600 mt-2">Shows additional context ✓</p>
          </div>
        </div>
      </div>

      {/* Add Tooltip Fields */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Add Fields to Tooltips</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select the Top Products chart</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">In the Fields pane, find "Tooltips" well</p>
              <p className="text-sm text-gray-500">Below Y-axis and X-axis fields</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag additional fields to Tooltips:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">Quantity Sold</span>
                <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">Category</span>
                <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">Unit Price</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Configure for Each Chart */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="font-semibold text-gray-800 mb-4">Configure Tooltips for Each Visual</h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-2">Top Products Bar Chart</h4>
            <p className="text-sm text-gray-600 mb-2">Add to Tooltips well:</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">Quantity Sold</span>
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">Category</span>
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">Store Name</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-2">Sales Trend Line Chart</h4>
            <p className="text-sm text-gray-600 mb-2">Add to Tooltips well:</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs">Quantity Sold</span>
              <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs">Number of Orders</span>
            </div>
          </div>
        </div>
      </div>

      {/* Format Tooltips */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="font-semibold text-gray-800 mb-4">Format Tooltip Appearance</h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">1.</span>
            <span className="text-gray-700">Select a visual</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">2.</span>
            <span className="text-gray-700">Format pane → General → Tooltips</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">3.</span>
            <div className="text-gray-700">
              <p>Configure options:</p>
              <ul className="mt-1 text-sm text-gray-500 space-y-1">
                <li>• Type: Default</li>
                <li>• Background color: Dark gray</li>
                <li>• Font size: 10-12pt</li>
                <li>• Title: ON</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Report Page Tooltips */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Layers className="h-5 w-5 mr-2 text-amber-600" />
          Advanced: Report Page Tooltips
        </h3>
        <p className="text-gray-600 mb-4">
          For more complex tooltips, you can create a dedicated tooltip page:
        </p>
        
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. Create a new page, name it "Tooltip"</li>
            <li>2. In Page settings, set Page type to "Tooltip"</li>
            <li>3. Design your custom tooltip with any visuals</li>
            <li>4. In your main visual, set Tooltip → Type to "Report page"</li>
            <li>5. Select your tooltip page</li>
          </ol>
        </div>
        
        <div className="mt-4 p-3 bg-amber-100 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> Report page tooltips are advanced and optional. Standard tooltips with extra fields work great for most cases.
          </p>
        </div>
      </div>

      {/* Test Tooltips */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Test Your Tooltips</h3>
        <p className="text-gray-600 mb-4">Hover over different visuals to verify tooltips:</p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-100 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Hover over "Standing Desk" bar:</p>
            <div className="bg-gray-800 text-white p-3 rounded-lg text-sm">
              <p className="font-bold border-b border-gray-600 pb-1 mb-1">Standing Desk</p>
              <p>Total Sales: <strong>$27,500</strong></p>
              <p>Quantity Sold: <strong>11</strong></p>
              <p>Category: <strong>Furniture</strong></p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Hover over a trend line point:</p>
            <div className="bg-gray-800 text-white p-3 rounded-lg text-sm">
              <p className="font-bold border-b border-gray-600 pb-1 mb-1">January 19, 2024</p>
              <p>Total Sales: <strong>$27,500</strong></p>
              <p>Quantity: <strong>11</strong></p>
              <p>Orders: <strong>1</strong></p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Tooltips Enhanced</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          All charts now have informative tooltips that provide additional context when users hover over data points.
        </p>
      </div>
    </div>
  );
};

export default L4Step8Tooltips;
