import { useState } from 'react';
import { FileText, Download, Copy, CheckCircle, ClipboardCheck } from 'lucide-react';

const L2Step9Documentation: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const documentContent = `
================================================================================
                    LEVEL 2 - DATA CLEANING NOTES
           Retail Sales Performance Dashboard
              Sysslan IT Solutions - Internship Program
              Level 2: Data Cleaning & Preparation
================================================================================

PROJECT INFORMATION
------------------
Project Name: Retail_Sales_Dashboard
Date Completed: ${new Date().toLocaleDateString()}
Prepared By: [Your Name]
Previous Level: Level 1 - Data Understanding & Import

================================================================================

CLEANING OPERATIONS PERFORMED
-----------------------------

1. DUPLICATE REMOVAL
   - Method: Home → Remove Rows → Remove Duplicates
   - Rows Removed: 1
   - Details: Row 15 (duplicate of Row 1, Product P001)
   - Result: 25 rows remaining

2. MISSING VALUE HANDLING
   - Sales Amount (Row 7): Calculated as Qty × Unit_Price = 2400.00
   - Quantity (Row 14): Calculated as Sales_Amt ÷ Unit_Price = 30
   - Product ID (Row 21): Row removed (critical field empty)
   - Result: 24 rows remaining, no null values

3. TEXT STANDARDIZATION
   - Applied "Capitalize Each Word" to Region column
   - Applied "Capitalize Each Word" to Store Name column
   - Applied "Trim" to remove leading/trailing spaces
   - Values corrected:
     * "north" → "North"
     * "EAST" → "East"
     * "office supplies pro" → "Office Supplies Pro"

4. DATE FORMAT CORRECTION
   - Fixed "01-20-2024" → "2024-01-20"
   - Removed row with "Invalid" date value
   - Result: 23 rows remaining, all dates valid

5. DATA TYPE VERIFICATION
   - Product ID: Text ✓
   - Product Name: Text ✓
   - Category: Text ✓
   - Store ID: Text ✓
   - Store Name: Text ✓
   - Sales Amount: Decimal Number ✓
   - Quantity Sold: Whole Number ✓
   - Unit Price: Decimal Number ✓
   - Order Date: Date ✓
   - Region: Text ✓

6. CALCULATED COLUMN CREATED
   - Column Name: Total Sales
   - DAX Formula: Total Sales = [Quantity Sold] * [Unit Price]
   - Purpose: Validate sales calculations

================================================================================

DATA QUALITY SUMMARY
--------------------

Before Cleaning (Level 1):
- Total Rows: 26
- Duplicates: 1
- Missing Values: 3
- Inconsistent Text: 3
- Invalid Dates: 2

After Cleaning (Level 2):
- Total Rows: 23
- Duplicates: 0
- Missing Values: 0
- Inconsistent Text: 0
- Invalid Dates: 0
- New Columns Added: 1 (Total Sales)

================================================================================

APPLIED STEPS IN POWER QUERY
----------------------------
1. Source
2. Promoted Headers
3. Changed Type
4. Removed Duplicates
5. Filtered Rows (removed empty Product ID)
6. Replaced Value (Sales Amount null)
7. Replaced Value (Quantity null)
8. Capitalized Each Word (Region)
9. Capitalized Each Word (Store Name)
10. Trimmed Text
11. Replaced Value (date format)
12. Filtered Rows (removed invalid date)
13. Changed Type (final)
14. Added Custom Column (Total Sales)

================================================================================

VALIDATION RESULTS
------------------
✓ No duplicate records
✓ No missing values in critical columns
✓ All data types correct
✓ Text values standardized
✓ Date formats consistent
✓ Calculated column accurate

================================================================================

READY FOR LEVEL 3
-----------------
The dataset is now clean, validated, and ready for:
- Level 3: Basic Visualizations
- Creating charts and graphs
- Building interactive dashboard

================================================================================

FILES CREATED
-------------
- Level_2_Data_Cleaning_Notes.docx (this document)
- Screenshots saved to Screenshots/ folder

================================================================================
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(documentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadNotes = () => {
    const blob = new Blob([documentContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Level_2_Data_Cleaning_Notes.txt';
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
          <h2 className="text-2xl font-bold text-gray-900">Step 9: Document Cleaning Steps</h2>
          <p className="text-gray-500">Create comprehensive documentation of all changes made</p>
        </div>
      </div>

      {/* Download Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={downloadNotes}
          className="flex items-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all"
        >
          <Download className="h-5 w-5" />
          <span>Download Level_2_Data_Cleaning_Notes.txt</span>
        </button>
        <button
          onClick={copyToClipboard}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            copied 
              ? 'bg-green-500 text-white' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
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

      {/* Document Preview */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ClipboardCheck className="h-5 w-5 text-emerald-400" />
            <span className="text-white font-medium">Level_2_Data_Cleaning_Notes.txt</span>
          </div>
          <span className="text-gray-400 text-sm">Preview</span>
        </div>
        <pre className="p-6 bg-gray-900 text-gray-300 text-sm font-mono overflow-x-auto max-h-96 overflow-y-auto whitespace-pre">
          {documentContent}
        </pre>
      </div>

      {/* Documentation Tips */}
      <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-100">
        <h3 className="font-semibold text-gray-800 mb-4">Documentation Best Practices</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-emerald-700 mb-2">What to Include</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✓ All transformation steps</li>
              <li>✓ Before/after statistics</li>
              <li>✓ Decisions made and why</li>
              <li>✓ Validation results</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium text-emerald-700 mb-2">Format Options</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Word document (.docx)</li>
              <li>• Text file (.txt)</li>
              <li>• Power BI text box</li>
              <li>• Markdown file (.md)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Save Instructions */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Where to Save Documentation</h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm">
          <div className="text-amber-400">📁 Retail_Sales_Dashboard/</div>
          <div className="ml-4 space-y-1">
            <div className="text-blue-400">├── 📁 Documentation/</div>
            <div className="ml-6 space-y-1 text-gray-300">
              <div>├── 📄 Data_Quality_Notes.txt <span className="text-gray-500">(Level 1)</span></div>
              <div className="text-green-400">├── 📄 Level_2_Data_Cleaning_Notes.txt <span className="text-gray-500">← New!</span></div>
              <div>└── 📄 Column_Mapping.txt</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Documentation Complete</span>
        </div>
        <p className="text-green-700 text-sm mt-2">
          Save the documentation file to your project's Documentation folder. This creates an audit trail of all data cleaning operations performed.
        </p>
      </div>
    </div>
  );
};

export default L2Step9Documentation;
