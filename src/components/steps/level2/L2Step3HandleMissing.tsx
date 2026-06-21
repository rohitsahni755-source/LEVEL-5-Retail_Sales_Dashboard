import { AlertCircle, CheckCircle2, ArrowRight, XCircle, RefreshCw } from 'lucide-react';

const L2Step3HandleMissing: React.FC = () => {
  const missingValues = [
    { row: 7, column: "Sales_Amt", value: "NULL", action: "Calculate from Qty × Unit_Price", result: "2400.00" },
    { row: 14, column: "Qty", value: "NULL", action: "Calculate from Sales_Amt ÷ Unit_Price", result: "30" },
    { row: 21, column: "Product_ID", value: "EMPTY", action: "Remove row (critical field)", result: "Row Removed" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-100 p-3 rounded-xl">
          <AlertCircle className="h-8 w-8 text-amber-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Handle Missing Values</h2>
          <p className="text-gray-500">Replace or remove null and empty values appropriately</p>
        </div>
      </div>

      {/* Missing Values Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-amber-50 px-6 py-4 border-b border-amber-100">
          <h3 className="text-lg font-semibold text-gray-800">Missing Values Identified</h3>
          <p className="text-sm text-gray-500">3 missing values require attention</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Row</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Column</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Current Value</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Recommended Action</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {missingValues.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-700">{item.row}</td>
                  <td className="px-6 py-4">
                    <code className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">{item.column}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">{item.value}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.action}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium">{item.result}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Method 1: Replace with Calculated Value */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <RefreshCw className="h-5 w-5 mr-2 text-blue-600" />
          Replace Null Sales Amount (Row 7)
        </h3>
        <p className="text-gray-600 mb-4">For Row 7, Qty = 200 and Unit_Price = 12.00, so Sales_Amt should be 2400.00</p>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select the Sales_Amt column</p>
              <p className="text-sm text-gray-500">Click on the column header</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Go to Transform → Replace Values</p>
              <p className="text-sm text-gray-500">Or right-click → Replace Values</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Enter replacement values:</p>
              <div className="mt-2 space-y-1">
                <p className="text-sm"><strong>Value To Find:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">null</code></p>
                <p className="text-sm"><strong>Replace With:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">2400</code></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Better Method: Conditional Column */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Better Method: Use Conditional Column</h3>
        <p className="text-gray-600 mb-4">Create a formula to automatically calculate missing values:</p>
        
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <p className="text-sm text-gray-500 mb-2">Go to: Add Column → Conditional Column</p>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300">
            <span className="text-purple-400">if</span> [Sales_Amt] = <span className="text-amber-400">null</span> <span className="text-purple-400">then</span><br/>
            &nbsp;&nbsp;[Qty] * [Unit_Price]<br/>
            <span className="text-purple-400">else</span><br/>
            &nbsp;&nbsp;[Sales_Amt]
          </div>
        </div>
        
        <p className="text-sm text-gray-500">Then delete the original column and rename the new one.</p>
      </div>

      {/* Remove Row with Empty Product ID */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <XCircle className="h-5 w-5 mr-2 text-red-600" />
          Remove Row with Empty Product ID
        </h3>
        <p className="text-gray-600 mb-4">Row 21 has an empty Product_ID which is a critical field. We should remove this row.</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">1.</span>
            <span className="text-gray-700">Select the <strong>Product_ID</strong> column</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">2.</span>
            <span className="text-gray-700">Click the filter dropdown arrow in column header</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">3.</span>
            <span className="text-gray-700">Uncheck <strong>(Blanks)</strong> or <strong>(Empty)</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">4.</span>
            <span className="text-gray-700">Click <strong>OK</strong> to filter out empty values</span>
          </div>
        </div>
      </div>

      {/* Handling Options Reference */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Missing Value Handling Options</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h4 className="font-medium text-green-800 mb-2">✓ Good Approaches</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Calculate from other columns</li>
              <li>• Replace with mean/median</li>
              <li>• Use previous/next value</li>
              <li>• Remove row if critical field</li>
            </ul>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <h4 className="font-medium text-red-800 mb-2">✗ Avoid</h4>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Replacing with 0 (distorts data)</li>
              <li>• Ignoring missing values</li>
              <li>• Random replacements</li>
              <li>• Deleting too many rows</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Expected Result</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          After handling missing values, your dataset should have <strong>24 rows</strong> (one row removed) with <strong>no null values</strong> in critical columns.
        </p>
      </div>
    </div>
  );
};

export default L2Step3HandleMissing;
