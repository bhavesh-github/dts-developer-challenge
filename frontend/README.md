# Task Management Frontend Client

This directory houses the caseworker web interface. It acts as a dedicated user experience client that consumes the backend REST layer asynchronously, providing a clear interface for creating, viewing, mutating, and removing operational tasks.

## 1. Technical Architecture & Compiles
- **Runtime Environment**: Node.js with Express server hosting
- **Programming Language**: TypeScript (enforcing strong typing and safe interface mappings)
- **View Engine**: Nunjucks (`.njk`) template schemas
- **Asset Compiler**: Webpack with localized module loading
- **Styling Layer**: SASS / SCSS structure (`main.scss`) compiled down into deterministic styles

---

## 2. Installation and Launch Lifecycle

Ensure the Backend application is listening on its respective target port prior to executing the client startup scripts.

```bash
# 1. Install localized runtime boundaries and dependencies
yarn install

# 2. Fire the localized webpack compilation and bundle watching
yarn start
```
Once initialized, open `http://localhost:3100` inside an internet browser interface to manage task state maps.

---

## 3. Key Design Mechanics

- **Decoupled Connectivity**: Client requests are channeled directly through structured abstraction scripts (`app.ts` and modular routes), ensuring no direct database footprints exist on the UI layer.
- **Asynchronous State Updates**: Action loops (such as mutating a task's status or removing an expiration date) trigger quiet XMLHttpRequests/fetch calls to preserve layout state context.
- **Error Propagation**: Internal API errors or communication drops are captured via a customized `HttpError.ts` interceptor mechanism, presenting contextual alert panels to caseworkers instead of application crashes.

---

## 4. Quality Assurance Verification

The user interface layer includes localized unit test suites run through the Jest framework to prevent styling shifts or missing route parameters:

```bash
# Execute localized test suites
yarn test
```
The client code is checked against strict compilation maps via `tsconfig.json` to enforce reliable type systems across all views and modular scripts.
