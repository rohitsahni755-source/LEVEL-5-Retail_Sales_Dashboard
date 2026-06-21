import { Target, CheckCircle2, ArrowRight, DollarSign, Package, Store, ShoppingBag } from 'lucide-react';

const L4Step4KPICards: React.FC = () => {
  const kpis = [
    { title: "Total Sales", value: "$86,904.50", field: "Total Sales", icon: DollarSign, color: "green", aggregation: "Sum" },
    { title: "Total Quantity", value: "858", field: "Quantity Sold", icon: Package, color: "blue", aggregation: "Sum" },
    { title: "Number of Stores", value: "5", field: "Store Name", icon: Store, color: "purple", aggregation: "Count Distinct" },
    { title: "Number of Products", value: "23", field: "Product Name", icon: ShoppingBag, color: "amber", aggregation: "Count Distinct" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <Target className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Create KPI Cards</h2>
          <p className="text-gray-500">Display key metrics with card visuals</p>
        </div>
      </div>

      {/* KPI Preview */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6">
        <p className="text-gray-400 text-sm mb-4">Expected KPI Cards:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpis.map((kpi, index) => (
            <div key={index} className={`bg-gradient-to-br from-${kpi.color}-500 to-${kpi.color}-600 rounded-xl p-4 text-white`}>
              <div className="flex items-center justify-between mb-2">
                <kpi.icon className="h-6 w-6 opacity-80" />
                <span className="text-xs opacity-70">{kpi.aggregation}</span>
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="text-sm opacity-80">{kpi.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Create First KPI - Total Sales */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <DollarSign className="h-5 w-5 mr-2 text-green-600" />
          Create Total Sales Card
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">1</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Click "Card" visual in Visualizations pane</p>
              <p className="text-sm text-gray-500">It shows a single large number</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">2</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Drag "Total Sales" to Fields</p>
              <p className="text-sm text-gray-500">Power BI will sum the values automatically</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">3</span>
            <ArrowRight className="mx-3 text-gray-400" />
            <div>
              <p className="font-medium text-gray-800">Format the card</p>
              <div className="text-sm text-gray-500 mt-1 space-y-1">
                <p>• Add title: "Total Sales"</p>
                <p>• Format as currency</p>
                <p>• Increase font size</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Other KPIs */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Create Remaining KPI Cards</h3>
        
        <div className="space-y-4">
          {/* Total Quantity */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 className="font-medium text-blue-700 mb-2 flex items-center">
              <Package className="h-4 w-4 mr-2" />
              Total Quantity Sold
            </h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Add new Card visual</li>
              <li>2. Drag "Quantity Sold" to Fields</li>
              <li>3. Aggregation will be Sum (default)</li>
              <li>4. Title: "Total Quantity"</li>
            </ol>
          </div>
          
          {/* Number of Stores */}
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <h4 className="font-medium text-purple-700 mb-2 flex items-center">
              <Store className="h-4 w-4 mr-2" />
              Number of Stores
            </h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Add new Card visual</li>
              <li>2. Drag "Store Name" to Fields</li>
              <li>3. Click dropdown on field → <strong>Count (Distinct)</strong></li>
              <li>4. Title: "Total Stores"</li>
            </ol>
            <div className="mt-2 p-2 bg-purple-100 rounded text-xs text-purple-700">
              <strong>Important:</strong> Use "Count (Distinct)" to count unique stores, not total rows
            </div>
          </div>
          
          {/* Number of Products */}
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
            <h4 className="font-medium text-amber-700 mb-2 flex items-center">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Number of Products
            </h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Add new Card visual</li>
              <li>2. Drag "Product Name" to Fields</li>
              <li>3. Click dropdown → <strong>Count (Distinct)</strong></li>
              <li>4. Title: "Total Products"</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Format Cards */}
      <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
        <h3 className="font-semibold text-gray-800 mb-4">Format KPI Cards</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-rose-700 mb-2">Callout Value</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>• Font size: 28-36pt</li>
              <li>• Font color: Dark or themed</li>
              <li>• Display units: Auto or None</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-rose-700 mb-2">Category Label</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>• Turn ON to show field name</li>
              <li>• Font size: 10-12pt</li>
              <li>• Or use Title instead</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Arrange Cards */}
      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-sm text-gray-500 mb-3">Arrange KPI Cards in a Row:</p>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          {/* Slicers Row */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs text-blue-600">Category</div>
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs text-blue-600">Store Name</div>
            <div className="flex-1 bg-blue-50 rounded p-2 text-center text-xs text-blue-600">Order Date</div>
          </div>
          {/* KPIs Row */}
          <div className="flex space-x-2 mb-3">
            <div className="flex-1 bg-green-100 rounded p-3 text-center border-2 border-green-300">
              <p className="text-lg font-bold text-green-700">$86.9K</p>
              <p className="text-xs text-green-600">Total Sales</p>
            </div>
            <div className="flex-1 bg-blue-100 rounded p-3 text-center border-2 border-blue-300">
              <p className="text-lg font-bold text-blue-700">858</p>
              <p className="text-xs text-blue-600">Quantity</p>
            </div>
            <div className="flex-1 bg-purple-100 rounded p-3 text-center border-2 border-purple-300">
              <p className="text-lg font-bold text-purple-700">5</p>
              <p className="text-xs text-purple-600">Stores</p>
            </div>
            <div className="flex-1 bg-amber-100 rounded p-3 text-center border-2 border-amber-300">
              <p className="text-lg font-bold text-amber-700">23</p>
              <p className="text-xs text-amber-600">Products</p>
            </div>
          </div>
          {/* Charts placeholder */}
          <div className="h-16 bg-gray-100 rounded flex items-center justify-center border-2 border-dashed border-gray-300">
            <span className="text-sm text-gray-400">Charts (Next Steps)</span>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">KPI Cards Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Four KPI cards now show key metrics. These will update dynamically when users interact with slicers!
        </p>
      </div>
    </div>
  );
};

export default L4Step4KPICards;
