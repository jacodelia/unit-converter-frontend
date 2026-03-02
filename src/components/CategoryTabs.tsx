/**
 * Component: CategoryTabs.tsx
 * Navigation tabs for switching conversion categories.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ConversionCategory } from '../models/ConversionModels';

interface CategoryTabsProps {
  activeCategory: ConversionCategory;
  onSelect: (category: ConversionCategory) => void;
}

const CATEGORY_ICONS: Record<ConversionCategory, React.ReactNode> = {
  length: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12h20M2 12l4-4M2 12l4 4M22 12l-4-4M22 12l-4 4" />
    </svg>
  ),
  weight: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </svg>
  ),
  temperature: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v10M8 14a4 4 0 108 0V6a4 4 0 10-8 0v8z" />
    </svg>
  ),
  volume: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2v6l-2 8a4 4 0 004 4h8a4 4 0 004-4l-2-8V2" />
      <path d="M6 2h12" />
    </svg>
  ),
  area: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 3v18" />
    </svg>
  ),
  time: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
};

const CATEGORIES: ConversionCategory[] = ['length', 'weight', 'temperature', 'volume', 'area', 'time'];

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onSelect }) => {
  const { t } = useTranslation();

  return (
    <nav
      className="flex flex-wrap justify-center gap-2 md:gap-3"
      role="tablist"
      aria-label="Conversion categories"
    >
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          data-testid={`category-tab-${cat}`}
          className={`category-tab px-4 py-2.5 md:px-5 md:py-3 rounded-xl text-sm md:text-base flex items-center gap-2 ${
            activeCategory === cat ? 'active' : ''
          }`}
          role="tab"
          aria-selected={activeCategory === cat}
          onClick={() => onSelect(cat)}
        >
          <span className="relative z-10">{CATEGORY_ICONS[cat]}</span>
          <span className="relative z-10">{t(`categories.${cat}`)}</span>
        </button>
      ))}
    </nav>
  );
};

export default CategoryTabs;
