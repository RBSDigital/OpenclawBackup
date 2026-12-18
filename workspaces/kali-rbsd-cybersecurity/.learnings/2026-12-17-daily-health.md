# 2026-12-17 daily health observation

- Evidence (2026-12-17 08:49 UTC): config validation passed; active `openclaw.json` and `openclaw.json.last-good` SHA-256 matched; gateway was active with a healthy loopback probe and host uptime was 60d10h; Discord was connected and the Kali peer-specific route was visible; workspace and engagement-gate files were present and non-empty.
- Durable drift: loopback-only gateway binding, recurring `repair-requires-config-change` update failure, no recorded backups, and the broad uncommitted workspace baseline remain admin-review items. The redacted audit was sent to `#admin-desk` using the configured Discord channel route.
- Improvement: preserve bounded redacted evidence paths and delivery outcome; continue using local read-only checks and `find`/`grep`/`sed` fallbacks. No network testing, package/update, restart, permission, credential, or service changes were performed.
