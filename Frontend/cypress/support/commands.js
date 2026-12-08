// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add("createTestUser", () => {
    const user = {
        firstname: "Cypress",
        lastname: "Tester",
        email: `cypress${Date.now()}${Cypress._.random(1000, 9999)}@example.com`,
        password: `TestPass${Date.now()}!`
    };

    return cy.request({
        method: "POST",
        url: "http://localhost:3000/api/users/signup",
        body: user,
        log: false
    }).then((response) => {
        expect(response.status).to.be.oneOf([200, 201]);
        return user;
    });
});