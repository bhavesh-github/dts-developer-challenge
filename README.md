# DTS Developer Technical Test - Task Management System

This repository contains a production-grade, fully decoupled implementation of the HMCTS Task Management System designed for caseworkers. The solution is separated into an isolated backend REST API and a modern web frontend application.

## 1. Architectural Overview

The application is engineered with a strict separation of concerns to ensure high scalability, modularity, and ease of deployment:

```text
dts-developer-challenge/
├── backend/          # Java / Spring Boot REST API
└── frontend/         # TypeScript / Express / Webpack Application
```
- **Backend API (`/backend`)**: Built using Java and the Spring Boot framework. It serves as a stateless RESTful API handling schema validation, persistent database logic, transactional service layers, and global error handling strategies.
- **Frontend Application (`/frontend`)**: A lightweight web application built on Node.js/Express, compiled via Webpack, and rendered using highly accessible user interfaces. It interfaces asynchronously with the backend API layer.

---

## 2. Prerequisites & Global Setup

To run both modules locally, ensure you have the following global dependencies installed:
- **Java Development Kit (JDK)**: Version 17 or higher
- **Node.js**: LTS version (v18+ recommended)
- **Package Manager**: Yarn or NPM

### Quick Local Execution Steps

1. **Start the Backend API:**
   ```bash
   cd backend
   ./gradlew bootRun
   ```
   *The API layer will boot up and bind to `http://localhost:4000` by default (or as defined in your configurations).*

2. **Start the Frontend Application:**
   ```bash
   cd ../frontend
   yarn install
   yarn start
   ```
   *The web client will build its static assets and become accessible at `http://localhost:3000`.*

---

## 3. Project Standards & Quality Controls

- **Code Enforcement**: Linting rules (`.editorconfig`) and automated verification scripts are bundled within the respective directories to enforce standard formatting across development cycles.
- **Test-Driven Architecture**: Both environments feature localized testing blocks (Unit, Integration, and Smoke suites) to guarantee high operational reliability.

For individual framework configurations, endpoint maps, and execution pipelines, please consult the specific sub-module guides:
- [Backend Engineering Guide](./backend/README.md)
- [Frontend Engineering Guide](./frontend/README.md)