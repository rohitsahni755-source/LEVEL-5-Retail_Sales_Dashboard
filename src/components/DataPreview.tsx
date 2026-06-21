import React, { useState } from 'react';
import { Table, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { sampleDataset } from '../data/sampleDataset';

const DataPreview: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const filteredData = sampleDataset.filter(row => 
    Object.values(row).some(value => 
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const columns = Object.keys(sampleDataset[0]);

  const getCellClass = (value: any, column: string) => {
    if (value === null || value === '') return 'bg-red-50 text-red-600';
    if (column === 'Order_Date' && (value === 'Invalid' || !value.match(/^\d{4}-\d{2}-\d{2}$/))) {
      return 'bg-amber-50 text-amber-600';
    }
    if (column === 'Region' && value !== value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()) {
      return 'bg-orange-50 text-orange-600';
    }
    return '';
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Table className="h-5 w-5 text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-800">Dataset Preview</h3>
            <p className="text-sm text-gray-500">{sampleDataset.length} total rows</p>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search data..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase sticky left-0 bg-gray-100">#</th>
              {columns.map(col => (
                <th key={col} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentData.map((row, index) => (
              <tr key={startIndex + index} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-400 sticky left-0 bg-white">{startIndex + index + 1}</td>
                {columns.map(col => (
                  <td 
                    key={col} 
                    className={`px-4 py-3 whitespace-nowrap ${getCellClass(row[col as keyof typeof row], col)}`}
                  >
                    {row[col as keyof typeof row] === null ? (
                      <span className="italic">NULL</span>
                    ) : row[col as keyof typeof row] === '' ? (
                      <span className="italic">EMPTY</span>
                    ) : (
                      String(row[col as keyof typeof row])
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
        <p className="text-sm text-gray-500">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} rows
        </p>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center space-x-6 text-xs">
        <span className="text-gray-500 font-medium">Legend:</span>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-red-100 rounded"></span>
          <span className="text-gray-600">Missing/Null</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-amber-100 rounded"></span>
          <span className="text-gray-600">Invalid Date</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-orange-100 rounded"></span>
          <span className="text-gray-600">Inconsistent Text</span>
        </div>
      </div>
    </div>
  );
};

export default DataPreview;
