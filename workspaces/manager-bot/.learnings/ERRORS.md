# Errors

Command failures and integration errors.

---

## [ERR-20261105-001] leaderboard-extractor-stale-assets-timeout

**Logged**: 2026-11-05T08:30:00Z
**Priority**: high
**Status**: resolved
**Area**: automation

### Summary
The daily AI leaderboard extractor spent the run budget probing obsolete LiveBench v1 asset paths after LiveBench moved its current release to the v2 data/YYYYMMDD layout. The scheduler returned a technical success result even though no report was produced.

### Fix
Added v1/v2 asset discovery, a hard wall-clock deadline, bounded per-request timeouts, immediate handling for deterministic 404s, concurrent Scale retrieval, and non-empty ranking validation.

### Metadata
- Reproducible: yes
- Related file: scripts/ai_leaderboard_extract.py

---

## [ERR-20260923-001] google-docs-api-disabled

**Logged**: 2026-09-23T12:36:00Z
**Priority**: medium
**Status**: blocked
**Area**: google-docs

### Summary
Google Docs document creation succeeded, but the Docs API `batchUpdate` used to insert editable content returned HTTP 403 because `docs.googleapis.com` is disabled for the configured Google Cloud project.

### Next Action
Enable the Google Docs API for project `606821794733`, then rerun the population script. The created document remains available and blank until that step is completed.

---

## [ERR-20260917-002] interpreter-name

**Logged**: 2026-09-17T09:00:00Z
**Priority**: low
**Status**: resolved
**Area**: tooling

### Summary
A diagnostic probe used `python`, which is not installed on this host.

### Fix
Use `python3` explicitly in extraction and diagnostic commands.

---

## [ERR-20260917-001] leaderboard-extraction

**Logged**: 2026-09-17T09:32:00Z
**Priority**: high
**Status**: resolved
**Area**: automation

### Summary
The daily job received unusable source responses: the LiveBench asset path was treated as 404 and Scale returned a shell/block page. Direct browser-like HTTP retrieval showed the LiveBench assets were 200 and Scale detail pages returned full ranking rows.

### Root Cause
The scheduled extraction relied on a lightweight generic fetch path without deterministic browser headers, retries, release discovery, or a hard ranking-row validation gate.

### Fix
Added `scripts/ai_leaderboard_extract.py` with browser-like headers, retries, LiveBench release/assets discovery, CSV/JSON aggregation, Scale detail-page parsing, and zero-row failure validation. The automation now requires this extractor before report generation and delivery.

### Metadata
- Reproducible: yes
- Related Files: scripts/ai_leaderboard_extract.py, state/ai-leaderboard-snapshot.json

---

## [ERR-20260914-001] daily-leaderboard-automation

**Logged**: 2026-09-14T08:42:00Z
**Priority**: high
**Status**: pending
**Area**: automation

### Summary
The 08:00 UTC leaderboard job reached both sites but could not reliably extract JavaScript-rendered results and had no Gmail-capable tool in its isolated tool policy, so no report or warning email was sent.

### Context
- Automation: Daily AI leaderboard capability report
- The run was marked technically successful despite its internal summary reporting failure.
- Delivery was not requested because the job had no usable report output.

### Suggested Fix
Expose the gateway/Gmail execution capability to the isolated job and require deterministic fallbacks for JavaScript-rendered sources, including direct static asset or rendered-page extraction.

### Metadata
- Reproducible: yes
- Related Files: state/ai-leaderboard-snapshot.json

---

## [ERR-20260923-001] leaderboard-diff

**Logged**: 2026-09-23T08:00:40Z
**Priority**: low
**Status**: resolved
**Area**: automation

### Summary
Inline snapshot comparison diagnostic used dict.get with too many arguments and exited non-zero.

### Details
The diagnostic attempted a three-argument dict.get call while listing changed rows. Extraction itself succeeded; the comparison was rerun with corrected formatting.

### Suggested Action
Keep comparison diagnostics using explicit helper functions for rank/score display.

---

## [ERR-20261105-001] researcher-handoff-visibility

