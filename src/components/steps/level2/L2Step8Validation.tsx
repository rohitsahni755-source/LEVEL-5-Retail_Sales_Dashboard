import { CheckCircle, CheckCircle2, XCircle, Shield } from 'lucide-react';

const L2Step8Validation: React.FC = () => {
  const validationChecks = [
    { check: "No duplicate records", status: "pass", detail: "All rows are unique" },
    { check: "No missing values in critical columns", status: "pass", detail: "Product ID, Sales Amount verified" },
    { check: "All data types correct", status: "pass", detail: "10 columns verified" },
    { check: "Text values standardized", status: "pass", detail: "Region, Store Name in Title Case" },
    { check: "Date formats consistent", status: "pass", detail: "All dates in YYYY-MM-DD format" },
    { check: "Calculated column accurate", status: "pass", detail: "Total Sales = Qty × Unit Price" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <Shield className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Final Data Validation</h2>
          <p className="text-gray-500">Perform comprehensive checks to ensure data quality</p>
        </div>
      </div>

      {/* Validation Summary */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Data Validation Complete</h3>
            <p className="text-green-100 mt-1">All checks passed successfully</p>
          </div>
          <div className="text-5xl font-bold">✓</div>
        </div>
      </div>

      {/* Validation Checklist */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-green-50 px-6 py-4 border-b border-green-100">
          <h3 className="text-lg font-semibold text-gray-800">Validation Checklist</h3>
        </div>
        
        <div className="p-6 space-y-3">
          {validationChecks.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                {item.status === "pass" ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500" />
                )}
                <div>
                  <p className="font-medium text-gray-800">{item.check}</p>
                  <p className="text-sm text-gray-500">{item.detail}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                item.status === "pass" 
                  ? "bg-green-100 text-green-700" 
                  : "bg-red-100 text-red-700"
              }`}>
                {item.status === "pass" ? "Passed" : "Failed"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* How to Verify */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-800 mb-4">Check for Duplicates</h3>
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. In Power Query, select all columns (Ctrl+A)</li>
            <li>2. Go to Home → Keep Rows → Keep Duplicates</li>
            <li>3. If table is empty, no duplicates exist ✓</li>
            <li>4. Undo (Ctrl+Z) to restore all rows</li>
          </ol>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
          <h3 className="font-semibold text-gray-800 mb-4">Check for Missing Values</h3>
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. Enable Column Quality in View tab</li>
            <li>2. Check all columns show 100% Valid</li>
            <li>3. No "Empty" or "Error" percentages</li>
            <li>4. All critical fields have values ✓</li>
          </ol>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
          <h3 className="font-semibold text-gray-800 mb-4">Verify Data Types</h3>
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. Check column icons in Power Query</li>
            <li>2. Text columns show "ABC"</li>
            <li>3. Number columns show "123" or "1.2"</li>
            <li>4. Date column shows calendar icon ✓</li>
          </ol>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
          <h3 className="font-semibold text-gray-800 mb-4">Validate Calculations</h3>
          <ol className="text-sm text-gray-600 space-y-2">
            <li>1. Compare Total Sales with Sales Amount</li>
            <li>2. Spot-check several rows manually</li>
            <li>3. Create a variance column if needed</li>
            <li>4. Investigate any discrepancies ✓</li>
          </ol>
        </div>
      </div>

      {/* Data Statistics */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Final Dataset Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">23</p>
            <p className="text-sm text-gray-600 mt-1">Total Rows</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-purple-600">11</p>
            <p className="text-sm text-gray-600 mt-1">Columns</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-green-600">0</p>
            <p className="text-sm text-gray-600 mt-1">Null Values</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">0</p>
            <p className="text-sm text-gray-600 mt-1">Duplicates</p>
          </div>
        </div>
      </div>

      {/* Before vs After Comparison */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Before vs After Cleaning</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-4 border border-red-200">
            <h4 className="font-medium text-red-700 mb-3 flex items-center">
              <XCircle className="h-5 w-5 mr-2" />
              Before (Level 1)
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 26 rows total</li>
              <li>• 1 duplicate record</li>
              <li>• 3 missing values</li>
              <li>• 3 inconsistent text values</li>
              <li>• 2 invalid dates</li>
              <li>• 10 columns</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4 border border-green-200">
            <h4 className="font-medium text-green-700 mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              After (Level 2)
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 23 rows (clean)</li>
              <li>• 0 duplicate records</li>
              <li>• 0 missing values</li>
              <li>• All text standardized</li>
              <li>• All dates valid</li>
              <li>• 11 columns (+Total Sales)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Validation Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dataset is now clean, validated, and ready for analysis. Proceed to apply changes and document your work.
        </p>
      </div>
    </div>
  );
};

export default L2Step8Validation;
