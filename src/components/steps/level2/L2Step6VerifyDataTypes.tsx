import { Search, CheckCircle2, Hash, Type, Calendar, DollarSign } from 'lucide-react';

const L2Step6VerifyDataTypes: React.FC = () => {
  const dataTypes = [
    { column: "Product ID", type: "Text", icon: "ABC", color: "blue", reason: "IDs should be text to preserve leading zeros" },
    { column: "Product Name", type: "Text", icon: "ABC", color: "blue", reason: "Descriptive text field" },
    { column: "Category", type: "Text", icon: "ABC", color: "blue", reason: "Category names are text" },
    { column: "Store ID", type: "Text", icon: "ABC", color: "blue", reason: "IDs should be text" },
    { column: "Store Name", type: "Text", icon: "ABC", color: "blue", reason: "Descriptive text field" },
    { column: "Sales Amount", type: "Decimal Number", icon: "1.2", color: "amber", reason: "Currency values with cents" },
    { column: "Quantity Sold", type: "Whole Number", icon: "123", color: "purple", reason: "Count of items (no decimals)" },
    { column: "Unit Price", type: "Decimal Number", icon: "1.2", color: "amber", reason: "Currency values with cents" },
    { column: "Order Date", type: "Date", icon: "📅", color: "green", reason: "Date values for time analysis" },
    { column: "Region", type: "Text", icon: "ABC", color: "blue", reason: "Geographic text field" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-teal-100 p-3 rounded-xl">
          <Search className="h-8 w-8 text-teal-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Verify Data Types</h2>
          <p className="text-gray-500">Ensure all columns have the correct data types assigned</p>
        </div>
      </div>

      {/* Data Types Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-teal-50 px-6 py-4 border-b border-teal-100">
          <h3 className="text-lg font-semibold text-gray-800">Required Data Types</h3>
          <p className="text-sm text-gray-500">Verify each column matches the required type</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Column Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Required Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">PQ Icon</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dataTypes.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-800">{item.column}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium bg-${item.color}-100 text-${item.color}-700`}>
                      {item.type === "Text" && <Type className="h-4 w-4" />}
                      {item.type === "Decimal Number" && <DollarSign className="h-4 w-4" />}
                      {item.type === "Whole Number" && <Hash className="h-4 w-4" />}
                      {item.type === "Date" && <Calendar className="h-4 w-4" />}
                      <span>{item.type}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">{item.icon}</code>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Change Data Types */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">How to Change Data Types</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">Quick Method</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Click the data type icon (ABC, 123, etc.) next to column name</li>
              <li>2. Select the correct data type</li>
              <li>3. If prompted, choose "Replace current"</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">Transform Tab Method</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select the column</li>
              <li>2. Go to Transform tab</li>
              <li>3. Click "Data Type" dropdown</li>
              <li>4. Choose the required type</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Multiple Columns at Once */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Change Multiple Columns at Once</h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">For Text Columns:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Hold Ctrl and click: Product ID, Product Name, Category, Store ID, Store Name, Region</li>
              <li>2. Right-click → Change Type → Text</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-2">For Decimal Columns:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Hold Ctrl and click: Sales Amount, Unit Price</li>
              <li>2. Right-click → Change Type → Decimal Number</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Data Type Icons Reference */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Power Query Data Type Icons</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">ABC</div>
            <p className="text-sm text-gray-600">Text</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">123</div>
            <p className="text-sm text-gray-600">Whole Number</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-amber-600 mb-1">1.2</div>
            <p className="text-sm text-gray-600">Decimal Number</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">📅</div>
            <p className="text-sm text-gray-600">Date</p>
          </div>
        </div>
      </div>

      {/* Verification Checklist */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Verification Checklist</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {dataTypes.map((item, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <div className="w-5 h-5 border-2 border-teal-400 rounded flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-teal-500" />
              </div>
              <span className="text-sm text-gray-700">{item.column} → {item.type}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Expected Result</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          After verification, each column should display the correct icon next to its name. No type conversion errors should appear when applying transformations.
        </p>
      </div>
    </div>
  );
};

export default L2Step6VerifyDataTypes;
