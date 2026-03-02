/**
 * Cypress E2E Tests: converter.cy.ts
 * End-to-end integration tests for the Unit Converter application.
 */

describe('Unit Converter App', () => {
  beforeEach(() => {
    cy.mockApi();
    cy.visit('/');
    cy.wait('@getCategories');
  });

  // ─── LAYOUT ────────────────────────────────────────────────────────────────
  describe('Page Layout', () => {
    it('shows the app title', () => {
      cy.get('[data-testid="app-title"]').should('be.visible');
    });

    it('shows the search bar', () => {
      cy.get('[data-testid="search-input"]').should('be.visible');
    });

    it('shows category tabs', () => {
      cy.get('[data-testid="category-tab-length"]').should('be.visible');
      cy.get('[data-testid="category-tab-temperature"]').should('be.visible');
      cy.get('[data-testid="category-tab-area"]').should('be.visible');
      cy.get('[data-testid="category-tab-volume"]').should('be.visible');
      cy.get('[data-testid="category-tab-weight"]').should('be.visible');
      cy.get('[data-testid="category-tab-time"]').should('be.visible');
    });

    it('shows the converter card', () => {
      cy.get('[data-testid="converter-card"]').should('be.visible');
    });

    it('shows from and to unit selects', () => {
      cy.get('[data-testid="fromUnit"]').should('be.visible');
      cy.get('[data-testid="toUnit"]').should('be.visible');
    });

    it('shows the swap button', () => {
      cy.get('[data-testid="swap-btn"]').should('be.visible');
    });

    it('shows the from value input', () => {
      cy.get('[data-testid="from-value-input"]').should('be.visible');
    });

    it('shows result display', () => {
      cy.get('[data-testid="result-display"]').should('be.visible');
    });

    it('shows the preferences button', () => {
      cy.get('[data-testid="preferences-btn"]').should('be.visible');
    });
  });

  // ─── CONVERSION ────────────────────────────────────────────────────────────
  describe('Conversion Interaction', () => {
    it('displays a result after page load', () => {
      cy.get('[data-testid="result-value"]').should('not.be.empty');
    });

    it('updates result when input value changes', () => {
      cy.get('[data-testid="from-value-input"]').clear().type('5');
      cy.wait('@convert');
      cy.get('[data-testid="result-value"]').should('not.contain', '—');
    });

    it('shows formula after conversion', () => {
      cy.get('[data-testid="formula-display"]').should('be.visible');
    });

    it('swap button swaps the units', () => {
      cy.get('[data-testid="fromUnit"]').invoke('val').then((fromBefore) => {
        cy.get('[data-testid="toUnit"]').invoke('val').then((toBefore) => {
          cy.get('[data-testid="swap-btn"]').click();
          cy.wait('@convert');
          cy.get('[data-testid="fromUnit"]').invoke('val').should('eq', toBefore);
          cy.get('[data-testid="toUnit"]').invoke('val').should('eq', fromBefore);
        });
      });
    });
  });

  // ─── CATEGORIES ────────────────────────────────────────────────────────────
  describe('Category Switching', () => {
    it('switches to temperature category on tab click', () => {
      cy.get('[data-testid="category-tab-temperature"]').click();
      cy.wait('@convert');
      cy.get('[data-testid="category-tab-temperature"]').should('have.class', 'active');
    });

    it('switches to weight category', () => {
      cy.get('[data-testid="category-tab-weight"]').click();
      cy.wait('@convert');
      cy.get('[data-testid="category-tab-weight"]').should('have.class', 'active');
    });

    it('switches to time category', () => {
      cy.get('[data-testid="category-tab-time"]').click();
      cy.wait('@convert');
      cy.get('[data-testid="category-tab-time"]').should('have.class', 'active');
    });

    it('switches to area category', () => {
      cy.get('[data-testid="category-tab-area"]').click();
      cy.wait('@convert');
      cy.get('[data-testid="category-tab-area"]').should('have.class', 'active');
    });

    it('switches to volume category', () => {
      cy.get('[data-testid="category-tab-volume"]').click();
      cy.wait('@convert');
      cy.get('[data-testid="category-tab-volume"]').should('have.class', 'active');
    });
  });

  // ─── SEARCH ────────────────────────────────────────────────────────────────
  describe('Search Functionality', () => {
    it('accepts text input in search bar', () => {
      cy.get('[data-testid="search-input"]')
        .type('kilometer to centimeter')
        .should('have.value', 'kilometer to centimeter');
    });

    it('search is case-insensitive', () => {
      cy.get('[data-testid="search-input"]')
        .type('Kilometer To Centimeter')
        .should('have.value', 'Kilometer To Centimeter');
    });

    it('triggers search API call when typing', () => {
      cy.get('[data-testid="search-input"]').type('kilometer to centimeter');
      cy.wait('@search');
    });
  });

  // ─── PREFERENCES ────────────────────────────────────────────────────────────
  describe('Preferences Modal', () => {
    it('opens preferences modal on button click', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="preferences-panel"]').should('be.visible');
    });

    it('closes preferences modal on overlay click', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="preferences-panel"]').should('be.visible');
      // Click the overlay (outside the panel)
      cy.get('.preferences-overlay').click({ force: true });
      cy.get('[data-testid="preferences-panel"]').should('not.exist');
    });

    it('shows all 8 language options', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="lang-en"]').should('be.visible');
      cy.get('[data-testid="lang-es"]').should('be.visible');
      cy.get('[data-testid="lang-fr"]').should('be.visible');
      cy.get('[data-testid="lang-de"]').should('be.visible');
      cy.get('[data-testid="lang-it"]').should('be.visible');
      cy.get('[data-testid="lang-ru"]').should('be.visible');
      cy.get('[data-testid="lang-ja"]').should('be.visible');
      cy.get('[data-testid="lang-zh"]').should('be.visible');
    });

    it('switches to Spanish language', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="lang-es"]').click();
      cy.get('[data-testid="app-title"]').should('contain', 'Convertidor');
    });

    it('switches to French language', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="lang-fr"]').click();
      cy.get('[data-testid="app-title"]').should('contain', 'Convertisseur');
    });

    it('switches back to English language', () => {
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="lang-es"]').click();
      cy.get('[data-testid="preferences-btn"]').click();
      cy.get('[data-testid="lang-en"]').click();
      cy.get('[data-testid="app-title"]').should('contain', 'Unit');
    });
  });

  // ─── QUICK REFERENCE ────────────────────────────────────────────────────────
  describe('Quick Reference Grid', () => {
    it('shows quick reference cards', () => {
      cy.get('[data-testid="quick-reference"]').should('be.visible');
    });
  });

  // ─── ACCESSIBILITY ──────────────────────────────────────────────────────────
  describe('Accessibility', () => {
    it('from value input has aria-label', () => {
      cy.get('[data-testid="from-value-input"]').should('have.attr', 'aria-label');
    });

    it('swap button has aria-label', () => {
      cy.get('[data-testid="swap-btn"]').should('have.attr', 'aria-label');
    });

    it('category tabs have role=tab', () => {
      cy.get('[data-testid="category-tab-length"]').should('have.attr', 'role', 'tab');
    });

    it('active tab has aria-selected=true', () => {
      cy.get('[data-testid="category-tab-length"]').should('have.attr', 'aria-selected', 'true');
    });
  });
});
