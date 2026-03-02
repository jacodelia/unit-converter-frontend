# Unit Converter Frontend

React TypeScript frontend for the Unit Converter application. Implements the **MVVM architecture** with Views, ViewModels, Services, and Models. Matches the dark-theme design with animated mesh gradient background.

---

## Table of Contents
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Features](#features)
- [Supported Languages](#supported-languages)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Sequence Diagram](#sequence-diagram)

---

## Architecture

The frontend follows MVVM (Model-View-ViewModel) pattern:

```mermaid
graph TD
    User["👤 User"]
    
    subgraph Frontend["Unit Converter Frontend (MVVM)"]
        subgraph View["View Layer"]
            ConverterView["ConverterView.tsx\n(Main View)"]
            CategoryTabs["CategoryTabs\nComponent"]
            UnitSelect["UnitSelect\nComponent"]
            SearchBar["SearchBar\nComponent"]
            PreferencesModal["PreferencesModal\nComponent"]
            QuickRef["QuickReferenceGrid\nComponent"]
            ParticleCanvas["ParticleCanvas\nComponent"]
        end
        
        subgraph ViewModel["ViewModel Layer"]
            ConverterVM["useConverterViewModel\n(React Hook)"]
        end
        
        subgraph ModelLayer["Model Layer"]
            ConversionModels["ConversionModels.ts\nInterfaces & Types"]
        end
        
        subgraph ServiceLayer["Service Layer"]
            ApiService["ApiService.ts\nAxios HTTP Client"]
        end
        
        subgraph I18n["Internationalization"]
            I18nSetup["i18n/index.ts"]
            Locales["locales/\nen, es, fr, de,\nit, ru, ja, zh"]
        end
    end
    
    subgraph Backend["Backend API"]
        API["Unit Converter API\nlocalhost:3001"]
    end
    
    User -->|Interacts| ConverterView
    ConverterView -->|Uses Hook| ConverterVM
    ConverterVM -->|Calls| ApiService
    ApiService -->|HTTP + JWT| API
    API -->|JSON Response| ApiService
    ApiService -->|Data| ConverterVM
    ConverterVM -->|State| ConverterView
    ConverterView -->|Renders| CategoryTabs
    ConverterView -->|Renders| UnitSelect
    ConverterView -->|Renders| SearchBar
    ConverterView -->|Renders| PreferencesModal
    ConverterView -->|Renders| QuickRef
    ConverterView -->|Renders| ParticleCanvas
    ConversionModels -.->|Types| ConverterVM
    ConversionModels -.->|Types| ApiService
    I18nSetup -->|Translations| ConverterView
    Locales -->|JSON| I18nSetup
```

---

## Project Structure

```
unit-converter-frontend/
├── public/
│   └── index.html
├── src/
│   ├── models/
│   │   └── ConversionModels.ts        # TypeScript interfaces and types
│   ├── services/
│   │   └── ApiService.ts              # Axios HTTP client with JWT auth
│   ├── viewmodels/
│   │   └── ConverterViewModel.ts      # MVVM ViewModel (React Hook)
│   ├── views/
│   │   └── ConverterView.tsx          # Main application view
│   ├── components/
│   │   ├── CategoryTabs.tsx           # Category navigation tabs
│   │   ├── UnitSelect.tsx             # Unit dropdown selector
│   │   ├── SearchBar.tsx              # Natural language search input
│   │   ├── PreferencesModal.tsx       # Language preferences modal
│   │   ├── QuickReferenceGrid.tsx     # Quick reference conversion cards
│   │   └── ParticleCanvas.tsx        # Animated particle effect canvas
│   ├── i18n/
│   │   ├── index.ts                   # i18next configuration
│   │   └── locales/
│   │       ├── en.json                # English
│   │       ├── es.json                # Spanish
│   │       ├── fr.json                # French
│   │       ├── de.json                # German
│   │       ├── it.json                # Italian
│   │       ├── ru.json                # Russian
│   │       ├── ja.json                # Japanese
│   │       └── zh.json                # Chinese
│   ├── index.css                      # Global styles (design system)
│   ├── setupTests.ts                  # Jest setup with canvas mock
│   ├── App.tsx                        # Root component
│   ├── App.test.tsx                   # Component integration tests
│   └── index.tsx                      # Entry point
├── cypress/
│   ├── e2e/
│   │   └── converter.cy.ts            # End-to-end tests
│   └── support/
│       ├── commands.ts                # Custom Cypress commands with API mocks
│       └── e2e.ts                     # Cypress setup
├── cypress.config.ts                  # Cypress configuration
├── .gitignore
├── package.json
└── README.md
```

---

## Features

- **6 Conversion Categories**: Length, Temperature, Area, Volume, Weight, Time
- **66+ Units**: Complete set as specified
- **Real-time Conversion**: Results update as you type
- **Smart Search**: Natural language query (case-insensitive), multi-language aliases
  - Example: `"kilometer to centimeter"`, `"kilómetro a centímetro"`, `"キロメートル から センチメートル"`
- **Swap Units**: One-click unit swap with result inversion
- **Quick Reference**: 4-card grid showing common conversions
- **Formula Display**: Shows the mathematical conversion formula
- **Language Preferences**: 8 supported languages (EN, ES, FR, DE, IT, RU, JA, ZH)
- **JWT Auth**: All API calls authenticated via Bearer token (auto-refresh)
- **Animated UI**: Mesh gradient, floating orbs, particle effects on conversion
- **Accessible**: ARIA labels, roles, keyboard navigation

---

## Supported Languages

| Code | Language | Native Name |
|------|----------|-------------|
| `en` | English | English |
| `es` | Spanish | Español |
| `fr` | French | Français |
| `de` | German | Deutsch |
| `it` | Italian | Italiano |
| `ru` | Russian | Русский |
| `ja` | Japanese | 日本語 |
| `zh` | Chinese | 中文 |

Language preference is stored in `localStorage` and detected automatically from the browser.

---

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9
- [Unit Converter API](../unit-converter-api) running on port 3001

### Install dependencies
```bash
npm install --legacy-peer-deps
```

### Configure environment
Create a `.env` file:
```bash
REACT_APP_API_URL=http://localhost:3001
```

### Development
```bash
npm start
```
App runs at: **http://localhost:3000**

### Production build
```bash
npm run build
```

---

## Running Tests

### Unit / Integration Tests (Jest + React Testing Library)
```bash
npm test
```

Test results: **13 tests, 100% pass rate**

### End-to-End Tests (Cypress)

> Requires the app to be running on `http://localhost:3000`

```bash
# Interactive mode
npm run cypress:open

# Headless mode
npm run cypress:run
```

E2E test suite: **42 tests** covering layout, conversion, categories, search, preferences, and accessibility.

---

## Sequence Diagram

```mermaid
sequenceDiagram
    actor User as User
    participant App as App (React)
    participant VM as ConverterViewModel
    participant Svc as ApiService
    participant API as Backend API
    participant LS as localStorage
    
    User->>App: Opens browser
    App->>VM: Initialize hook
    VM->>Svc: getCategories()
    Svc->>LS: Check for JWT token
    LS-->>Svc: null (first visit)
    Svc->>API: POST /api/auth/token
    API-->>Svc: { token }
    Svc->>LS: Store token
    Svc->>API: GET /api/categories (Bearer)
    API-->>Svc: CategoryInfo[]
    Svc-->>VM: Categories data
    VM-->>App: Render UI with categories
    
    User->>App: Select Temperature tab
    App->>VM: setCategory temperature
    VM->>Svc: convert category temperature
    Svc->>API: POST /api/convert (Bearer)
    API-->>Svc: ConversionResult
    Svc-->>VM: Result + formula
    VM-->>App: Update state re-render
    App-->>User: Shows temperature result
    
    User->>App: Type celsius to fahrenheit in search
    App->>VM: handleSearch celsius to fahrenheit
    VM->>Svc: search celsius to fahrenheit
    Svc->>API: GET /api/search?q=celsius+to+fahrenheit (Bearer)
    API-->>Svc: SearchResult[]
    Svc-->>VM: Matched units
    VM->>VM: Auto-select category + units
    VM->>Svc: convert
    Svc->>API: POST /api/convert
    API-->>Svc: Result
    VM-->>App: Update state
    App-->>User: Shows matching conversion
    
    User->>App: Click Preferences -> Select Espanol
    App->>App: i18n.changeLanguage es
    App-->>User: UI translated to Spanish
```
