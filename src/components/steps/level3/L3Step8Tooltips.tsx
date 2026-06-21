import { MessageSquare, CheckCircle2, MousePointer, Eye } from 'lucide-react';

const L3Step8Tooltips: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-cyan-100 p-3 rounded-xl">
          <MessageSquare className="h-8 w-8 text-cyan-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Configure Tooltips</h2>
          <p className="text-gray-500">Add informative hover details to enhance user experience</p>
        </div>
      </div>

      {/* What are Tooltips */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <MousePointer className="h-5 w-5 mr-2 text-cyan-600" />
          What are Tooltips?
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 mb-4">
              Tooltips are pop-up boxes that appear when users hover over data points in your visuals. They provide additional context without cluttering the main view.
            </p>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Example tooltip on hover:</p>
              <div className="bg-gray-900 text-white p-3 rounded-lg text-sm">
                <p><strong>Category:</strong> Electronics</p>
                <p><strong>Total Sales:</strong> $39,254.50</p>
                <p><strong>% of Total:</strong> 45%</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-cyan-200">
            <h4 className="font-medium text-cyan-700 mb-3">Tooltips Help Users:</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="text-cyan-500">→</span>
                <span>See exact values without labels</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-cyan-500">→</span>
                <span>View additional related data</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-cyan-500">→</span>
                <span>Explore data interactively</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-cyan-500">→</span>
                <span>Get context for each data point</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Default Tooltips */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Eye className="h-5 w-5 mr-2 text-gray-600" />
          Default Tooltips (Already Active)
        </h3>
        <p className="text-gray-600 mb-4">
          Power BI automatically shows tooltips for all visuals. By default, tooltips display the fields used in your visualization.
        </p>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="font-medium text-blue-700 mb-2">Bar Chart Tooltip</p>
            <div className="bg-white rounded p-2 text-sm text-gray-600">
              <p>Category: Electronics</p>
              <p>Total Sales: $39,254.50</p>
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="font-medium text-purple-700 mb-2">Column Chart Tooltip</p>
            <div className="bg-white rounded p-2 text-sm text-gray-600">
              <p>Store: TechMart Central</p>
              <p>Total Sales: $18,754.50</p>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <p className="font-medium text-amber-700 mb-2">Table Row Hover</p>
            <div className="bg-white rounded p-2 text-sm text-gray-600">
              <p>Full row highlights</p>
              <p>on mouse hover</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Fields to Tooltips */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Add Extra Fields to Tooltips</h3>
        <p className="text-gray-600 mb-4">
          You can add additional information to tooltips without showing it in the main visual.
        </p>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-3">For Bar Chart (Sales by Category):</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select the bar chart</li>
              <li>2. In the Build visual pane (Fields)</li>
              <li>3. Find the <strong>Tooltips</strong> well</li>
              <li>4. Drag <strong>Quantity Sold</strong> to Tooltips</li>
              <li>5. Now hover shows Category, Total Sales, AND Quantity Sold</li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-purple-700 mb-3">For Column Chart (Sales by Store):</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select the column chart</li>
              <li>2. Drag <strong>Region</strong> to Tooltips</li>
              <li>3. Drag <strong>Quantity Sold</strong> to Tooltips</li>
              <li>4. Hover now shows Store, Sales, Region, and Quantity</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Customize Tooltip Appearance */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="font-semibold text-gray-800 mb-4">Customize Tooltip Appearance</h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-3">Format Tooltip Settings:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select a visual</li>
              <li>2. Format pane → General → Tooltips</li>
              <li>3. Options available:
                <ul className="ml-4 mt-1 space-y-1">
                  <li>• <strong>Type:</strong> Default or Report page</li>
                  <li>• <strong>Values:</strong> On/Off</li>
                  <li>• <strong>Title:</strong> On/Off</li>
                  <li>• <strong>Background:</strong> Color</li>
                  <li>• <strong>Text:</strong> Font and size</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Enhanced Tooltips Preview */}
      <div className="bg-gray-900 rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4">Enhanced Tooltip Example</h3>
        <div className="flex items-start space-x-8">
          <div className="flex-1">
            <p className="text-gray-400 text-sm mb-3">When hovering over "Electronics" bar:</p>
            <div className="bg-white rounded-lg p-4 shadow-lg max-w-xs">
              <div className="border-b border-gray-200 pb-2 mb-2">
                <p className="font-bold text-gray-800">Electronics</p>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Sales</span>
                  <span className="font-medium text-gray-800">$39,254.50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Quantity Sold</span>
                  <span className="font-medium text-gray-800">324</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">% of Total</span>
                  <span className="font-medium text-green-600">45.2%</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-gray-400 text-sm mb-3">When hovering over "TechMart" column:</p>
            <div className="bg-white rounded-lg p-4 shadow-lg max-w-xs">
              <div className="border-b border-gray-200 pb-2 mb-2">
                <p className="font-bold text-gray-800">TechMart Central</p>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Sales</span>
                  <span className="font-medium text-gray-800">$18,754.50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Region</span>
                  <span className="font-medium text-gray-800">North</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Quantity</span>
                  <span className="font-medium text-gray-800">174</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tooltip Best Practices */}
      <div className="bg-cyan-50 rounded-xl p-5 border border-cyan-200">
        <h4 className="font-medium text-cyan-800 mb-3">Tooltip Best Practices</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <ul className="text-cyan-700 space-y-1">
            <li>✓ Keep tooltips concise (3-5 fields max)</li>
            <li>✓ Show relevant supplementary data</li>
            <li>✓ Use consistent formatting</li>
          </ul>
          <ul className="text-cyan-700 space-y-1">
            <li>✓ Format numbers consistently</li>
            <li>✓ Test on all visuals</li>
            <li>✓ Consider adding percentages</li>
          </ul>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Tooltips Configured</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your visuals now have enhanced tooltips that provide additional context when users hover over data points.
        </p>
      </div>
    </div>
  );
};

export default L3Step8Tooltips;
