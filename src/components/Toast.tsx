import React from 'react';
import { AlertCircle, CheckCircle, X } from 'lucide-react';

interface ToastProps {
  type: 'success' | 'error' | null;
  message: string;
  details?: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ type, message, details, onClose }) => {
  if (!type) return null;

  const isSuccess = type === 'success';
  const idPrefix = isSuccess ? 'success' : 'error';

  return (
    <div 
      className={`fixed top-4 right-4 z-50 w-96 p-4 rounded-lg shadow-lg border ${
        isSuccess ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
      }`}
      id={`${idPrefix}Toast`}
      data-testid={`${idPrefix}-toast`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        {isSuccess ? (
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
        )}
        <div className="flex-1">
          <h3 className={`font-medium ${isSuccess ? 'text-green-900' : 'text-red-900'}`}>
            {message}
          </h3>
          {details && (
            <p 
              className={`mt-1 text-sm ${isSuccess ? 'text-green-700' : 'text-red-700'} font-mono`}
              id={isSuccess ? 'productId' : 'errorMessage'}
              data-testid={isSuccess ? 'product-id' : 'error-message'}
            >
              {details}
            </p>
          )}
        </div>
        <button 
          onClick={onClose}
          className={`p-1 rounded-full hover:bg-black/5 ${isSuccess ? 'text-green-600' : 'text-red-600'}`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
