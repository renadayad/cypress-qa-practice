
//File purpose is tag name selection practice

describe('Find elements by tag name', () => {  //Suite for tag-name selectors
// Test case
  it('Verify that page contains h1 and input,button elements', () => {
cy.visit('cypress/index.html'); //Open local HTML file
 // Step 2: Get all h1 elements
    cy.get('h1')
   // Step 3: Get all input elements
    cy.get('input')
   // Step 4: Get all button elements
    cy.get('button')
    
})
})
