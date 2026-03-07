# Development Guide

This guide covers practical development workflows, structure references, and commands for day-to-day work.

## Folder Overview

- `project-structure.md` - Current source and docs layout.
- `guide.md` - Development standards and practices.
- `report-flow.md` - Queue-first report and nine-box execution flow.
- `caching.md` - Caching behavior during development.

## Getting Started (Local Setup)

1. Clone the repository.
2. Install dependencies.
3. Configure environment variables.
4. Start the development server.

```bash
git clone <repository-url>
cd leep-report-stats
npm install
npm run dev
```

## Coding Conventions

- Language: TypeScript
- Linting: ESLint
- Formatting: Prettier
- Architecture: Controller to Service to Query/Utility

## Testing

- Unit tests: `tests/unit/`
- Integration tests: `tests/integration/`

```bash
npm test
```

## Useful Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server |
| `npm run build` | Compile TypeScript |
| `npm run eslint` | Run ESLint checks |
| `npm run prettier` | Format repository with Prettier |
| `npm test` | Run tests |

## Contributing

- Follow commit prefixes such as `[FE]-` and `[FIX]-`.
- Keep docs aligned with behavior whenever routes or flow changes.
- Ensure lint and tests pass before merging.

## Related Docs

- [Project Structure](./project-structure.md)
- [Report Flow](./report-flow.md)
- [Deployment Guide](../deployment/guide.md)
- [API Overview](../api/overview.md)
