import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { SearchResult } from "../Types"

const SearchResults: React.FC<{ result: SearchResult | null; error: string | null }> = ({ result, error }) => {
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
        <div className="flex items-center">
          <AlertCircle className="text-red-500 mr-3" size={24} />
          <div>
            <h3 className="text-red-800 font-medium">Search Error</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;
  const positions = result?.positions ?? [];
  const hasPositions = positions.length > 0;

  return (
    <div className={`rounded-lg shadow-lg p-6 mb-8 ${hasPositions ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
      <div className="flex items-center mb-4">
        {hasPositions ? (
          <CheckCircle className="text-green-500 mr-3" size={24} />
        ) : (
          <AlertCircle className="text-yellow-500 mr-3" size={24} />
        )}
        <h3 className={`text-xl font-bold ${hasPositions ? 'text-green-800' : 'text-yellow-800'}`}>
          Search Results
        </h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-600 mb-1">Search Term:</p>
          <p className="font-medium text-gray-800 mb-3">{result.searchTerm}</p>
          
          <p className="text-sm text-gray-600 mb-1">Target URL:</p>
          <p className="font-medium text-gray-800 mb-3">{result.targetUrl}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600 mb-1">Positions Found:</p>
          <p className={`text-2xl font-bold mb-3 ${hasPositions ? 'text-green-600' : 'text-yellow-600'}`}>
            {result.formattedPositions}
          </p>
          
          <p className="text-sm text-gray-600">
            <Clock className="inline mr-1" size={16} />
            {new Date(result.searchDate).toLocaleString()}
          </p>
        </div>
      </div>
      
      {hasPositions && (
        <div className="mt-4 p-4 bg-white rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">Position Analysis:</h4>
          <p className="text-sm text-gray-600">
            Best Position: <span className="font-bold text-green-600">#{Math.min(...result.positions)}</span> | 
            Total Occurrences: <span className="font-bold text-blue-600">{result.positions.length}</span> | 
            Results Analyzed: <span className="font-bold text-gray-800">{result.totalResults}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;