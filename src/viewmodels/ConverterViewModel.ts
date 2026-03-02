/**
 * ViewModel: ConverterViewModel.ts
 * MVVM ViewModel - manages converter state and business logic.
 * Bridges the View (React components) and the Model/Service layers.
 */
import { useState, useCallback, useEffect } from 'react';
import {
  CategoryInfo,
  ConversionCategory,
  ConversionResult,
  SearchResult,
  QuickRef,
  ALL_CATEGORIES,
} from '../models/ConversionModels';
import { apiService } from '../services/ApiService';

export interface ConverterState {
  categories: CategoryInfo[];
  activeCategory: ConversionCategory;
  fromUnit: string;
  toUnit: string;
  fromValue: string;
  result: ConversionResult | null;
  quickRefs: QuickRef[];
  searchQuery: string;
  searchResults: SearchResult[];
  isLoading: boolean;
  error: string | null;
}

const DEFAULT_UNITS: Record<ConversionCategory, [string, string]> = {
  length: ['meter', 'centimeter'],
  temperature: ['celsius', 'fahrenheit'],
  area: ['squaremeter', 'squarefoot'],
  volume: ['liter', 'milliliter'],
  weight: ['kilogram', 'gram'],
  time: ['hour', 'minute'],
};

export function useConverterViewModel() {
  const [state, setState] = useState<ConverterState>({
    categories: [],
    activeCategory: 'length',
    fromUnit: 'meter',
    toUnit: 'centimeter',
    fromValue: '1',
    result: null,
    quickRefs: [],
    searchQuery: '',
    searchResults: [],
    isLoading: true,
    error: null,
  });

  const setPartialState = useCallback((partial: Partial<ConverterState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  // Load categories on mount
  useEffect(() => {
    const load = async () => {
      try {
        const categories = await apiService.getCategories();
        setPartialState({ categories, isLoading: false });
      } catch {
        setPartialState({ isLoading: false, error: 'Failed to load categories. Is the API running?' });
      }
    };
    load();
  }, [setPartialState]);

  // Perform conversion whenever inputs change
  const performConversion = useCallback(
    async (
      category: ConversionCategory,
      fromUnit: string,
      toUnit: string,
      fromValue: string
    ) => {
      const numValue = parseFloat(fromValue);
      if (isNaN(numValue)) {
        setPartialState({ result: null });
        return;
      }

      try {
        const result = await apiService.convert({ category, fromUnit, toUnit, value: numValue });
        const refs = await buildQuickRefs(category, fromUnit, toUnit);
        setPartialState({ result, quickRefs: refs, error: null });
      } catch {
        setPartialState({ error: 'Conversion failed. Please check your connection.' });
      }
    },
    [setPartialState]
  );

  const buildQuickRefs = async (
    category: ConversionCategory,
    fromUnit: string,
    toUnit: string
  ): Promise<QuickRef[]> => {
    const refValues = [1, 10, 100, 1000];
    try {
      const refs = await Promise.all(
        refValues.map(async (v) => {
          const r = await apiService.convert({ category, fromUnit, toUnit, value: v });
          return {
            fromValue: v,
            toValue: r.toValue,
            fromSymbol: r.fromUnit,
            toSymbol: r.toUnit,
          };
        })
      );
      return refs;
    } catch {
      return [];
    }
  };

  const setCategory = useCallback(
    async (category: ConversionCategory) => {
      const [from, to] = DEFAULT_UNITS[category];
      setPartialState({
        activeCategory: category,
        fromUnit: from,
        toUnit: to,
        fromValue: '1',
        searchQuery: '',
        searchResults: [],
      });
      await performConversion(category, from, to, '1');
    },
    [setPartialState, performConversion]
  );

  const setFromValue = useCallback(
    async (value: string) => {
      setPartialState({ fromValue: value });
      await performConversion(state.activeCategory, state.fromUnit, state.toUnit, value);
    },
    [state.activeCategory, state.fromUnit, state.toUnit, setPartialState, performConversion]
  );

  const setFromUnit = useCallback(
    async (unit: string) => {
      setPartialState({ fromUnit: unit });
      await performConversion(state.activeCategory, unit, state.toUnit, state.fromValue);
    },
    [state.activeCategory, state.toUnit, state.fromValue, setPartialState, performConversion]
  );

  const setToUnit = useCallback(
    async (unit: string) => {
      setPartialState({ toUnit: unit });
      await performConversion(state.activeCategory, state.fromUnit, unit, state.fromValue);
    },
    [state.activeCategory, state.fromUnit, state.fromValue, setPartialState, performConversion]
  );

  const swapUnits = useCallback(async () => {
    const newFrom = state.toUnit;
    const newTo = state.fromUnit;
    const newFromValue = state.result
      ? state.result.toValue.toLocaleString('en-US', { maximumFractionDigits: 6 })
      : state.fromValue;
    setPartialState({ fromUnit: newFrom, toUnit: newTo, fromValue: newFromValue });
    await performConversion(state.activeCategory, newFrom, newTo, newFromValue);
  }, [state, setPartialState, performConversion]);

  const handleSearch = useCallback(
    async (query: string) => {
      setPartialState({ searchQuery: query });
      if (query.trim().length < 2) {
        setPartialState({ searchResults: [] });
        return;
      }
      try {
        // Use the dedicated /api/navigate endpoint for richer NLP parsing.
        // It handles "from X to Y", "X to Y", "5 X to Y", multilingual aliases, etc.
        const nav = await apiService.navigate(query);
        if (nav.matched && nav.category && nav.fromUnit && nav.toUnit) {
          const cat = nav.category;
          const from = nav.fromUnit.key;
          const to = nav.toUnit.key;
          // Use extracted numeric value if present, otherwise keep current value.
          const value =
            nav.extractedValue !== null
              ? String(nav.extractedValue)
              : state.fromValue;
          setPartialState({
            activeCategory: cat,
            fromUnit: from,
            toUnit: to,
            fromValue: value,
            searchResults: [],
          });
          await performConversion(cat, from, to, value);
        }
      } catch {
        setPartialState({ searchResults: [] });
      }
    },
    [state.fromValue, setPartialState, performConversion]
  );

  // Initial conversion
  useEffect(() => {
    if (state.categories.length > 0 && !state.result) {
      performConversion(state.activeCategory, state.fromUnit, state.toUnit, state.fromValue);
    }
  }, [state.categories]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    state,
    ALL_CATEGORIES,
    setCategory,
    setFromValue,
    setFromUnit,
    setToUnit,
    swapUnits,
    handleSearch,
  };
}
