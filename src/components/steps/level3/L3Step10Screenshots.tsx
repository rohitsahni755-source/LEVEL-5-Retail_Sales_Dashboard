import { Camera, CheckCircle2, Image } from 'lucide-react';

const L3Step10Screenshots: React.FC = () => {
  const screenshots = [
    {
      id: 1,
      title: "Sales by Category Chart",
      filename: "L3_01_Bar_Chart_Category.png",
      description: "Capture the bar chart showing sales by category",
      focus: "Show title, data labels, sorted bars",
      color: "blue"
    },
    {
      id: 2,
      title: "Sales by Store Chart",
      filename: "L3_02_Column_Chart_Store.png",
      description: "Capture the column chart showing sales by store",
      focus: "Show title, data labels, all store columns",
      color: "purple"
    },
    {
      id: 3,
      title: "Product Sales Table",
      filename: "L3_03_Product_Table.png",
      description: "Capture the table with product details",
      focus: "Show header styling, all columns, sample rows",
      color: "amber"
    },
    {
      id: 4,
      title: "Complete Report Page",
      filename: "L3_04_Full_Dashboard.png",
      description: "Capture the entire Sales Overview page",
      focus: "Show all three visuals in final layout",
      color: "green"
    },
    {
      id: 5,
      title: "Tooltip Example",
      filename: "L3_05_Tooltip_Hover.png",
      description: "Capture a tooltip appearing on hover",
      focus: "Hover over a bar/column, capture tooltip popup",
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
          <p className="text-gray-500">Document your Level 3 visualizations</p>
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

      {/* Full Page Screenshot Instructions */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Image className="h-5 w-5 mr-2 text-green-600" />
          Capturing the Full Dashboard
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">1.</span>
            <span className="text-gray-700">Use <strong>View → Fit to Page</strong> to see entire dashboard</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">2.</span>
            <span className="text-gray-700">Hide the Fields and Visualizations panes for clean capture</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">3.</span>
            <span className="text-gray-700">Use <kbd className="bg-gray-100 px-2 py-0.5 rounded">Win + Shift + S</kbd> to capture region</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-green-600 font-bold">4.</span>
            <span className="text-gray-700">Or use <strong>File → Export → Export to PDF</strong> for report export</span>
          </div>
        </div>
      </div>

      {/* Tooltip Screenshot Tip */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
        <h3 className="font-semibold text-gray-800 mb-4">Capturing Tooltips</h3>
        <p className="text-gray-600 mb-4">
          Tooltips disappear quickly, so here's how to capture them:
        </p>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-cyan-600 font-bold">1.</span>
            <span className="text-gray-700">Open Snipping Tool or press <kbd className="bg-gray-100 px-2 py-0.5 rounded">Win + Shift + S</kbd></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-cyan-600 font-bold">2.</span>
            <span className="text-gray-700">Hover over a data point to show tooltip</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-cyan-600 font-bold">3.</span>
            <span className="text-gray-700">Quickly select the region while tooltip is visible</span>
          </div>
        </div>
        <div className="mt-4 bg-cyan-100 rounded-lg p-3">
          <p className="text-sm text-cyan-700">
            <strong>Alternative:</strong> Use Windows Game Bar (Win + G) to record a short video, then screenshot from the recording.
          </p>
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
              <div className="text-gray-500">// Level 1 screenshots...</div>
              <div className="text-gray-500">// Level 2 screenshots...</div>
              <div className="text-violet-400">├── 📷 L3_01_Bar_Chart_Category.png</div>
              <div className="text-violet-400">├── 📷 L3_02_Column_Chart_Store.png</div>
              <div className="text-violet-400">├── 📷 L3_03_Product_Table.png</div>
              <div className="text-violet-400">├── 📷 L3_04_Full_Dashboard.png</div>
              <div className="text-violet-400">└── 📷 L3_05_Tooltip_Hover.png</div>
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
          Capture all 5 screenshots to document your Level 3 visualizations before proceeding to the summary.
        </p>
      </div>
    </div>
  );
};

export default L3Step10Screenshots;
