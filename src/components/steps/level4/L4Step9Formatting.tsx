import { Paintbrush, CheckCircle2, Palette, Type, AlignCenter } from 'lucide-react';

const L4Step9Formatting: React.FC = () => {
  const colorScheme = {
    primary: "#E11D48",
    secondary: "#7C3AED",
    accent: "#F59E0B",
    success: "#10B981",
    background: "#F8FAFC"
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-pink-100 p-3 rounded-xl">
          <Paintbrush className="h-8 w-8 text-pink-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Apply Consistent Formatting</h2>
          <p className="text-gray-500">Ensure visual harmony across all elements</p>
        </div>
      </div>

      {/* Color Scheme */}
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Palette className="h-5 w-5 mr-2 text-pink-600" />
          Unified Color Scheme
        </h3>
        
        <div className="grid grid-cols-5 gap-3 mb-4">
          <div className="text-center">
            <div className="w-full h-12 rounded-lg mb-2" style={{ backgroundColor: colorScheme.primary }}></div>
            <p className="text-xs font-medium text-gray-700">Primary</p>
            <p className="text-xs text-gray-500">KPIs</p>
          </div>
          <div className="text-center">
            <div className="w-full h-12 rounded-lg mb-2" style={{ backgroundColor: colorScheme.secondary }}></div>
            <p className="text-xs font-medium text-gray-700">Secondary</p>
            <p className="text-xs text-gray-500">Top Products</p>
          </div>
          <div className="text-center">
            <div className="w-full h-12 rounded-lg mb-2" style={{ backgroundColor: colorScheme.accent }}></div>
            <p className="text-xs font-medium text-gray-700">Accent</p>
            <p className="text-xs text-gray-500">Trend Line</p>
          </div>
          <div className="text-center">
            <div className="w-full h-12 rounded-lg mb-2" style={{ backgroundColor: colorScheme.success }}></div>
            <p className="text-xs font-medium text-gray-700">Success</p>
            <p className="text-xs text-gray-500">Positive KPIs</p>
          </div>
          <div className="text-center">
            <div className="w-full h-12 rounded-lg mb-2 border" style={{ backgroundColor: colorScheme.background }}></div>
            <p className="text-xs font-medium text-gray-700">Background</p>
            <p className="text-xs text-gray-500">Page canvas</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-3">
          <p className="text-sm text-gray-600">
            <strong>Tip:</strong> Apply colors from View → Themes or manually set each visual's colors for consistency.
          </p>
        </div>
      </div>

      {/* Typography */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Type className="h-5 w-5 mr-2 text-blue-600" />
          Typography Standards
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Page Title</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 24-28pt</li>
              <li>Weight: Bold</li>
              <li>Color: Dark gray</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Visual Titles</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 14-16pt</li>
              <li>Weight: Semibold</li>
              <li>Color: #374151</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-2">Data Labels</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 9-11pt</li>
              <li>Weight: Regular</li>
              <li>Color: Auto</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Formatting Checklist */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Formatting Checklist</h3>
        
        <div className="space-y-4">
          <div className="border-b pb-4">
            <h4 className="font-medium text-gray-700 mb-2">Slicers</h4>
            <div className="grid md:grid-cols-2 gap-2">
              {["Clear titles enabled", "Consistent dropdown style", "Same font size (10-12pt)", "Matching border style"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h4 className="font-medium text-gray-700 mb-2">KPI Cards</h4>
            <div className="grid md:grid-cols-2 gap-2">
              {["Currency formatted ($)", "Consistent font sizes", "Clear category labels", "Matching background colors"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h4 className="font-medium text-gray-700 mb-2">Charts</h4>
            <div className="grid md:grid-cols-2 gap-2">
              {["Titles on all charts", "Data labels enabled", "Consistent color palette", "Axis labels visible"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Layout</h4>
            <div className="grid md:grid-cols-2 gap-2">
              {["Proper alignment", "Consistent spacing", "Balanced visual sizes", "No overlapping elements"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alignment */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <AlignCenter className="h-5 w-5 mr-2 text-purple-600" />
          Alignment & Spacing
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">1.</span>
            <span className="text-gray-700">Select multiple visuals (Ctrl+Click)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">2.</span>
            <span className="text-gray-700">Format tab → Align → Choose alignment option</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">3.</span>
            <span className="text-gray-700">Use "Distribute horizontally/vertically" for even spacing</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">4.</span>
            <span className="text-gray-700">Enable View → Gridlines and Snap to grid</span>
          </div>
        </div>
      </div>

      {/* Final Layout Preview */}
      <div className="bg-gray-100 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-800 mb-4 text-center">Final Page Layout Preview</h3>
        <div className="bg-white rounded-xl shadow-lg p-4 max-w-3xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-4">
            <p className="text-lg font-bold text-gray-800">Interactive Insights</p>
          </div>
          
          {/* Slicers Row */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs border border-blue-200">Category</div>
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs border border-blue-200">Store</div>
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs border border-blue-200">Date</div>
          </div>
          
          {/* KPIs Row */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-rose-100 rounded p-2 text-center border border-rose-200">
              <p className="text-sm font-bold text-rose-700">$86.9K</p>
              <p className="text-xs text-rose-600">Sales</p>
            </div>
            <div className="flex-1 bg-blue-100 rounded p-2 text-center border border-blue-200">
              <p className="text-sm font-bold text-blue-700">858</p>
              <p className="text-xs text-blue-600">Qty</p>
            </div>
            <div className="flex-1 bg-purple-100 rounded p-2 text-center border border-purple-200">
              <p className="text-sm font-bold text-purple-700">5</p>
              <p className="text-xs text-purple-600">Stores</p>
            </div>
            <div className="flex-1 bg-amber-100 rounded p-2 text-center border border-amber-200">
              <p className="text-sm font-bold text-amber-700">23</p>
              <p className="text-xs text-amber-600">Products</p>
            </div>
          </div>
          
          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-purple-50 rounded p-3 h-24 flex items-center justify-center border border-purple-200">
              <span className="text-xs text-purple-700">📊 Top 10 Products</span>
            </div>
            <div className="bg-amber-50 rounded p-3 h-24 flex items-center justify-center border border-amber-200">
              <span className="text-xs text-amber-700">📈 Sales Trend</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Formatting Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dashboard now has consistent colors, fonts, and spacing across all elements. It looks professional and polished!
        </p>
      </div>
    </div>
  );
};

export default L4Step9Formatting;
