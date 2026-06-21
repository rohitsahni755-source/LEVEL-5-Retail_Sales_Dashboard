import { FolderOpen, CheckCircle2, LayoutDashboard, Presentation, Trophy } from 'lucide-react';

const L5Step1OpenProject: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <FolderOpen className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Open Project & Prepare Final Dashboard</h2>
          <p className="text-gray-500">Set up the final executive dashboard page</p>
        </div>
      </div>

      {/* Levels Complete Banner */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-15">
          <Trophy className="h-36 w-36" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-3">
            <CheckCircle2 className="h-8 w-8" />
            <div>
              <h3 className="text-xl font-bold">Levels 1–4 Complete!</h3>
              <p className="text-pink-100">80% of the internship project finished</p>
            </div>
          </div>
          <p className="text-pink-50">
            Data imported ✓ • Cleaned ✓ • Visualized ✓ • Interactive ✓ — Now let's build the final masterpiece!
          </p>
        </div>
      </div>

      {/* Open Project */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Open Your Power BI Project</h3>
        <ol className="space-y-4">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
            <div>
              <p className="text-gray-700 font-medium">Open Retail_Sales_Dashboard.pbix</p>
              <p className="text-gray-500 text-sm mt-1">Your file should contain "Sales Overview" and "Interactive Insights" pages</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
            <div>
              <p className="text-gray-700 font-medium">Review existing pages</p>
              <p className="text-gray-500 text-sm mt-1">Verify all visuals and interactions from previous levels work correctly</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-sky-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
            <div>
              <p className="text-gray-700 font-medium">Switch to Report View</p>
              <p className="text-gray-500 text-sm mt-1">We'll create the final Executive Dashboard page</p>
            </div>
          </li>
        </ol>
      </div>

      {/* What You'll Create */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Presentation className="h-5 w-5 mr-2 text-sky-600" />
          Level 5 Overview: Executive Dashboard
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: "📊", title: "KPIs + Charts + Table", desc: "All visuals on one page" },
            { icon: "🎨", title: "Professional Theme", desc: "Dark blue, light blue, orange accent" },
            { icon: "📐", title: "Clean Layout", desc: "Balanced, aligned, readable" },
            { icon: "🔍", title: "Full Interactivity", desc: "Slicers control all visuals" },
            { icon: "📄", title: "PDF Export", desc: "Presentation-ready export" },
            { icon: "✅", title: "Validation", desc: "Verify all data accuracy" },
          ].map((item, i) => (
            <div key={i} className="bg-sky-50 rounded-xl p-4 border border-sky-100">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xl">{item.icon}</span>
                <h4 className="font-semibold text-gray-800">{item.title}</h4>
              </div>
              <p className="text-sm text-gray-600 ml-8">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Theme Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <LayoutDashboard className="h-5 w-5 mr-2 text-sky-600" />
          Theme Colors for Level 5
        </h3>
        <div className="flex space-x-3">
          <div className="flex-1 text-center">
            <div className="h-16 rounded-xl mb-2 shadow-inner" style={{ backgroundColor: '#1F4E79' }}></div>
            <p className="text-xs font-medium">Primary</p>
            <p className="text-xs text-gray-500">#1F4E79</p>
          </div>
          <div className="flex-1 text-center">
            <div className="h-16 rounded-xl mb-2 shadow-inner border" style={{ backgroundColor: '#D9EAF7' }}></div>
            <p className="text-xs font-medium">Secondary</p>
            <p className="text-xs text-gray-500">#D9EAF7</p>
          </div>
          <div className="flex-1 text-center">
            <div className="h-16 rounded-xl mb-2 shadow-inner" style={{ backgroundColor: '#F39C12' }}></div>
            <p className="text-xs font-medium">Accent</p>
            <p className="text-xs text-gray-500">#F39C12</p>
          </div>
          <div className="flex-1 text-center">
            <div className="h-16 rounded-xl mb-2 shadow-inner border" style={{ backgroundColor: '#F5F7FA' }}></div>
            <p className="text-xs font-medium">Background</p>
            <p className="text-xs text-gray-500">#F5F7FA</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Ready for the Final Level</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          This is the culminating step of your internship. Let's build a dashboard that showcases everything you've learned!
        </p>
      </div>
    </div>
  );
};

export default L5Step1OpenProject;
