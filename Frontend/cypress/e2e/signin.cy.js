describe("Sign In Test", () => {
    it("Successfully signs in a registered user", () => {

        cy.createTestUser().then((user) => {

            cy.visit("http://localhost:5173/signin");

            cy.get('input[name="email"]')
                .type(user.email);

            cy.get('input[name="password"]')
                .type(user.password, { log: false });

            cy.intercept("POST", "**/api/users/signin")
                .as("signin");

            cy.get('button[type="submit"]').click();

            cy.wait("@signin").its("response.body.success")
                .should("eq", true);

            cy.url().should("include", "/admin");

            cy.window().should((win) => {
                expect(win.localStorage.getItem("token"))
                    .to.be.a("string").and.not.be.empty;
            });

            cy.contains("Sign Out").should("be.visible");
        });
    });
});