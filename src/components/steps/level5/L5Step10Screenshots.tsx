import { Camera, CheckCircle2 } from 'lucide-react';

const L5Step10Screenshots: React.FC = () => {
  const screenshots = [
    { id: 1, title: "Complete Executive Dashboard", filename: "L5_01_Complete_Dashboard.png", focus: "Full page with all elements: KPIs, charts, table, slicers", color: "sky" },
    { id: 2, title: "Filtered Dashboard Example", filename: "L5_02_Filtered_Dashboard.png", focus: "Dashboard with Category = Electronics selected", color: "blue" },
    { id: 3, title: "KPI Section Close-Up", filename: "L5_03_KPI_Section.png", focus: "All four KPI cards showing metrics", color: "green" },
    { id: 4, title: "Sales Analysis Section", filename: "L5_04_Sales_Analysis.png", focus: "All four charts visible with data", color: "purple" },
    { id: 5, title: "Product Insights Section", filename: "L5_05_Product_Insights.png", focus: "Table showing product details", color: "amber" },
    { id: 6, title: "Slicer Interaction Example", filename: "L5_06_Slicer_Interaction.png", focus: "Slicer selection and filtered results", color: "rose" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-rose-100 p-3 rounded-xl">
          <Camera className="h-8 w-8 text-rose-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 10: Capture Final Screenshots</h2>
          <p className="text-gray-500">Document your completed dashboard</p>
        </div>
      </div>

      {/* Screenshot Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {screenshots.map((s) => (
          <div key={s.id} className={`bg-gradient-to-br from-${s.color}-50 to-${s.color}-100 rounded-2xl p-5 border border-${s.color}-200`}>
            <div className="flex items-center space-x-3 mb-2">
              <div className={`w-8 h-8 bg-${s.color}-500 text-white rounded-full flex items-center justify-center font-bold text-sm`}>{s.id}</div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">{s.title}</h3>
                <code className="text-xs bg-white/60 px-2 py-0.5 rounded text-gray-500">{s.filename}</code>
              </div>
            </div>
            <p className="text-xs text-gray-600 bg-white/60 rounded-lg p-2"><strong>Focus:</strong> {s.focus}</p>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
        <h3 className="font-semibold text-gray-800 mb-4">Screenshot Tips</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {["Use View → Fit to Page for full dashboard capture", "Hide panes (Fields, Visualizations) before capturing", "Use Win + Shift + S for precise screen snips"].map((tip, i) => (
            <div key={i} className="bg-white rounded-lg p-3 text-sm text-gray-600">
              <span className="text-rose-500 font-bold">{i + 1}.</span> {tip}
            </div>
          ))}
        </div>
      </div>

      {/* File Structure */}
      <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
        <p className="text-gray-400 mb-2">Screenshots folder:</p>
        <div className="text-amber-400">📁 Screenshots/</div>
        <div className="ml-4 space-y-0.5">
          {screenshots.map(s => (
            <div key={s.id} className="text-sky-400">├── 📷 {s.filename}</div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Screenshots Captured</span>
        </div>
        <p className="text-green-700 text-sm mt-2">All 6 screenshots captured and saved. Your project documentation is complete.</p>
      </div>
    </div>
  );
};

export default L5Step10Screenshots;
