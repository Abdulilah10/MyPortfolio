describe("Sign Up Test", () => {
    it("Successfully registers a new user", () => {

        const email = `cypress${Date.now()}@example.com`;

        cy.visit("http://localhost:5173/signup");

        cy.get('input[name="firstname"]').type("Cypress");

        cy.get('input[name="lastname"]').type("Tester");

        cy.get('input[name="email"]').type(email);

        cy.get('input[name="password"]').type("CypressTest123!");

        cy.intercept("POST", "**/api/users/signup").as("signup");

        cy.get('button[type="submit"]').click();

        cy.wait("@signup").its("response.body.success").should("eq", true);

        cy.url().should("include", "/signin");

        cy.get("h1").should("contain", "Sign In");
    });
});