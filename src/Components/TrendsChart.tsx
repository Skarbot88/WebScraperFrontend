import { TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendData } from "../Types"

const TrendsChart: React.FC<{ trends: TrendData[]; searchTerm: string }> = ({ trends, searchTerm }) => {
  if (trends.length === 0) return null;

  const chartData = trends.map(trend => ({
    date: new Date(trend.date).toLocaleDateString(),
    bestPosition: trend.bestPosition || null,
    totalOccurrences: trend.totalOccurrences
  }));

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
        <TrendingUp className="mr-3 text-blue-600" size={24} />
        Position Trends: {searchTerm}
      </h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[1, 100]} reversed />
            <Tooltip 
              formatter={(value, name) => [value, name === 'bestPosition' ? 'Best Position' : 'Occurrences']}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="bestPosition" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ r: 6 }}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendsChart;
