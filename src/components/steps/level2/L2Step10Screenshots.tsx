import { Camera, Monitor, CheckCircle2 } from 'lucide-react';

const L2Step10Screenshots: React.FC = () => {
  const screenshots = [
    {
      id: 1,
      title: "Power Query - Before Cleaning",
      filename: "L2_01_Before_Cleaning.png",
      description: "Capture the dataset with all issues visible",
      steps: [
        "Open Power Query Editor",
        "Ensure all rows are visible",
        "Show Column Quality indicators",
        "Capture before any transformations"
      ],
      color: "red"
    },
    {
      id: 2,
      title: "Power Query - After Cleaning",
      filename: "L2_02_After_Cleaning.png",
      description: "Capture the cleaned dataset",
      steps: [
        "Show all Applied Steps in right pane",
        "Display Column Quality (all 100%)",
        "Verify row count (23 rows)",
        "Capture after all transformations"
      ],
      color: "green"
    },
    {
      id: 3,
      title: "Applied Steps Panel",
      filename: "L2_03_Applied_Steps.png",
      description: "Document all transformation steps",
      steps: [
        "Expand Applied Steps pane",
        "Show all steps from Source to final",
        "Capture the complete transformation sequence",
        "Include step names and order"
      ],
      color: "blue"
    },
    {
      id: 4,
      title: "Calculated Column Creation",
      filename: "L2_04_Calculated_Column.png",
      description: "Show the DAX formula for Total Sales",
      steps: [
        "Go to Data view in Power BI",
        "Show the Total Sales column",
        "Display the DAX formula in formula bar",
        "Verify calculated values"
      ],
      color: "purple"
    },
    {
      id: 5,
      title: "Final Cleaned Dataset",
      filename: "L2_05_Final_Dataset.png",
      description: "Preview of the complete cleaned data",
      steps: [
        "Show all columns including Total Sales",
        "Display sample rows with clean data",
        "Verify all text is properly formatted",
        "Confirm dates are in correct format"
      ],
      color: "emerald"
    },
    {
      id: 6,
      title: "Data Model View",
      filename: "L2_06_Data_Model.png",
      description: "Updated model with new column",
      steps: [
        "Switch to Model view",
        "Expand the table to show all columns",
        "Highlight the new Total Sales column",
        "Show correct data types"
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
          <h2 className="text-2xl font-bold text-gray-900">Step 10: Capture Screenshots</h2>
          <p className="text-gray-500">Document Level 2 work with clear screenshots</p>
        </div>
      </div>

      {/* Screenshot Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {screenshots.map((screenshot) => (
          <div key={screenshot.id} className={`bg-gradient-to-br from-${screenshot.color}-50 to-${screenshot.color}-100 rounded-2xl p-5 border border-${screenshot.color}-200`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-8 h-8 bg-${screenshot.color}-500 text-white rounded-full flex items-center justify-center font-bold`}>
                {screenshot.id}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{screenshot.title}</h3>
                <code className="text-xs bg-white/60 px-2 py-0.5 rounded text-gray-600">{screenshot.filename}</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{screenshot.description}</p>
            <div className="bg-white/60 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">What to Capture:</p>
              <ul className="text-sm text-gray-700 space-y-1">
                {screenshot.steps.map((step, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-gray-400">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Screenshot Comparison */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Monitor className="h-5 w-5 mr-2 text-blue-600" />
          Before vs After Comparison
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 rounded-xl p-4 border border-red-200">
            <h4 className="font-medium text-red-700 mb-2">Before Screenshot Should Show:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 26 rows in the data</li>
              <li>• Column Quality with errors</li>
              <li>• Visible null values</li>
              <li>• Inconsistent text ("north", "EAST")</li>
            </ul>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <h4 className="font-medium text-green-700 mb-2">After Screenshot Should Show:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 23 rows (cleaned)</li>
              <li>• Column Quality all 100%</li>
              <li>• No null values</li>
              <li>• Proper Title Case text</li>
            </ul>
          </div>
        </div>
      </div>

      {/* File Structure */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Save Screenshots To:</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="text-amber-400">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-4">
            <div className="text-blue-400">└── 📁 Screenshots/</div>
            <div className="ml-6 space-y-1">
              <div className="text-gray-500">// Level 1 screenshots...</div>
              <div className="text-green-400">├── 📷 L2_01_Before_Cleaning.png</div>
              <div className="text-green-400">├── 📷 L2_02_After_Cleaning.png</div>
              <div className="text-green-400">├── 📷 L2_03_Applied_Steps.png</div>
              <div className="text-green-400">├── 📷 L2_04_Calculated_Column.png</div>
              <div className="text-green-400">├── 📷 L2_05_Final_Dataset.png</div>
              <div className="text-green-400">└── 📷 L2_06_Data_Model.png</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-pink-50 border border-pink-200 rounded-xl p-5">
        <h4 className="font-medium text-pink-800 mb-3">Screenshot Tips</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-sm text-pink-700">
            <p className="font-medium mb-1">Resolution</p>
            <p>Use at least 1920×1080</p>
          </div>
          <div className="text-sm text-pink-700">
            <p className="font-medium mb-1">Format</p>
            <p>Save as PNG for clarity</p>
          </div>
          <div className="text-sm text-pink-700">
            <p className="font-medium mb-1">Naming</p>
            <p>Use L2_ prefix for Level 2</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Screenshot Checklist</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Capture all 6 screenshots before proceeding. These document your data cleaning process and are required for project submission.
        </p>
      </div>
    </div>
  );
};

export default L2Step10Screenshots;
