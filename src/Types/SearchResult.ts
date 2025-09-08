export interface SearchResult {
  positions: number[];
  searchTerm: string;
  targetUrl: string;
  searchDate: string;
  totalResults: number;
  formattedPositions: string;
}