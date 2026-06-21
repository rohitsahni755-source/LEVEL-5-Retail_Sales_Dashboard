import { Award, CheckCircle, Star, Trophy, Sparkles, Rocket, Target, GraduationCap, ExternalLink } from 'lucide-react';

const L5Step11FinalSummary: React.FC = () => {
  const allLevels = [
    { level: 1, name: "Data Understanding & Import", skills: "Import data, explore columns, identify quality issues, rename fields, assign types" },
    { level: 2, name: "Data Cleaning & Preparation", skills: "Remove duplicates, handle nulls, standardize text, fix dates, create calculated columns" },
    { level: 3, name: "Basic Visualizations", skills: "Bar charts, column charts, tables, formatting, color palettes, layout design" },
    { level: 4, name: "Interactivity & Insights", skills: "Slicers, KPI cards, top N filters, trend charts, visual interactions, tooltips" },
    { level: 5, name: "Final Dashboard & Presentation", skills: "Executive dashboard, professional theme, validation, PDF export, documentation" },
  ];



  return (
    <div className="space-y-8">
      {/* Grand Finale Header */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-15">
          <Trophy className="h-48 w-48" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Award className="h-12 w-12 text-amber-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Project Complete!</h2>
              <p className="text-blue-200 text-lg">Retail Sales Performance Dashboard</p>
            </div>
          </div>
          <p className="text-xl text-blue-100 max-w-2xl">
            Congratulations! You've successfully completed all 5 levels of the Power BI internship project at Sysslan IT Solutions.
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-yellow-300 animate-pulse" />
      </div>

      {/* Journey Summary */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Star className="h-5 w-5 mr-2 text-amber-500" />
          Your Power BI Journey
        </h3>
        <div className="space-y-3">
          {allLevels.map((level) => (
            <div key={level.level} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">✓</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-800">Level {level.level}: {level.name}</p>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">Complete</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{level.skills}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Acquired */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <GraduationCap className="h-5 w-5 mr-2 text-sky-600" />
          Skills You've Mastered
        </h3>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            "Data Import & Exploration",
            "Data Quality Assessment",
            "Power Query Transformations",
            "DAX Calculated Columns",
            "Data Cleaning Techniques",
            "Data Type Management",
            "Chart & Visual Creation",
            "Professional Formatting",
            "KPI Card Design",
            "Slicer Implementation",
            "Visual Interactions",
            "Dashboard Layout Design",
            "Color Theme Application",
            "Data Validation",
            "PDF Export & Presentation",
          ].map((skill, i) => (
            <div key={i} className="flex items-center space-x-2 bg-white rounded-lg p-2 shadow-sm">
              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="grid md:grid-cols-5 gap-4">
        {[
          { label: "Levels", value: "5" },
          { label: "Steps", value: "54" },
          { label: "Visuals", value: "9" },
          { label: "Screenshots", value: "27+" },
          { label: "Progress", value: "100%" },
        ].map((stat, i) => (
          <div key={i} className="rounded-xl p-4 text-white text-center" style={{ backgroundColor: '#1F4E79' }}>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-xs opacity-80 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Final Deliverables */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Rocket className="h-5 w-5 mr-2 text-sky-600" />
          Final Deliverables
        </h3>
        <div className="bg-gray-900 rounded-xl p-5 font-mono text-sm">
          <div className="text-amber-400 text-lg mb-3">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-4 space-y-1">
            <div className="text-blue-400">├── 📁 Dataset/</div>
            <div className="ml-6 text-gray-400">└── 📄 Retail_Sales_Data.csv</div>
            <div className="text-blue-400">├── 📁 Screenshots/</div>
            <div className="ml-6 text-gray-400">└── 📷 (27+ screenshots)</div>
            <div className="text-blue-400">├── 📁 Documentation/</div>
            <div className="ml-6 text-gray-400">└── 📄 (Quality notes, cleaning notes)</div>
            <div className="text-amber-400">├── 📄 Retail_Sales_Dashboard.pbix</div>
            <div className="text-red-400">└── 📄 Retail_Sales_Dashboard.pdf</div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <ExternalLink className="h-5 w-5 mr-2 text-amber-600" />
          What's Next?
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Present your dashboard to your internship mentor",
            "Get feedback and make final refinements",
            "Add your project to your portfolio/resume",
            "Explore Power BI Service for cloud publishing",
            "Learn advanced DAX for more complex measures",
            "Consider adding more data sources for richer insights",
          ].map((item, i) => (
            <div key={i} className="flex items-start space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: '#F39C12' }}>{i + 1}</span>
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sysslan IT Solutions */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white text-center">
        <BuildingIcon />
        <h3 className="text-2xl font-bold mt-4">Sysslan IT Solutions</h3>
        <p className="text-blue-300 mt-2">Power BI Internship Program — Project Complete</p>
        <div className="mt-6 flex items-center justify-center space-x-2">
          <Trophy className="h-6 w-6 text-amber-400" />
          <span className="text-lg text-amber-400 font-semibold">Certification Ready</span>
        </div>
      </div>

      <div className="bg-green-500 rounded-2xl p-6 text-white text-center">
        <div className="flex items-center justify-center space-x-3 mb-2">
          <CheckCircle className="h-8 w-8" />
          <h3 className="text-2xl font-bold">All 5 Levels Complete!</h3>
        </div>
        <p className="text-green-100">Your professional Retail Sales Performance Dashboard is ready for presentation.</p>
        <p className="text-green-50 text-sm mt-2">Save your work • Export PDF • Present with confidence</p>
      </div>
    </div>
  );
};

// Simple inline building icon component
const BuildingIcon = () => (
  <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mx-auto border border-white/20">
    <Target className="h-8 w-8 text-amber-400" />
  </div>
);

export default L5Step11FinalSummary;
