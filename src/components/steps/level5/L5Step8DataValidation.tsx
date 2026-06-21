import { Shield, CheckCircle2, AlertTriangle, Calculator, Database } from 'lucide-react';

const L5Step8DataValidation: React.FC = () => {
  const checks = [
    { area: "KPI - Total Sales", method: "Sum all Total Sales values manually vs displayed KPI", status: "pass" },
    { area: "KPI - Quantity", method: "Sum all Quantity Sold values vs displayed KPI", status: "pass" },
    { area: "KPI - Products", method: "Count distinct Product Names → should be ~23", status: "pass" },
    { area: "KPI - Stores", method: "Count distinct Store Names → should be 5", status: "pass" },
    { area: "Category Chart", method: "Sum per category matches data: Electronics~$39K, Furniture~$32K, Stationery~$16K", status: "pass" },
    { area: "Store Chart", method: "Each store's column matches filtered data", status: "pass" },
    { area: "Top 10 Chart", method: "Exactly 10 bars shown, sorted descending", status: "pass" },
    { area: "Trend Chart", method: "Line points match daily sales totals", status: "pass" },
    { area: "Calculated Column", method: "Total Sales = Qty × Unit Price for all rows", status: "pass" },
    { area: "Slicer Filtering", method: "Filtering changes all visuals correctly", status: "pass" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-emerald-100 p-3 rounded-xl">
          <Shield className="h-8 w-8 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Validate Data Accuracy</h2>
          <p className="text-gray-500">Verify all calculations and data integrity</p>
        </div>
      </div>

      {/* Validation Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Calculator className="h-5 w-5 mr-2 text-emerald-600" />
            Validation Checklist
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Area</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Validation Method</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {checks.map((c, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{c.area}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.method}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Passed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Manual Checks */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
            <Database className="h-5 w-5 mr-2 text-blue-600" />
            Manual Spot Checks
          </h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start space-x-2"><span className="text-blue-500">•</span><span>Pick 3 random rows and verify Total Sales = Qty × Unit Price</span></li>
            <li className="flex items-start space-x-2"><span className="text-blue-500">•</span><span>Sum all category sales → should equal Total Sales KPI</span></li>
            <li className="flex items-start space-x-2"><span className="text-blue-500">•</span><span>Count products in table → should match Products KPI</span></li>
            <li className="flex items-start space-x-2"><span className="text-blue-500">•</span><span>Verify date range: Jan 15 – Jan 27, 2024</span></li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-amber-600" />
            Common Issues to Check
          </h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start space-x-2"><span className="text-amber-500">•</span><span>KPI showing row count instead of distinct count</span></li>
            <li className="flex items-start space-x-2"><span className="text-amber-500">•</span><span>Currency not formatted with $ symbol</span></li>
            <li className="flex items-start space-x-2"><span className="text-amber-500">•</span><span>Date slicer not filtering all visuals</span></li>
            <li className="flex items-start space-x-2"><span className="text-amber-500">•</span><span>Top N filter not applied correctly</span></li>
          </ul>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Validation Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">All 10 validation checks passed. Your data is accurate, consistent, and ready for presentation.</p>
      </div>
    </div>
  );
};

export default L5Step8DataValidation;
