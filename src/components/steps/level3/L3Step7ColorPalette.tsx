import { Palette, CheckCircle2, Pipette } from 'lucide-react';

const L3Step7ColorPalette: React.FC = () => {
  const professionalPalettes = [
    {
      name: "Corporate Blue",
      colors: ["#1E40AF", "#3B82F6", "#60A5FA", "#93C5FD", "#DBEAFE"],
      description: "Professional, trustworthy, clean"
    },
    {
      name: "Business Teal",
      colors: ["#0D9488", "#14B8A6", "#2DD4BF", "#5EEAD4", "#CCFBF1"],
      description: "Modern, fresh, balanced"
    },
    {
      name: "Executive Purple",
      colors: ["#7C3AED", "#8B5CF6", "#A78BFA", "#C4B5FD", "#EDE9FE"],
      description: "Sophisticated, innovative"
    },
  ];

  const suggestedColors = {
    barChart: { color: "#3B82F6", name: "Blue 500" },
    columnChart: { color: "#8B5CF6", name: "Purple 500" },
    tableHeader: { color: "#F59E0B", name: "Amber 500" },
    accent: { color: "#10B981", name: "Emerald 500" }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-violet-100 p-3 rounded-xl">
          <Palette className="h-8 w-8 text-violet-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Apply Color Palette</h2>
          <p className="text-gray-500">Create visual consistency with a professional color scheme</p>
        </div>
      </div>

      {/* Suggested Colors */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommended Color Scheme</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: suggestedColors.barChart.color }}></div>
              <div>
                <p className="font-medium text-gray-700">Bar Chart</p>
                <p className="text-xs text-gray-500">{suggestedColors.barChart.color}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Sales by Category</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: suggestedColors.columnChart.color }}></div>
              <div>
                <p className="font-medium text-gray-700">Column Chart</p>
                <p className="text-xs text-gray-500">{suggestedColors.columnChart.color}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Sales by Store</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: suggestedColors.tableHeader.color }}></div>
              <div>
                <p className="font-medium text-gray-700">Table Header</p>
                <p className="text-xs text-gray-500">{suggestedColors.tableHeader.color}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Product Sales Details</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: suggestedColors.accent.color }}></div>
              <div>
                <p className="font-medium text-gray-700">Accent Color</p>
                <p className="text-xs text-gray-500">{suggestedColors.accent.color}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Highlights & KPIs</p>
          </div>
        </div>
      </div>

      {/* How to Change Colors */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Pipette className="h-5 w-5 mr-2 text-blue-600" />
          Change Chart Colors
        </h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-blue-700 mb-3">For Bar/Column Charts:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select the chart</li>
              <li>2. Format pane → Visual → Bars/Columns</li>
              <li>3. Expand <strong>Colors</strong> section</li>
              <li>4. Click on the color swatch</li>
              <li>5. Choose from palette or enter hex code</li>
              <li>6. Example: <code className="bg-gray-100 px-2 py-0.5 rounded">#3B82F6</code></li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-3">For Table Header:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select the table</li>
              <li>2. Format pane → Visual → Style presets</li>
              <li>3. Or go to Column headers → Background color</li>
              <li>4. Choose amber/gold color</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Professional Palettes */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Alternative Professional Palettes</h3>
        
        <div className="space-y-4">
          {professionalPalettes.map((palette, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium text-gray-700">{palette.name}</p>
                  <p className="text-xs text-gray-500">{palette.description}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                {palette.colors.map((color, colorIndex) => (
                  <div key={colorIndex} className="flex flex-col items-center">
                    <div 
                      className="w-12 h-12 rounded-lg shadow-sm"
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="text-xs text-gray-400 mt-1">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="font-semibold text-gray-800 mb-4">Optional: Apply a Power BI Theme</h3>
        <p className="text-gray-600 mb-4">For consistent colors across all visuals:</p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">1.</span>
            <span className="text-gray-700">Go to <strong>View</strong> tab in ribbon</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">2.</span>
            <span className="text-gray-700">Click <strong>Themes</strong> dropdown</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">3.</span>
            <span className="text-gray-700">Choose a built-in theme or <strong>Browse for themes</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-purple-600 font-bold">4.</span>
            <span className="text-gray-700">Or <strong>Customize current theme</strong> to set your own colors</span>
          </div>
        </div>
      </div>

      {/* Color Best Practices */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-green-50 rounded-xl p-5 border border-green-200">
          <h4 className="font-medium text-green-800 mb-3">✓ Color Best Practices</h4>
          <ul className="text-sm text-green-700 space-y-2">
            <li>• Use 3-5 colors maximum</li>
            <li>• Keep related visuals similar</li>
            <li>• Ensure sufficient contrast</li>
            <li>• Consider colorblind users</li>
            <li>• Match brand colors if available</li>
          </ul>
        </div>
        <div className="bg-red-50 rounded-xl p-5 border border-red-200">
          <h4 className="font-medium text-red-800 mb-3">✗ Avoid These</h4>
          <ul className="text-sm text-red-700 space-y-2">
            <li>• Too many bright colors</li>
            <li>• Red/green combinations</li>
            <li>• Low contrast text</li>
            <li>• Random color choices</li>
            <li>• Neon or harsh colors</li>
          </ul>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Colors Applied</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dashboard now has a consistent, professional color scheme that enhances readability and visual appeal.
        </p>
      </div>
    </div>
  );
};

export default L3Step7ColorPalette;
