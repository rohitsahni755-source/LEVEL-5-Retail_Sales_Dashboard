import { BarChart3, CheckCircle2, ArrowRight, ArrowDownWideNarrow } from 'lucide-react';

const L3Step3BarChart: React.FC = () => {
  const categoryData = [
    { category: "Electronics", sales: 39254.50, percentage: 45 },
    { category: "Furniture", sales: 32100.00, percentage: 37 },
    { category: "Stationery", sales: 15550.00, percentage: 18 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <BarChart3 className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Create Bar Chart</h2>
          <p className="text-gray-500">Visualize Sales by Product Category</p>
        </div>
      </div>

      {/* Chart Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Expected Result: Sales by Category</h3>
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="space-y-4">
            {categoryData.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{item.category}</span>
                  <span className="text-gray-500">${item.sales.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-8">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-8 rounded-full flex items-center justify-end pr-3"
                    style={{ width: `${item.percentage}%` }}
                  >
                    <span className="text-white text-sm font-medium">{item.percentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-4">Horizontal Bar Chart - Sorted Descending</p>
        </div>
      </div>

      {/* Step by Step Instructions */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the Bar Chart</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click on the Visualizations pane</p>
              <p className="text-sm text-gray-500">Located on the right side of Power BI</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select "Stacked Bar Chart" icon</p>
              <p className="text-sm text-gray-500">Horizontal bars icon (not clustered)</p>
              <div className="mt-2 inline-flex items-center px-3 py-1 bg-blue-100 rounded-lg">
                <BarChart3 className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm text-blue-700">Stacked Bar Chart</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Category" to Y-axis</p>
              <p className="text-sm text-gray-500">From Fields pane → Y-axis well</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Total Sales" to X-axis</p>
              <p className="text-sm text-gray-500">The bars will now show sales values</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Resize and position the chart</p>
              <p className="text-sm text-green-600">Drag corners to resize, place in top-left area</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sort the Chart */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <ArrowDownWideNarrow className="h-5 w-5 mr-2 text-amber-600" />
          Sort by Sales (Descending)
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">1.</span>
            <span className="text-gray-700">Click on the chart to select it</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">2.</span>
            <span className="text-gray-700">Click the <strong>three dots (...)</strong> in the top-right corner of the visual</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">3.</span>
            <span className="text-gray-700">Select <strong>Sort axis</strong> → <strong>Total Sales</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">4.</span>
            <span className="text-gray-700">Click again and select <strong>Sort descending</strong></span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-white rounded-lg border border-amber-200">
          <p className="text-sm text-amber-700">
            <strong>Result:</strong> Electronics (highest sales) will appear at the top, followed by Furniture, then Stationery.
          </p>
        </div>
      </div>

      {/* Field Configuration */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Field Configuration</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="space-y-3">
            <div className="flex items-center">
              <span className="text-gray-400 w-20">Y-axis:</span>
              <span className="text-blue-400">Category</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-400 w-20">X-axis:</span>
              <span className="text-green-400">Total Sales</span>
              <span className="text-gray-500 ml-2">(Sum)</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-400 w-20">Legend:</span>
              <span className="text-gray-500">Not used</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-400 w-20">Sort:</span>
              <span className="text-amber-400">Total Sales (Descending)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Chart Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your bar chart should now display sales by category with Electronics at the top. We'll format it with titles and labels in a later step.
        </p>
      </div>
    </div>
  );
};

export default L3Step3BarChart;
