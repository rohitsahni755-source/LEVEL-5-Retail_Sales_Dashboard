import React from 'react';
import { Type, ArrowRight, CheckCircle2 } from 'lucide-react';
import { columnMappings } from '../../data/sampleDataset';

const Step5RenameColumns: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <Type className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Rename Columns</h2>
          <p className="text-gray-500">Convert technical column names to user-friendly names</p>
        </div>
      </div>

      {/* Column Mapping Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100">
          <h3 className="text-lg font-semibold text-gray-800">Column Renaming Reference</h3>
          <p className="text-sm text-gray-500 mt-1">Standardize column names for better readability</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Original Name</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase"></th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">New Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Data Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {columnMappings.map((mapping, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <code className="bg-red-50 text-red-600 px-3 py-1 rounded-lg text-sm font-mono border border-red-200">
                      {mapping.original}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <ArrowRight className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="px-6 py-4">
                    <code className="bg-green-50 text-green-600 px-3 py-1 rounded-lg text-sm font-mono border border-green-200">
                      {mapping.renamed}
                    </code>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      mapping.dataType === 'Text' ? 'bg-blue-100 text-blue-700' :
                      mapping.dataType === 'Decimal Number' ? 'bg-amber-100 text-amber-700' :
                      mapping.dataType === 'Whole Number' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {mapping.dataType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Rename */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h3 className="font-semibold text-gray-800 mb-4">How to Rename Columns in Power Query:</h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-2">Method 1: Double-Click</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Double-click on the column header</li>
              <li>2. Type the new name</li>
              <li>3. Press Enter to confirm</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-2">Method 2: Right-Click Menu</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Right-click on the column header</li>
              <li>2. Select "Rename" from the context menu</li>
              <li>3. Type the new name and press Enter</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-2">Method 3: Transform Tab</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select the column you want to rename</li>
              <li>2. Go to Transform tab → Rename</li>
              <li>3. Enter the new name in the formula bar</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Naming Best Practices */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-50 rounded-xl p-5 border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3 flex items-center">
            <CheckCircle2 className="h-5 w-5 mr-2" />
            Best Practices
          </h4>
          <ul className="text-sm text-green-700 space-y-2">
            <li>✓ Use spaces for readability (Sales Amount)</li>
            <li>✓ Use Title Case consistently</li>
            <li>✓ Be descriptive but concise</li>
            <li>✓ Avoid special characters</li>
            <li>✓ Keep names under 50 characters</li>
          </ul>
        </div>
        
        <div className="bg-red-50 rounded-xl p-5 border border-red-200">
          <h4 className="font-semibold text-red-800 mb-3 flex items-center">
            <Type className="h-5 w-5 mr-2" />
            Avoid These
          </h4>
          <ul className="text-sm text-red-700 space-y-2">
            <li>✗ Underscores (Sales_Amount)</li>
            <li>✗ Abbreviations (SalesAmt)</li>
            <li>✗ ALL CAPS (SALES AMOUNT)</li>
            <li>✗ Numbers at the start (1Sales)</li>
            <li>✗ Very long names</li>
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Applied Steps</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          Each rename creates a step in the "Applied Steps" pane on the right. You can click any step to see the data at that point, or delete steps to undo changes.
        </p>
      </div>
    </div>
  );
};

export default Step5RenameColumns;
