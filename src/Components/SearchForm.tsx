import { useState } from "react";
import { Search, AlertCircle} from 'lucide-react';
import { SearchRequest } from "../Types"

const SearchForm: React.FC<{
  onSearch: (request: SearchRequest) => void;
  loading: boolean;
}> = ({ onSearch, loading }) => {
  const [searchTerm, setSearchTerm] = useState('land registry search');
  const [targetUrl, setTargetUrl] = useState('www.infotrack.co.uk');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!searchTerm.trim()) {
      newErrors.searchTerm = 'Search term is required';
    } else if (searchTerm.length > 500) {
      newErrors.searchTerm = 'Search term too long';
    }
    
    if (!targetUrl.trim()) {
      newErrors.targetUrl = 'Target URL is required';
    } else if (!targetUrl.includes('.')) {
      newErrors.targetUrl = 'Invalid URL format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSearch({ searchTerm: searchTerm.trim(), targetUrl: targetUrl.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
        <Search className="mr-3 text-blue-600" size={28} />
        Search Engine Position and Trend Finder
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Term
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.searchTerm ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter search keywords..."
            disabled={loading}
          />
          {errors.searchTerm && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={16} className="mr-1" />
              {errors.searchTerm}
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target URL
          </label>
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.targetUrl ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="www.example.com"
            disabled={loading}
          />
          {errors.targetUrl && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={16} className="mr-1" />
              {errors.targetUrl}
            </p>
          )}
        </div>
      </div>
      
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
            Searching...
          </>
        ) : (
          <>
            <Search className="mr-2" size={20} />
            Search Positions
          </>
        )}
      </button>
    </form>
  );
};

export default SearchForm;