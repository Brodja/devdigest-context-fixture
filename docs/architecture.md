# Architecture

Three layers with one direction of dependencies:

```
api/  →  services/  →  db/
```

## Invariants

- **Module `api/` does not import `db/` directly.** HTTP handlers in `api/` call a
  function from `services/`; only `services/` talks to the database client in `db/`.
  This keeps SQL, transactions and access checks in one layer.
- `services/` never imports from `api/`.
- `db/` exports only the client; it holds no business rules.
