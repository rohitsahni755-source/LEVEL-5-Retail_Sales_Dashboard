import React from 'react';
import { Search, Hash, Calendar, Type, DollarSign, CheckCircle2 } from 'lucide-react';
import { columnMappings } from '../../data/sampleDataset';

const Step6DataTypes: React.FC = () => {
  const dataTypeIcons: Record<string, React.ReactNode> = {
    'Text': <Type className="h-4 w-4" />,
    'Decimal Number': <DollarSign className="h-4 w-4" />,
    'Whole Number': <Hash className="h-4 w-4" />,
    'Date': <Calendar className="h-4 w-4" />,
  };

  const dataTypeInfo = [
    {
      type: "Text",
      icon: <Type className="h-6 w-6" />,
      description: "For names, IDs, categories, and any non-numeric data",
      columns: ["Product ID", "Product Name", "Category", "Store ID", "Store Name", "Region"],
      color: "blue"
    },
    {
      type: "Decimal Number",
      icon: <DollarSign className="h-6 w-6" />,
      description: "For currency values and measurements with decimals",
      columns: ["Sales Amount", "Unit Price"],
      color: "amber"
    },
    {
      type: "Whole Number",
      icon: <Hash className="h-6 w-6" />,
      description: "For counts and quantities without decimals",
      columns: ["Quantity Sold"],
      color: "purple"
    },
    {
      type: "Date",
      icon: <Calendar className="h-6 w-6" />,
      description: "For date and time values for time-based analysis",
      columns: ["Order Date"],
      color: "green"
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-teal-100 p-3 rounded-xl">
          <Search className="h-8 w-8 text-teal-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Assign Data Types</h2>
          <p className="text-gray-500">Verify and set correct data types for all columns</p>
        </div>
      </div>

      {/* Data Type Overview */}
      <div className="grid md:grid-cols-2 gap-4">
        {dataTypeInfo.map((info) => (
          <div key={info.type} className={`bg-gradient-to-br from-${info.color}-50 to-${info.color}-100 rounded-xl p-5 border border-${info.color}-200`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className={`p-2 bg-${info.color}-200 rounded-lg text-${info.color}-700`}>
                {info.icon}
              </div>
              <h4 className="font-semibold text-gray-800">{info.type}</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">{info.description}</p>
            <div className="flex flex-wrap gap-2">
              {info.columns.map((col) => (
                <span key={col} className="bg-white/60 px-2 py-1 rounded text-xs font-medium text-gray-700">
                  {col}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Complete Column Reference */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-teal-50 px-6 py-4 border-b border-teal-100">
          <h3 className="text-lg font-semibold text-gray-800">Column Data Type Reference</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Column Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Required Data Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Power BI Icon</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {columnMappings.map((mapping) => (
                <tr key={mapping.renamed} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-800">{mapping.renamed}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${
                      mapping.dataType === 'Text' ? 'bg-blue-100 text-blue-700' :
                      mapping.dataType === 'Decimal Number' ? 'bg-amber-100 text-amber-700' :
                      mapping.dataType === 'Whole Number' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {dataTypeIcons[mapping.dataType]}
                      <span>{mapping.dataType}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {mapping.dataType === 'Text' && 'ABC'}
                    {mapping.dataType === 'Decimal Number' && '1.2'}
                    {mapping.dataType === 'Whole Number' && '123'}
                    {mapping.dataType === 'Date' && '📅'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {mapping.dataType === 'Decimal Number' && 'Currency values with cents'}
                    {mapping.dataType === 'Whole Number' && 'No decimal places needed'}
                    {mapping.dataType === 'Date' && 'Format: YYYY-MM-DD'}
                    {mapping.dataType === 'Text' && mapping.renamed.includes('ID') && 'Keep as text even if numeric'}
                    {mapping.dataType === 'Text' && !mapping.renamed.includes('ID') && 'Descriptive field'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Change Data Types */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100">
        <h3 className="font-semibold text-gray-800 mb-4">How to Change Data Types in Power Query:</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">Method 1: Column Icon</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Click the data type icon left of column name</li>
              <li>2. Select the appropriate data type</li>
              <li>3. Choose "Replace current" if prompted</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">Method 2: Transform Tab</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select the column(s)</li>
              <li>2. Go to Transform tab</li>
              <li>3. Click "Data Type" dropdown</li>
              <li>4. Choose the correct type</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">Method 3: Right-Click</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Right-click column header</li>
              <li>2. Hover over "Change Type"</li>
              <li>3. Select the data type</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-teal-700 mb-2">For Multiple Columns</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Ctrl+Click to select columns</li>
              <li>2. Right-click → Change Type</li>
              <li>3. All selected columns change at once</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-amber-600" />
          <span className="font-semibold text-amber-800">Important Note</span>
        </div>
        <p className="text-amber-700 text-sm mt-2">
          IDs (Product ID, Store ID) should remain as Text even if they contain numbers. This prevents unwanted calculations and preserves leading zeros.
        </p>
      </div>
    </div>
  );
};

export default Step6DataTypes;
