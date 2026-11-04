# Task Management Backend Service

This is the stateless REST API engine powering the caseworker task management system. It is implemented using **Java** and **Spring Boot**, utilizing a layered technical architecture (Controller, Service, Repository) focused on safety, strict input validation, and high performance.

## 1. Technical Stack & Features
- **Core Engine**: Java (Spring Boot)
- **Build System**: Gradle 9.x
- **Data Access Layer**: Spring Data JPA / Hibernate
- **Database Mapping**: In-memory database with pre-seeded test accounts (`data.sql`)
- **Validation**: JSR-303 Bean Validation APIs for edge-case boundaries
- **API Visibility**: Pre-configured controller mapping matching HMCTS specification standards

## 2. API Endpoint Architecture

All resource actions enforce uniform JSON patterns and catch runtime mutations via a centralized `GlobalExceptionHandler`.

### Task Sub-system

| Method | Endpoint | Description | Payload Constraints |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/tasks` | Create a new caseworker task | Requires `title`, `status`, and `dueDate`. `description` is optional. |
| **GET** | `/api/tasks` | Retrieve all managed tasks | Returns an array of tasks. |
| **GET** | `/api/tasks/{id}` | Fetch a specific task by unique ID | Returns 404 if the resource does not exist. |
| **PUT** | `/api/tasks/{id}/status` | Mutate state boundaries of a task | Validates strict matching of `TaskStatus` enums. |
| **DELETE**| `/api/tasks/{id}` | Permanently purge a task instance | Cascades cleanly or throws safe validation exceptions. |

---

## 3. Local Execution & Configuration

The service relies on an `application.yaml` structure for configuration profiles.

### Build and Run
Execute the local runtime using the bundled Gradle wrapper:
```bash
./gradlew clean build
./gradlew bootRun
```

### Database & Environment Setup
- Environment adjustments can be injected via a root `.env` or system variables.
- Initial schema tables and mockup caseworker criteria are automatically loaded during bootstrap initialization from `src/main/resources/data.sql`.

---

## 4. Verification & Automated Test Suites

The backend features an extensive test setup divided into specific validation phases:

```bash
# Execute all automated test profiles
./gradlew test
```

- **Unit Tests (`src/test`)**: Targets `TaskControllerUnitTest` and service mockups using JUnit and Mockito to assert domain behavior in absolute isolation.
- **Integration Tests (`src/integrationTest`)**: Fires test containers or inner context definitions (`GetWelcomeTest`) to ensure API route bindings handle end-to-end cycles correctly.
- **Functional & Smoke Testing (`src/smokeTest`)**: Fast-running assertions (`TaskSmokeTest`) checking live endpoint availability without dirtying state data.
