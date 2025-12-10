import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the TODO application", () => {
  cy.visit("https://todomvc.com/examples/react/dist/#/");
});

When("I add the task {string}", (task) => {
  cy.get('[data-testid="text-input"]').type(`${task}{enter}`);
});

Then("I should see the task {string}", (task) => {
  cy.contains(task).should("exist");
});

When("I toggle complete {string}", (task) => {
  cy.contains(task)
    .parent()
    .find('[data-testid="todo-item-toggle"]')
    .check({ force: true });
});

Then("{string} should be marked as completed", (task) => {
  cy.contains(task)
    .parents("li")
    .should("have.class", "completed");
});

When("I untoggle complete {string}", (task) => {
  cy.contains(task)
    .parent()
    .find('[data-testid="todo-item-toggle"]')
    .uncheck({ force: true });
});

Then("{string} should not be marked as completed", (task) => {
  cy.contains(task)
    .parents("li")
    .should("not.have.class", "completed");
});

When("I edit the task {string} to {string}", (oldTask, newTask) => {
  cy.contains(oldTask).dblclick();
  cy.get('.view > .input-container > [data-testid="text-input"]')
    .type("{selectAll}{del}")
    .type(`${newTask}{enter}`);
});

When("I delete the task {string}", (task) => {
  cy.contains(task).parent().trigger("mouseover");
  cy.contains(task).parent().find(".destroy").click({ force: true });
});

Then("I should not see the task {string}", (task) => {
  cy.contains(task).should("not.exist");
});

When("I add the following tasks:", (dataTable) => {
  dataTable.hashes().forEach((row) => {
    cy.get('[data-testid="text-input"]').type(`${row.task}{enter}`);
  });
});

When("I complete tasks at positions:", (dataTable) => {
  dataTable.hashes().forEach((row) => {
    cy.get(`:nth-child(${row.index}) > .view > [data-testid="todo-item-toggle"]`)
      .check({ force: true });
  });
});

When('I filter to {string}', (filter) => {
  if (filter === "completed") {
    cy.get('[data-testid="footer-navigation"] > :nth-child(3) > a').click();
  }
  if (filter === "active") {
    cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click();
  }
  if (filter === "all") {
    cy.get('[data-testid="footer-navigation"] > :nth-child(1) > a').click();
  }
});