/**
 * Component: QuickReferenceGrid.tsx
 * Displays a grid of quick reference conversions.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { QuickRef } from '../models/ConversionModels';

interface QuickReferenceGridProps {
  refs: QuickRef[];
}

const QuickReferenceGrid: React.FC<QuickReferenceGridProps> = ({ refs }) => {
  const { t } = useTranslation();

  if (refs.length === 0) return null;

  const formatValue = (v: number): string => {
    if (Math.abs(v) >= 1e12 || (Math.abs(v) < 1e-6 && v !== 0)) {
      return v.toExponential(3);
    }
    return v.toLocaleString('en-US', { maximumFractionDigits: 4 });
  };

  return (
    <section className="mt-10 md:mt-12" data-testid="quick-reference">
      <h2
        className="text-lg font-semibold mb-4"
        style={{ color: 'var(--color-text)', opacity: 0.8 }}
      >
        {t('quickReference')}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {refs.map((ref, idx) => (
          <div key={idx} className="converter-card rounded-xl p-4 text-center">
            <p
              className="text-lg font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              {ref.fromValue}{' '}
              <span style={{ opacity: 0.6 }}>
                {t(`units.${ref.fromSymbol}`, { defaultValue: ref.fromSymbol })}
              </span>
            </p>
            <p className="text-xs my-1" style={{ color: 'var(--color-text)', opacity: 0.4 }}>
              =
            </p>
            <p className="result-value font-bold">{formatValue(ref.toValue)}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text)', opacity: 0.5 }}>
              {t(`units.${ref.toSymbol}`, { defaultValue: ref.toSymbol })}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickReferenceGrid;
