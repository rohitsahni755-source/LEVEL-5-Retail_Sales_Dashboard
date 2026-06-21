import { TrendingUp, CheckCircle2, ArrowRight, Calendar } from 'lucide-react';

const L4Step6SalesTrend: React.FC = () => {
  const trendData = [
    { date: "Jan 15", sales: 4375 },
    { date: "Jan 16", sales: 24740 },
    { date: "Jan 17", sales: 1650 },
    { date: "Jan 18", sales: 6900 },
    { date: "Jan 19", sales: 27500 },
    { date: "Jan 20", sales: 9210 },
    { date: "Jan 21", sales: 7800 },
    { date: "Jan 22", sales: 4000 },
    { date: "Jan 23", sales: 1400 },
    { date: "Jan 24", sales: 5000 },
  ];

  const maxSales = Math.max(...trendData.map(d => d.sales));

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-100 p-3 rounded-xl">
          <TrendingUp className="h-8 w-8 text-amber-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Create Sales Trend Chart</h2>
          <p className="text-gray-500">Visualize sales performance over time</p>
        </div>
      </div>

      {/* Chart Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Calendar className="h-5 w-5 mr-2 text-amber-600" />
          Expected Result: Sales Trend Over Time
        </h3>
        <div className="bg-gray-50 rounded-xl p-4">
          {/* Simple Line Chart Representation */}
          <div className="relative h-40">
            <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
              {/* Grid lines */}
              <line x1="40" y1="10" x2="40" y2="100" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="40" y1="100" x2="390" y2="100" stroke="#e5e7eb" strokeWidth="1" />
              
              {/* Line path */}
              <polyline
                fill="none"
                stroke="#f59e0b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={trendData.map((d, i) => {
                  const x = 40 + (i * 35);
                  const y = 100 - (d.sales / maxSales * 80);
                  return `${x},${y}`;
                }).join(' ')}
              />
              
              {/* Data points */}
              {trendData.map((d, i) => {
                const x = 40 + (i * 35);
                const y = 100 - (d.sales / maxSales * 80);
                return (
                  <circle key={i} cx={x} cy={y} r="4" fill="#f59e0b" stroke="white" strokeWidth="2" />
                );
              })}
              
              {/* Area fill */}
              <polygon
                fill="url(#gradient)"
                opacity="0.2"
                points={`40,100 ${trendData.map((d, i) => {
                  const x = 40 + (i * 35);
                  const y = 100 - (d.sales / maxSales * 80);
                  return `${x},${y}`;
                }).join(' ')} ${40 + ((trendData.length - 1) * 35)},100`}
              />
              
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fef3c7" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="flex justify-between mt-2 px-4">
            {trendData.filter((_, i) => i % 2 === 0).map((d, i) => (
              <span key={i} className="text-xs text-gray-400">{d.date}</span>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-2">Line Chart showing daily sales</p>
        </div>
      </div>

      {/* Create the Chart */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the Line Chart</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click "Line Chart" in Visualizations pane</p>
              <p className="text-sm text-gray-500">Shows trends over time</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Order Date" to X-axis</p>
              <p className="text-sm text-gray-500">Power BI may create a date hierarchy</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Total Sales" to Y-axis</p>
              <p className="text-sm text-gray-500">Values will be summed by date</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-green-50 rounded-xl shadow-sm border border-green-200">
            <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
            <ArrowRight className="mx-3 text-green-400" />
            <div>
              <p className="font-medium text-green-800">Position next to Top Products chart</p>
              <p className="text-sm text-green-600">Bottom right of the page</p>
            </div>
          </div>
        </div>
      </div>

      {/* Date Hierarchy */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4">Understanding Date Hierarchy</h3>
        <p className="text-gray-600 mb-4">
          Power BI automatically creates a date hierarchy. You can drill down/up through levels:
        </p>
        
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="bg-white rounded-lg px-4 py-2 text-sm font-medium text-gray-600 border">Year</div>
          <ArrowRight className="text-gray-400 h-4 w-4" />
          <div className="bg-white rounded-lg px-4 py-2 text-sm font-medium text-gray-600 border">Quarter</div>
          <ArrowRight className="text-gray-400 h-4 w-4" />
          <div className="bg-white rounded-lg px-4 py-2 text-sm font-medium text-gray-600 border">Month</div>
          <ArrowRight className="text-gray-400 h-4 w-4" />
          <div className="bg-amber-100 rounded-lg px-4 py-2 text-sm font-medium text-amber-700 border border-amber-300">Day</div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h4 className="font-medium text-blue-700 mb-2">To Show Daily Data:</h4>
          <ol className="text-sm text-gray-600 space-y-1">
            <li>1. In the X-axis field, click the dropdown arrow on "Order Date"</li>
            <li>2. Uncheck "Date Hierarchy"</li>
            <li>3. Or right-click → Show as: Date (not hierarchy)</li>
          </ol>
        </div>
      </div>

      {/* Alternative: Area Chart */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Alternative: Area Chart</h3>
        <p className="text-gray-600 mb-4">
          For a more visually impactful trend, consider using an Area Chart instead:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <TrendingUp className="h-8 w-8 text-amber-500 mx-auto mb-2" />
            <p className="font-medium text-gray-700">Line Chart</p>
            <p className="text-xs text-gray-500">Clean, minimal, focuses on trend</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 text-center border border-amber-200">
            <TrendingUp className="h-8 w-8 text-amber-600 mx-auto mb-2" />
            <p className="font-medium text-amber-700">Area Chart</p>
            <p className="text-xs text-amber-600">Filled area, emphasizes volume</p>
          </div>
        </div>
      </div>

      {/* Format the Chart */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="font-semibold text-gray-800 mb-4">Format the Chart</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-2">Title</h4>
            <p className="text-sm text-gray-600">"Sales Trend Over Time"</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-2">Line Style</h4>
            <p className="text-sm text-gray-600">Stroke width: 3px, with markers</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-2">Line Color</h4>
            <p className="text-sm text-gray-600">Amber/Orange theme</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-2">Data Labels</h4>
            <p className="text-sm text-gray-600">Optional (can clutter)</p>
          </div>
        </div>
      </div>

      {/* Current Layout */}
      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-sm text-gray-500 mb-3">Current Page Layout:</p>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          {/* Slicers */}
          <div className="flex space-x-2 mb-2">
            <div className="flex-1 bg-blue-50 rounded p-1 text-center text-xs">Slicers</div>
          </div>
          {/* KPIs */}
          <div className="flex space-x-2 mb-2">
            <div className="flex-1 bg-green-50 rounded p-1 text-center text-xs">KPIs</div>
          </div>
          {/* Charts */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-purple-100 rounded p-3 text-center border-2 border-purple-300">
              <span className="text-xs font-medium text-purple-700">✓ Top Products</span>
            </div>
            <div className="bg-amber-100 rounded p-3 text-center border-2 border-amber-300">
              <span className="text-xs font-medium text-amber-700">✓ Sales Trend</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Sales Trend Chart Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your line chart now shows sales performance over time. Combined with slicers, users can analyze trends for specific categories or stores!
        </p>
      </div>
    </div>
  );
};

export default L4Step6SalesTrend;
