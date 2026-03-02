/**
 * Service: ApiService.ts
 * Handles all HTTP calls to the Unit Converter API using axios.
 * Manages JWT token lifecycle.
 */
import axios, { AxiosInstance } from 'axios';
import {
  AuthToken,
  CategoryInfo,
  ConversionCategory,
  ConversionRequest,
  ConversionResult,
  NavigateResult,
  SearchResult,
} from '../models/ConversionModels';

const API_BASE_URL = process.env['REACT_APP_API_URL'] ?? 'http://localhost:3001';
const TOKEN_KEY = 'unit_converter_jwt';

export class ApiService {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: { 'Content-Type': 'application/json' },
    });

    // Load cached token
    this.token = localStorage.getItem(TOKEN_KEY);

    // Request interceptor: attach JWT
    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers['Authorization'] = `Bearer ${this.token}`;
      }
      return config;
    });

    // Response interceptor: auto-refresh on 401
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          await this.authenticate();
          if (error.config && this.token) {
            error.config.headers['Authorization'] = `Bearer ${this.token}`;
            return this.client.request(error.config);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Authenticate and store JWT token.
   */
  async authenticate(): Promise<void> {
    const response = await axios.post<AuthToken>(`${API_BASE_URL}/api/auth/token`, {
      clientId: 'unit-converter-frontend',
    });
    this.token = response.data.token;
    localStorage.setItem(TOKEN_KEY, this.token);
  }

  /**
   * Ensure we have a valid token before making requests.
   */
  async ensureAuthenticated(): Promise<void> {
    if (!this.token) {
      await this.authenticate();
    }
  }

  /**
   * Get all conversion categories.
   */
  async getCategories(): Promise<CategoryInfo[]> {
    await this.ensureAuthenticated();
    const response = await this.client.get<{ categories: CategoryInfo[] }>('/api/categories');
    return response.data.categories;
  }

  /**
   * Get units for a specific category.
   */
  async getCategoryUnits(category: ConversionCategory): Promise<CategoryInfo> {
    await this.ensureAuthenticated();
    const response = await this.client.get<CategoryInfo>(`/api/categories/${category}`);
    return response.data;
  }

  /**
   * Perform a unit conversion.
   */
  async convert(request: ConversionRequest): Promise<ConversionResult> {
    await this.ensureAuthenticated();
    const response = await this.client.post<ConversionResult>('/api/convert', request);
    return response.data;
  }

  /**
   * Search for conversions by natural language query.
   */
  async search(query: string): Promise<SearchResult[]> {
    await this.ensureAuthenticated();
    const response = await this.client.get<{ results: SearchResult[]; query: string }>(
      `/api/search?q=${encodeURIComponent(query)}`
    );
    return response.data.results;
  }

  /**
   * Navigate: resolve a free-text query to a converter state via POST /api/navigate.
   * Handles patterns like "from kilometers to meters", "5 km to miles".
   */
  async navigate(query: string): Promise<NavigateResult> {
    await this.ensureAuthenticated();
    const response = await this.client.post<NavigateResult>('/api/navigate', { query });
    return response.data;
  }
}

// Singleton instance
export const apiService = new ApiService();
