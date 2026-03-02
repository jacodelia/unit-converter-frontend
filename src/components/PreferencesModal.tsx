/**
 * Component: PreferencesModal.tsx
 * Language preferences modal dialog.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, SupportedLanguageCode } from '../i18n';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PreferencesModal: React.FC<PreferencesModalProps> = ({ isOpen, onClose }) => {
  const { t, i18n } = useTranslation();

  if (!isOpen) return null;

  const handleLanguageChange = (code: SupportedLanguageCode) => {
    i18n.changeLanguage(code);
  };

  return (
    <div
      className="preferences-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t('preferences')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="preferences-panel" data-testid="preferences-panel">
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-xl font-semibold"
            style={{ color: 'var(--color-text)' }}
          >
            {t('preferences')}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close preferences"
            className="w-8 h-8 flex items-center justify-center rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--color-text)',
              cursor: 'pointer',
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div>
          <p
            className="text-xs uppercase tracking-wider mb-3"
            style={{ color: 'rgba(232, 237, 245, 0.5)' }}
          >
            {t('language')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isActive = i18n.language.startsWith(lang.code);
              return (
                <button
                  key={lang.code}
                  data-testid={`lang-${lang.code}`}
                  onClick={() => handleLanguageChange(lang.code)}
                  className="px-3 py-2 rounded-lg text-sm text-left transition-all"
                  style={{
                    background: isActive
                      ? 'rgba(0, 212, 170, 0.15)'
                      : 'rgba(255,255,255,0.03)',
                    border: isActive
                      ? '1px solid rgba(0, 212, 170, 0.4)'
                      : '1px solid rgba(255,255,255,0.08)',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                    cursor: 'pointer',
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  <span>{lang.nativeName}</span>
                  <span
                    className="block text-xs mt-0.5"
                    style={{ opacity: 0.5 }}
                  >
                    {lang.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesModal;
