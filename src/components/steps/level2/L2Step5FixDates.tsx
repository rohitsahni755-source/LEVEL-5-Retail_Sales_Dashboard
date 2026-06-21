import { Calendar, CheckCircle2, ArrowRight, AlertTriangle, XCircle } from 'lucide-react';

const L2Step5FixDates: React.FC = () => {
  const dateIssues = [
    { row: 10, current: "01-20-2024", format: "MM-DD-YYYY", correct: "2024-01-20", action: "Reformat" },
    { row: 25, current: "Invalid", format: "Text", correct: "N/A", action: "Remove Row" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <Calendar className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Fix Date Formats</h2>
          <p className="text-gray-500">Correct invalid dates and ensure consistent formatting</p>
        </div>
      </div>

      {/* Date Issues */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-red-50 px-6 py-4 border-b border-red-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
            Invalid Date Formats Detected
          </h3>
          <p className="text-sm text-gray-500">2 date values need correction</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Row</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Current Value</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Format Issue</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Correct Value</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dateIssues.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-700">{item.row}</td>
                  <td className="px-6 py-4">
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-mono">{item.current}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs">{item.format}</span>
                  </td>
                  <td className="px-6 py-4">
                    {item.correct !== "N/A" ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-mono">{item.correct}</span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      item.action === "Remove Row" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {item.action}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fix Wrong Format Date */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Fix Date Format (Row 10)</h3>
        <p className="text-gray-600 mb-4">The date "01-20-2024" is in MM-DD-YYYY format instead of YYYY-MM-DD</p>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select the Order_Date column</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Use Replace Values</p>
              <div className="mt-2 text-sm">
                <p><strong>Find:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">01-20-2024</code></p>
                <p><strong>Replace:</strong> <code className="bg-gray-100 px-2 py-0.5 rounded">2024-01-20</code></p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Change column data type to Date</p>
              <p className="text-sm text-green-600">Click data type icon → Select Date</p>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Invalid Date Row */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <XCircle className="h-5 w-5 mr-2 text-red-600" />
          Remove Row with Invalid Date (Row 25)
        </h3>
        <p className="text-gray-600 mb-4">The value "Invalid" cannot be converted to a date. Remove this row.</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">1.</span>
            <span className="text-gray-700">Click the filter dropdown on <strong>Order_Date</strong> column</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">2.</span>
            <span className="text-gray-700">Select <strong>Text Filters</strong> → <strong>Does Not Equal</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-red-600 font-bold">3.</span>
            <span className="text-gray-700">Enter: <code className="bg-gray-100 px-2 py-0.5 rounded">Invalid</code></span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-white rounded-lg">
          <p className="text-sm text-gray-500"><strong>Alternative:</strong> After converting to Date type, filter out rows with "Error" values</p>
        </div>
      </div>

      {/* Set Date Type */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Set Proper Date Data Type</h3>
        <p className="text-gray-600 mb-4">After fixing date values, ensure the column is set to Date type:</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">1.</span>
            <span className="text-gray-700">Click the <strong>ABC</strong> icon in the Order_Date column header</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">2.</span>
            <span className="text-gray-700">Select <strong>Date</strong> from the dropdown</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">3.</span>
            <span className="text-gray-700">If prompted, choose <strong>Replace current</strong></span>
          </div>
        </div>
      </div>

      {/* Date Format Reference */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Date Format Reference</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h4 className="font-medium text-green-800 mb-2">✓ Correct Formats</h4>
            <ul className="text-sm text-green-700 space-y-1 font-mono">
              <li>2024-01-15 (ISO format)</li>
              <li>1/15/2024 (US format)</li>
              <li>15/01/2024 (EU format)</li>
              <li>January 15, 2024</li>
            </ul>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <h4 className="font-medium text-red-800 mb-2">✗ Invalid Values</h4>
            <ul className="text-sm text-red-700 space-y-1 font-mono">
              <li>"Invalid"</li>
              <li>"N/A"</li>
              <li>"TBD"</li>
              <li>Empty/Null</li>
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
          After fixing dates, your dataset should have <strong>23 rows</strong> remaining, with all Order_Date values in proper date format. The date column should show the 📅 icon indicating Date type.
        </p>
      </div>
    </div>
  );
};

export default L2Step5FixDates;
