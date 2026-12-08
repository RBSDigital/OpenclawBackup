# 2026-12-07 daily health observation

- Evidence (2026-12-07 08:50 UTC): config validation passed; active and last-good config SHA-256 matched; gateway service was active with a healthy local probe and 4h35m uptime; Discord was configured, connected, and peer-specific Kali routing was visible; workspace and engagement-gate files were present and hashed.
- Durable drift: loopback-only gateway binding and the broad untracked workspace baseline remain admin-review signals. The prior recurring global-install/update repair failure remains recorded in recent learnings. `rg` is unavailable locally, so this run used `find`/`grep`/`sed` fallbacks. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
- Improvement: retain redacted evidence paths and explicitly record the admin-desk audit attempt and delivery outcome for each run.
