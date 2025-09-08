import { useEffect, useState } from "react";
import { TrendsChart, SearchHistory, SearchForm, SearchResults } from "./Components";
import { SearchResult, TrendData, SearchRequest} from "./Types";
import './index.css'
import ApiService from "./ApiService";


const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SearchResult[]>([]);
  const [trends, setTrends] = useState<TrendData[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const historyData = await ApiService.getHistory();
      console.log('historyData:', historyData);
      console.log('SearchHistory received:', history, Array.isArray(history));
      setHistory(historyData);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  const loadTrends = async (searchTerm: string) => {
    try {
      const trendsData = await ApiService.getTrends(searchTerm);
      setTrends(trendsData);
    } catch (err) {
      console.error('Failed to load trends:', err);
    }
  };

  const handleSearch = async (request: SearchRequest) => {
    setLoading(true);
    setError(null);
    
    try {
      const searchResult = await ApiService.search(request);
      setResult(searchResult);
      await loadHistory();
      await loadTrends(request.searchTerm);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            SEO Position Tracker
          </h1>
          <p className="text-xl text-gray-600">
            Track your website's position in Google search results.
          </p>
           <small>**Other search engines coming soon**</small> 
        </div>
        
        <SearchForm onSearch={handleSearch} loading={loading} />
        <SearchResults result={result} error={error} />
        
        {trends.length > 0 && (
          <TrendsChart trends={trends} searchTerm={result?.searchTerm || ''} />
        )}
        
        <SearchHistory history={history} />
      </div>
    </div>
  );
};

export default App;