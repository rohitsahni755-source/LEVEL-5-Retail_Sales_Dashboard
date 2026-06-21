import { CheckCircle, Award, ArrowRight, Star, Trophy, Sparkles, BarChart3 } from 'lucide-react';

const L3Step11Summary: React.FC = () => {
  const visualsCreated = [
    { name: "Bar Chart", description: "Sales by Category", icon: "📊", color: "blue" },
    { name: "Column Chart", description: "Sales by Store", icon: "📈", color: "purple" },
    { name: "Table Visual", description: "Product Details", icon: "📋", color: "amber" },
  ];

  const formattingApplied = [
    "Clear titles on all visuals",
    "Data labels enabled",
    "Currency formatting ($)",
    "Consistent color palette",
    "Enhanced tooltips",
    "Proper layout alignment"
  ];

  const nextLevelTasks = [
    "Add slicers for interactive filtering",
    "Create KPI cards for key metrics",
    "Add drill-through functionality",
    "Create bookmarks for navigation",
    "Design mobile-optimized view",
    "Add conditional formatting rules",
    "Create calculated measures",
    "Build executive summary page"
  ];

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <Trophy className="h-40 w-40" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Award className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Level 3 Complete!</h2>
              <p className="text-purple-100">Basic Visualizations</p>
            </div>
          </div>
          <p className="text-lg text-purple-50 max-w-2xl">
            Excellent work! You have created professional visualizations that clearly communicate retail sales patterns. 
            Your dashboard now tells a data story!
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-yellow-300 animate-pulse" />
      </div>

      {/* Visuals Created */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <BarChart3 className="h-5 w-5 mr-2 text-violet-500" />
          Visualizations Created
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {visualsCreated.map((visual, index) => (
            <div key={index} className={`bg-${visual.color}-50 rounded-xl p-4 text-center border border-${visual.color}-200`}>
              <div className="text-3xl mb-2">{visual.icon}</div>
              <p className="font-medium text-gray-800">{visual.name}</p>
              <p className="text-sm text-gray-500">{visual.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Preview */}
      <div className="bg-gray-100 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-800 mb-4 text-center">Your Completed Dashboard</h3>
        <div className="bg-white rounded-xl shadow-lg p-4 max-w-3xl mx-auto">
          {/* Mock Dashboard */}
          <div className="text-center mb-4">
            <p className="text-lg font-bold text-gray-700">Sales Overview</p>
            <p className="text-xs text-gray-400">Retail Sales Performance Dashboard</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Bar Chart Mock */}
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <p className="text-xs font-semibold text-blue-700 mb-2">Sales by Product Category</p>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="text-xs w-16 text-gray-500">Electronics</span>
                  <div className="flex-1 bg-blue-200 rounded-full h-4">
                    <div className="bg-blue-500 h-4 rounded-full flex items-center justify-end pr-1" style={{ width: '85%' }}>
                      <span className="text-white text-xs">$39K</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-16 text-gray-500">Furniture</span>
                  <div className="flex-1 bg-blue-200 rounded-full h-4">
                    <div className="bg-blue-500 h-4 rounded-full flex items-center justify-end pr-1" style={{ width: '65%' }}>
                      <span className="text-white text-xs">$32K</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-16 text-gray-500">Stationery</span>
                  <div className="flex-1 bg-blue-200 rounded-full h-4">
                    <div className="bg-blue-500 h-4 rounded-full flex items-center justify-end pr-1" style={{ width: '35%' }}>
                      <span className="text-white text-xs">$16K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Column Chart Mock */}
            <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
              <p className="text-xs font-semibold text-purple-700 mb-2">Sales by Store</p>
              <div className="flex items-end justify-around h-20">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">$19K</span>
                  <div className="w-6 bg-purple-400 rounded-t" style={{ height: '60px' }}></div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">$16K</span>
                  <div className="w-6 bg-purple-400 rounded-t" style={{ height: '50px' }}></div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">$16K</span>
                  <div className="w-6 bg-purple-400 rounded-t" style={{ height: '48px' }}></div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">$13K</span>
                  <div className="w-6 bg-purple-400 rounded-t" style={{ height: '38px' }}></div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">$7K</span>
                  <div className="w-6 bg-purple-400 rounded-t" style={{ height: '20px' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Table Mock */}
          <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
            <p className="text-xs font-semibold text-amber-700 mb-2">Product Sales Details</p>
            <div className="text-xs">
              <div className="flex bg-amber-200 rounded p-1 font-semibold text-amber-800">
                <div className="flex-1">Product</div>
                <div className="flex-1">Category</div>
                <div className="w-12 text-right">Qty</div>
                <div className="w-16 text-right">Sales</div>
              </div>
              <div className="flex p-1">
                <div className="flex-1 text-gray-600">Standing Desk</div>
                <div className="flex-1 text-gray-500">Furniture</div>
                <div className="w-12 text-right text-gray-600">11</div>
                <div className="w-16 text-right text-gray-700">$27,500</div>
              </div>
              <div className="flex p-1 bg-white">
                <div className="flex-1 text-gray-600">LED Monitor</div>
                <div className="flex-1 text-gray-500">Electronics</div>
                <div className="w-12 text-right text-gray-600">10</div>
                <div className="w-16 text-right text-gray-700">$15,990</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formatting Applied */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Formatting Applied</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {formattingApplied.map((item, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Expected Outcomes */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Star className="h-5 w-5 mr-2 text-amber-500" />
          Expected Outcomes Achieved
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Professional report page created",
            "Clear sales distribution by category",
            "Store performance comparison",
            "Accessible product-level details",
            "Consistent visual formatting",
            "Dashboard ready for interactivity"
          ].map((outcome, index) => (
            <div key={index} className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3">
              <CheckCircle className="h-5 w-5 text-violet-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Next Level Preview */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
        <div className="flex items-center space-x-3 mb-4">
          <ArrowRight className="h-6 w-6 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">Coming Up: Level 4 – Interactivity & Insights</h3>
        </div>
        <p className="text-gray-600 mb-4">In the next level, you'll add slicers, KPIs, and interactive features to make your dashboard dynamic.</p>
        
        <div className="grid md:grid-cols-2 gap-3">
          {nextLevelTasks.map((task, index) => (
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
            { level: 4, name: "Interactivity & Insights", status: "next" },
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-4">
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
      </div>

      {/* Save Reminder */}
      <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-3">Save Your Work!</h3>
        <ol className="space-y-2 text-purple-100">
          <li className="flex items-start space-x-2">
            <span className="font-bold">1.</span>
            <span>Press <kbd className="bg-white/20 px-2 py-0.5 rounded">Ctrl + S</kbd> to save the Power BI file</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="font-bold">2.</span>
            <span>Ensure all screenshots are saved in the Screenshots folder</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="font-bold">3.</span>
            <span>Your dashboard is now ready for Level 4!</span>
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
          Congratulations on completing Level 3! You've successfully created professional visualizations that clearly present retail sales data. 
          Your dashboard is now ready for Level 4: Interactivity & Insights.
        </p>
      </div>
    </div>
  );
};

export default L3Step11Summary;
