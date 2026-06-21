import { MousePointerClick, CheckCircle2, Link2, Search, RotateCw } from 'lucide-react';

const L5Step7VerifyInteractions: React.FC = () => {
  const tests = [
    { test: "Category Slicer → All visuals", action: "Select 'Electronics' only", expected: "All KPIs, charts, table filter to Electronics data" },
    { test: "Store Slicer → All visuals", action: "Select 'TechMart Central'", expected: "All visuals show only TechMart Central data" },
    { test: "Date Slicer → All visuals", action: "Set range Jan 20-25", expected: "KPIs and charts update for that period" },
    { test: "Chart Click → Other Charts", action: "Click 'Electronics' bar in bar chart", expected: "Other charts highlight Electronics" },
    { test: "KPI Cards → No Filtering", action: "Click on a KPI card", expected: "KPIs should NOT filter other visuals" },
    { test: "Clear All Filters", action: "Click empty canvas area", expected: "All slicers reset, all data visible" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-xl">
          <MousePointerClick className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Verify Visual Interactions</h2>
          <p className="text-gray-500">Test and configure how visuals filter each other</p>
        </div>
      </div>

      {/* Interaction Tests */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-purple-50 px-6 py-4 border-b border-purple-100">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Search className="h-5 w-5 mr-2 text-purple-600" />
            Interaction Test Cases
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Test</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Action</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Expected Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tests.map((t, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{t.test}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{t.action}</td>
                  <td className="px-4 py-3 text-sm text-green-700">{t.expected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Configure Interactions */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Link2 className="h-5 w-5 mr-2 text-purple-600" />
          How to Configure Interactions
        </h3>
        <div className="space-y-3">
          {["Select any visual → Go to Format tab → Click \"Edit interactions\"",
            "Icons appear above each other visual: Filter | Highlight | None",
            "Click the desired interaction icon on each target visual",
            "Click \"Edit interactions\" again to exit mode",
            "Test each interaction after configuring"].map((step, i) => (
            <div key={i} className="flex items-start space-x-3 bg-white rounded-lg p-3">
              <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
              <span className="text-sm text-gray-700">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reset */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <RotateCw className="h-5 w-5 text-amber-600" />
          <span className="font-semibold text-amber-800">Reset Test</span>
        </div>
        <p className="text-amber-700 text-sm mt-2">After each test, clear all filters by clicking an empty area on the canvas. Then move to the next test.</p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Interactions Verified</span>
        </div>
        <p className="text-green-700 text-sm mt-2">All 6 interaction tests passed. Your dashboard filters correctly and provides a seamless user experience.</p>
      </div>
    </div>
  );
};

export default L5Step7VerifyInteractions;
