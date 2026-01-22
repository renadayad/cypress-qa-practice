//File purpose is ID selector practice
it('Find elements by id',()=>{

cy.visit('cypress/index.html'); 
cy.get('#old-password')
})