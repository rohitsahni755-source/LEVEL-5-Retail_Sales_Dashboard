import { Target, CheckCircle2, DollarSign, Package, Store, ShoppingBag, ArrowRight } from 'lucide-react';

const L5Step3KPISection: React.FC = () => {
  const kpis = [
    { label: "Total Sales", value: "$86,904.50", field: "Total Sales", icon: DollarSign, color: "#1F4E79" },
    { label: "Quantity Sold", value: "858", field: "Quantity Sold", icon: Package, color: "#1F4E79" },
    { label: "Total Products", value: "23", field: "Product Name", icon: ShoppingBag, color: "#1F4E79" },
    { label: "Total Stores", value: "5", field: "Store Name", icon: Store, color: "#1F4E79" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <Target className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 3: Create KPI Cards</h2>
          <p className="text-gray-500">Display key metrics with professional card visuals</p>
        </div>
      </div>

      {/* KPI Preview */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <p className="text-x font-semibold text-gray-500 uppercase tracking-wider mb-4">Key Performance Indicators</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => (
            <div key={i} className="rounded-xl p-5 text-white text-center shadow-lg" style={{ backgroundColor: kpi.color }}>
              <kpi.icon className="h-6 w-6 mx-auto mb-2 opacity-70" />
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="text-xs opacity-80 mt-1">{kpi.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-Step */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Create the KPI Section</h3>
        <div className="space-y-4">
          {[
            { step: "Add a Text Box for section heading \"Key Performance Indicators\"", icon: "1" },
            { step: "Add 4 Card visuals for each KPI metric", icon: "2" },
            { step: "Drag correct fields: Total Sales, Quantity Sold, Product Name (Count Distinct), Store Name (Count Distinct)", icon: "3" },
            { step: "Format cards: Background #1F4E79, White text, bold values", icon: "4" },
          ].map((item, i) => (
            <div key={i} className="flex items-center p-4 bg-white rounded-xl shadow-sm">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">{item.icon}</span>
              <ArrowRight className="mx-3 text-gray-400 h-4 w-4" />
              <span className="text-sm text-gray-700">{item.step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Count Distinct Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="font-semibold text-amber-800">⚠️ Important: Count Distinct</p>
        <p className="text-amber-700 text-sm mt-1">
          For <strong>Total Products</strong> and <strong>Total Stores</strong>, click the field dropdown → choose <strong>Count (Distinct)</strong>. This counts unique products/stores, not total rows.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">KPI Section Created</span>
        </div>
        <p className="text-green-700 text-sm mt-2">Four professional KPI cards now show key business metrics. They'll update dynamically with slicer interactions.</p>
      </div>
    </div>
  );
};

export default L5Step3KPISection;