**Logged**: 2026-11-05T16:52:00Z
**Priority**: low
**Status**: workaround used
**Area**: orchestration

### Summary
Direct researcher-bot delegation was rejected by the current agent-visibility policy.

### Details
The manager lane retained the task and used authoritative-source web retrieval directly. Future source-heavy jobs should check cross-agent visibility before attempting delegation.

### Suggested Action
If delegation is blocked, continue with bounded first-party research and record the routing limitation; do not retry blindly.

---

## 2026-11-08 — malformed jq validation expression

The post-delivery snapshot validation command used a pipe with a compound jq expression, causing `.delivery` to be evaluated against the items array. The snapshot write itself completed successfully. Use a single root-level jq expression with parentheses for mixed array/root assertions.
---

## 2026-11-11 — missing rg/apply_patch utilities

The scheduled report workflow found that rg and apply_patch are unavailable in this runtime. It continued with grep/sed and controlled patch fallbacks.

---

## 2026-11-11 — validation command lacked fail-fast

A report preflight Python check correctly flagged an intentional £260 occurrence in the change log, but the surrounding shell command lacked `set -e` and continued to send. Delivery was independently re-verified and the sent body passed the corrected checks.


---

## 2026-11-12 — Gmail verification jq shape mismatch

The first post-send verification query assumed Gmail headers were an array, but gog returned a top-level headers object plus a nested message object. The send completed; verification was retried using the actual returned schema.

## [ERR-20261115-001] snapshot-update-apply-patch

**Logged**: 2026-11-15T09:01:30Z
**Priority**: medium
**Status**: pending
**Area**: infra

### Summary
The scheduled snapshot update attempted to use apply_patch, but the helper is not installed in the execution PATH.

### Error
```
/bin/bash: apply_patch: command not found
```

### Context
- Email delivery and Gmail verification had already succeeded.
- Snapshot JSON still required the verified delivery metadata update.

### Suggested Fix
Use the available patching/editing fallback for this runtime, then consider documenting the helper path.

---

## [ERR-20261119-001] local-tooling

**Logged**: 2026-11-19T09:00:30Z
**Priority**: low
**Status**: pending
**Area**: infra

### Summary
Endpoint probe used `python`, which is not installed; `python3` is available.

### Error
`/bin/bash: python: command not found`

### Context
- Attempted read-only validation of official source endpoints.

### Suggested Fix
Use `python3` explicitly in scheduled probes.

---

## [ERR-20261129-GMAIL-SHAPE] gmail_delivery_verification

**Logged**: 2026-11-29T09:01:00Z
**Priority**: low
**Status**: pending
**Area**: integration

### Summary
Gmail get returned headers as an object, not the list shape assumed by the first verification parser.

### Error
`TypeError: string indices must be integers, not 'str'`

### Context
- Warning email send succeeded; first post-send verification assertion used list-style header parsing.
- A shape inspection showed `headers` is an object with lowercase fields.
- Verification then passed using root-level `headers.to`, `headers.subject`, and `body`.

### Suggested Fix
Keep Gmail response-shape inspection/validation aligned with the actual CLI JSON schema before asserting fields.

### Metadata
- Reproducible: yes
- Related Files: /home/vin/.openclaw/workspaces/manager-bot/state/uk-cyber-fraud-snapshot.json

---

## [ERR-20261215-001] leaderboard-report-send-wrapper

**Logged**: 2026-12-15T08:00:00Z
**Priority**: low
**Status**: resolved
**Area**: automation

### Summary
Local Python wrapper syntax error prevented the first Gmail send attempt.

### Error
`SyntaxError: invalid syntax` caused by multiple assignments after a conditional statement on one line.

### Context
- The deterministic extractor succeeded.
- The send wrapper failed before invoking `gog`; no email was sent.

### Suggested Fix
Use separate statements inside conditional branches and validate the wrapper before delivery.

### Metadata
- Reproducible: no
- Related Files: state/ai-leaderboard-current.json

---

## [ERR-20261216-AP1] apply_patch_unavailable

**Logged**: 2026-12-16T09:00:00Z
**Priority**: low
**Status**: pending
**Area**: infra

