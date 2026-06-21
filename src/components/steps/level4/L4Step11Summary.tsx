import { CheckCircle, Award, ArrowRight, Star, Trophy, Sparkles, Zap, Presentation } from 'lucide-react';

const L4Step11Summary: React.FC = () => {
  const featuresAdded = [
    { name: "Category Slicer", description: "Filter by product type", icon: "🔽" },
    { name: "Store Slicer", description: "Filter by location", icon: "🏪" },
    { name: "Date Slicer", description: "Filter by time period", icon: "📅" },
    { name: "Total Sales KPI", description: "$86,904.50", icon: "💰" },
    { name: "Quantity KPI", description: "858 units", icon: "📦" },
    { name: "Stores KPI", description: "5 stores", icon: "🏬" },
    { name: "Products KPI", description: "23 products", icon: "📋" },
    { name: "Top Products Chart", description: "Top 10 by sales", icon: "📊" },
    { name: "Sales Trend Chart", description: "Over time analysis", icon: "📈" },
  ];

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <Trophy className="h-40 w-40" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Award className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Level 4 Complete!</h2>
              <p className="text-pink-100">Interactivity & Insights</p>
            </div>
          </div>
          <p className="text-lg text-pink-50 max-w-2xl">
            Outstanding work! Your dashboard is now fully interactive with slicers, KPIs, and insightful visualizations. 
            Users can explore the data dynamically!
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-yellow-300 animate-pulse" />
      </div>

      {/* Features Added */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Zap className="h-5 w-5 mr-2 text-rose-500" />
          Interactive Features Added
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {featuresAdded.map((feature, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 text-center border border-gray-200">
              <div className="text-2xl mb-1">{feature.icon}</div>
              <p className="font-medium text-gray-800 text-sm">{feature.name}</p>
              <p className="text-xs text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Preview */}
      <div className="bg-gray-100 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-800 mb-4 text-center">Your Interactive Dashboard</h3>
        <div className="bg-white rounded-xl shadow-lg p-4 max-w-3xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-4">
            <p className="text-lg font-bold text-gray-800">Interactive Insights</p>
            <p className="text-xs text-gray-400">Retail Sales Performance Dashboard</p>
          </div>
          
          {/* Slicers */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-blue-50 rounded p-2 border border-blue-200">
              <p className="text-xs font-medium text-blue-700">🔽 Category</p>
              <p className="text-xs text-blue-500">All selected</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded p-2 border border-blue-200">
              <p className="text-xs font-medium text-blue-700">🏪 Store</p>
              <p className="text-xs text-blue-500">All selected</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded p-2 border border-blue-200">
              <p className="text-xs font-medium text-blue-700">📅 Date</p>
              <p className="text-xs text-blue-500">Jan 15 - Jan 27</p>
            </div>
          </div>
          
          {/* KPIs */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-gradient-to-br from-green-400 to-green-500 rounded p-2 text-center text-white">
              <p className="text-lg font-bold">$86.9K</p>
              <p className="text-xs opacity-80">Total Sales</p>
            </div>
            <div className="flex-1 bg-gradient-to-br from-blue-400 to-blue-500 rounded p-2 text-center text-white">
              <p className="text-lg font-bold">858</p>
              <p className="text-xs opacity-80">Quantity</p>
            </div>
            <div className="flex-1 bg-gradient-to-br from-purple-400 to-purple-500 rounded p-2 text-center text-white">
              <p className="text-lg font-bold">5</p>
              <p className="text-xs opacity-80">Stores</p>
            </div>
            <div className="flex-1 bg-gradient-to-br from-amber-400 to-amber-500 rounded p-2 text-center text-white">
              <p className="text-lg font-bold">23</p>
              <p className="text-xs opacity-80">Products</p>
            </div>
          </div>
          
          {/* Charts */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-purple-50 rounded p-3 border border-purple-200">
              <p className="text-xs font-semibold text-purple-700 mb-2">Top 10 Products</p>
              <div className="space-y-1">
                {["Standing Desk", "LED Monitor", "Office Chair"].map((p, i) => (
                  <div key={i} className="flex items-center">
                    <span className="text-xs text-gray-500 w-20 truncate">{p}</span>
                    <div className="flex-1 bg-purple-100 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: `${100 - i * 25}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-amber-50 rounded p-3 border border-amber-200">
              <p className="text-xs font-semibold text-amber-700 mb-2">Sales Trend</p>
              <div className="h-12 flex items-end justify-around">
                {[40, 90, 30, 50, 100, 70, 60].map((h, i) => (
                  <div key={i} className="w-2 bg-amber-400 rounded-t" style={{ height: `${h * 0.4}px` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expected Outcomes */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Star className="h-5 w-5 mr-2 text-amber-500" />
          Expected Outcomes Achieved
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Fully interactive dashboard",
            "Dynamic filtering with slicers",
            "Clear KPI metrics display",
            "Top product identification",
            "Sales trend analysis",
            "Visual interaction configuration",
            "Enhanced tooltips",
            "Professional formatting"
          ].map((outcome, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Next Level Preview */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
        <div className="flex items-center space-x-3 mb-4">
          <ArrowRight className="h-6 w-6 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">Final Step: Level 5 – Dashboard & Presentation</h3>
        </div>
        <p className="text-gray-600 mb-4">In the final level, you'll polish and present your complete dashboard.</p>
        
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Create executive summary page",
            "Add dashboard navigation",
            "Polish visual design",
            "Prepare presentation",
            "Export to PDF",
            "Create documentation",
            "Final review and testing",
            "Project submission"
          ].map((task, index) => (
            <div key={index} className="flex items-start space-x-3 bg-white/60 rounded-lg p-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
                {index + 1}
              </span>
              <span className="text-sm text-gray-700">{task}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Level Progress */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Project Progress</h3>
        <div className="space-y-3">
          {[
            { level: 1, name: "Data Understanding & Import", status: "complete" },
            { level: 2, name: "Data Cleaning & Preparation", status: "complete" },
            { level: 3, name: "Basic Visualizations", status: "complete" },
            { level: 4, name: "Interactivity & Insights", status: "complete" },
            { level: 5, name: "Final Dashboard & Presentation", status: "next" },
          ].map((item) => (
            <div key={item.level} className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                item.status === "complete" ? "bg-green-500 text-white" : "bg-indigo-500 text-white"
              }`}>
                {item.status === "complete" ? "✓" : item.level}
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-800">Level {item.level}: {item.name}</span>
                  <span className={`font-medium ${
                    item.status === "complete" ? "text-green-600" : "text-indigo-600"
                  }`}>
                    {item.status === "complete" ? "Complete" : "Up Next"}
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-1">
                  <div className={`h-2 rounded-full ${
                    item.status === "complete" ? "bg-green-500 w-full" : "bg-indigo-200 w-0"
                  }`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Overall Progress</span>
            <span className="text-2xl font-bold text-rose-600">80%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div className="bg-gradient-to-r from-rose-500 to-pink-500 h-3 rounded-full" style={{ width: '80%' }}></div>
          </div>
        </div>
      </div>

      {/* Save Reminder */}
      <div className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-3 flex items-center">
          <Presentation className="h-6 w-6 mr-2" />
          Save Your Interactive Dashboard!
        </h3>
        <ol className="space-y-2 text-pink-100">
          <li className="flex items-start space-x-2">
            <span className="font-bold">1.</span>
            <span>Press <kbd className="bg-white/20 px-2 py-0.5 rounded">Ctrl + S</kbd> to save</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="font-bold">2.</span>
            <span>Test all slicers and interactions one more time</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="font-bold">3.</span>
            <span>Ensure screenshots are saved in project folder</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="font-bold">4.</span>
            <span>Your dashboard is ready for the final level!</span>
          </li>
        </ol>
      </div>

      {/* Footer */}
      <div className="bg-blue-900 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-800 p-2 rounded-lg">
            <Award className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <h3 className="font-semibold">Sysslan IT Solutions</h3>
            <p className="text-blue-300 text-sm">Power BI Internship Program</p>
          </div>
        </div>
        <p className="text-blue-100 text-sm">
          Congratulations on completing Level 4! Your dashboard is now fully interactive with slicers, KPIs, and insights. 
          Just one more level to go – Level 5: Final Dashboard & Presentation!
        </p>
      </div>
    </div>
  );
};

export default L4Step11Summary;
