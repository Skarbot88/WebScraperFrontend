import { SearchRequest, SearchResult, TrendData } from "./Types";

export default class ApiService {
  private static baseUrl = 'http://localhost:5220/api';

  static async search(request: SearchRequest): Promise<SearchResult> {
    const response = await fetch(`${this.baseUrl}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request)
    });
    
    if (!response.ok) {
      throw new Error(`Search failed: ${response.statusText}`);
    }
    
    const json: {
    success: boolean;
    data: SearchResult;
    message: string;
    error: any;
    timestamp: string;
    } = await response.json();

    return json.data;
  }

  static async getHistory(searchTerm?: string, days = 30): Promise<SearchResult[]> {
    const params = new URLSearchParams();
    if (searchTerm) params.append('searchTerm', searchTerm);
    params.append('days', days.toString());
    
    const response = await fetch(`${this.baseUrl}/search/history?${params}`);

    if (!response.ok) throw new Error('Failed to fetch history');
    const json: {
      success: boolean;
      data: SearchResult[];
      message: string;
      error: any;
      timestamp: string;
    } = await response.json();

    return Array.isArray(json.data) ? json.data : [];
  }

  static async getTrends(searchTerm: string, days = 30): Promise<TrendData[]> {
    const response = await fetch(`${this.baseUrl}/search/trends/${encodeURIComponent(searchTerm)}?days=${days}`);
    if (!response.ok) throw new Error('Failed to fetch trends');
    return response.json();
  }
}
