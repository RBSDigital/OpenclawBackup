# 2026-12-15 daily health observation

- Evidence (2026-12-15 08:48 UTC): config validation passed; active config and `openclaw.json.last-good` SHA-256 matched; gateway service was active with a healthy local probe and process uptime of about 4h36m; Discord was configured/connected with peer-specific Kali routing visible; workspace and engagement-gate files were present and hashed.
- Durable drift: loopback-only gateway binding, the recurring global-install/update `repair-requires-config-change` failure, no backups recorded in status, and the broad untracked workspace baseline remain admin-review signals. `rg` is unavailable locally, so this run used `find`/`grep`/`sed` fallbacks. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
- Improvement: preserve redacted evidence paths and record the exact manager/admin audit delivery result on every run.
