import { LayoutGrid, CheckCircle2, Maximize2, AlignCenter, Move } from 'lucide-react';

const L3Step9Layout: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <LayoutGrid className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Optimize Layout</h2>
          <p className="text-gray-500">Ensure visuals are responsive and properly aligned</p>
        </div>
      </div>

      {/* Final Layout Preview */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Final Dashboard Layout</h3>
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="aspect-video bg-white rounded-lg border-2 border-gray-300 p-4 relative">
            {/* Title */}
            <div className="text-center mb-4">
              <p className="text-sm font-bold text-gray-700">Sales Overview</p>
            </div>
            
            {/* Top Row - Charts */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-100 rounded-lg p-3 h-32 flex flex-col">
                <p className="text-xs font-semibold text-blue-700 mb-2">Sales by Product Category</p>
                <div className="flex-1 flex flex-col justify-center space-y-2">
                  <div className="flex items-center">
                    <span className="text-xs text-gray-500 w-16">Electronics</span>
                    <div className="flex-1 h-4 bg-blue-200 rounded-r">
                      <div className="h-4 bg-blue-500 rounded-r" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs text-gray-500 w-16">Furniture</span>
                    <div className="flex-1 h-4 bg-blue-200 rounded-r">
                      <div className="h-4 bg-blue-500 rounded-r" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs text-gray-500 w-16">Stationery</span>
                    <div className="flex-1 h-4 bg-blue-200 rounded-r">
                      <div className="h-4 bg-blue-500 rounded-r" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-100 rounded-lg p-3 h-32 flex flex-col">
                <p className="text-xs font-semibold text-purple-700 mb-2">Sales by Store</p>
                <div className="flex-1 flex items-end justify-around">
                  <div className="bg-purple-400 w-6 rounded-t" style={{ height: '70%' }}></div>
                  <div className="bg-purple-400 w-6 rounded-t" style={{ height: '60%' }}></div>
                  <div className="bg-purple-400 w-6 rounded-t" style={{ height: '55%' }}></div>
                  <div className="bg-purple-400 w-6 rounded-t" style={{ height: '45%' }}></div>
                  <div className="bg-purple-400 w-6 rounded-t" style={{ height: '25%' }}></div>
                </div>
              </div>
            </div>
            
            {/* Bottom Row - Table */}
            <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
              <p className="text-xs font-semibold text-amber-700 mb-2">Product Sales Details</p>
              <div className="overflow-hidden">
                <div className="flex text-xs">
                  <div className="flex-1 font-semibold text-gray-600">Product</div>
                  <div className="flex-1 font-semibold text-gray-600">Category</div>
                  <div className="w-16 font-semibold text-gray-600 text-right">Qty</div>
                  <div className="w-20 font-semibold text-gray-600 text-right">Sales</div>
                </div>
                <div className="flex text-xs mt-1">
                  <div className="flex-1 text-gray-500">Standing Desk</div>
                  <div className="flex-1 text-gray-500">Furniture</div>
                  <div className="w-16 text-gray-500 text-right">11</div>
                  <div className="w-20 text-gray-500 text-right">$27,500</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alignment Tools */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <AlignCenter className="h-5 w-5 mr-2 text-indigo-600" />
          Align and Distribute Visuals
        </h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-3">Using Format Tab:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. Select multiple visuals (Ctrl+Click each one)</li>
              <li>2. Go to <strong>Format</strong> tab in ribbon</li>
              <li>3. Use alignment buttons:
                <ul className="ml-4 mt-1 space-y-1 text-gray-500">
                  <li>• Align left / center / right</li>
                  <li>• Align top / middle / bottom</li>
                  <li>• Distribute horizontally / vertically</li>
                </ul>
              </li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-indigo-700 mb-3">Using Snap to Grid:</h4>
            <ol className="text-sm text-gray-600 space-y-2">
              <li>1. View tab → Show Gridlines (turn on)</li>
              <li>2. View tab → Snap to Grid (turn on)</li>
              <li>3. Drag visuals - they'll snap to alignment</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Resize Tips */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Maximize2 className="h-5 w-5 mr-2 text-green-600" />
          Resize Visuals Properly
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-2">Drag Corners</h4>
            <p className="text-sm text-gray-600">
              Click and drag the corner handles to resize while maintaining aspect ratio.
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-2">Precise Size</h4>
            <p className="text-sm text-gray-600">
              Format pane → General → Properties → Size to enter exact width/height.
            </p>
          </div>
        </div>
        
        <div className="mt-4 bg-green-100 rounded-lg p-3">
          <p className="text-sm text-green-700">
            <strong>Tip:</strong> Make both charts the same height for a balanced look. The table can span the full width below.
          </p>
        </div>
      </div>

      {/* Position Guidelines */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Move className="h-5 w-5 mr-2 text-gray-600" />
          Recommended Positions
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Visual</th>
                <th className="px-4 py-2 text-left">Position</th>
                <th className="px-4 py-2 text-left">Suggested Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-4 py-3 font-medium text-blue-700">Bar Chart</td>
                <td className="px-4 py-3 text-gray-600">Top Left</td>
                <td className="px-4 py-3 text-gray-500">Width: 50%, Height: 40%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-purple-700">Column Chart</td>
                <td className="px-4 py-3 text-gray-600">Top Right</td>
                <td className="px-4 py-3 text-gray-500">Width: 50%, Height: 40%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-amber-700">Table</td>
                <td className="px-4 py-3 text-gray-600">Bottom (Full Width)</td>
                <td className="px-4 py-3 text-gray-500">Width: 100%, Height: 50%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Spacing Tips */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-3">Layout Best Practices</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <ul className="space-y-2">
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Leave consistent margins (8-16px)</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Equal spacing between visuals</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Align edges of adjacent visuals</span>
            </li>
          </ul>
          <ul className="space-y-2">
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Don't overlap visuals</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Leave room for titles</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-500">✓</span>
              <span>Consider scrolling on table</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Responsive Check */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <LayoutGrid className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Responsive Check</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          Preview your report at different sizes using View → Page View → Fit to Page / Actual Size. Ensure visuals remain readable at different zoom levels.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Layout Optimized</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Your dashboard layout is now clean, aligned, and professional. All visuals fit properly within the report page.
        </p>
      </div>
    </div>
  );
};

export default L3Step9Layout;
