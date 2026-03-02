import React, { useState, useRef } from 'react';
import { Upload, RefreshCw, Play, FileText, Package, DollarSign, Layers, List } from 'lucide-react';
import { CATEGORIES, FormData, SubmissionLog } from './types';
import { Toast } from './components/Toast';
import { LogPanel } from './components/LogPanel';
import { RPAPanel } from './components/RPAPanel';

// Helper to generate random Product ID
const generateProductId = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return `TTS-${date}-${random}`;
};

const INITIAL_FORM_STATE: FormData = {
  title: '',
  category: '',
  price: '',
  stock: '',
  bullets: ['', '', '', '', ''],
  image: null,
  imagePreviewUrl: null,
};

const SAMPLE_DATA: FormData = {
  title: 'Wireless Noise Cancelling Headphones - Premium Sound',
  category: 'Electronics > Audio',
  price: '199.99',
  stock: '500',
  bullets: [
    'Active Noise Cancellation',
    '30-hour battery life',
    'Bluetooth 5.0 connectivity',
    'Comfortable ear cushions',
    'Built-in microphone for calls'
  ],
  image: null, // We won't mock the file object for sample fill, just the rest
  imagePreviewUrl: null,
};

function App() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error' | null; message: string; details?: string }>({ type: null, message: '' });
  const [forceFail, setForceFail] = useState(false);
  const [logs, setLogs] = useState<SubmissionLog[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    
    if (id.startsWith('bullet')) {
      const index = parseInt(id.replace('bullet', '')) - 1;
      const newBullets = [...form.bullets];
      newBullets[index] = value;
      setForm(prev => ({ ...prev, bullets: newBullets }));
    } else {
      setForm(prev => ({ ...prev, [id]: value }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setForm(prev => ({ ...prev, image: file, imagePreviewUrl: url }));
    }
  };

  const fillSample = () => {
    setForm({
      ...SAMPLE_DATA,
      // Keep existing image if any, otherwise null
      image: form.image,
      imagePreviewUrl: form.imagePreviewUrl
    });
  };

  const resetForm = () => {
    setForm(INITIAL_FORM_STATE);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setToast({ type: null, message: '' });
  };

  const addLog = (result: 'SUCCESS' | 'FAILED', details: string) => {
    const newLog: SubmissionLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      title: form.title || '(Empty Title)',
      category: form.category || '(No Category)',
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
      result,
      details
    };
    setLogs(prev => [newLog, ...prev].slice(0, 10));
  };

  const exportLogs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "mock_submissions.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const validateForm = (): string | null => {
    if (!form.title.trim()) return "Title is required";
    if (form.title.length > 80) return "Title must be 80 characters or less";
    if (!form.category) return "Category is required";
    
    const price = parseFloat(form.price);
    if (isNaN(price) || price <= 0) return "Price must be greater than 0";
    
    const stock = parseFloat(form.stock);
    if (isNaN(stock) || stock < 0 || !Number.isInteger(stock)) return "Stock must be a non-negative integer";

    for (let i = 0; i < form.bullets.length; i++) {
      if (form.bullets[i].length > 60) return `Bullet point ${i + 1} must be 60 characters or less`;
    }

    if (!form.image) return "At least one image is required";

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setToast({ type: null, message: '' });

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // 1. Check Force Fail
    if (forceFail) {
      const errorMsg = "Simulated Server Error: Internal processing failed";
      setToast({ type: 'error', message: 'Submission Failed', details: errorMsg });
      addLog('FAILED', errorMsg);
      setLoading(false);
      // Reset force fail after one use if desired, or keep it. 
      // Requirement says "Force Fail Next Submit", implying one-shot or persistent. 
      // Let's keep it checked so user has to uncheck it, or uncheck it automatically.
      // Usually for testing "Next" implies one-shot. Let's uncheck it.
      setForceFail(false); 
      return;
    }

    // 2. Validate
    const validationError = validateForm();
    if (validationError) {
      setToast({ type: 'error', message: 'Validation Error', details: validationError });
      addLog('FAILED', validationError);
      setLoading(false);
      return;
    }

    // 3. Success
    const productId = generateProductId();
    setToast({ type: 'success', message: 'Product Published Successfully', details: productId });
    addLog('SUCCESS', productId);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-white p-1.5 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Mock TikTok Shop Seller Center</h1>
          </div>
          <div className="text-sm font-medium text-gray-500">Create Listing</div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <RPAPanel forceFail={forceFail} setForceFail={setForceFail} />

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
            <p className="text-sm text-gray-500 mt-1">Fill in the product details below to list your item.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            
            {/* Title */}
            <div className="space-y-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Product Title <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="title"
                  name="title"
                  data-testid="title-input"
                  value={form.title}
                  onChange={handleInputChange}
                  className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border"
                  placeholder="Enter product name (max 80 chars)"
                />
                <div className="absolute right-3 top-2.5 text-xs text-gray-400">
                  {form.title.length}/80
                </div>
              </div>
              <p className="text-xs text-gray-500">Include brand, model, and key features.</p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Layers className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  list="categories"
                  id="category"
                  name="category"
                  data-testid="category-input"
                  value={form.category}
                  onChange={handleInputChange}
                  className="block w-full pl-10 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border"
                  placeholder="Search or select category..."
                />
                <datalist id="categories">
                  {CATEGORIES.map(cat => <option key={cat} value={cat} />)}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Price */}
              <div className="space-y-2">
                <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                  Price <span className="text-red-500">*</span>
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    data-testid="price-input"
                    value={form.price}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    className="block w-full pl-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Stock */}
              <div className="space-y-2">
                <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
                  Stock <span className="text-red-500">*</span>
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Package className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    data-testid="stock-input"
                    value={form.stock}
                    onChange={handleInputChange}
                    step="1"
                    min="0"
                    className="block w-full pl-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Bullet Points */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Key Selling Points (Bullet Points)
              </label>
              <div className="space-y-3">
                {form.bullets.map((bullet, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="pt-2.5 text-xs font-mono text-gray-400 w-6 text-right">
                      {index + 1}.
                    </div>
                    <div className="flex-1 relative">
                      <textarea
                        id={`bullet${index + 1}`}
                        name={`bullet${index + 1}`}
                        data-testid={`bullet${index + 1}-textarea`}
                        value={bullet}
                        onChange={handleInputChange}
                        rows={2}
                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2 px-3 border resize-none"
                        placeholder={`Selling point #${index + 1}`}
                      />
                      <div className={`absolute right-2 bottom-2 text-xs ${bullet.length > 60 ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                        {bullet.length}/60
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Product Image <span className="text-red-500">*</span>
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors cursor-pointer relative"
                   onClick={() => fileInputRef.current?.click()}>
                <div className="space-y-1 text-center">
                  {form.imagePreviewUrl ? (
                    <div id="imagePreview1" data-testid="imagePreview1" className="relative inline-block">
                      <img 
                        src={form.imagePreviewUrl} 
                        alt="Preview" 
                        className="mx-auto h-48 object-contain rounded-md" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-md text-white font-medium">
                        Change Image
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600 justify-center">
                        <span className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                          Upload a file
                        </span>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </>
                  )}
                  <input
                    id="image1"
                    data-testid="image1-input"
                    name="image1"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <div className="flex gap-3">
                <button
                  type="button"
                  id="reset"
                  data-testid="reset-btn"
                  onClick={resetForm}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset
                </button>
                <button
                  type="button"
                  id="fillSample"
                  data-testid="fillSample-btn"
                  onClick={fillSample}
                  className="inline-flex items-center px-4 py-2 border border-indigo-200 shadow-sm text-sm font-medium rounded-md text-indigo-700 bg-indigo-50 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Fill Sample
                </button>
              </div>
              
              <button
                type="submit"
                id="submit"
                data-testid="submit-btn"
                disabled={loading}
                className={`inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                  loading ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Publishing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Submit / 发布
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        <LogPanel logs={logs} onExport={exportLogs} />

      </main>

      <Toast 
        type={toast.type} 
        message={toast.message} 
        details={toast.details} 
        onClose={() => setToast({ type: null, message: '' })} 
      />
    </div>
  );
}

export default App;
