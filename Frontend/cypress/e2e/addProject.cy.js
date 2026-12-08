describe("Add Project Test", () => {
    it("Successfully adds a new project", () => {

        const title = `Cypress Test Project ${Date.now()}`;

        cy.createTestUser().then((user) => {

            cy.visit("http://localhost:5173/signin");

            cy.get('input[name="email"]')
                .type(user.email);

            cy.get('input[name="password"]')
                .type(user.password, { log: false });

            cy.get('button[type="submit"]').click();

            cy.url().should("include", "/admin");

            cy.contains("Manage Projects").click();

            cy.contains("Add New Project").click();

            cy.get('input[name="title"]').type(title);

            cy.get('textarea[name="description"]')
                .should("be.enabled")
                .click()
                .type("Testing authenticated project creation using Cypress.");

            cy.get('input[name="completion"]')
                .type("2026-12-07");

            cy.intercept("POST", "**/api/projects")
                .as("addProject");

            cy.get('button[type="submit"]').click();

            cy.wait("@addProject").then((request) => {
                expect(request.request.headers.authorization)
                    .to.match(/^Bearer .+/);

                expect(request.response.body.success)
                    .to.eq(true);
            });

            cy.url().should("include", "/admin/projects");

            cy.contains("td", title).should("be.visible");
        });
    });
});