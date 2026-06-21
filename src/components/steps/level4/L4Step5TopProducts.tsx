import { BarChart3, CheckCircle2, ArrowRight, Award, Filter } from 'lucide-react';

const L4Step5TopProducts: React.FC = () => {
  const topProducts = [
    { name: "Standing Desk", sales: 27500, percentage: 100 },
    { name: "LED Monitor 24\"", sales: 15990, percentage: 58 },
    { name: "Office Chair", sales: 8750, percentage: 32 },
    { name: "Filing Cabinet", sales: 6000, percentage: 22 },
    { name: "Ergonomic Keyboard", sales: 5250, percentage: 19 },
    { name: "Wireless Headphones", sales: 4500, percentage: 16 },
    { name: "Whiteboard", sales: 4500, percentage: 16 },
    { name: "Webcam HD", sales: 3960, percentage: 14 },
    { name: "Laptop Stand", sales: 3000, percentage: 11 },
    { name: "Wireless Mouse", sales: 2499, percentage: 9 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-xl">
          <BarChart3 className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Create Top Products Chart</h2>
          <p className="text-gray-500">Show the top 10 best-selling products</p>
        </div>
      </div>

      {/* Chart Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Award className="h-5 w-5 mr-2 text-purple-600" />
          Expected Result: Top 10 Products by Sales
        </h3>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="space-y-2">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="w-4 text-xs text-gray-400 text-right">{index + 1}</span>
                <span className="w-32 text-xs text-gray-600 truncate">{product.name}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-5">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-5 rounded-full flex items-center justify-end pr-2"
                    style={{ width: `${product.percentage}%` }}
                  >
                    {product.percentage > 15 && (
                      <span className="text-white text-xs font-medium">${(product.sales/1000).toFixed(1)}K</span>
                    )}
                  </div>
                </div>
                {product.percentage <= 15 && (
                  <span className="text-xs text-gray-500">${(product.sales/1000).toFixed(1)}K</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create the Chart */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the Bar Chart</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click "Stacked Bar Chart" in Visualizations</p>
              <p className="text-sm text-gray-500">Horizontal bars work best for product names</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Product Name" to Y-axis</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Total Sales" to X-axis</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Sort descending by Total Sales</p>
              <p className="text-sm text-gray-500">Click ... → Sort axis → Total Sales → Sort descending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Top N Filter */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Filter className="h-5 w-5 mr-2 text-amber-600" />
          Apply Top 10 Filter
        </h3>
        <p className="text-gray-600 mb-4">Show only the top 10 products by sales:</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">1.</span>
            <span className="text-gray-700">Select the bar chart</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">2.</span>
            <span className="text-gray-700">In Filters pane, find <strong>"Product Name"</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">3.</span>
            <span className="text-gray-700">Change Filter type to <strong>"Top N"</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">4.</span>
            <div className="text-gray-700">
              <p>Configure the filter:</p>
              <div className="mt-2 space-y-1 text-sm">
                <p>• Show items: <strong>Top</strong></p>
                <p>• Value: <strong>10</strong></p>
                <p>• By value: Drag <strong>Total Sales</strong> here</p>
              </div>
            </div>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">5.</span>
            <span className="text-gray-700">Click <strong>Apply filter</strong></span>
          </div>
        </div>
        
        <div className="mt-4 bg-amber-100 rounded-lg p-3">
          <p className="text-sm text-amber-800">
            <strong>Result:</strong> Only the top 10 products by Total Sales will be displayed in the chart.
          </p>
        </div>
      </div>

      {/* Alternative: Visual Level Filter */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Filter Pane Location</h3>
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Filters on this visual</p>
                <div className="bg-amber-50 rounded p-2 border border-amber-200">
                  <p className="text-sm font-medium text-amber-700">Product Name</p>
                  <p className="text-xs text-amber-600">Top 10 by Total Sales</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="bg-white rounded-lg p-3 border border-gray-200 opacity-50">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Filters on this page</p>
                <p className="text-xs text-gray-400">Add data fields here</p>
              </div>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">
          Use "Filters on this visual" to apply the Top N filter only to this specific chart.
        </p>
      </div>

      {/* Format the Chart */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4">Format the Chart</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Title</h4>
            <p className="text-sm text-gray-600">"Top 10 Products by Sales"</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Data Labels</h4>
            <p className="text-sm text-gray-600">Enable, position: Outside end</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Bar Color</h4>
            <p className="text-sm text-gray-600">Use purple gradient theme</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Position</h4>
            <p className="text-sm text-gray-600">Bottom left of page</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Top Products Chart Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your chart now shows the top 10 best-selling products. It will update when users apply slicer filters!
        </p>
      </div>
    </div>
  );
};

export default L4Step5TopProducts;
