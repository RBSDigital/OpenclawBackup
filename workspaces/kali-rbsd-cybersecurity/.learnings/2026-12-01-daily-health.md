# 2026-12-01 daily health observation

- Evidence (2026-12-01 08:48 UTC): config validation passed and active `openclaw.json` matched `openclaw.json.last-good` by SHA-256; gateway was active with a healthy local probe; Discord bindings showed peer-specific routes including Kali; workspace and engagement-gate files were present and hashed.
- Durable drift: loopback-only gateway binding and the recurring global-install/update failure remain admin-review items. `rg` is unavailable locally, so this run used `find`/`sed` fallback. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
- Improvement: preserve bounded redacted evidence, use the documented file-discovery fallback, and confirm the redacted admin-desk audit delivery result when the first delivery attempt does not return promptly.
