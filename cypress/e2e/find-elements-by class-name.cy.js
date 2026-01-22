//File purpose is class selector practice
describe('Find elements by class name', () => { 

  it('Verify that old-password and new-password exist using class selectors', () => { //Test case to locate inputs by id
    cy.visit('cypress/index.html') 
    cy.get('#old-password') // Locate old password input and verify visible
    cy.get('#new-password') // Locate new password input and verify visible
  }) 

}) 
