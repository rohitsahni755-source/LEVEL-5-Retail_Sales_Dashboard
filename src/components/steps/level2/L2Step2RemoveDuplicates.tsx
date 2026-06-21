import { Copy, Trash2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

const L2Step2RemoveDuplicates: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-red-100 p-3 rounded-xl">
          <Copy className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Remove Duplicate Rows</h2>
          <p className="text-gray-500">Identify and remove duplicate records from the dataset</p>
        </div>
      </div>

      {/* Duplicate Found Alert */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-5">
        <div className="flex items-center space-x-2 mb-3">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <span className="font-semibold text-red-800">Duplicate Record Identified</span>
        </div>
        <div className="bg-white rounded-lg p-4 border border-red-100">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b">
              <tr>
                <th className="pb-2">Row</th>
                <th className="pb-2">Product ID</th>
                <th className="pb-2">Product Name</th>
                <th className="pb-2">Sales Amount</th>
                <th className="pb-2">Order Date</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b bg-green-50">
                <td className="py-2">1</td>
                <td>P001</td>
                <td>Wireless Mouse</td>
                <td>2499.50</td>
                <td>2024-01-15</td>
              </tr>
              <tr className="bg-red-50">
                <td className="py-2">15</td>
                <td>P001</td>
                <td>Wireless Mouse</td>
                <td>2499.50</td>
                <td>2024-01-15</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs text-red-600 mt-2">Row 15 is an exact duplicate of Row 1</p>
        </div>
      </div>

      {/* Method 1: Remove All Duplicates */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm mr-2">1</span>
          Method 1: Remove Duplicates (All Columns)
        </h3>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select all columns</p>
              <p className="text-sm text-gray-500">Press <kbd className="bg-gray-100 px-2 py-0.5 rounded">Ctrl + A</kbd> to select all</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Go to Home tab → Remove Rows</p>
              <p className="text-sm text-gray-500">Click the dropdown arrow next to "Remove Rows"</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Select "Remove Duplicates"</p>
              <p className="text-sm text-green-600">This removes exact duplicate rows across all columns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Method 2: Remove Duplicates by Key Column */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-7 h-7 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm mr-2">2</span>
          Method 2: Remove Duplicates by Key Column
        </h3>
        <p className="text-gray-600 mb-4">Use this when you want to keep unique values based on specific columns (e.g., Product ID + Order Date).</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">1.</span>
            <span className="text-gray-700">Select the key column(s) - e.g., Product_ID</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">2.</span>
            <span className="text-gray-700">Right-click → "Remove Duplicates"</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">3.</span>
            <span className="text-gray-700">Only duplicate values in selected column(s) are removed</span>
          </div>
        </div>
      </div>

      {/* Remove Empty Rows */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Trash2 className="h-5 w-5 mr-2 text-amber-600" />
          Also Remove Empty Rows
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">1.</span>
            <span className="text-gray-700">Go to <strong>Home</strong> tab</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">2.</span>
            <span className="text-gray-700">Click <strong>Remove Rows</strong> dropdown</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">3.</span>
            <span className="text-gray-700">Select <strong>Remove Blank Rows</strong></span>
          </div>
        </div>
      </div>

      {/* Applied Steps Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Applied Steps (After This Step)</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="space-y-2">
            <div className="text-gray-400">// Previous steps...</div>
            <div className="text-blue-400">Source</div>
            <div className="text-blue-400">Promoted Headers</div>
            <div className="text-blue-400">Changed Type</div>
            <div className="text-green-400 flex items-center">
              <span className="text-yellow-400 mr-2">→</span>
              Removed Duplicates
              <span className="text-gray-500 ml-2">← New step</span>
            </div>
            <div className="text-green-400 flex items-center">
              <span className="text-yellow-400 mr-2">→</span>
              Removed Blank Rows
              <span className="text-gray-500 ml-2">← New step</span>
            </div>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Expected Result</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          After removing duplicates, your dataset should have <strong>25 rows</strong> (down from 26). 
          The duplicate record (Row 15) has been removed.
        </p>
      </div>
    </div>
  );
};

export default L2Step2RemoveDuplicates;