### Summary
The documented apply_patch command is not installed in the cron shell.

### Error
```
apply_patch: command not found
```

### Context
- Attempted to update the verified daily report snapshot after email delivery.
- The shell environment did not expose apply_patch; the JSON file remained unchanged.

### Suggested Fix
Expose apply_patch to the cron execution environment or document the supported patching tool; this run used a constrained jq transformation instead.

### Metadata
- Reproducible: unknown
- Related Files: state/uk-cyber-fraud-snapshot.json

---

## [ERR-20261216-JQ1] jq_filter_quoting

**Logged**: 2026-12-16T09:00:00Z
**Priority**: low
**Status**: pending
**Area**: infra

### Summary
The first fallback snapshot transformation used literal backslash-n characters in the jq filter and failed to compile.

### Error
```
jq: syntax error, unexpected INVALID_CHARACTER
```

### Context
- The verified email had already been delivered; the snapshot was not changed.

### Suggested Fix
Use a multiline jq filter with actual newlines in the shell source.

### Metadata
- Reproducible: yes
- Related Files: state/uk-cyber-fraud-snapshot.json

---

## [ERR-20261219-001] apply_patch-unavailable

**Logged**: 2026-12-19T09:01:10Z
**Priority**: low
**Status**: pending
**Area**: infra

### Summary
The scheduled shell did not provide the required apply_patch executable while recording a verified report delivery.

### Error
```
/bin/bash: apply_patch: command not found
```

### Context
- Attempted to patch the durable UK cyber-fraud snapshot after Gmail delivery verification.
- The patch command lacked fail-fast handling, so a subsequent JSON validation message initially appeared despite the patch not applying.
- Snapshot was subsequently updated with a bounded Python fallback and validated with json.tool.

### Suggested Fix
Provide the standard apply_patch helper in scheduled shells and use fail-fast wrappers around patch operations.

### Metadata
- Reproducible: unknown
- Related Files: state/uk-cyber-fraud-snapshot.json

---

## [ERR-20261222-002] patch-helper-unavailable

**Logged**: 2026-12-22T09:00:35Z
**Priority**: low
**Status**: pending
**Area**: tooling

### Summary
The workspace does not provide the required `apply_patch` helper.

### Context
- Attempted to use `apply_patch` for the learning-log append; shell returned command not found.
- Used a minimal Python append only for this required error log.

### Suggested Fix
Provide or document the patch helper in scheduled shells.

### Metadata
- Reproducible: yes
- Related Files: .learnings/ERRORS.md

---

## [ERR-20261223-002] uk-fraud-source-gate

**Logged**: 2026-12-23T09:03:20Z
**Priority**: medium
**Status**: pending
**Area**: docs

### Summary
A no-change email was initially sent before applying the job's strict unavailable-source gate; it was corrected with a warning email and the snapshot was restored.

### Context
- Action Fraud/Report Fraud retrieval was blocked by Cloudflare and UK Finance returned HTTP 403.
- The no-change message was corrected with a source-validation warning.
- The durable snapshot was restored to the prior verified state and was not advanced for this run.

### Suggested Fix
Evaluate every attempted authoritative source endpoint for availability before selecting no-change; any unavailable required source must force the warning path.

### Metadata
- Reproducible: unknown
- Related Files: state/uk-cyber-fraud-snapshot.json

---

## [ERR-20261225-001] snapshot-patch-tool

**Logged**: 2026-12-25T09:02:00Z
**Priority**: low
**Status**: pending
**Area**: infra

### Summary
The preferred `apply_patch` command was unavailable in the cron shell; the fallback `python3` executable was used for the narrowly scoped JSON update.

### Error
```
/bin/bash: apply_patch: command not found
/bin/bash: python: command not found
```

### Context
- Operation: update verified UK cyber-fraud snapshot after Gmail delivery verification.
- `python3`, `jq`, and `git` were available; `python` was not.

### Suggested Fix
Provide the standard patch helper in scheduled-job shells, or document `python3` as the approved fallback when it is absent.

### Metadata
- Reproducible: unknown
- Related Files: state/uk-cyber-fraud-snapshot.json

---
