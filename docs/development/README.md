# 🛠️ Development Guide

Welcome to the development documentation for this project. This guide covers the project's internal structure, setup, conventions and contribution practices.

## 📁 Folder Overview

- `project-structure.md` – High-level breakdown of the folder and file layout.
- `api/queries/` – Query-level development guides or DB-related documentation.
- `deployment/` – Instructions or notes for staging/production deployment.

## 🚀 Getting Started (Local Setup)

1. **Clone the repo**  

   ```bash
   git clone https://github.com/your-org/your-project.git
    ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run locally**

   ```bash
   npm run dev
   ```

4. **Environment variables**
   Copy the example and set your own values:

   ```bash
   cp .env.example .env
   ```

## 🧾 Coding Conventions

- **Language:** TypeScript
- **Linting:** ESLint with Prettier
- **Formatting:** Auto-run Prettier before commits via pre-commit hook
- **Folder Structure:** Modular by domain (see `project-structure.md`)

## 🧪 Testing

- Unit Tests: `tests/unit/`
- Integration Tests: `tests/integration/`
- Run all tests:

  ```bash
  npm test
  ```

## 🧰 Useful Commands

| Command          | Description             |
| ---------------- | ----------------------- |
| `npm run dev`    | Start local dev server  |
| `npm run build`  | Compile TypeScript      |
| `npm run lint`   | Run ESLint              |
| `npm run format` | Run Prettier formatting |
| `npm test`       | Run tests               |

## 🧑‍💻 Contributing

- Follow commit message conventions (`[FE]-`, `[FIX]-`, etc.)
- Ensure tests and lint pass before PR
- Open a draft PR early for visibility

## 📎 Related Docs

- [`project-structure.md`](./project-structure.md)
- [`deployment/README.md`](../deployment/README.md)
- [`docs/api`](../docs/api)
- [`tests/README.md`](../tests/README.md)

## 🧭 Tips

- Use `ts-node-dev` or `nodemon` for fast iteration
- Keep business logic out of routes/controllers
- Document all shared utilities
