import { Palette, CheckCircle2, Type, Layout } from 'lucide-react';

const L5Step6ApplyTheme: React.FC = () => {
  const themeColors = { primary: '#1F4E79', secondary: '#D9EAF7', accent: '#F39C12', bg: '#F5F7FA', text: '#1A202C' };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <Palette className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Apply Professional Theme</h2>
          <p className="text-gray-500">Unify the dashboard with consistent styling</p>
        </div>
      </div>

      {/* Color Palette Cards */}
      <div className="grid grid-cols-5 gap-3">
        {Object.entries(themeColors).map(([key, color]) => (
          <div key={key} className="text-center">
            <div className={`h-16 rounded-xl mb-2 shadow-md ${key === 'bg' || key === 'secondary' ? 'border border-gray-200' : ''}`} style={{ backgroundColor: color }}></div>
            <p className="text-xs font-semibold text-gray-700 capitalize">{key}</p>
            <p className="text-xs text-gray-500 font-mono">{color}</p>
          </div>
        ))}
      </div>

      {/* Apply to Visuals */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Apply Theme to Dashboard Elements</h3>
        <div className="space-y-3">
          {[
            { element: "Canvas Background", color: themeColors.bg, note: "Format pane → Canvas background" },
            { element: "KPI Cards", color: themeColors.primary, note: "Background #1F4E79, white text, bold values" },
            { element: "Slicer Headers", color: themeColors.primary, note: "Header background, white text" },
            { element: "Chart Bars/Columns", color: themeColors.primary, note: "Primary & lighter variants" },
            { element: "Trend Line", color: themeColors.accent, note: "Orange #F39C12 for contrast" },
            { element: "Table Header", color: themeColors.primary, note: "Dark blue background, white text" },
            { element: "Table Alternate Rows", color: themeColors.bg, note: "Subtle gray for readability" },
            { element: "Border Accents", color: themeColors.accent, note: "Use sparingly for highlights" },
          ].map((item, i) => (
            <div key={i} className="flex items-center bg-white rounded-lg p-3 shadow-sm space-x-3">
              <div className="w-8 h-8 rounded-lg flex-shrink-0" style={{ backgroundColor: item.color }}></div>
              <div>
                <p className="text-sm font-medium text-gray-800">{item.element}</p>
                <p className="text-xs text-gray-500">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Type className="h-5 w-5 mr-2 text-sky-600" />
          Typography & Spacing Standards
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "Dashboard Title", size: "24pt Bold", font: "Segoe UI" },
            { label: "Section Headings", size: "14pt Bold", font: "Segoe UI" },
            { label: "Chart Titles", size: "12pt Semibold", font: "Segoe UI" },
            { label: "KPI Values", size: "28pt Bold", font: "Segoe UI" },
            { label: "KPI Labels", size: "10pt Regular", font: "Segoe UI" },
            { label: "Table Data", size: "10pt Regular", font: "Segoe UI" },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
              <p className="font-semibold text-gray-800 text-sm">{item.label}</p>
              <p className="text-xs text-gray-500">{item.size} • {item.font}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center space-x-4">
          <Layout className="h-5 w-5 text-sky-600" />
          <span className="text-sm text-gray-600">Spacing: 16px margins, 12px between visuals, 8px padding inside cards</span>
        </div>
      </div>

      {/* Theme Quick Reference */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Theme Quick Reference</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-xs text-gray-300 space-y-1">
          <div>Theme Name: <span className="text-sky-400">Corporate Blue</span></div>
          <div>Primary: <span className="text-blue-400">#1F4E79</span> – KPI cards, chart bars, table header</div>
          <div>Secondary: <span className="text-blue-200">#D9EAF7</span> – Chart backgrounds, slicer backgrounds</div>
          <div>Accent: <span className="text-amber-400">#F39C12</span> – Trend line, highlights</div>
          <div>Background: <span className="text-gray-400">#F5F7FA</span> – Canvas, alternate table rows</div>
          <div>Text: <span className="text-white">#FFFFFF (on dark) / #1A202C (on light)</span></div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Theme Applied</span>
        </div>
        <p className="text-green-700 text-sm mt-2">Your dashboard now has a cohesive, professional appearance with the Corporate Blue theme.</p>
      </div>
    </div>
  );
};

export default L5Step6ApplyTheme;
