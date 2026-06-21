import { CheckCircle, Award, ArrowRight, Star, Trophy, Sparkles, Rocket } from 'lucide-react';

const L2Step11Summary: React.FC = () => {
  const cleaningOperations = [
    { operation: "Removed Duplicates", count: "1 row", icon: "🔄" },
    { operation: "Fixed Missing Values", count: "3 values", icon: "⚠️" },
    { operation: "Standardized Text", count: "3 fixes", icon: "📝" },
    { operation: "Corrected Dates", count: "2 fixes", icon: "📅" },
    { operation: "Verified Data Types", count: "10 columns", icon: "✓" },
    { operation: "Created Calculated Column", count: "1 new", icon: "➕" },
  ];

  const nextLevelTasks = [
    "Create bar chart for Sales by Category",
    "Build line chart for Sales over Time",
    "Design pie chart for Sales by Region",
    "Add KPI cards for key metrics",
    "Create interactive filters and slicers",
    "Design professional dashboard layout",
    "Apply consistent formatting and colors",
    "Add titles and labels to all visuals"
  ];

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <Trophy className="h-40 w-40" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Award className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Level 2 Complete!</h2>
              <p className="text-emerald-100">Data Cleaning & Preparation</p>
            </div>
          </div>
          <p className="text-lg text-emerald-50 max-w-2xl">
            Excellent work! You have successfully cleaned and prepared the retail sales dataset. 
            The data is now validated, consistent, and ready for visualization in Level 3.
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-yellow-300 animate-pulse" />
      </div>

      {/* Operations Summary */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Star className="h-5 w-5 mr-2 text-amber-500" />
          Cleaning Operations Completed
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cleaningOperations.map((op, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center border border-gray-200">
              <div className="text-2xl mb-2">{op.icon}</div>
              <p className="font-medium text-gray-800">{op.operation}</p>
              <p className="text-sm text-emerald-600 font-semibold">{op.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
          <h3 className="font-semibold text-red-800 mb-4">Before Cleaning</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Rows</span>
              <span className="font-bold text-red-700">26</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duplicate Records</span>
              <span className="font-bold text-red-700">1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Missing Values</span>
              <span className="font-bold text-red-700">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Data Quality Issues</span>
              <span className="font-bold text-red-700">9</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Columns</span>
              <span className="font-bold text-gray-700">10</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
          <h3 className="font-semibold text-green-800 mb-4">After Cleaning</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Rows</span>
              <span className="font-bold text-green-700">23</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duplicate Records</span>
              <span className="font-bold text-green-700">0 ✓</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Missing Values</span>
              <span className="font-bold text-green-700">0 ✓</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Data Quality Issues</span>
              <span className="font-bold text-green-700">0 ✓</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Columns</span>
              <span className="font-bold text-green-700">11 (+1)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Expected Outcomes Checklist */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Expected Outcomes Achieved</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Clean and validated dataset",
            "Correct data types assigned",
            "Duplicate records removed",
            "Missing values handled",
            "Text values standardized",
            "Date formats corrected",
            "Total Sales calculated successfully",
            "Dataset ready for visualization"
          ].map((outcome, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Apply and Save */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <Rocket className="h-6 w-6 mr-2" />
          Final Steps: Apply and Save
        </h3>
        <ol className="space-y-3">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <span>In Power Query, click <strong>Home → Close & Apply</strong></span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <span>Wait for data to load into the model</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <span>Save the Power BI file: <strong>Ctrl + S</strong></span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">4</span>
            <span>Verify all files are saved in project folder</span>
          </li>
        </ol>
      </div>

      {/* Next Level Preview */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200">
        <div className="flex items-center space-x-3 mb-4">
          <ArrowRight className="h-6 w-6 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-800">Coming Up: Level 3 – Basic Visualizations</h3>
        </div>
        <p className="text-gray-600 mb-4">In the next level, you will create charts, graphs, and an interactive dashboard using the cleaned data.</p>
        
        <div className="grid md:grid-cols-2 gap-3">
          {nextLevelTasks.map((task, index) => (
            <div key={index} className="flex items-start space-x-3 bg-white/60 rounded-lg p-3">
              <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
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
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Level 1: Data Understanding & Import</span>
                <span className="text-green-600 font-medium">Complete</span>
              </div>
              <div className="w-full bg-green-100 rounded-full h-2 mt-1">
                <div className="bg-green-500 h-2 rounded-full w-full"></div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Level 2: Data Cleaning & Preparation</span>
                <span className="text-green-600 font-medium">Complete</span>
              </div>
              <div className="w-full bg-green-100 rounded-full h-2 mt-1">
                <div className="bg-green-500 h-2 rounded-full w-full"></div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Level 3: Basic Visualizations</span>
                <span className="text-purple-600 font-medium">Up Next</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-purple-500 h-2 rounded-full w-0"></div>
              </div>
            </div>
          </div>
        </div>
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
          Congratulations on completing Level 2! Your data is now clean and ready for visualization. 
          Make sure to save all your work before proceeding to Level 3: Basic Visualizations.
        </p>
      </div>
    </div>
  );
};

export default L2Step11Summary;
