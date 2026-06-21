import React from 'react';
import { AlertTriangle, XCircle, AlertOctagon, CheckCircle, Copy } from 'lucide-react';
import { dataQualityIssues } from '../../data/sampleDataset';

const Step4DataQualityCheck: React.FC = () => {
  const issuesByType = dataQualityIssues.reduce((acc, issue) => {
    acc[issue.type] = (acc[issue.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-red-100 p-3 rounded-xl">
          <AlertTriangle className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 4: Data Quality Assessment</h2>
          <p className="text-gray-500">Identify and document data quality issues in your dataset</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
          <div className="flex items-center justify-between">
            <XCircle className="h-8 w-8 text-red-500" />
            <span className="text-3xl font-bold text-red-700">{issuesByType['Missing Values'] || 0}</span>
          </div>
          <p className="text-sm text-red-600 mt-2">Missing Values</p>
        </div>
        
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <Copy className="h-8 w-8 text-amber-500" />
            <span className="text-3xl font-bold text-amber-700">{issuesByType['Duplicate Record'] || 0}</span>
          </div>
          <p className="text-sm text-amber-600 mt-2">Duplicate Records</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
          <div className="flex items-center justify-between">
            <AlertOctagon className="h-8 w-8 text-orange-500" />
            <span className="text-3xl font-bold text-orange-700">{issuesByType['Inconsistent Naming'] || 0}</span>
          </div>
          <p className="text-sm text-orange-600 mt-2">Inconsistent Naming</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between">
            <AlertTriangle className="h-8 w-8 text-purple-500" />
            <span className="text-3xl font-bold text-purple-700">{issuesByType['Invalid Date'] || 0}</span>
          </div>
          <p className="text-sm text-purple-600 mt-2">Invalid Dates</p>
        </div>
      </div>

      {/* Detailed Issues Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-red-50 px-6 py-4 border-b border-red-100">
          <h3 className="text-lg font-semibold text-gray-800">Identified Data Quality Issues</h3>
          <p className="text-sm text-gray-500 mt-1">Total Issues Found: {dataQualityIssues.length}</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Issue Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Column</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Row</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dataQualityIssues.map((issue, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      issue.type === 'Missing Values' ? 'bg-red-100 text-red-700' :
                      issue.type === 'Duplicate Record' ? 'bg-amber-100 text-amber-700' :
                      issue.type === 'Inconsistent Naming' ? 'bg-orange-100 text-orange-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {issue.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <code className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">{issue.column}</code>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 font-mono">{issue.row}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{issue.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Check */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-4">How to Check Data Quality in Power Query:</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">For Missing Values:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Go to View tab → Enable "Column Quality"</li>
              <li>2. Look for "Error" and "Empty" percentages</li>
              <li>3. Click column header for detailed statistics</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">For Duplicates:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. View tab → Enable "Column Distribution"</li>
              <li>2. Compare "Distinct" vs "Unique" counts</li>
              <li>3. Use Keep Rows → Keep Duplicates to view them</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">For Inconsistent Names:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Click column dropdown arrow</li>
              <li>2. Review all distinct values listed</li>
              <li>3. Look for variations (North, north, NORTH)</li>
            </ol>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">For Invalid Dates:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Change column type to Date</li>
              <li>2. Check for "Error" values appearing</li>
              <li>3. Review original data for format issues</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Remember</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Document all data quality issues found. These will be addressed in Level 2 – Data Cleaning & Preparation. Don't fix them yet; just identify and record them.
        </p>
      </div>
    </div>
  );
};

export default Step4DataQualityCheck;
