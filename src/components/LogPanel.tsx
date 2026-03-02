import React from 'react';
import { Download, ChevronDown, ChevronUp } from 'lucide-react';
import { SubmissionLog } from '../types';

interface LogPanelProps {
  logs: SubmissionLog[];
  onExport: () => void;
}

export const LogPanel: React.FC<LogPanelProps> = ({ logs, onExport }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="mt-8 border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <div 
        className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-200 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-lg font-semibold text-gray-900">Submission Log</h2>
        <div className="flex items-center gap-4">
          <button
            id="exportLog"
            data-testid="exportLog-btn"
            onClick={(e) => {
              e.stopPropagation();
              onExport();
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export JSON
          </button>
          {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
        </div>
      </div>

      {isOpen && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Price / Stock</th>
                <th className="px-6 py-3">Result</th>
                <th className="px-6 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500 italic">
                    No submissions yet
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{log.timestamp}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate" title={log.title}>
                      {log.title}
                    </td>
                    <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={log.category}>
                      {log.category}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      ${log.price} / {log.stock}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        log.result === 'SUCCESS' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {log.result}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
