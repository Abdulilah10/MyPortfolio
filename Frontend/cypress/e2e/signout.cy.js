describe("Sign Out Test", () => {
    it("Successfully signs out an authenticated user", () => {

        cy.createTestUser().then((user) => {

            cy.visit("http://localhost:5173/signin");

            cy.get('input[name="email"]')
                .type(user.email);

            cy.get('input[name="password"]')
                .type(user.password, { log: false });

            cy.get('button[type="submit"]').click();

            cy.url().should("include", "/admin");

            cy.contains("a", "Sign Out").click();

            cy.url().should("include", "/signin");

            cy.window().then((win) => {
                expect(win.localStorage.getItem("token"))
                    .to.equal(null);
            });

            cy.contains("a", "Admin Dashboard")
                .should("not.exist");

            cy.visit("http://localhost:5173/admin");

            cy.url().should("include", "/signin");
        });
    });
});