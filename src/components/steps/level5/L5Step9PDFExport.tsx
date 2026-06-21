import { FileDown, CheckCircle2, FileText, Printer, ExternalLink } from 'lucide-react';

const L5Step9PDFExport: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-100 p-3 rounded-xl">
          <FileDown className="h-8 w-8 text-amber-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Export Dashboard as PDF</h2>
          <p className="text-gray-500">Create a presentation-ready document for stakeholders</p>
        </div>
      </div>

      {/* Export to PDF Steps */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Printer className="h-5 w-5 mr-2 text-amber-600" />
          Export to PDF
        </h3>
        <div className="space-y-4">
          {[
            { step: "Review dashboard one final time", detail: "Check all visuals, data, formatting, and interactions" },
            { step: "Go to File → Export → Export to PDF", detail: "This opens the PDF export dialog" },
            { step: "Select pages to export", detail: "Choose \"Executive Dashboard\" or all pages" },
            { step: "Choose export settings", detail: "Current values (not default), include hidden tabs if needed" },
            { step: "Click Export and choose save location", detail: "Save as Retail_Sales_Dashboard.pdf in your project folder" },
            { step: "Open and review the PDF", detail: "Verify all visuals appear correctly in the exported document" },
          ].map((item, i) => (
            <div key={i} className="flex items-center p-4 bg-white rounded-xl shadow-sm">
              <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: '#1F4E79' }}>{i + 1}</span>
              <div className="ml-4">
                <p className="font-medium text-gray-800">{item.step}</p>
                <p className="text-sm text-gray-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alternative Export Options */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <ExternalLink className="h-5 w-5 mr-2 text-blue-600" />
          Other Export Options
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Export to PDF</p>
            <p className="text-xs text-gray-500">Best for presentations</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Export to PowerPoint</p>
            <p className="text-xs text-gray-500">For slide decks</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <FileDown className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="font-medium text-gray-800">Publish to Web</p>
            <p className="text-xs text-gray-500">Share interactive link</p>
          </div>
        </div>
      </div>

      {/* PDF Save Location */}
      <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
        <p className="text-gray-400 mb-2">Save PDF to:</p>
        <div className="text-amber-400">📁 Retail_Sales_Dashboard/</div>
        <div className="ml-4 space-y-1">
          <div className="text-blue-400">├── 📁 Dataset/</div>
          <div className="text-blue-400">├── 📁 Screenshots/</div>
          <div className="text-blue-400">├── 📁 Documentation/</div>
          <div className="text-amber-400">├── 📄 Retail_Sales_Dashboard.pbix</div>
          <div className="text-red-400">└── 📄 Retail_Sales_Dashboard.pdf <span className="text-gray-500">← New!</span></div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">PDF Exported</span>
        </div>
        <p className="text-green-700 text-sm mt-2">Your dashboard is now available as a professional PDF document, ready for stakeholder presentations.</p>
      </div>
    </div>
  );
};

export default L5Step9PDFExport;
