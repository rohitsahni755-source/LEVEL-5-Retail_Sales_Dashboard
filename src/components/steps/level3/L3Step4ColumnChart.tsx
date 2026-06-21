import { BarChart2, CheckCircle2, ArrowRight, Store } from 'lucide-react';

const L3Step4ColumnChart: React.FC = () => {
  const storeData = [
    { store: "TechMart Central", sales: 18754.50, color: "bg-purple-500" },
    { store: "Modern Office", sales: 16250.00, color: "bg-purple-400" },
    { store: "ElectroZone", sales: 15500.00, color: "bg-purple-400" },
    { store: "Office Supplies Pro", sales: 12600.00, color: "bg-purple-300" },
    { store: "Paper & Pen", sales: 6800.00, color: "bg-purple-200" },
  ];

  const maxSales = Math.max(...storeData.map(s => s.sales));

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-xl">
          <BarChart2 className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Create Column Chart</h2>
          <p className="text-gray-500">Visualize Sales by Store Name</p>
        </div>
      </div>

      {/* Chart Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Expected Result: Sales by Store</h3>
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-end justify-around h-48 border-b border-l border-gray-300">
            {storeData.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-xs text-gray-500 mb-1">${(item.sales / 1000).toFixed(1)}K</span>
                <div 
                  className={`w-12 ${item.color} rounded-t-lg transition-all`}
                  style={{ height: `${(item.sales / maxSales) * 140}px` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-around mt-2">
            {storeData.map((item, index) => (
              <div key={index} className="w-12 text-center">
                <p className="text-xs text-gray-500 truncate" title={item.store}>
                  {item.store.split(' ')[0]}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-4">Clustered Column Chart - Vertical Bars</p>
        </div>
      </div>

      {/* Step by Step Instructions */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the Column Chart</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click an empty area on the canvas</p>
              <p className="text-sm text-gray-500">Deselect the bar chart you created</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select "Clustered Column Chart" icon</p>
              <p className="text-sm text-gray-500">Vertical bars icon in Visualizations pane</p>
              <div className="mt-2 inline-flex items-center px-3 py-1 bg-purple-100 rounded-lg">
                <BarChart2 className="h-4 w-4 text-purple-600 mr-2" />
                <span className="text-sm text-purple-700">Clustered Column Chart</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Store Name" to X-axis</p>
              <p className="text-sm text-gray-500">Each store will have its own column</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Total Sales" to Y-axis</p>
              <p className="text-sm text-gray-500">Column height represents sales value</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Position in top-right area</p>
              <p className="text-sm text-green-600">Next to your bar chart</p>
            </div>
          </div>
        </div>
      </div>

      {/* Difference from Bar Chart */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Store className="h-5 w-5 mr-2 text-blue-600" />
          Bar Chart vs Column Chart
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-4 bg-blue-500 rounded"></div>
              <span className="font-medium text-gray-700">Bar Chart (Horizontal)</span>
            </div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Better for long category names</li>
              <li>• Easy to read labels</li>
              <li>• Good for ranking data</li>
              <li>• Used: Sales by Category</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4 border border-purple-200">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-4 h-8 bg-purple-500 rounded"></div>
              <span className="font-medium text-gray-700">Column Chart (Vertical)</span>
            </div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Better for time-based data</li>
              <li>• Natural top-to-bottom reading</li>
              <li>• Good for comparing values</li>
              <li>• Used: Sales by Store</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Field Configuration */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Field Configuration</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="space-y-3">
            <div className="flex items-center">
              <span className="text-gray-400 w-20">X-axis:</span>
              <span className="text-purple-400">Store Name</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-400 w-20">Y-axis:</span>
              <span className="text-green-400">Total Sales</span>
              <span className="text-gray-500 ml-2">(Sum)</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-400 w-20">Legend:</span>
              <span className="text-gray-500">Not used</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Layout */}
      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-sm text-gray-500 mb-3">Current Dashboard Layout:</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-100 rounded-lg p-3 text-center border-2 border-blue-300">
            <span className="text-sm font-medium text-blue-700">✓ Bar Chart</span>
          </div>
          <div className="bg-purple-100 rounded-lg p-3 text-center border-2 border-purple-300">
            <span className="text-sm font-medium text-purple-700">✓ Column Chart</span>
          </div>
          <div className="col-span-2 bg-gray-200 rounded-lg p-3 text-center border-2 border-dashed border-gray-400">
            <span className="text-sm text-gray-500">Table (Next Step)</span>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Column Chart Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your column chart now shows sales performance by store. TechMart Central should show the highest column.
        </p>
      </div>
    </div>
  );
};

export default L3Step4ColumnChart;
