import React from 'react';
import { FileSpreadsheet, Info, CheckCircle2 } from 'lucide-react';


const Step3ExploreColumns: React.FC = () => {
  const columns = [
    { name: "Product_ID", description: "Unique identifier for each product", example: "P001, P002, P003" },
    { name: "Prod_Name", description: "Name of the product", example: "Wireless Mouse, USB Keyboard" },
    { name: "Category", description: "Product category classification", example: "Electronics, Furniture, Stationery" },
    { name: "Store_ID", description: "Unique identifier for each store", example: "S001, S002, S003" },
    { name: "Store_Name", description: "Name of the retail store", example: "TechMart Central, ElectroZone" },
    { name: "Sales_Amt", description: "Total sales amount for the transaction", example: "2499.50, 15990.00" },
    { name: "Qty", description: "Number of units sold", example: "50, 25, 10" },
    { name: "Unit_Price", description: "Price per unit of the product", example: "49.99, 75.00" },
    { name: "Order_Date", description: "Date when the order was placed", example: "2024-01-15, 2024-01-16" },
    { name: "Region", description: "Geographic region/location of the store", example: "North, South, East, West" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-xl">
          <FileSpreadsheet className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Explore Columns</h2>
          <p className="text-gray-500">Review and understand all available columns in the dataset</p>
        </div>
      </div>

      {/* Column Overview */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Info className="h-5 w-5 mr-2 text-purple-600" />
            Dataset Column Reference
          </h3>
          <p className="text-sm text-gray-500 mt-1">Total Columns: {columns.length}</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Column Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Example Values</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {columns.map((col, index) => (
                <tr key={col.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4">
                    <code className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm font-mono">
                      {col.name}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{col.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-mono">{col.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exploration Steps */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-800 mb-4">In Power Query Editor:</h3>
          <ol className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">1</span>
              <span className="text-gray-700">Review the column headers in the data preview</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">2</span>
              <span className="text-gray-700">Click on each column to see its data type icon</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">3</span>
              <span className="text-gray-700">Check "Column Quality" in View tab</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">4</span>
              <span className="text-gray-700">Enable "Column Distribution" for value analysis</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">5</span>
              <span className="text-gray-700">Turn on "Column Profile" for statistics</span>
            </li>
          </ol>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
          <h3 className="font-semibold text-gray-800 mb-4">Column Categories:</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-700"><strong>Identifiers:</strong> Product_ID, Store_ID</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700"><strong>Descriptive:</strong> Prod_Name, Store_Name, Category</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <span className="text-sm text-gray-700"><strong>Measures:</strong> Sales_Amt, Qty, Unit_Price</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-700"><strong>Date:</strong> Order_Date</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-700"><strong>Geographic:</strong> Region</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-purple-600" />
          <span className="font-semibold text-purple-800">Pro Tip</span>
        </div>
        <p className="text-purple-700 text-sm mt-2">
          Enable all three column views (Quality, Distribution, Profile) in the View tab for comprehensive data analysis. Profile based on the entire dataset for accurate statistics.
        </p>
      </div>
    </div>
  );
};

export default Step3ExploreColumns;
