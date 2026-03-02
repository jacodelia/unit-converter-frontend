/**
 * Component: UnitSelect.tsx
 * Dropdown for selecting a unit with translated labels.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { UnitInfo } from '../models/ConversionModels';

interface UnitSelectProps {
  id: string;
  label: string;
  value: string;
  units: UnitInfo[];
  onChange: (unit: string) => void;
}

const UnitSelect: React.FC<UnitSelectProps> = ({ id, label, value, units, onChange }) => {
  const { t } = useTranslation();

  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        data-testid={id}
        className="unit-select w-full px-4 py-4 rounded-xl"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {units.map((unit) => (
          <option key={unit.key} value={unit.key}>
            {t(`units.${unit.key}`, { defaultValue: unit.label })} ({unit.symbol})
          </option>
        ))}
      </select>
    </>
  );
};

export default UnitSelect;
