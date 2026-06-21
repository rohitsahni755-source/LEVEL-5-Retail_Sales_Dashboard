import { Calculator, CheckCircle2, Code, ArrowRight, AlertTriangle } from 'lucide-react';

const L2Step7CalculatedColumn: React.FC = () => {
  const sampleCalculations = [
    { qty: 50, unitPrice: 49.99, calculated: 2499.50, existing: 2499.50, match: true },
    { qty: 25, unitPrice: 75.00, calculated: 1875.00, existing: 1875.00, match: true },
    { qty: 10, unitPrice: 1599.00, calculated: 15990.00, existing: 15990.00, match: true },
    { qty: 200, unitPrice: 12.00, calculated: 2400.00, existing: 2400.00, match: true },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <Calculator className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Create Calculated Column</h2>
          <p className="text-gray-500">Create Total Sales using DAX formula</p>
        </div>
      </div>

      {/* Formula Overview */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-2">DAX Formula</h3>
        <div className="bg-black/20 rounded-xl p-4 font-mono text-lg">
          Total Sales = [Quantity Sold] * [Unit Price]
        </div>
        <p className="text-indigo-100 mt-3 text-sm">
          This calculated column multiplies quantity by unit price to verify sales amounts
        </p>
      </div>

      {/* Two Methods */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Method 1: Power Query */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm mr-2">1</span>
            Method 1: Power Query (Custom Column)
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-blue-600 font-bold">1.</span>
              <span className="text-gray-700">In Power Query, go to <strong>Add Column</strong> tab</span>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-blue-600 font-bold">2.</span>
              <span className="text-gray-700">Click <strong>Custom Column</strong></span>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-blue-600 font-bold">3.</span>
              <div className="text-gray-700">
                <p>Enter formula:</p>
                <code className="bg-gray-100 px-2 py-1 rounded text-sm block mt-1">
                  [Qty] * [Unit_Price]
                </code>
              </div>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-blue-600 font-bold">4.</span>
              <span className="text-gray-700">Name it <strong>"Total Sales"</strong></span>
            </div>
          </div>
        </div>

        {/* Method 2: DAX */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-7 h-7 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm mr-2">2</span>
            Method 2: DAX (After Loading Data)
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-purple-600 font-bold">1.</span>
              <span className="text-gray-700">Close & Apply to load data</span>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-purple-600 font-bold">2.</span>
              <span className="text-gray-700">Go to <strong>Data view</strong> (table icon)</span>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-purple-600 font-bold">3.</span>
              <span className="text-gray-700">Click <strong>New Column</strong> in Table tools</span>
            </div>
            <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="text-purple-600 font-bold">4.</span>
              <div className="text-gray-700">
                <p>Enter DAX formula:</p>
                <code className="bg-gray-100 px-2 py-1 rounded text-sm block mt-1">
                  Total Sales = [Quantity Sold] * [Unit Price]
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step by Step DAX */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Code className="h-5 w-5 mr-2 text-indigo-600" />
          Creating DAX Calculated Column
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Apply changes and close Power Query</p>
              <p className="text-sm text-gray-500">Home → Close & Apply</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Switch to Data view</p>
              <p className="text-sm text-gray-500">Click the table icon on the left sidebar</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-xl">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Create new calculated column</p>
              <p className="text-sm text-gray-500">Table tools → New Column</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-indigo-50 rounded-xl border border-indigo-200">
            <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-indigo-400" />
            <div>
              <p className="font-medium text-indigo-800">Enter the DAX formula</p>
              <div className="bg-gray-900 rounded-lg p-3 mt-2 font-mono text-sm">
                <span className="text-amber-400">Total Sales</span> <span className="text-gray-400">=</span> <span className="text-blue-400">[Quantity Sold]</span> <span className="text-gray-400">*</span> <span className="text-blue-400">[Unit Price]</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Press Enter to apply</p>
              <p className="text-sm text-green-600">The new column appears with calculated values</p>
            </div>
          </div>
        </div>
      </div>

      {/* Validation Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-green-50 px-6 py-4 border-b border-green-100">
          <h3 className="text-lg font-semibold text-gray-800">Validate Calculations</h3>
          <p className="text-sm text-gray-500">Compare calculated values with existing Sales Amount</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Unit Price</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Calculated</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Existing</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Match</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sampleCalculations.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-gray-700">{item.qty}</td>
                  <td className="px-6 py-4 font-mono text-gray-700">${item.unitPrice.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded font-mono">
                      ${item.calculated.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded font-mono">
                      ${item.existing.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.match ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium">✓ Match</span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">✗ Mismatch</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Warning */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          <span className="font-semibold text-amber-800">Validation Note</span>
        </div>
        <p className="text-amber-700 text-sm mt-2">
          If calculated Total Sales doesn't match existing Sales Amount, investigate the discrepancy. It could indicate data entry errors in the original dataset.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Expected Result</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          A new "Total Sales" column should appear with calculated values. These should match or closely approximate the existing Sales Amount values in your dataset.
        </p>
      </div>
    </div>
  );
};

export default L2Step7CalculatedColumn;
