import { Filter, CheckCircle2, ArrowRight, ListFilter, Calendar, Store } from 'lucide-react';

const L4Step3Slicers: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <Filter className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Add Slicers</h2>
          <p className="text-gray-500">Create interactive filters for dynamic data exploration</p>
        </div>
      </div>

      {/* What are Slicers */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">What are Slicers?</h3>
        <p className="text-gray-600 mb-4">
          Slicers are visual filters that allow users to dynamically filter data across all visuals on a page. 
          When a user selects a value in a slicer, all connected charts update instantly.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <ListFilter className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Category</p>
            <p className="text-xs text-gray-500">Filter by product type</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <Store className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Store Name</p>
            <p className="text-xs text-gray-500">Filter by store location</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Order Date</p>
            <p className="text-xs text-gray-500">Filter by time period</p>
          </div>
        </div>
      </div>

      {/* Create Category Slicer */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm mr-2">1</span>
          Create Category Slicer
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">In Visualizations pane, click "Slicer" icon</p>
              <p className="text-sm text-gray-500">It looks like a filter funnel</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Category" to the Field well</p>
              <p className="text-sm text-gray-500">The slicer will show: Electronics, Furniture, Stationery</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Position in top-left area</p>
              <p className="text-sm text-gray-500">Resize to fit nicely</p>
            </div>
          </div>
        </div>
        
        {/* Slicer Preview */}
        <div className="mt-4 bg-gray-100 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-2">Preview:</p>
          <div className="bg-white rounded-lg p-3 border border-gray-200 max-w-xs">
            <p className="font-semibold text-gray-700 mb-2 text-sm">Category</p>
            <div className="space-y-1">
              <label className="flex items-center space-x-2 text-sm">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span>Electronics</span>
              </label>
              <label className="flex items-center space-x-2 text-sm">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span>Furniture</span>
              </label>
              <label className="flex items-center space-x-2 text-sm">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span>Stationery</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Create Store Name Slicer */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-7 h-7 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm mr-2">2</span>
          Create Store Name Slicer
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-purple-50 rounded-lg p-3">
            <span className="text-purple-600 font-bold">1.</span>
            <span className="text-gray-700">Click empty area, add new Slicer</span>
          </div>
          <div className="flex items-start space-x-3 bg-purple-50 rounded-lg p-3">
            <span className="text-purple-600 font-bold">2.</span>
            <span className="text-gray-700">Drag <strong>"Store Name"</strong> to Field well</span>
          </div>
          <div className="flex items-start space-x-3 bg-purple-50 rounded-lg p-3">
            <span className="text-purple-600 font-bold">3.</span>
            <span className="text-gray-700">Position next to Category slicer</span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-purple-100 rounded-lg">
          <p className="text-sm text-purple-700">
            <strong>Stores shown:</strong> TechMart Central, ElectroZone, Office Supplies Pro, Paper & Pen, Modern Office
          </p>
        </div>
      </div>

      {/* Create Date Slicer */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm mr-2">3</span>
          Create Order Date Slicer
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-green-50 rounded-lg p-3">
            <span className="text-green-600 font-bold">1.</span>
            <span className="text-gray-700">Add another Slicer visual</span>
          </div>
          <div className="flex items-start space-x-3 bg-green-50 rounded-lg p-3">
            <span className="text-green-600 font-bold">2.</span>
            <span className="text-gray-700">Drag <strong>"Order Date"</strong> to Field well</span>
          </div>
          <div className="flex items-start space-x-3 bg-green-50 rounded-lg p-3">
            <span className="text-green-600 font-bold">3.</span>
            <span className="text-gray-700">Click the dropdown arrow in slicer header</span>
          </div>
          <div className="flex items-start space-x-3 bg-green-50 rounded-lg p-3">
            <span className="text-green-600 font-bold">4.</span>
            <span className="text-gray-700">Select <strong>"Between"</strong> for date range selection</span>
          </div>
        </div>
        
        <div className="mt-4 bg-gray-100 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-2">Date Slicer Styles:</p>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-white rounded p-2 border">
              <p className="font-medium">List</p>
              <p className="text-gray-500">All dates listed</p>
            </div>
            <div className="bg-green-100 rounded p-2 border border-green-300">
              <p className="font-medium text-green-700">Between</p>
              <p className="text-green-600">Date range ✓</p>
            </div>
            <div className="bg-white rounded p-2 border">
              <p className="font-medium">Slider</p>
              <p className="text-gray-500">Drag to select</p>
            </div>
          </div>
        </div>
      </div>

      {/* Slicer Formatting */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-4">Format Your Slicers</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-2">Add Titles</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select slicer</li>
              <li>2. Format pane → Slicer header</li>
              <li>3. Turn Title ON</li>
              <li>4. Set font size and color</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-2">Style Options</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>• Dropdown vs List</li>
              <li>• Single vs Multi-select</li>
              <li>• Search box (for long lists)</li>
              <li>• Background color</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Current Layout */}
      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-sm text-gray-500 mb-3">Current Page Layout:</p>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex space-x-2 mb-4">
            <div className="flex-1 bg-blue-100 rounded p-2 text-center border-2 border-blue-300">
              <span className="text-xs font-medium text-blue-700">✓ Category</span>
            </div>
            <div className="flex-1 bg-purple-100 rounded p-2 text-center border-2 border-purple-300">
              <span className="text-xs font-medium text-purple-700">✓ Store Name</span>
            </div>
            <div className="flex-1 bg-green-100 rounded p-2 text-center border-2 border-green-300">
              <span className="text-xs font-medium text-green-700">✓ Order Date</span>
            </div>
          </div>
          <div className="h-20 bg-gray-100 rounded flex items-center justify-center border-2 border-dashed border-gray-300">
            <span className="text-sm text-gray-400">KPIs & Charts (Next Steps)</span>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Slicers Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Three slicers are now in place. Users can filter by Category, Store, and Date range. Next, we'll add KPI cards!
        </p>
      </div>
    </div>
  );
};

export default L4Step3Slicers;
