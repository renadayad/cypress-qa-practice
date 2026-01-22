// File purpose is attribute selector practice 
describe('Find elements by attribute ', () => {

  it('Verify that profile Save button is visible using data-cy', () => { 
    cy.visit('cypress/index.html') 
    cy.get('[data-cy=save-profile]')// Comment: Locate save button by data-cy and verify visibility
  }) // Comment: End test case


}) 
