/**
 * Component: SearchBar.tsx
 * Case-insensitive multi-language unit search with debounce and Enter key support.
 */
import React, { useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

const DEBOUNCE_MS = 400;

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const { t } = useTranslation();
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingValue = useRef<string>(value);

  const fireChange = useCallback(
    (query: string) => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
        debounceTimer.current = null;
      }
      onChange(query);
    },
    [onChange]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const query = e.target.value;
      pendingValue.current = query;
      // Update the controlled value immediately (visual feedback)
      onChange(query);
      // Debounce the actual search call
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      debounceTimer.current = setTimeout(() => {
        fireChange(pendingValue.current);
      }, DEBOUNCE_MS);
    },
    [onChange, fireChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        // Fire immediately on Enter, cancelling any pending debounce
        fireChange(pendingValue.current);
      }
    },
    [fireChange]
  );

  return (
    <div className="relative w-full max-w-xl mx-auto mb-6">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg
          className="w-5 h-5"
          style={{ color: 'rgba(232, 237, 245, 0.4)' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
      <input
        type="text"
        data-testid="search-input"
        className="search-field w-full pl-12 pr-4 py-3 rounded-xl text-sm"
        placeholder={t('searchPlaceholder')}
        aria-label={t('searchLabel')}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
};

export default SearchBar;
