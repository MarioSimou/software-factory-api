# software-factory

Bun + TypeScript API.

## Install

```bash
bun install
```

## Run

Development server with file watching:

```bash
bun run start:dev
```

Production:

```bash
bun run build
bun run start:prod
```

The server listens on `PORT` (default `3000`) and `HOSTNAME`. `GET /api/v1/ping` returns `pong`.

## Code quality

CI runs these checks on pull requests and pushes to `main`, and fails if any of them fail. Run the same commands locally:

```bash
bun run fmt:check   # formatting (bun fmt --check)
bun run lint        # linting (bun lint)
bun run typecheck   # type checking (bun check)
bun run build       # bundle to dist/server.js
```

Format files in place with `bun run fmt`.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the coding practices this
repository follows. Coding agents should also read [AGENTS.md](./AGENTS.md).

This project was created using `bun init` in bun v1.5.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
