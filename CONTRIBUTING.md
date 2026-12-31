# Contributing

These are the coding practices this repository follows.

## Every code change must be tested

Every change to application code needs tests that cover the behavior you
added or changed. Do not merge untested code.

## Each test focuses on a single responsibility

Keep each test about one thing. When a failure happens, the test name and
assertions should make the broken responsibility obvious.

When testing an HTTP request, split the work:

- one test covers the failure case
- one test verifies that the request payload and configuration are correct
- one test verifies that the response is mapped correctly and has the
  correct type

Sketch with `bun:test` (illustrative only):

```ts
import { describe, expect, test } from "bun:test";

describe("createUser", () => {
  test("throws when the API returns an error", async () => {
    // arrange a failing HTTP response
    // assert the client surfaces that failure
  });

  test("sends the expected payload and request configuration", async () => {
    // assert method, URL, headers, and body
  });

  test("maps the response to the expected type", async () => {
    // assert the returned value's shape and types
  });
});
```

## Conventional Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org/).
Pull request titles follow the same format.

Format:

```
<type>[optional scope]: <description>
```

Common types:

- `feat`: a new feature
- `fix`: a bug fix
- `docs`: documentation only
- `style`: formatting or whitespace
- `refactor`: a code change that neither fixes a bug nor adds a feature
- `perf`: a performance improvement
- `test`: adding or correcting tests
- `build`: build system or dependencies
- `ci`: CI configuration
- `chore`: other maintenance
- `revert`: reverts a previous commit

Examples:

```
feat: add GET /api/v1/ping
fix: return 404 for unknown routes
docs: document coding practices
```

Use a Conventional Commits title for pull requests as well, for example
`docs: document coding practices`.
