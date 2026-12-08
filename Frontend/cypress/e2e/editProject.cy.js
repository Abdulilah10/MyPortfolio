describe("Edit Project Test", () => {
    it("Successfully edits an existing project", () => {

        const title = `Cypress Edit Project ${Date.now()}`;
        const updatedTitle = `${title} Updated`;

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
                .type("Temporary project for Cypress editing test.");

            cy.get('input[name="completion"]')
                .type("2026-12-07");

            cy.get('button[type="submit"]').click();

            cy.contains("tr", title)
                .find('a[href*="/admin/projects/edit/"]')
                .click();

            cy.url().should("include", "/admin/projects/edit/");

            cy.get('button[type="submit"]')
                .should("be.enabled");

            cy.get('input[name="title"]')
                .clear()
                .type(updatedTitle);

            cy.get('textarea[name="description"]')
                .clear()
                .type("Testing authenticated project update using Cypress.");

            cy.intercept("PUT", "**/api/projects/*")
                .as("editProject");

            cy.contains("button", "Update Project").click();

            cy.wait("@editProject").then(({ request, response }) => {
                expect(request.headers.authorization)
                    .to.match(/^Bearer .+/);

                expect(response.body.success)
                    .to.equal(true);
            });

            cy.url().should("include", "/admin/projects");

            cy.contains("td", updatedTitle)
                .should("be.visible");
        });
    });
});