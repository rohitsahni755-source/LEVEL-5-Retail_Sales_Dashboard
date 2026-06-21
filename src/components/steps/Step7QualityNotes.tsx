import React, { useState } from 'react';
import { FileText, Download, Copy, CheckCircle, ClipboardCheck } from 'lucide-react';
import { sampleDataset, dataQualityIssues, columnMappings } from '../../data/sampleDataset';

const Step7QualityNotes: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const qualitySummary = {
    totalRows: sampleDataset.length,
    totalColumns: 10,
    missingValues: dataQualityIssues.filter(i => i.type === 'Missing Values').length,
    duplicateRecords: dataQualityIssues.filter(i => i.type === 'Duplicate Record').length,
    inconsistentNaming: dataQualityIssues.filter(i => i.type === 'Inconsistent Naming').length,
    invalidDates: dataQualityIssues.filter(i => i.type === 'Invalid Date').length,
    columnsRenamed: columnMappings.filter(c => c.original !== c.renamed).length,
  };

  const notesContent = `
================================================================================
                     DATA QUALITY NOTES
           Retail Sales Performance Dashboard
              Sysslan IT Solutions - Internship Program
              Level 1: Data Understanding & Import
================================================================================

PROJECT INFORMATION
------------------
Project Name: Retail_Sales_Dashboard
Date Created: ${new Date().toLocaleDateString()}
Prepared By: [Your Name]
Data Source: Retail_Sales_Data.csv

================================================================================

DATASET OVERVIEW
----------------
Total Number of Rows: ${qualitySummary.totalRows}
Total Number of Columns: ${qualitySummary.totalColumns}
Date Range: 2024-01-15 to 2024-01-27

================================================================================

DATA QUALITY ISSUES IDENTIFIED
------------------------------

1. MISSING VALUES: ${qualitySummary.missingValues} issues found
   - Row 7: Sales_Amt is NULL
   - Row 14: Qty is NULL
   - Row 21: Product_ID is empty

2. DUPLICATE RECORDS: ${qualitySummary.duplicateRecords} issue(s) found
   - Row 15: Duplicate of Row 1 (Product P001)

3. INCONSISTENT NAMING: ${qualitySummary.inconsistentNaming} issues found
   - Row 9: Region "north" (lowercase) should be "North"
   - Row 17: Region "EAST" (uppercase) should be "East"
   - Row 17: Store_Name "office supplies pro" should be "Office Supplies Pro"

4. INVALID DATE FORMATS: ${qualitySummary.invalidDates} issues found
   - Row 10: Date "01-20-2024" (MM-DD-YYYY format)
   - Row 25: Date "Invalid" (non-date value)

================================================================================

COLUMNS RENAMED
---------------
${columnMappings.filter(c => c.original !== c.renamed).map(c => 
`   ${c.original.padEnd(15)} → ${c.renamed}`
).join('\n')}

================================================================================

DATA TYPES ASSIGNED
-------------------
Column Name          | Data Type
---------------------|-------------------
${columnMappings.map(c => 
`${c.renamed.padEnd(20)} | ${c.dataType}`
).join('\n')}

================================================================================

NEXT STEPS (Level 2)
--------------------
1. Remove duplicate records
2. Handle missing values (fill or remove)
3. Standardize text values (proper case)
4. Fix invalid date formats
5. Validate data consistency

================================================================================

NOTES
-----
- All issues have been documented for Level 2 cleanup
- Original data preserved for reference
- Column names standardized for user readability
- Data types verified and assigned correctly

================================================================================
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(notesContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadNotes = () => {
    const blob = new Blob([notesContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Data_Quality_Notes.txt';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-emerald-100 p-3 rounded-xl">
          <FileText className="h-8 w-8 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Step 7: Data Quality Notes</h2>
          <p className="text-gray-500">Create documentation summarizing your data assessment</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <p className="text-3xl font-bold">{qualitySummary.totalRows}</p>
          <p className="text-sm text-blue-100 mt-1">Total Rows</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <p className="text-3xl font-bold">{qualitySummary.totalColumns}</p>
          <p className="text-sm text-purple-100 mt-1">Total Columns</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
          <p className="text-3xl font-bold">{qualitySummary.missingValues + qualitySummary.duplicateRecords + qualitySummary.inconsistentNaming + qualitySummary.invalidDates}</p>
          <p className="text-sm text-red-100 mt-1">Total Issues</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <p className="text-3xl font-bold">{qualitySummary.columnsRenamed}</p>
          <p className="text-sm text-green-100 mt-1">Columns Renamed</p>
        </div>
      </div>

      {/* Download/Copy Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={downloadNotes}
          className="flex items-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all"
        >
          <Download className="h-5 w-5" />
          <span>Download Notes (.txt)</span>
        </button>
        <button
          onClick={copyToClipboard}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            copied 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          {copied ? (
            <>
              <CheckCircle className="h-5 w-5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-5 w-5" />
              <span>Copy to Clipboard</span>
            </>
          )}
        </button>
      </div>

      {/* Notes Preview */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ClipboardCheck className="h-5 w-5 text-emerald-400" />
            <span className="text-white font-medium">Data_Quality_Notes.txt</span>
          </div>
          <span className="text-gray-400 text-sm">Preview</span>
        </div>
        <pre className="p-6 bg-gray-900 text-gray-300 text-sm font-mono overflow-x-auto max-h-96 overflow-y-auto whitespace-pre">
          {notesContent}
        </pre>
      </div>

      {/* Instructions */}
      <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-100">
        <h3 className="font-semibold text-gray-800 mb-4">How to Document in Power BI:</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
            <p className="text-gray-700">In Power BI, create a new report page named "Data Quality Notes"</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm">2</span>
            <p className="text-gray-700">Add a Text Box from the Insert tab</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm">3</span>
            <p className="text-gray-700">Paste or type the data quality summary</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm">4</span>
            <p className="text-gray-700">Also save the .txt file in your Documentation folder</p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-blue-800">Documentation Best Practice</span>
        </div>
        <p className="text-blue-700 text-sm mt-2">
          Always document your data quality findings. This creates an audit trail and helps team members understand what issues were found and how they were resolved.
        </p>
      </div>
    </div>
  );
};

export default Step7QualityNotes;
