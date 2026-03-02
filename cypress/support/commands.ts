/**
 * Cypress custom commands.
 * Intercepts API calls to mock backend responses.
 */

// Declare custom Cypress types
declare namespace Cypress {
  interface Chainable {
    mockApi(): void;
  }
}

Cypress.Commands.add('mockApi', () => {
  // Mock auth token endpoint
  cy.intercept('POST', '**/api/auth/token', {
    statusCode: 200,
    body: {
      token: 'mock-jwt-token',
      expiresIn: '24h',
      tokenType: 'Bearer',
    },
  }).as('authToken');

  // Mock categories endpoint
  cy.intercept('GET', '**/api/categories', {
    statusCode: 200,
    body: {
      categories: [
        {
          category: 'length',
          label: 'Length',
          units: [
            { key: 'meter', label: 'Meter', symbol: 'm', aliases: ['meter'] },
            { key: 'centimeter', label: 'Centimeter', symbol: 'cm', aliases: ['centimeter'] },
            { key: 'kilometer', label: 'Kilometer', symbol: 'km', aliases: ['kilometer'] },
            { key: 'millimeter', label: 'Millimeter', symbol: 'mm', aliases: ['millimeter'] },
            { key: 'micrometer', label: 'Micrometer', symbol: 'μm', aliases: ['micrometer'] },
            { key: 'nanometer', label: 'Nanometer', symbol: 'nm', aliases: ['nanometer'] },
            { key: 'mile', label: 'Mile', symbol: 'mi', aliases: ['mile'] },
            { key: 'yard', label: 'Yard', symbol: 'yd', aliases: ['yard'] },
            { key: 'foot', label: 'Foot', symbol: 'ft', aliases: ['foot'] },
            { key: 'inch', label: 'Inch', symbol: 'in', aliases: ['inch'] },
            { key: 'lightyear', label: 'Light Year', symbol: 'ly', aliases: ['light year'] },
          ],
        },
        {
          category: 'temperature',
          label: 'Temperature',
          units: [
            { key: 'celsius', label: 'Celsius', symbol: '°C', aliases: ['celsius'] },
            { key: 'fahrenheit', label: 'Fahrenheit', symbol: '°F', aliases: ['fahrenheit'] },
            { key: 'kelvin', label: 'Kelvin', symbol: 'K', aliases: ['kelvin'] },
          ],
        },
        {
          category: 'area',
          label: 'Area',
          units: [
            { key: 'squaremeter', label: 'Square Meter', symbol: 'm²', aliases: [] },
            { key: 'squarefoot', label: 'Square Foot', symbol: 'ft²', aliases: [] },
          ],
        },
        {
          category: 'volume',
          label: 'Volume',
          units: [
            { key: 'liter', label: 'Liter', symbol: 'L', aliases: [] },
            { key: 'milliliter', label: 'Milliliter', symbol: 'mL', aliases: [] },
          ],
        },
        {
          category: 'weight',
          label: 'Weight',
          units: [
            { key: 'kilogram', label: 'Kilogram', symbol: 'kg', aliases: [] },
            { key: 'gram', label: 'Gram', symbol: 'g', aliases: [] },
          ],
        },
        {
          category: 'time',
          label: 'Time',
          units: [
            { key: 'hour', label: 'Hour', symbol: 'h', aliases: [] },
            { key: 'minute', label: 'Minute', symbol: 'min', aliases: [] },
          ],
        },
      ],
    },
  }).as('getCategories');

  // Mock convert endpoint
  cy.intercept('POST', '**/api/convert', (req) => {
    req.reply({
      statusCode: 200,
      body: {
        category: req.body.category,
        fromUnit: req.body.fromUnit,
        toUnit: req.body.toUnit,
        fromValue: req.body.value,
        toValue: req.body.category === 'temperature' ? 32 : req.body.value * 100,
        formula: `1 ${req.body.fromUnit} = 100 ${req.body.toUnit}`,
      },
    });
  }).as('convert');

  // Mock search endpoint
  cy.intercept('GET', '**/api/search*', {
    statusCode: 200,
    body: {
      results: [],
      query: '',
    },
  }).as('search');

  // Mock navigate endpoint
  cy.intercept('POST', '**/api/navigate', {
    statusCode: 200,
    body: {
      matched: false,
      query: '',
      category: null,
      fromUnit: null,
      toUnit: null,
      extractedValue: null,
    },
  }).as('navigate');
});
