import { Paintbrush, CheckCircle2, Type, DollarSign, Tag } from 'lucide-react';

const L3Step6Formatting: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-pink-100 p-3 rounded-xl">
          <Paintbrush className="h-8 w-8 text-pink-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 6: Format Visuals</h2>
          <p className="text-gray-500">Add titles, data labels, and professional formatting</p>
        </div>
      </div>

      {/* Format Pane Overview */}
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Accessing the Format Pane</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-pink-700 mb-2">Method 1: Format Icon</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select any visual</li>
              <li>2. Click the paint roller icon in Visualizations pane</li>
              <li>3. Format options appear below</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-pink-700 mb-2">Method 2: Format Tab</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select any visual</li>
              <li>2. Go to Format tab in ribbon</li>
              <li>3. Access quick formatting options</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Add Titles */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Tag className="h-5 w-5 mr-2 text-blue-600" />
          Add Clear Titles to Each Visual
        </h3>
        
        <div className="space-y-4">
          {[
            { visual: "Bar Chart", title: "Sales by Product Category", color: "blue" },
            { visual: "Column Chart", title: "Sales by Store", color: "purple" },
            { visual: "Table", title: "Product Sales Details", color: "amber" },
          ].map((item, index) => (
            <div key={index} className={`bg-white rounded-xl p-4 border border-${item.color}-200`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-${item.color}-700 font-medium`}>{item.visual}</span>
                <span className="text-gray-400">→</span>
                <code className={`bg-${item.color}-100 text-${item.color}-700 px-3 py-1 rounded-lg text-sm`}>
                  {item.title}
                </code>
              </div>
              <ol className="text-sm text-gray-600 space-y-1">
                <li>1. Select the visual</li>
                <li>2. Format pane → General → Title</li>
                <li>3. Turn Title <strong>ON</strong></li>
                <li>4. Enter: <strong>"{item.title}"</strong></li>
                <li>5. Set font size: <strong>14-16pt</strong></li>
                <li>6. Make it <strong>Bold</strong></li>
              </ol>
            </div>
          ))}
        </div>
      </div>

      {/* Enable Data Labels */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Type className="h-5 w-5 mr-2 text-green-600" />
          Enable Data Labels on Charts
        </h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-3">For Bar Chart & Column Chart:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">1.</span>
                <span>Select the chart</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">2.</span>
                <span>Format pane → Visual → Data labels</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">3.</span>
                <span>Turn Data labels <strong>ON</strong></span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">4.</span>
                <span>Position: <strong>Outside end</strong> (for bar) or <strong>Outside</strong> (for column)</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">5.</span>
                <span>Display units: <strong>Auto</strong> or <strong>Thousands</strong></span>
              </li>
            </ol>
          </div>
          
          <div className="bg-green-100 rounded-lg p-4">
            <p className="text-sm text-green-700">
              <strong>Result:</strong> Each bar/column will show its sales value directly on the chart, making it easier to read exact figures.
            </p>
          </div>
        </div>
      </div>

      {/* Format Currency */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <DollarSign className="h-5 w-5 mr-2 text-amber-600" />
          Format Currency Values
        </h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-3">For Total Sales Column in Table:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select the table visual</li>
              <li>2. In Fields pane, click on <strong>Total Sales</strong></li>
              <li>3. Go to Column tools tab → Format</li>
              <li>4. Select <strong>Currency ($)</strong></li>
              <li>5. Set decimal places: <strong>2</strong></li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-amber-700 mb-3">Alternative: In Data Model</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Go to Model view (or Data view)</li>
              <li>2. Select Total Sales column</li>
              <li>3. In Properties pane → Format</li>
              <li>4. Choose Currency format</li>
            </ol>
          </div>
        </div>
        
        <div className="mt-4 bg-amber-100 rounded-lg p-3">
          <p className="text-sm text-amber-800">
            <strong>Before:</strong> 27500 → <strong>After:</strong> $27,500.00
          </p>
        </div>
      </div>

      {/* Font Settings */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Recommended Font Settings</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-700 mb-2">Titles</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 14-16pt</li>
              <li>Style: Bold</li>
              <li>Color: Dark gray</li>
            </ul>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-700 mb-2">Data Labels</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 9-10pt</li>
              <li>Style: Regular</li>
              <li>Color: Auto/Black</li>
            </ul>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-700 mb-2">Table Values</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Font: Segoe UI</li>
              <li>Size: 10-11pt</li>
              <li>Style: Regular</li>
              <li>Alignment: Left/Right</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Formatting Checklist */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-3">Formatting Checklist</h4>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "✓ All visuals have clear titles",
            "✓ Data labels enabled on charts",
            "✓ Currency formatted with $ symbol",
            "✓ Consistent font family used",
            "✓ Readable font sizes",
            "✓ Numbers aligned right in table",
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white rounded-lg p-2 text-sm text-gray-700">
              <span className="text-green-500">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Formatting Applied</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your visuals now have professional formatting with clear titles, data labels, and consistent currency formatting.
        </p>
      </div>
    </div>
  );
};

export default L3Step6Formatting;
