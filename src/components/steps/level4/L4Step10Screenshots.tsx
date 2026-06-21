import { Camera, CheckCircle2, Image } from 'lucide-react';

const L4Step10Screenshots: React.FC = () => {
  const screenshots = [
    {
      id: 1,
      title: "KPI Cards",
      filename: "L4_01_KPI_Cards.png",
      description: "All four KPI cards showing metrics",
      focus: "Total Sales, Quantity, Stores, Products",
      color: "green"
    },
    {
      id: 2,
      title: "Slicer Functionality",
      filename: "L4_02_Slicer_Filter.png",
      description: "Show slicer filtering in action",
      focus: "Select a category, capture filtered results",
      color: "blue"
    },
    {
      id: 3,
      title: "Top Products Chart",
      filename: "L4_03_Top_Products.png",
      description: "Bar chart with top 10 products",
      focus: "Show data labels, sorted bars, title",
      color: "purple"
    },
    {
      id: 4,
      title: "Sales Trend Chart",
      filename: "L4_04_Sales_Trend.png",
      description: "Line chart showing sales over time",
      focus: "Show trend line, data points, axis labels",
      color: "amber"
    },
    {
      id: 5,
      title: "Complete Page",
      filename: "L4_05_Interactive_Insights_Page.png",
      description: "Full Interactive Insights page",
      focus: "All elements: slicers, KPIs, charts",
      color: "rose"
    },
    {
      id: 6,
      title: "Tooltip Example",
      filename: "L4_06_Tooltip_Hover.png",
      description: "Show enhanced tooltip on hover",
      focus: "Hover over data point, capture tooltip",
      color: "cyan"
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-rose-100 p-3 rounded-xl">
          <Camera className="h-8 w-8 text-rose-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 10: Capture Screenshots</h2>
          <p className="text-gray-500">Document your Level 4 interactive features</p>
        </div>
      </div>

      {/* Screenshot Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {screenshots.map((screenshot) => (
          <div key={screenshot.id} className={`bg-gradient-to-br from-${screenshot.color}-50 to-${screenshot.color}-100 rounded-2xl p-5 border border-${screenshot.color}-200`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-8 h-8 bg-${screenshot.color}-500 text-white rounded-full flex items-center justify-center font-bold`}>
                {screenshot.id}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{screenshot.title}</h3>
                <code className="text-xs bg-white/60 px-2 py-0.5 rounded text-gray-600">{screenshot.filename}</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">{screenshot.description}</p>
            <div className="bg-white/60 rounded-lg p-3">
              <p className="text-xs text-gray-500"><strong>Focus:</strong> {screenshot.focus}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Capturing Slicer in Action */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Image className="h-5 w-5 mr-2 text-blue-600" />
          Capturing Slicer Functionality
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">1.</span>
            <span className="text-gray-700">Select <strong>"Electronics"</strong> in the Category slicer</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">2.</span>
            <span className="text-gray-700">Notice how all visuals filter to show only Electronics</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">3.</span>
            <span className="text-gray-700">Capture screenshot showing the filtered state</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-blue-600 font-bold">4.</span>
            <span className="text-gray-700">Click "Clear all" in slicer to reset before next screenshot</span>
          </div>
        </div>
        
        <div className="mt-4 bg-blue-100 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            <strong>Tip:</strong> The screenshot should clearly show the slicer selection AND the filtered results in KPIs and charts.
          </p>
        </div>
      </div>

      {/* Full Page Screenshot */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
        <h3 className="font-semibold text-gray-800 mb-4">Capturing the Complete Page</h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-rose-600 font-bold">1.</span>
            <span className="text-gray-700">Clear all slicer selections (show unfiltered data)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-rose-600 font-bold">2.</span>
            <span className="text-gray-700">Go to <strong>View → Fit to Page</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-rose-600 font-bold">3.</span>
            <span className="text-gray-700">Hide Fields and Visualizations panes (click X or collapse)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-rose-600 font-bold">4.</span>
            <span className="text-gray-700">Use <kbd className="bg-gray-100 px-2 py-0.5 rounded">Win + Shift + S</kbd> for screen capture</span>
          </div>
        </div>
      </div>

      {/* File Structure */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Save Screenshots To:</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="text-amber-400">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-4">
            <div className="text-blue-400">└── 📁 Screenshots/</div>
            <div className="ml-6 space-y-1">
              <div className="text-gray-500">// Previous level screenshots...</div>
              <div className="text-rose-400">├── 📷 L4_01_KPI_Cards.png</div>
              <div className="text-rose-400">├── 📷 L4_02_Slicer_Filter.png</div>
              <div className="text-rose-400">├── 📷 L4_03_Top_Products.png</div>
              <div className="text-rose-400">├── 📷 L4_04_Sales_Trend.png</div>
              <div className="text-rose-400">├── 📷 L4_05_Interactive_Insights_Page.png</div>
              <div className="text-rose-400">└── 📷 L4_06_Tooltip_Hover.png</div>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Checklist */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-3">Screenshot Checklist</h4>
        <div className="grid md:grid-cols-2 gap-3">
          {screenshots.map((s) => (
            <div key={s.id} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <div className={`w-5 h-5 border-2 border-${s.color}-400 rounded flex items-center justify-center`}>
                <CheckCircle2 className={`h-4 w-4 text-${s.color}-500`} />
              </div>
              <span className="text-sm text-gray-700">{s.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Screenshots Ready</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Capture all 6 screenshots to document your Level 4 interactive features before completing this level.
        </p>
      </div>
    </div>
  );
};

export default L4Step10Screenshots;
