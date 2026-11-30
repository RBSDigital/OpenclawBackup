# 2026-11-29 daily health observation

- Evidence (2026-11-29 08:48 UTC): config validation passed; active `openclaw.json` matched `openclaw.json.last-good` by SHA-256; gateway was running with a healthy local probe; host uptime was 6 weeks 10 hours; Discord was connected and the configured route remained visible with peer-specific precedence; workspace and engagement-gate files were present and non-empty.
- Durable drift: the recurring global-install update failure, loopback-only gateway binding, and skill-precedence collision remain admin-review items. The attempted redacted `#admin-desk` delivery did not return before timeout; no delivery is claimed.
- Improvement: retain the bounded timeout and explicit failure statement for admin-desk delivery, and continue reporting only redacted status and evidence paths. No network testing, package change, restart, permission change, credential change, or service alteration was performed.
