import { MousePointerClick, CheckCircle2, ArrowRight, Link2, Unlink, Eye } from 'lucide-react';

const L4Step7Interactions: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-cyan-100 p-3 rounded-xl">
          <MousePointerClick className="h-8 w-8 text-cyan-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Configure Visual Interactions</h2>
          <p className="text-gray-500">Control how visuals filter each other</p>
        </div>
      </div>

      {/* What are Visual Interactions */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">What are Visual Interactions?</h3>
        <p className="text-gray-600 mb-4">
          When you click on a data point in one visual, it can filter, highlight, or have no effect on other visuals. 
          You can customize this behavior for each visual combination.
        </p>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-blue-200">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Eye className="h-5 w-5 text-blue-600" />
            </div>
            <p className="font-medium text-gray-800">Highlight</p>
            <p className="text-xs text-gray-500">Dims other data, highlights selected</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-green-200">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Link2 className="h-5 w-5 text-green-600" />
            </div>
            <p className="font-medium text-gray-800">Filter</p>
            <p className="text-xs text-gray-500">Shows only selected data</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-200">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Unlink className="h-5 w-5 text-gray-600" />
            </div>
            <p className="font-medium text-gray-800">None</p>
            <p className="text-xs text-gray-500">No interaction effect</p>
          </div>
        </div>
      </div>

      {/* Access Edit Interactions */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Access Edit Interactions Mode</h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Select any visual on your page</p>
              <p className="text-sm text-gray-500">Click on the Top Products chart, for example</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Go to Format tab in the ribbon</p>
              <p className="text-sm text-gray-500">The Format tab appears when a visual is selected</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click "Edit interactions"</p>
              <p className="text-sm text-gray-500">Icons appear on other visuals</p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 bg-purple-100 rounded-lg p-3">
          <p className="text-sm text-purple-800">
            <strong>Note:</strong> When Edit Interactions is active, you'll see filter/highlight/none icons appear above each other visual.
          </p>
        </div>
      </div>

      {/* Interaction Icons */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Understanding Interaction Icons</h3>
        
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="bg-white rounded-lg p-3 border border-gray-200 mb-2">
                <div className="flex space-x-2 justify-center">
                  <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">▬</div>
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">🔍</div>
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">⊘</div>
                </div>
              </div>
              <p className="text-xs text-blue-600 font-medium">Highlight Selected</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-lg p-3 border border-gray-200 mb-2">
                <div className="flex space-x-2 justify-center">
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">▬</div>
                  <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center text-white text-xs">🔍</div>
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">⊘</div>
                </div>
              </div>
              <p className="text-xs text-green-600 font-medium">Filter Selected</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-lg p-3 border border-gray-200 mb-2">
                <div className="flex space-x-2 justify-center">
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">▬</div>
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">🔍</div>
                  <div className="w-6 h-6 bg-gray-500 rounded flex items-center justify-center text-white text-xs">⊘</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 font-medium">No Interaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Settings */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="font-semibold text-gray-800 mb-4">Recommended Interaction Settings</h3>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-2">Slicers → All Visuals</h4>
            <p className="text-sm text-gray-600">
              <strong>Filter</strong> - Slicers should filter all charts and KPIs (this is default behavior)
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-2">Top Products Chart → Other Charts</h4>
            <p className="text-sm text-gray-600">
              <strong>Highlight</strong> - Clicking a product highlights related data in trend chart
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-green-700 mb-2">Sales Trend → KPI Cards</h4>
            <p className="text-sm text-gray-600">
              <strong>None</strong> - KPIs should always show totals, not filtered by chart clicks
            </p>
          </div>
        </div>
      </div>

      {/* Step by Step Example */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="font-semibold text-gray-800 mb-4">Example: Disable KPI Filtering</h3>
        <p className="text-gray-600 mb-4">
          Prevent KPI cards from being filtered when clicking on charts:
        </p>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">1.</span>
            <span className="text-gray-700">Select the <strong>Top Products</strong> bar chart</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">2.</span>
            <span className="text-gray-700">Click <strong>Format</strong> → <strong>Edit interactions</strong></span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">3.</span>
            <span className="text-gray-700">On each KPI card, click the <strong>None</strong> icon (circle with line)</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">4.</span>
            <span className="text-gray-700">Repeat for the <strong>Sales Trend</strong> chart</span>
          </div>
          <div className="flex items-start space-x-3 bg-white rounded-lg p-3">
            <span className="text-amber-600 font-bold">5.</span>
            <span className="text-gray-700">Click <strong>Edit interactions</strong> again to exit mode</span>
          </div>
        </div>
      </div>

      {/* Test Interactions */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Test Your Interactions</h3>
        <p className="text-gray-600 mb-4">After configuring, test the interactions:</p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h4 className="font-medium text-blue-700 mb-2">✓ Test Slicers</h4>
            <p className="text-sm text-gray-600">Select a category - all visuals should filter</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h4 className="font-medium text-purple-700 mb-2">✓ Test Chart Clicks</h4>
            <p className="text-sm text-gray-600">Click a bar - trend should highlight, KPIs unchanged</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h4 className="font-medium text-green-700 mb-2">✓ Test Clear</h4>
            <p className="text-sm text-gray-600">Click empty area to clear selections</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h4 className="font-medium text-amber-700 mb-2">✓ Multi-Select</h4>
            <p className="text-sm text-gray-600">Ctrl+Click to select multiple values</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Interactions Configured</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Visual interactions are now optimized. Slicers filter everything, charts highlight each other, but KPIs remain unaffected by chart clicks.
        </p>
      </div>
    </div>
  );
};

export default L4Step7Interactions;
