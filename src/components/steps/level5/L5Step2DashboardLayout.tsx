import { Layout, CheckCircle2, Plus, Move, AlignCenter } from 'lucide-react';

const L5Step2DashboardLayout: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-sky-100 p-3 rounded-xl">
          <Layout className="h-8 w-8 text-sky-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 2: Create Executive Dashboard Layout</h2>
          <p className="text-gray-500">Set up the page and plan visual placement</p>
        </div>
      </div>

      {/* Create New Page */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Plus className="h-5 w-5 mr-2 text-sky-600" />
          Create "Executive Dashboard" Page
        </h3>
        <div className="space-y-3">
          {[
            "Right-click the page tabs at the bottom → New Page",
            "Double-click the new tab → Rename to \"Executive Dashboard\"",
            "Format pane → Canvas background → Set to #F5F7FA",
            "Format pane → Page information → Set size to 16:9 (1920 × 1080)",
          ].map((step, i) => (
            <div key={i} className="flex items-start space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <span className="flex-shrink-0 w-7 h-7 bg-sky-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
              <span className="text-gray-700 text-sm">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Layout Plan */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Move className="h-5 w-5 mr-2 text-sky-600" />
          Dashboard Layout Plan
        </h3>
        <div className="bg-gray-100 rounded-xl p-4">
          <div className="aspect-video bg-white rounded-lg border-2 border-dashed border-gray-300 p-3" style={{ backgroundColor: '#F5F7FA' }}>
            {/* Dashboard Title */}
            <div className="text-center mb-3 pb-2 border-b-2 border-gray-200">
              <span className="text-sm font-bold text-gray-700">📊 Retail Sales Performance Dashboard</span>
            </div>
            
            {/* KPIs Row */}
            <div className="flex space-x-2 mb-3">
              <div className="flex-1 rounded p-2 text-center text-white text-xs" style={{ backgroundColor: '#1F4E79' }}>Total Sales<br/><span className="text-base font-bold">$86.9K</span></div>
              <div className="flex-1 rounded p-2 text-center text-white text-xs" style={{ backgroundColor: '#1F4E79' }}>Quantity<br/><span className="text-base font-bold">858</span></div>
              <div className="flex-1 rounded p-2 text-center text-white text-xs" style={{ backgroundColor: '#1F4E79' }}>Products<br/><span className="text-base font-bold">23</span></div>
              <div className="flex-1 rounded p-2 text-center text-white text-xs" style={{ backgroundColor: '#1F4E79' }}>Stores<br/><span className="text-base font-bold">5</span></div>
            </div>

            {/* Slicers + Charts */}
            <div className="flex space-x-2 mb-2">
              <div className="w-1/5 space-y-1">
                <div className="rounded p-1 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>🔽 Category</div>
                <div className="rounded p-1 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>🔽 Store</div>
                <div className="rounded p-1 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>📅 Date</div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2">
                <div className="rounded p-2 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>📊 Sales by Category</div>
                <div className="rounded p-2 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>📈 Sales by Store</div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex space-x-2">
              <div className="flex-1 rounded p-2 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>🏆 Top 10 Products</div>
              <div className="flex-1 rounded p-2 text-center text-xs border" style={{ backgroundColor: '#D9EAF7' }}>📈 Monthly Sales Trend</div>
            </div>

            {/* Table */}
            <div className="mt-2 rounded p-2 text-center text-xs border" style={{ backgroundColor: '#F39C12', color: 'white' }}>📋 Product Sales Table</div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-3">Layout: Title → KPIs → Slicers + Charts → Table</p>
        </div>
      </div>

      {/* Alignment Guide */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <AlignCenter className="h-5 w-5 mr-2 text-purple-600" />
          Alignment & Spacing Rules
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 text-sm">
            <p className="font-medium text-gray-700">Margins</p>
            <p className="text-gray-500">16px from canvas edges</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-sm">
            <p className="font-medium text-gray-700">Spacing</p>
            <p className="text-gray-500">12px between visuals</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-sm">
            <p className="font-medium text-gray-700">Alignment</p>
            <p className="text-gray-500">Use Format → Align tools</p>
          </div>
        </div>
      </div>

      {/* Page Tabs */}
      <div className="bg-gray-900 rounded-xl p-4">
        <p className="text-gray-400 text-sm mb-3">Your page tabs:</p>
        <div className="flex items-center space-x-1">
          <div className="bg-gray-700 text-gray-300 px-3 py-1.5 rounded-t text-xs">Sales Overview</div>
          <div className="bg-gray-700 text-gray-300 px-3 py-1.5 rounded-t text-xs">Interactive Insights</div>
          <div className="bg-sky-600 text-white px-3 py-1.5 rounded-t text-xs font-medium">Executive Dashboard</div>
          <div className="bg-gray-800 text-gray-400 px-2 py-1.5 rounded-t text-xs">+</div>
        </div>
        <div className="bg-gray-800 h-7 rounded-b-lg"></div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Page Ready</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          "Executive Dashboard" page is created with the professional theme and layout planned. Now let's populate it with visuals!
        </p>
      </div>
    </div>
  );
};

export default L5Step2DashboardLayout;
