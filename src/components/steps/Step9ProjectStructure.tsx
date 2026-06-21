import React from 'react';
import { FolderTree, Folder, FileText, Image, Database, CheckCircle2 } from 'lucide-react';

const Step9ProjectStructure: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-orange-100 p-3 rounded-xl">
          <FolderTree className="h-8 w-8 text-orange-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Project Organization</h2>
          <p className="text-gray-500">Organize all project files in a structured folder system</p>
        </div>
      </div>

      {/* Full Structure */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-orange-50 px-6 py-4 border-b border-orange-100">
          <h3 className="text-lg font-semibold text-gray-800">Complete Project Structure</h3>
        </div>
        
        <div className="p-6">
          <div className="bg-gray-900 rounded-xl p-6 font-mono text-sm">
            <div className="text-amber-400 text-lg mb-4">📁 Retail_Sales_Dashboard/</div>
            
            <div className="ml-4 space-y-3">
              {/* Dataset Folder */}
              <div>
                <div className="flex items-center text-blue-400">
                  <span className="text-gray-500 mr-2">├──</span>
                  <Folder className="h-4 w-4 mr-2" />
                  <span>Dataset/</span>
                </div>
                <div className="ml-8 mt-1 space-y-1 text-gray-400">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <Database className="h-3 w-3 mr-2" />
                    <span>Retail_Sales_Data.csv</span>
                    <span className="text-gray-600 ml-2 text-xs">← Original dataset</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">└──</span>
                    <FileText className="h-3 w-3 mr-2" />
                    <span>Data_Dictionary.txt</span>
                    <span className="text-gray-600 ml-2 text-xs">← Column descriptions</span>
                  </div>
                </div>
              </div>

              {/* Screenshots Folder */}
              <div>
                <div className="flex items-center text-green-400">
                  <span className="text-gray-500 mr-2">├──</span>
                  <Folder className="h-4 w-4 mr-2" />
                  <span>Screenshots/</span>
                </div>
                <div className="ml-8 mt-1 space-y-1 text-gray-400">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <Image className="h-3 w-3 mr-2" />
                    <span>01_Data_Import_Preview.png</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <Image className="h-3 w-3 mr-2" />
                    <span>02_Power_Query_Editor.png</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <Image className="h-3 w-3 mr-2" />
                    <span>03_Data_Model_View.png</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">└──</span>
                    <Image className="h-3 w-3 mr-2" />
                    <span>04_Column_Quality.png</span>
                  </div>
                </div>
              </div>

              {/* Documentation Folder */}
              <div>
                <div className="flex items-center text-purple-400">
                  <span className="text-gray-500 mr-2">├──</span>
                  <Folder className="h-4 w-4 mr-2" />
                  <span>Documentation/</span>
                </div>
                <div className="ml-8 mt-1 space-y-1 text-gray-400">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <FileText className="h-3 w-3 mr-2" />
                    <span>Data_Quality_Notes.txt</span>
                    <span className="text-gray-600 ml-2 text-xs">← Quality assessment</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">├──</span>
                    <FileText className="h-3 w-3 mr-2" />
                    <span>Column_Mapping.txt</span>
                    <span className="text-gray-600 ml-2 text-xs">← Rename reference</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">└──</span>
                    <FileText className="h-3 w-3 mr-2" />
                    <span>Project_Notes.txt</span>
                    <span className="text-gray-600 ml-2 text-xs">← General notes</span>
                  </div>
                </div>
              </div>

              {/* Power BI File */}
              <div className="flex items-center text-amber-400">
                <span className="text-gray-500 mr-2">└──</span>
                <FileText className="h-4 w-4 mr-2" />
                <span className="font-bold">Retail_Sales_Dashboard.pbix</span>
                <span className="text-green-400 ml-2 text-xs">← Main Power BI file</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Folder Descriptions */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-blue-200 rounded-lg">
              <Database className="h-5 w-5 text-blue-700" />
            </div>
            <h4 className="font-semibold text-gray-800">Dataset/</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">Store all source data files here.</p>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• Original CSV/Excel files</li>
            <li>• Data dictionary</li>
            <li>• Any reference data</li>
          </ul>
        </div>

        <div className="bg-green-50 rounded-xl p-5 border border-green-200">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-green-200 rounded-lg">
              <Image className="h-5 w-5 text-green-700" />
            </div>
            <h4 className="font-semibold text-gray-800">Screenshots/</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">Save all documentation images.</p>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• Import previews</li>
            <li>• Editor screenshots</li>
            <li>• Model views</li>
          </ul>
        </div>

        <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-200 rounded-lg">
              <FileText className="h-5 w-5 text-purple-700" />
            </div>
            <h4 className="font-semibold text-gray-800">Documentation/</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">Keep all notes and references.</p>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• Quality notes</li>
            <li>• Column mappings</li>
            <li>• Process documentation</li>
          </ul>
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100">
        <h3 className="font-semibold text-gray-800 mb-4">Organization Checklist</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "Created main project folder",
            "Created Dataset subfolder",
            "Created Screenshots subfolder",
            "Created Documentation subfolder",
            "Saved .pbix file in root folder",
            "Placed CSV file in Dataset folder",
            "Saved screenshots to Screenshots folder",
            "Added quality notes to Documentation"
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3">
              <div className="w-5 h-5 border-2 border-orange-300 rounded flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
              </div>
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Why Organization Matters</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          A well-organized project structure makes it easy to find files, share work with team members, create backups, and maintain the project over time. This is a professional best practice.
        </p>
      </div>
    </div>
  );
};

export default Step9ProjectStructure;
