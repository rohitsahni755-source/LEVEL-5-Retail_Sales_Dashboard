import { BarChart3, CheckCircle2, TrendingUp } from 'lucide-react';

const L5Step4ChartsSection: React.FC = () => {
  const charts = [
    { title: "Sales by Category", type: "Bar Chart", axis: "Category", value: "Total Sales", color: "#1F4E79" },
    { title: "Sales by Store", type: "Column Chart", axis: "Store Name", value: "Total Sales", color: "#2563EB" },
    { title: "Top 10 Products", type: "Bar Chart", axis: "Product Name", value: "Total Sales", color: "#1D4ED8", filter: "Top 10" },
    { title: "Monthly Sales Trend", type: "Line Chart", axis: "Order Date", value: "Total Sales", color: "#F39C12" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <BarChart3 className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Add Charts</h2>
          <p className="text-gray-500">Place all four charts in the Sales Analysis section</p>
        </div>
      </div>

      {/* Chart Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Sales Analysis</p>
        <div className="grid grid-cols-2 gap-4">
          {charts.map((chart, i) => (
            <div key={i} className="rounded-xl p-4 border" style={{ backgroundColor: '#D9EAF7', borderColor: '#1F4E79' }}>
              <p className="text-sm font-semibold mb-3" style={{ color: '#1F4E79' }}>{chart.title}</p>
              <div className="h-24 flex items-end justify-around">
                {[60, 90, 45, 75, 50].map((h, j) => (
                  <div key={j} className="w-5 rounded-t" style={{ height: `${h}%`, backgroundColor: chart.color, opacity: 0.4 + (j * 0.15) }}></div>
                ))}
              </div>
              <p className="text-xs mt-2" style={{ color: '#1F4E79' }}>
                {chart.type} • {chart.filter ? `Filter: ${chart.filter}` : `Axis: ${chart.axis}`}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Create Steps */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create Each Chart</h3>
        <div className="space-y-3">
          {charts.map((chart, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border-l-4" style={{ borderLeftColor: chart.color }}>
              <h4 className="font-semibold text-gray-800 flex items-center">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs mr-2" style={{ backgroundColor: chart.color }}>{i + 1}</span>
                {chart.title}
              </h4>
              <div className="grid grid-cols-3 gap-2 mt-2 text-xs text-gray-600">
                <span><strong>Type:</strong> {chart.type}</span>
                <span><strong>Axis:</strong> {chart.axis}</span>
                <span><strong>Values:</strong> {chart.value}</span>
              </div>
              {chart.filter && (
                <p className="text-xs text-amber-600 mt-1">
                  ⚡ Apply Top N filter: Top 10 by Total Sales
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Format Tips */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
          Chart Formatting
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {["Add title to each chart (Font: Segoe UI, 14pt, Bold)", "Enable data labels (Position: Outside end)", "Set colors consistent with theme (#1F4E79, #F39C12)", "Sort by value descending where applicable",
            "Position two charts per row for balance", "Add tooltips with Quantity Sold as extra field", "Ensure all charts filter correctly with slicers"].map((tip, i) => (
            <div key={i} className="flex items-start space-x-2 bg-white rounded-lg p-3 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{tip}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Charts Section Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">All four charts are placed with consistent styling. They cover category, store, product, and time-based analysis.</p>
      </div>
    </div>
  );
};

export default L5Step4ChartsSection;
