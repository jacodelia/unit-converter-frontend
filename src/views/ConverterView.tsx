/**
 * View: ConverterView.tsx
 * Main conversion interface view. Composed of smart UI components
 * driven by the ConverterViewModel.
 */
import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useConverterViewModel } from '../viewmodels/ConverterViewModel';
import CategoryTabs from '../components/CategoryTabs';
import UnitSelect from '../components/UnitSelect';
import SearchBar from '../components/SearchBar';
import QuickReferenceGrid from '../components/QuickReferenceGrid';
import PreferencesModal from '../components/PreferencesModal';
import ParticleCanvas from '../components/ParticleCanvas';
import { ConversionCategory } from '../models/ConversionModels';

const ConverterView: React.FC = () => {
  const { t } = useTranslation();
  const {
    state,
    setCategory,
    setFromValue,
    setFromUnit,
    setToUnit,
    swapUnits,
    handleSearch,
  } = useConverterViewModel();

  const [showPreferences, setShowPreferences] = useState(false);
  const [particleTrigger, setParticleTrigger] = useState(0);
  const resultDisplayRef = useRef<HTMLDivElement>(null);
  const [resultAnimKey, setResultAnimKey] = useState(0);

  // Trigger particle effect on new result
  useEffect(() => {
    if (state.result) {
      setParticleTrigger((n) => n + 1);
      setResultAnimKey((k) => k + 1);
    }
  }, [state.result?.toValue]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentCategory = state.categories.find(
    (c) => c.category === state.activeCategory
  );
  const units = currentCategory?.units ?? [];

  const formattedResult = state.result
    ? (() => {
        const v = state.result.toValue;
        if (Math.abs(v) >= 1e15 || (Math.abs(v) < 1e-9 && v !== 0)) {
          return v.toExponential(6);
        }
        return v.toLocaleString('en-US', {
          maximumFractionDigits: 8,
          minimumFractionDigits: 0,
        });
      })()
    : '—';

  return (
    <div className="app-wrapper">
      {/* Background effects */}
      <div className="mesh-gradient">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>
      <div className="grid-pattern" />

      {/* Particle canvas */}
      <ParticleCanvas triggerRef={resultDisplayRef} trigger={particleTrigger} />

      {/* Main content */}
      <main className="relative min-h-full px-4 py-8 md:px-8 lg:px-12" style={{ zIndex: 10 }}>
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <header className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center justify-between w-full max-w-4xl mb-2">
              <div />
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: 'linear-gradient(to right, rgba(0,212,170,0.1), rgba(255,107,107,0.1))',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--color-primary)', animation: 'pulse 2s infinite' }}
                />
                <span className="text-sm font-medium" style={{ color: 'var(--color-text)', opacity: 0.7 }}>
                  {t('tagline')}
                </span>
              </div>
              <button
                data-testid="preferences-btn"
                onClick={() => setShowPreferences(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--color-text)',
                  cursor: 'pointer',
                }}
                aria-label={t('preferences')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                </svg>
                <span className="hidden sm:inline">{t('preferences')}</span>
              </button>
            </div>

            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              data-testid="app-title"
            >
              <span style={{ color: 'var(--color-text)' }}>{t('appTitle').split(' ')[0]} </span>
              <span className="result-value">{t('appTitle').split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-lg max-w-md mx-auto" style={{ color: 'var(--color-text)', opacity: 0.6 }}>
              {t('subtitle')}
            </p>
          </header>

          {/* Search Bar */}
          <SearchBar value={state.searchQuery} onChange={handleSearch} />

          {/* Error message */}
          {state.error && (
            <div
              className="mb-6 p-4 rounded-xl text-sm"
              style={{
                background: 'rgba(255, 107, 107, 0.1)',
                border: '1px solid rgba(255, 107, 107, 0.3)',
                color: 'var(--color-secondary)',
              }}
              role="alert"
            >
              {state.error}
            </div>
          )}

          {/* Loading */}
          {state.isLoading && (
            <div className="flex justify-center py-8">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
                aria-label="Loading"
              />
            </div>
          )}

          {!state.isLoading && (
            <>
              {/* Category Tabs */}
              <div className="mb-8 md:mb-10">
                <CategoryTabs
                  activeCategory={state.activeCategory}
                  onSelect={(cat: ConversionCategory) => setCategory(cat)}
                />
              </div>

              {/* Converter Card */}
              <div className="converter-card rounded-3xl p-6 md:p-8 lg:p-10" data-testid="converter-card">

                {/* From Section */}
                <div className="mb-6">
                  <label
                    htmlFor="fromValue"
                    className="block text-sm font-medium mb-3 uppercase tracking-wider"
                    style={{ color: 'var(--color-text)', opacity: 0.6 }}
                  >
                    {t('from')}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <input
                        type="number"
                        id="fromValue"
                        data-testid="from-value-input"
                        className="input-field w-full px-5 py-4 rounded-xl"
                        placeholder="Enter value"
                        value={state.fromValue}
                        step="any"
                        aria-label="Value to convert"
                        onChange={(e) => setFromValue(e.target.value)}
                      />
                    </div>
                    <div className="sm:w-52">
                      <UnitSelect
                        id="fromUnit"
                        label="From unit"
                        value={state.fromUnit}
                        units={units}
                        onChange={setFromUnit}
                      />
                    </div>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center -my-2 relative" style={{ zIndex: 10 }}>
                  <button
                    data-testid="swap-btn"
                    className="swap-btn w-12 h-12 rounded-full flex items-center justify-center"
                    aria-label={t('swapUnits')}
                    onClick={swapUnits}
                  >
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4" />
                    </svg>
                  </button>
                </div>

                {/* To Section */}
                <div className="mt-6">
                  <label
                    className="block text-sm font-medium mb-3 uppercase tracking-wider"
                    style={{ color: 'var(--color-text)', opacity: 0.6 }}
                  >
                    {t('to')}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1" ref={resultDisplayRef}>
                      <div
                        key={resultAnimKey}
                        data-testid="result-display"
                        className="input-field result-animate w-full px-5 py-4 rounded-xl flex items-center min-h-[60px]"
                      >
                        <span
                          data-testid="result-value"
                          className="result-value text-2xl font-bold"
                        >
                          {formattedResult}
                        </span>
                      </div>
                    </div>
                    <div className="sm:w-52">
                      <UnitSelect
                        id="toUnit"
                        label="To unit"
                        value={state.toUnit}
                        units={units}
                        onChange={setToUnit}
                      />
                    </div>
                  </div>
                </div>

                {/* Formula */}
                {state.result && (
                  <div
                    className="mt-8 pt-6"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="icon-container w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-5 h-5"
                          style={{ color: 'var(--color-primary)' }}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M4 4h16v16H4zM9 9h6M9 15l6-6" />
                        </svg>
                      </div>
                      <div>
                        <p
                          className="text-xs uppercase tracking-wider mb-1"
                          style={{ color: 'var(--color-text)', opacity: 0.4 }}
                        >
                          {t('conversionFormula')}
                        </p>
                        <p
                          data-testid="formula-display"
                          className="text-sm font-mono"
                          style={{ color: 'var(--color-text)', opacity: 0.8 }}
                        >
                          {state.result.formula}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Reference */}
              <QuickReferenceGrid refs={state.quickRefs} />

              {/* Footer */}
              <footer className="mt-12 text-center">
                <p className="text-sm" style={{ color: 'var(--color-text)', opacity: 0.4 }}>
                  {t('footer')}
                </p>
              </footer>
            </>
          )}
        </div>
      </main>

      {/* Preferences Modal */}
      <PreferencesModal
        isOpen={showPreferences}
        onClose={() => setShowPreferences(false)}
      />
    </div>
  );
};

export default ConverterView;
