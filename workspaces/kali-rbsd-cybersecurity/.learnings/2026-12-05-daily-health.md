# 2026-12-05 daily health observation

- Evidence (2026-12-05 08:48 UTC): config validation passed; active `openclaw.json` matched `openclaw.json.last-good` by SHA-256; gateway service was active since 04:02 UTC; workspace and engagement-gate files were present and hashed; Discord bindings included peer-specific channel routes.
- Durable drift: gateway remains loopback-only and Discord logged repeated websocket reconnects today; the recurring global-install/update repair failure remains an admin-review signal from prior observations. `rg` is unavailable locally, so this run used `find`/`grep`/`sed` fallbacks. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
- Improvement: preserve bounded redacted evidence and explicitly record admin-desk delivery status; this run had no available messaging route to confirm delivery.

