import { Table, Filter, CheckCircle2, ListFilter } from 'lucide-react';

const L5Step5TableAndSlicers: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-100 p-3 rounded-xl">
          <Table className="h-8 w-8 text-amber-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Add Table & Slicers</h2>
          <p className="text-gray-500">Complete the dashboard with product details and filters</p>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Product Sales Table</h3>
        <p className="text-gray-600 text-xs uppercase tracking-wider mb-4">Product Insights</p>
        <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
          <table className="w-full text-sm">
            <thead style={{ backgroundColor: '#1F4E79' }} className="text-white">
              <tr>
                {["Product Name", "Category", "Quantity Sold", "Total Sales"].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Standing Desk", "Furniture", "11", "$27,500.00"],
                ["LED Monitor 24\"", "Electronics", "10", "$15,990.00"],
                ["Office Chair", "Furniture", "35", "$8,750.00"],
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-gray-700">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 space-y-2">
          {["Add Table visual → drag Product Name, Category, Quantity Sold, Total Sales to Columns",
            "Format: Header background #1F4E79, white text",
            "Set alternating row colors: White / #F5F7FA",
            "Position: Full width at bottom of page"].map((step, i) => (
            <div key={i} className="flex items-center space-x-2 bg-white rounded-lg p-2 text-sm">
              <span className="flex-shrink-0 w-5 h-5 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
              <span className="text-gray-700">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Slicers */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Filter className="h-5 w-5 mr-2 text-blue-600" />
          Add Slicers
        </h3>
        <div className="space-y-3">
          {[
            { name: "Category Slicer", field: "Category", style: "Dropdown", pos: "Top-left sidebar" },
            { name: "Store Name Slicer", field: "Store Name", style: "Dropdown", pos: "Below Category" },
            { name: "Order Date Slicer", field: "Order Date", style: "Between", pos: "Below Store" },
          ].map((slicer, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm flex items-center space-x-4">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: '#1F4E79' }}>{i + 1}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{slicer.name}</p>
                <p className="text-xs text-gray-500">Field: {slicer.field} • Style: {slicer.style} • {slicer.pos}</p>
              </div>
              <ListFilter className="h-5 w-5 text-gray-400" />
            </div>
          ))}
        </div>

        <div className="mt-4 bg-white rounded-xl p-4 shadow-sm">
          <h4 className="font-medium text-gray-800 mb-2">Configure Interactions:</h4>
          <ol className="text-sm text-gray-600 space-y-1">
            <li>1. Format tab → Edit interactions</li>
            <li>2. Ensure all slicers filter ALL other visuals</li>
            <li>3. Verify KPI cards respond to selections</li>
            <li>4. Test: Select "Electronics" in Category → all visuals should update</li>
          </ol>
        </div>
      </div>

      {/* Final Layout */}
      <div className="bg-gray-100 rounded-xl p-4">
        <p className="text-xs text-gray-500 uppercase mb-3">Complete Dashboard Layout</p>
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-center mb-2 pb-2 border-b text-sm font-bold">📊 Retail Sales Performance Dashboard</div>
          <div className="flex space-x-1 mb-2">
            {[1,2,3,4].map(i => <div key={i} className="flex-1 h-8 rounded text-xs flex items-center justify-center text-white" style={{ backgroundColor: '#1F4E79' }}>KPI {i}</div>)}
          </div>
          <div className="flex space-x-1 mb-1">
            <div className="w-1/5 space-y-0.5">
              {[1,2,3].map(i => <div key={i} className="h-6 rounded text-xs flex items-center justify-center border" style={{ backgroundColor: '#D9EAF7' }}>Slicer {i}</div>)}
            </div>
            <div className="flex-1 grid grid-cols-2 gap-0.5">
              {[1,2,3,4].map(i => <div key={i} className="h-12 rounded text-xs flex items-center justify-center border" style={{ backgroundColor: '#D9EAF7' }}>Chart {i}</div>)}
            </div>
          </div>
          <div className="h-10 rounded text-xs flex items-center justify-center text-white" style={{ backgroundColor: '#F39C12' }}>Product Sales Table</div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Table & Slicers Added</span>
        </div>
        <p className="text-green-700 text-sm mt-2">All dashboard elements are now in place! Next, we'll apply the final professional theme.</p>
      </div>
    </div>
  );
};

export default L5Step5TableAndSlicers;
