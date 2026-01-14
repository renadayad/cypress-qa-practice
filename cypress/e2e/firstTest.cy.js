
describe('Login functionality', () => {
  it('Verify that user can visit url', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink').should('be.visible')
  })
})
