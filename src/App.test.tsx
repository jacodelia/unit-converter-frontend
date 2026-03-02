/**
 * Tests: App.test.tsx
 * Integration tests for the App component with mocked API.
 */
import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import App from './App';
import { apiService } from './services/ApiService';
import { ConversionResult, NavigateResult } from './models/ConversionModels';

// Mock the ApiService
jest.mock('./services/ApiService', () => ({
  apiService: {
    getCategories: jest.fn(),
    convert: jest.fn(),
    search: jest.fn(),
    navigate: jest.fn(),
    authenticate: jest.fn(),
  },
}));

const mockCategories = [
  {
    category: 'length',
    label: 'Length',
    units: [
      { key: 'meter', label: 'Meter', symbol: 'm', aliases: ['meter'] },
      { key: 'centimeter', label: 'Centimeter', symbol: 'cm', aliases: ['centimeter'] },
      { key: 'kilometer', label: 'Kilometer', symbol: 'km', aliases: ['kilometer'] },
    ],
  },
  {
    category: 'temperature',
    label: 'Temperature',
    units: [
      { key: 'celsius', label: 'Celsius', symbol: '°C', aliases: ['celsius'] },
      { key: 'fahrenheit', label: 'Fahrenheit', symbol: '°F', aliases: ['fahrenheit'] },
      { key: 'kelvin', label: 'Kelvin', symbol: 'K', aliases: ['kelvin'] },
    ],
  },
  {
    category: 'area',
    label: 'Area',
    units: [
      { key: 'squaremeter', label: 'Square Meter', symbol: 'm²', aliases: [] },
      { key: 'squarefoot', label: 'Square Foot', symbol: 'ft²', aliases: [] },
    ],
  },
  {
    category: 'volume',
    label: 'Volume',
    units: [
      { key: 'liter', label: 'Liter', symbol: 'L', aliases: [] },
      { key: 'milliliter', label: 'Milliliter', symbol: 'mL', aliases: [] },
    ],
  },
  {
    category: 'weight',
    label: 'Weight',
    units: [
      { key: 'kilogram', label: 'Kilogram', symbol: 'kg', aliases: [] },
      { key: 'gram', label: 'Gram', symbol: 'g', aliases: [] },
    ],
  },
  {
    category: 'time',
    label: 'Time',
    units: [
      { key: 'hour', label: 'Hour', symbol: 'h', aliases: [] },
      { key: 'minute', label: 'Minute', symbol: 'min', aliases: [] },
    ],
  },
];

const mockConversionResult: ConversionResult = {
  category: 'length',
  fromUnit: 'meter',
  toUnit: 'centimeter',
  fromValue: 1,
  toValue: 100,
  formula: '1 meter = 100 centimeter',
};

const mockApiService = apiService as jest.Mocked<typeof apiService>;

const mockNavigateResult: NavigateResult = {
  matched: false,
  parsedQuery: '',
  category: null,
  fromUnit: null,
  toUnit: null,
  extractedValue: null,
};

beforeEach(() => {
  jest.clearAllMocks();
  mockApiService.getCategories.mockResolvedValue(mockCategories as never);
  mockApiService.convert.mockResolvedValue(mockConversionResult);
  mockApiService.search.mockResolvedValue([]);
  mockApiService.navigate.mockResolvedValue(mockNavigateResult);
});

describe('App component', () => {
  test('renders without crashing and shows loading spinner', async () => {
    await act(async () => {
      render(<App />);
    });
    // Should eventually render the app title
    await waitFor(() => {
      expect(screen.getByTestId('app-title')).toBeInTheDocument();
    });
  });

  test('renders category tabs after loading', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('category-tab-length')).toBeInTheDocument();
      expect(screen.getByTestId('category-tab-temperature')).toBeInTheDocument();
    });
  });

  test('renders converter card with from/to inputs', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('from-value-input')).toBeInTheDocument();
      expect(screen.getByTestId('fromUnit')).toBeInTheDocument();
      expect(screen.getByTestId('toUnit')).toBeInTheDocument();
    });
  });

  test('shows conversion result', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('result-value')).toBeInTheDocument();
    });
  });

  test('renders search bar', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('search-input')).toBeInTheDocument();
    });
  });

  test('renders preferences button', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('preferences-btn')).toBeInTheDocument();
    });
  });

  test('opens preferences modal on button click', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('preferences-btn')).toBeInTheDocument();
    });
    await act(async () => {
      fireEvent.click(screen.getByTestId('preferences-btn'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('preferences-panel')).toBeInTheDocument();
    });
  });

  test('preferences panel shows all 8 language options', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => screen.getByTestId('preferences-btn'));
    await act(async () => {
      fireEvent.click(screen.getByTestId('preferences-btn'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('lang-en')).toBeInTheDocument();
      expect(screen.getByTestId('lang-es')).toBeInTheDocument();
      expect(screen.getByTestId('lang-fr')).toBeInTheDocument();
      expect(screen.getByTestId('lang-de')).toBeInTheDocument();
      expect(screen.getByTestId('lang-it')).toBeInTheDocument();
      expect(screen.getByTestId('lang-ru')).toBeInTheDocument();
      expect(screen.getByTestId('lang-ja')).toBeInTheDocument();
      expect(screen.getByTestId('lang-zh')).toBeInTheDocument();
    });
  });

  test('swap button is rendered', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('swap-btn')).toBeInTheDocument();
    });
  });

  test('input change triggers conversion', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByTestId('from-value-input')).toBeInTheDocument();
    });
    await act(async () => {
      fireEvent.change(screen.getByTestId('from-value-input'), { target: { value: '5' } });
    });
    await waitFor(() => {
      expect(mockApiService.convert).toHaveBeenCalledWith(
        expect.objectContaining({ value: 5 })
      );
    });
  });

  test('category tab click switches category', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => screen.getByTestId('category-tab-temperature'));
    await act(async () => {
      fireEvent.click(screen.getByTestId('category-tab-temperature'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('category-tab-temperature')).toHaveClass('active');
    });
  });

  test('search input triggers navigate', async () => {
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => screen.getByTestId('search-input'));
    await act(async () => {
      fireEvent.change(screen.getByTestId('search-input'), {
        target: { value: 'kilometer to centimeter' },
      });
    });
    await waitFor(() => {
      expect(mockApiService.navigate).toHaveBeenCalledWith('kilometer to centimeter');
    });
  });

  test('shows error message when API fails', async () => {
    mockApiService.getCategories.mockRejectedValue(new Error('Network error'));
    await act(async () => {
      render(<App />);
    });
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
});
