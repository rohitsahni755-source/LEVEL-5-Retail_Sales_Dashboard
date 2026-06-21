import { Type, CheckCircle2, ArrowRight, Scissors } from 'lucide-react';

const L2Step4StandardizeText: React.FC = () => {
  const textIssues = [
    { row: 9, column: "Region", current: "north", correct: "North", issue: "Lowercase" },
    { row: 17, column: "Region", current: "EAST", correct: "East", issue: "All uppercase" },
    { row: 17, column: "Store_Name", current: "office supplies pro", correct: "Office Supplies Pro", issue: "Lowercase" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-xl">
          <Type className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Standardize Text Values</h2>
          <p className="text-gray-500">Fix inconsistent naming and apply proper capitalization</p>
        </div>
      </div>

      {/* Issues Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-purple-50 px-6 py-4 border-b border-purple-100">
          <h3 className="text-lg font-semibold text-gray-800">Inconsistent Text Values</h3>
          <p className="text-sm text-gray-500">3 text inconsistencies need to be corrected</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Row</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Column</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Current</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase"></th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Correct</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Issue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {textIssues.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-700">{item.row}</td>
                  <td className="px-6 py-4">
                    <code className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">{item.column}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-mono">{item.current}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <ArrowRight className="h-4 w-4 text-gray-400 mx-auto" />
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-mono">{item.correct}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs">{item.issue}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Method 1: Capitalize Each Word */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Method 1: Capitalize Each Word (Title Case)</h3>
        <p className="text-gray-600 mb-4">Best for Region and Store Name columns</p>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select the Region column</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Go to Transform tab → Format</p>
              <p className="text-sm text-gray-500">Look in the "Text Column" group</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Select "Capitalize Each Word"</p>
              <p className="text-sm text-green-600">This converts to Title Case</p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 bg-white rounded-lg p-3">
          <p className="text-sm text-gray-500 mb-1">Result:</p>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">north → <span className="text-green-600 font-medium">North</span></span>
            <span className="text-gray-400">EAST → <span className="text-green-600 font-medium">East</span></span>
          </div>
        </div>
      </div>

      {/* Method 2: Replace Values */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Method 2: Replace Specific Values</h3>
        <p className="text-gray-600 mb-4">Use when you need precise control over replacements</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">1.</span>
            <span className="text-gray-700">Select the column</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">2.</span>
            <span className="text-gray-700">Transform → Replace Values (or right-click)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">3.</span>
            <div className="text-gray-700">
              <p>Enter the values:</p>
              <p className="text-sm mt-1"><strong>Value To Find:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">office supplies pro</code></p>
              <p className="text-sm"><strong>Replace With:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">Office Supplies Pro</code></p>
            </div>
          </div>
        </div>
      </div>

      {/* Trim Whitespace */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Scissors className="h-5 w-5 mr-2 text-amber-600" />
          Trim Leading/Trailing Spaces
        </h3>
        <p className="text-gray-600 mb-4">Remove extra spaces from all text columns</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">1.</span>
            <span className="text-gray-700">Select all text columns (Ctrl+Click)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">2.</span>
            <span className="text-gray-700">Go to <strong>Transform</strong> → <strong>Format</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">3.</span>
            <span className="text-gray-700">Select <strong>Trim</strong></span>
          </div>
        </div>
        
        <div className="mt-4 bg-white rounded-lg p-3">
          <p className="text-xs text-gray-500">This removes spaces at the beginning and end of text values</p>
        </div>
      </div>

      {/* Clean Option */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Additional: Clean Non-Printable Characters</h3>
        <p className="text-gray-600 mb-3">Remove hidden characters that might cause issues:</p>
        <ol className="text-sm text-gray-700 space-y-2">
          <li>1. Select text columns</li>
          <li>2. Transform → Format → <strong>Clean</strong></li>
          <li>3. This removes non-printable characters</li>
        </ol>
      </div>

      {/* Apply to Both Columns */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Remember</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          Apply "Capitalize Each Word" to both <strong>Region</strong> and <strong>Store_Name</strong> columns to ensure consistent formatting across your dataset.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Expected Result</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          After standardization, all Region values should be "North", "South", "East", or "West" (Title Case), and all Store Names should follow consistent capitalization.
        </p>
      </div>
    </div>
  );
};

export default L2Step4StandardizeText;
