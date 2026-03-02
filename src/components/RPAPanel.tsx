import React from 'react';
import { Settings, AlertTriangle } from 'lucide-react';

interface RPAPanelProps {
  forceFail: boolean;
  setForceFail: (val: boolean) => void;
}

export const RPAPanel: React.FC<RPAPanelProps> = ({ forceFail, setForceFail }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="mb-8 border border-amber-200 rounded-xl overflow-hidden bg-amber-50">
      <div 
        className="flex items-center justify-between px-6 py-3 bg-amber-100/50 cursor-pointer select-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 text-amber-900">
          <Settings className="w-5 h-5" />
          <h2 className="font-semibold">RPA Test Control Panel</h2>
        </div>
        <div className="text-xs font-medium text-amber-800 uppercase tracking-wider">
          For Testing Only
        </div>
      </div>

      {isOpen && (
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center h-5">
              <input
                id="forceFail"
                data-testid="forceFail-checkbox"
                type="checkbox"
                checked={forceFail}
                onChange={(e) => setForceFail(e.target.checked)}
                className="w-5 h-5 text-amber-600 border-gray-300 rounded focus:ring-amber-500 cursor-pointer"
              />
            </div>
            <div className="ml-2">
              <label htmlFor="forceFail" className="font-medium text-gray-900 cursor-pointer select-none">
                Force Fail Next Submit
              </label>
              <p className="text-sm text-gray-600 mt-1">
                When checked, the next submission will fail with a simulated server error regardless of valid inputs.
                Use this to test your RPA bot's error handling and retry logic.
              </p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-2 text-sm text-amber-800 bg-amber-100 p-3 rounded-md">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>
              <strong>Validation Rules:</strong> Title &le; 80 chars, Bullets &le; 60 chars, Price &gt; 0, Stock integer &ge; 0.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
