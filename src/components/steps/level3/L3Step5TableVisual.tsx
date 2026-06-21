import { Table, CheckCircle2, ArrowRight, GripVertical } from 'lucide-react';

const L3Step5TableVisual: React.FC = () => {
  const tableData = [
    { product: "Standing Desk", category: "Furniture", qty: 11, sales: 27500.00 },
    { product: "LED Monitor 24\"", category: "Electronics", qty: 10, sales: 15990.00 },
    { product: "Office Chair", category: "Furniture", qty: 35, sales: 8750.00 },
    { product: "Filing Cabinet", category: "Furniture", qty: 15, sales: 6000.00 },
    { product: "Ergonomic Keyboard", category: "Electronics", qty: 35, sales: 5250.00 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-100 p-3 rounded-xl">
          <Table className="h-8 w-8 text-amber-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Create Table Visual</h2>
          <p className="text-gray-500">Display detailed product sales information</p>
        </div>
      </div>

      {/* Table Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Expected Result: Product Sales Table</h3>
        <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
          <table className="w-full">
            <thead className="bg-amber-500 text-white">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Product Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Category</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Quantity Sold</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Total Sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tableData.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 text-sm text-gray-800">{item.product}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{item.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right">{item.qty}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-medium">
                    ${item.sales.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-gray-100 px-4 py-2 text-xs text-gray-500">
            Showing top 5 products by sales (scrollable in Power BI)
          </div>
        </div>
      </div>

      {/* Step by Step Instructions */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the Table Visual</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click an empty area below the charts</p>
              <p className="text-sm text-gray-500">Tables work well at the bottom of dashboards</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select "Table" icon from Visualizations</p>
              <p className="text-sm text-gray-500">Grid/table icon with rows and columns</p>
              <div className="mt-2 inline-flex items-center px-3 py-1 bg-amber-100 rounded-lg">
                <Table className="h-4 w-4 text-amber-600 mr-2" />
                <span className="text-sm text-amber-700">Table</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Add fields in this order:</p>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-gray-600">• Drag <strong>Product Name</strong> to Columns</p>
                <p className="text-sm text-gray-600">• Drag <strong>Category</strong> to Columns</p>
                <p className="text-sm text-gray-600">• Drag <strong>Quantity Sold</strong> to Columns</p>
                <p className="text-sm text-gray-600">• Drag <strong>Total Sales</strong> to Columns</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Resize to span full width</p>
              <p className="text-sm text-green-600">Drag corners to make it wider at the bottom</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reorder Columns */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <GripVertical className="h-5 w-5 mr-2 text-blue-600" />
          Reorder Table Columns
        </h3>
        <p className="text-gray-600 mb-4">If columns appear in wrong order, you can rearrange them:</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">1.</span>
            <span className="text-gray-700">In the <strong>Columns</strong> well (under Visualizations)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">2.</span>
            <span className="text-gray-700">Drag fields up/down to reorder</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">3.</span>
            <span className="text-gray-700">Order: Product Name → Category → Quantity Sold → Total Sales</span>
          </div>
        </div>
      </div>

      {/* Field Configuration */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Field Configuration</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="text-gray-400 mb-2">Columns (Values):</div>
          <div className="space-y-2 ml-4">
            <div className="flex items-center">
              <span className="text-amber-400">1.</span>
              <span className="text-blue-400 ml-2">Product Name</span>
            </div>
            <div className="flex items-center">
              <span className="text-amber-400">2.</span>
              <span className="text-purple-400 ml-2">Category</span>
            </div>
            <div className="flex items-center">
              <span className="text-amber-400">3.</span>
              <span className="text-green-400 ml-2">Quantity Sold</span>
              <span className="text-gray-500 ml-2">(Sum)</span>
            </div>
            <div className="flex items-center">
              <span className="text-amber-400">4.</span>
              <span className="text-green-400 ml-2">Total Sales</span>
              <span className="text-gray-500 ml-2">(Sum)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Table Visual */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-3">When to Use Table Visuals</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="text-sm text-gray-600">
            <p className="font-medium text-gray-700 mb-1">✓ Good For:</p>
            <ul className="space-y-1">
              <li>• Showing detailed data</li>
              <li>• Exact values matter</li>
              <li>• Multiple related fields</li>
              <li>• Export/drill-down needs</li>
            </ul>
          </div>
          <div className="text-sm text-gray-600">
            <p className="font-medium text-gray-700 mb-1">✗ Not Ideal For:</p>
            <ul className="space-y-1">
              <li>• Quick comparisons</li>
              <li>• Trend analysis</li>
              <li>• High-level summaries</li>
              <li>• Large datasets (use matrix)</li>
            </ul>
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
          <div className="col-span-2 bg-amber-100 rounded-lg p-3 text-center border-2 border-amber-300">
            <span className="text-sm font-medium text-amber-700">✓ Table Visual</span>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Table Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your table now shows product-level details. All three visuals are in place! Next, we'll format them professionally.
        </p>
      </div>
    </div>
  );
};

export default L3Step5TableVisual;
