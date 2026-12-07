# 2026-12-06 daily health observation

- Evidence (2026-12-06 08:48 UTC): config validation passed; active and last-good config SHA-256 matched; gateway service was active with a healthy local probe; Discord was configured, connected, and route visibility showed a peer-specific Kali route; workspace and engagement-gate files were present and non-empty.
- Durable drift: loopback-only gateway binding, the recurring global-install/update repair failure, and the broad untracked workspace baseline remain admin-review signals. `rg` is unavailable locally, so this run used `find`/`grep`/`sed` fallbacks. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
- Improvement: preserve redacted evidence and explicitly record admin-desk audit delivery; the audit was sent successfully to the configured admin-desk route.
