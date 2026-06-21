import React from 'react';
import { Settings, CheckCircle2, Folder, FileBox } from 'lucide-react';

const Step1ProjectSetup: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <Settings className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 1: Project Setup</h2>
          <p className="text-gray-500">Create your Power BI project file and folder structure</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <FileBox className="h-5 w-5 mr-2 text-blue-600" />
          Create New Power BI Project
        </h3>
        <ol className="space-y-4">
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
            <div>
              <p className="text-gray-700 font-medium">Open Microsoft Power BI Desktop</p>
              <p className="text-gray-500 text-sm mt-1">Launch the application from your Start menu or desktop shortcut</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
            <div>
              <p className="text-gray-700 font-medium">Create a new blank report</p>
              <p className="text-gray-500 text-sm mt-1">Click on "New" or close the startup dialog to start with a blank canvas</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
            <div>
              <p className="text-gray-700 font-medium">Save the project file</p>
              <p className="text-gray-500 text-sm mt-1">Go to <code className="bg-gray-100 px-2 py-1 rounded text-blue-600">File → Save As</code> and name it <code className="bg-amber-100 px-2 py-1 rounded text-amber-700 font-bold">Retail_Sales_Dashboard.pbix</code></p>
            </div>
          </li>
        </ol>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Folder className="h-5 w-5 mr-2 text-amber-500" />
          Create Folder Structure
        </h3>
        <div className="bg-gray-900 rounded-xl p-6 font-mono text-sm">
          <div className="text-green-400 mb-2">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-6 space-y-1">
            <div className="text-blue-400">├── 📁 Dataset/</div>
            <div className="text-gray-400 ml-8 text-xs">← Store your Excel/CSV files here</div>
            <div className="text-blue-400">├── 📁 Screenshots/</div>
            <div className="text-gray-400 ml-8 text-xs">← Save all documentation screenshots</div>
            <div className="text-blue-400">├── 📁 Documentation/</div>
            <div className="text-gray-400 ml-8 text-xs">← Data quality notes and reports</div>
            <div className="text-amber-400">└── 📄 Retail_Sales_Dashboard.pbix</div>
            <div className="text-gray-400 ml-8 text-xs">← Your main Power BI file</div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Pro Tip</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Keep all project files organized in a single folder. This makes it easier to share, backup, and maintain your Power BI projects professionally.
        </p>
      </div>
    </div>
  );
};

export default Step1ProjectSetup;
