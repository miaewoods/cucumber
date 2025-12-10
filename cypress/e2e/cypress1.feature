Feature: Gestión de tareas en TODO MVC

  Background:
    Given I open the TODO application

  Scenario: Añadir tarea
    When I add the task "comprar el pan"
    Then I should see the task "comprar el pan"

  Scenario: Marcar tarea como completada
    When I add the task "comprar el pan"
    And I toggle complete "comprar el pan"
    Then "comprar el pan" should be marked as completed

  Scenario: Desmarcar tarea como completada
    When I add the task "comprar el pan"
    And I untoggle complete "comprar el pan"
    Then "comprar el pan" should not be marked as completed

  Scenario: Editar tarea
    When I add the task "comprar el pan"
    And I edit the task "comprar el pan" to "fregar el suelo"
    Then I should see the task "fregar el suelo"

  Scenario: Borrar tarea
    When I add the task "comprar el pan"
    And I delete the task "comprar el pan"
    Then I should not see the task "comprar el pan"

  Scenario: Filtrar tareas
    When I add the following tasks:
      | task               |
      | comprar el pan     |
      | fregar el suelo    |
      | pasear al gato     |
      | ir a correos       |
      | recoger aceitunas  |
    And I complete tasks at positions:
      | index |
      | 1     |
      | 3     |
      | 5     |
    And I filter to "completed"
    And I filter to "active"
    And I filter to "all"
