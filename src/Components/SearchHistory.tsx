import { History } from 'lucide-react';
import { SearchResult } from "../Types"

const SearchHistory: React.FC<{ history: SearchResult[] }> = ({ history }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
        <History className="mr-3 text-blue-600" size={24} />
        Recent Searches
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-3 font-medium text-gray-700">Search Term</th>
              <th className="pb-3 font-medium text-gray-700">Target URL</th>
              <th className="pb-3 font-medium text-gray-700">Positions</th>
              <th className="pb-3 font-medium text-gray-700">Date</th>
            </tr>
          </thead>
          <tbody>
            {history.slice(0, 10).map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-3 font-medium">{item.searchTerm}</td>
                <td className="py-3 text-gray-600">{item.targetUrl}</td>
                <td className="py-3">
                  <span className={`font-medium ${item.positions.length > 0 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {item.formattedPositions}
                  </span>
                </td>
                <td className="py-3 text-gray-500">
                  {new Date(item.searchDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SearchHistory;