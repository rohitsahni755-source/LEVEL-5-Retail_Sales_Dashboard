import React from 'react';
import { Camera, Monitor, Table, GitBranch, CheckCircle2, Info } from 'lucide-react';

const Step8Screenshots: React.FC = () => {
  const screenshots = [
    {
      id: 1,
      title: "Imported Dataset Preview",
      icon: <Table className="h-6 w-6" />,
      description: "Capture the data preview dialog showing the imported CSV/Excel data",
      filename: "01_Data_Import_Preview.png",
      steps: [
        "Go to Get Data → Text/CSV",
        "Select your data file",
        "Capture the preview dialog before clicking Transform Data",
        "Use Win + Shift + S for screen snip"
      ],
      color: "blue"
    },
    {
      id: 2,
      title: "Power Query Editor View",
      icon: <Monitor className="h-6 w-6" />,
      description: "Capture the Power Query Editor showing all columns and applied steps",
      filename: "02_Power_Query_Editor.png",
      steps: [
        "Open Power Query Editor (Transform Data)",
        "Ensure all columns are visible",
        "Show Applied Steps pane on the right",
        "Enable Column Quality, Distribution, and Profile"
      ],
      color: "purple"
    },
    {
      id: 3,
      title: "Data Model View",
      icon: <GitBranch className="h-6 w-6" />,
      description: "Capture the Model view showing the table structure",
      filename: "03_Data_Model_View.png",
      steps: [
        "Click the Model view icon on the left sidebar",
        "Expand the table to show all columns",
        "Capture showing column names and data types",
        "Include any relationships if present"
      ],
      color: "green"
    },
    {
      id: 4,
      title: "Column Quality Statistics",
      icon: <Info className="h-6 w-6" />,
      description: "Capture column quality indicators showing valid, error, and empty values",
      filename: "04_Column_Quality.png",
      steps: [
        "In Power Query, go to View tab",
        "Enable Column Quality checkbox",
        "Capture showing percentage bars above columns",
        "Highlight any columns with errors or empty values"
      ],
      color: "amber"
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-pink-100 p-3 rounded-xl">
          <Camera className="h-8 w-8 text-pink-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 8: Capture Screenshots</h2>
          <p className="text-gray-500">Document your work with clear screenshots</p>
        </div>
      </div>

      {/* Screenshot Requirements */}
      <div className="grid md:grid-cols-2 gap-6">
        {screenshots.map((screenshot) => (
          <div key={screenshot.id} className={`bg-gradient-to-br from-${screenshot.color}-50 to-${screenshot.color}-100 rounded-2xl p-6 border border-${screenshot.color}-200`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className={`p-2 bg-${screenshot.color}-200 rounded-lg text-${screenshot.color}-700`}>
                {screenshot.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{screenshot.title}</h3>
                <code className="text-xs bg-white/60 px-2 py-1 rounded text-gray-600">{screenshot.filename}</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{screenshot.description}</p>
            <div className="bg-white/60 rounded-xl p-4">
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">How to Capture:</h4>
              <ol className="text-sm text-gray-700 space-y-1">
                {screenshot.steps.map((step, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-gray-400">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      {/* Screenshot Tips */}
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Camera className="h-5 w-5 mr-2 text-pink-600" />
          Screenshot Best Practices
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">Keyboard Shortcuts</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li><kbd className="bg-gray-100 px-2 py-0.5 rounded">Win + Shift + S</kbd> Screen Snip</li>
              <li><kbd className="bg-gray-100 px-2 py-0.5 rounded">Print Screen</kbd> Full Screen</li>
              <li><kbd className="bg-gray-100 px-2 py-0.5 rounded">Alt + Print Screen</kbd> Active Window</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">Quality Tips</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Use high resolution (1920x1080+)</li>
              <li>• Save as PNG for clarity</li>
              <li>• Avoid compressing images</li>
              <li>• Capture full interface elements</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">Naming Convention</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Number screenshots (01, 02, 03)</li>
              <li>• Use descriptive names</li>
              <li>• Include date if needed</li>
              <li>• Avoid spaces (use underscores)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* File Structure */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Save Screenshots to:</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="text-green-400">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-6 space-y-1">
            <div className="text-blue-400">└── 📁 Screenshots/</div>
            <div className="ml-8 space-y-1 text-gray-300">
              <div>├── 📷 01_Data_Import_Preview.png</div>
              <div>├── 📷 02_Power_Query_Editor.png</div>
              <div>├── 📷 03_Data_Model_View.png</div>
              <div>└── 📷 04_Column_Quality.png</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Documentation Value</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Screenshots serve as visual proof of your work and help reviewers understand your process. They're also useful for troubleshooting and creating training materials.
        </p>
      </div>
    </div>
  );
};

export default Step8Screenshots;
