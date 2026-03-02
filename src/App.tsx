/**
 * App.tsx
 * Root application component. Initializes i18n and renders the main view.
 */
import React from 'react';
import './i18n';
import './index.css';
import ConverterView from './views/ConverterView';

const App: React.FC = () => {
  return <ConverterView />;
};

export default App;
