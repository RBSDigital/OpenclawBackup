# Manager-Bot Memory

## Obsidian Vault Retrieval

- The shared agent memory vault lives at `/home/vin/ObsidianVaults/AdaKTVault/06_system/agent-memory-vault`.
- The practical retrieval layer for that vault is `qmd`, not the disabled OpenClaw `obsidian` plugin.
- Re-create the `ada_kt_vault` collection with `qmd collection add /home/vin/ObsidianVaults/AdaKTVault --name ada_kt_vault --mask '**/*.md'` if search comes back empty or the collection disappears.
- Re-run `qmd embed` after collection changes so semantic search stays healthy.

## Reusable Discord Research Tasking Template

Vincent wants a comprehensive template for tasking research work to Discord agents, especially `researcher-bot` through `#research-lab` or routed via `#manager-hq`.

Use this structure when drafting or refining research tasks:

```markdown
**Research Task**
Owner: @researcher-bot
Priority: P1 / P2 / P3
Deadline: YYYY-MM-DD HH:MM UTC, or "no hard deadline"
Requester: Vincent
Report back in: #research-lab / #manager-hq / thread link

**Objective**
Find out: <one clear sentence describing the question to answer>
Decision this supports: <what Vincent will decide or do with the answer>

**Context**
Background:
- <short context the agent needs>
- <known constraints, prior assumptions, or current hypothesis>

Why this matters:
- <business/product/personal/technical reason>

**Scope**
Include:
- <topic/source/geography/company/timeframe to include>
- <specific angles to investigate>
- <specific entities, products, papers, laws, repos, people, or claims>

Exclude:
- <what not to spend time on>
- <sources or angles that are irrelevant>

Timeframe:
- Current as of: <today / specific date>
- Historical range if relevant: <e.g. 2022-2026>

Geography / jurisdiction:
- <global / US / UK / EU / specific market>

**Source Requirements**
Use primary sources first:
- Official docs, company filings, regulator pages, standards bodies, academic papers, public datasets, GitHub repos, changelogs, court/legal docs where relevant.

Use secondary sources only to add context:
- Reputable journalism, analyst notes, expert blogs, trade publications.

Avoid:
- SEO spam, unsourced summaries, content farms, low-quality affiliate pages, hallucinated citations.

Minimum source bar:
- At least <N> high-quality sources.
- Cite every non-obvious factual claim.
- Include links for all cited sources.
- Note publication/update dates when recency matters.

**Research Questions**
Answer these directly:
1. <Question 1>
2. <Question 2>
3. <Question 3>

Also look for:
- Contradictions between sources.
- Recent changes or pending changes.
- Important caveats.
- What is unknown or unverifiable.

**Output Format**
Return:
1. **Executive Summary** - 5-10 bullets, answer first.
2. **Key Findings** - grouped by theme, with citations.
3. **Evidence Table** - source, date, claim supported, reliability note.
4. **Open Questions** - what remains uncertain and why.
5. **Recommendation / Implication** - what Vincent should do next, if applicable.
6. **Appendix** - raw links, search queries used, useful excerpts if short and compliant.

**Quality Bar**
- Separate facts, estimates, and opinions.
- Do not overstate certainty.
- If sources disagree, explain the disagreement.
- Prefer exact dates, numbers, names, and version identifiers.
- If the answer depends on current information, verify it during the task.
- If enough reliable evidence cannot be found, say so clearly and summarize what was checked.

**Stopping Conditions**
Stop when:
- The main questions are answered with sufficient evidence, or
- The deadline is reached, or
- A blocker requires access, credentials, payment, or clarification.

If blocked:
- Report the blocker.
- List what was tried.
- Suggest the smallest next action needed from Vincent.
```

Short version:

```markdown
@researcher-bot please research: <question>

Goal: <decision this supports>
Deadline: <time/date or no hard deadline>
Scope: <include/exclude/timeframe/geography>
Sources: primary sources first; cite every important claim; avoid SEO/content farms.
Deliverable: executive summary, key findings with citations, source reliability notes, open questions, and recommended next action.
Report back in this thread.
```

Manager-bot routing wrapper:

```markdown
**Route Research Task**
Target owner: researcher-bot
Priority: P1 / P2 / P3
Goal: <what needs to be learned>
Why: <decision or action this supports>
Deadline: <date/time>
Report destination: <channel/thread>
Constraints: <source quality, geography, timeframe, exclusions>
Deliverable: <summary / memo / ranked options / evidence pack / recommendation>
Blockers to flag: <credentials, paywalls, missing context, ambiguous scope>
```

Good research prompts include the decision supported, exact question, timeframe, geography, reliable source criteria, exclusions, desired output format, deadline, and blocker handling.
## Consolidated Memory (2026-09-09)

<!-- openclaw-memory-promotion:memory:memory/2026-08-30.md:1:6 -->
- # 2026-08-30 - Reviewed `.learnings` across workspace roots for the last 24 hours. - No new `.learnings` entries were added since the prior review. - No repeated failures, corrections, or feature requests needed promotion today. Source: memory/2026-08-30.md#L1-L6 <!-- trigger: reviewed, learnings, across --> <!-- importance: 9 -->
## Consolidated Memory (2026-09-10)

<!-- openclaw-memory-promotion:memory:memory/2026-08-29.md:1:9 -->
- # 2026-08-29 - Reviewed `.learnings` across all active workspaces for the last day. - No new workspace-local entries were added since the prior review. - Two standing items were checked and found to already be promoted: - medication reminders must use `REMINDER_SCHEDULE.md` as the source of truth - Structurizr validation can fall back to portable Temurin 17 plus the official CLI ZIP when host Java/Docker access is unavailable - No additional durable promotion was needed today. Source: memory/2026-08-29.md#L1-L9 <!-- trigger: workspace-local, reminder-schedule.md, java/docker --> <!-- importance: 8 -->
<!-- openclaw-memory-promotion:memory:memory/2026-09-10.md:1:4 -->
- # 2026-09-10 - Reviewed recent `.learnings` across workspace roots. New signal was a small cluster of reminder-routing and heartbeat-preflight corrections, but the durable notes were already present in the relevant workspace `AGENTS.md` files. No new promotion was needed. Source: memory/2026-09-10.md#L1-L4 <!-- trigger: review, learnings, heartbeat, reminders --> <!-- importance: 8 -->

## Consolidated Memory (2026-09-15)

- Reviewed new `.learnings` entries since the prior review: BCG-Coach consulting-playbook capability (implemented), and the 2026-09-14 leaderboard automation incident showing extraction and delivery were not treated as explicit success gates. The latter is a single occurrence, so no auto-promotion was made; keep it pending until repeated or explicitly hardened in the owning automation.

## Consolidated Memory (2026-09-19)

- Reviewed `.learnings` across all workspace roots since the 2026-09-15 review. New entries were the resolved `python`→`python3` tooling correction and the leaderboard source-specific retrieval/validation fix. The leaderboard guidance is already durable in `AGENTS.md`; the interpreter correction is a one-off and does not warrant promotion. No additional durable fix needed.

## Consolidated Memory (2026-09-30)

- Reviewed `.learnings` across all workspace roots since the 2026-09-19 review. New signal: one blocked Google Docs API integration, one resolved leaderboard comparison diagnostic typo, and one staged cross-agent evidence-to-deliverable workflow request. None is repeated enough for auto-promotion; the existing leaderboard extraction/delivery gates are already durable in `AGENTS.md`. No additional durable fix needed.

## Consolidated Memory (2026-10-01)

- Reviewed `.learnings` across all workspace roots since the 2026-09-30 review. New signal: recurring utilisation reports used unsupported CLI status commands despite supported runtime telemetry. The low-risk fix is already durable in `AGENTS.md`; no further promotion needed.

## Consolidated Memory (2026-10-06)

- Reviewed `.learnings` across all workspace roots since the 2026-10-01 review. New signal: one travel-routing correction requiring explicit TfL branch/stop validation, plus one Discord discovery context error. The supported runtime-status fix remains durable in `AGENTS.md`; the new items are one-off, and the Discord item is routing/context-sensitive, so no additional auto-promotion was made.

## Consolidated Memory (2026-10-18)

- Reviewed `.learnings` across all workspace roots since the 2026-10-06 review. New signal: Kali cybersecurity health observations on 2026-10-13 and 2026-10-16, including a stale outbound dead-letter warning and recurring gateway/config drift signals. These are operational/admin-sensitive and are not repeated enough for an autonomous durable fix; retain for admin review only. No auto-promotion made.

## Consolidated Memory (2026-10-20)

- Reviewed `.learnings` across all workspace roots since the 2026-10-18 review. New signal: Kali health observation on 2026-10-20 confirms gateway/Discord health is nominal but update failure, legacy heartbeat lint, loopback onboarding warning, and skill-precedence collision drift persist. These are operational/admin-sensitive; retain for admin review only. No auto-promotion or remediation made.

## Consolidated Memory (2026-10-24)

- Reviewed `.learnings` across all workspace roots since the 2026-10-20 review. New signal: BCG-Coach recorded one managed-browser/CDP launch failure; Chromium worked with a fresh temporary profile, while browser-tool exposure was absent. Keep diagnosis separated into managed profile, executable selection, and tool exposure. This is one-off and operational/tooling-specific, so no auto-promotion or remediation was made.

## Consolidated Memory (2026-10-29)

- Reviewed `.learnings` across all workspace roots since the 2026-10-24 review. New signal: Kali health observation confirms gateway/Discord health is nominal while update-blocked runtime, loopback-only binding, legacy session-owner migration, and skill-precedence collision drift persist. These remain operational/admin-sensitive; retain for admin review only. No auto-promotion or remediation made.

## Consolidated Memory (2026-10-31)

- Reviewed `.learnings` across all workspace roots since the 2026-10-29 review. New signal: Kali health observation on 2026-10-30 confirms gateway/Discord health is nominal while update-blocked runtime, loopback-only binding, Discord reconnects, and a gateway shutdown-cleanup error persist. These remain operational/admin-sensitive; retain for admin review only. No auto-promotion or remediation made.

## Consolidated Memory (2026-11-02)

- Reviewed `.learnings` across all workspace roots since the 2026-10-31 review. New signal: Kali health observation confirms gateway/Discord health is nominal while the node-runtime update failure and loopback-only binding warning persist; named security tools were unavailable locally. These remain operational/admin-sensitive, so no auto-promotion or remediation was made.

## Consolidated Memory (2026-11-04)

- Reviewed `.learnings` across all workspace roots since the 2026-11-02 review. New signal: Kali health observation confirms gateway/Discord health is nominal while global-install update failure, loopback-only binding, Discord reconnects, legacy session-owner migration, and skill-precedence collision drift persist. These remain operational/admin-sensitive; retain for admin review only. No auto-promotion or remediation made.

## Consolidated Memory (2026-11-05)

- Reviewed new `.learnings` entries from the last day. New signal: the leaderboard extractor hit stale versioned assets and could have reported technical success without a report; the fix now discovers v1/v2 assets, bounds requests, handles deterministic 404s, and validates non-empty ranking rows. This repeats the existing source-specific retrieval and extraction/delivery gate pattern, already durable in `AGENTS.md`; no further promotion was needed. No new feature requests or sensitive items.

- Follow-up review at 2026-11-05 18:04 UTC found one additional orchestration workaround: researcher-bot delegation was blocked by visibility policy, so the manager lane used bounded first-party retrieval and did not retry blindly. Existing `AGENTS.md` guidance already covers this fallback; no durable promotion was needed.

## Consolidated Memory (2026-11-08)

- Reviewed `.learnings` across all workspace roots since the 2026-11-05 review. New signal: one malformed `jq` validation expression caused a post-delivery diagnostic failure; the snapshot write succeeded. The smallest fix—keep mixed root/object and array assertions in one parenthesized expression—is already durable in `AGENTS.md`; no further promotion or feature action is needed.

## Consolidated Memory (2026-11-09)

- Reviewed `.learnings` across all workspace roots since the 2026-11-08 review. New signal: Kali's daily health observation confirms config/gateway/Discord health is nominal while global-install/update failure, loopback-only binding, heartbeat scratch migration warning, skill-precedence collision, and repeated health-gate retries persist. These are recurring operational/admin-sensitive drift signals; retain for admin review only. No auto-promotion, remediation, or new feature action was made.

## Consolidated Memory (2026-11-10)

- Reviewed new `.learnings` across all workspace roots since the 2026-11-09 review. New signal: Kali health remains nominal, while the failed global-install update attempt and loopback-only exposure persist. These repeat the existing operational/admin-sensitive drift pattern; retain for admin review only. No auto-promotion, remediation, or new feature action was made.

## Consolidated Memory (2026-11-11)

- Reviewed new `.learnings` across all workspace roots since the 2026-11-10 review. No new entries were found; the latest Kali health observation is already covered by the recurring operational/admin-sensitive drift pattern. No auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-11-11 10:45 UTC)

## Consolidated Memory (2026-11-19)

- Reviewed `.learnings` across all workspace roots since the 2026-11-11 review. New signal: repeated scheduled-runtime use of unavailable `python` (2026-09-17 and 2026-11-19); the smallest low-risk fix is now durable in `TOOLS.md`: use `python3` explicitly. Recent Gmail/schema, patch-helper, and validation entries are already covered by durable tooling notes. Kali daily health entries continue to report operational/admin-sensitive update, binding, reconnect, and route/skill-precedence drift; retain for admin review only. No other auto-promotion or feature action was needed.

- Reviewed entries added since the earlier 2026-11-11 review: a report workflow lacked fail-fast validation before delivery, and the runtime lacked `rg`/`apply_patch` in that workflow. The fail-fast issue repeats the existing report extraction/delivery gate pattern, so the smallest low-risk fix was promoted to `AGENTS.md`; the utility availability issue was one-off and not promoted. No new feature request or sensitive item.

## Consolidated Memory (2026-11-13 06:04 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-13 00:04 review. New signal: Gmail post-send verification assumed headers were an array, but `gog` returned a root-level headers object plus nested message data. This repeats the provider JSON-shape/`jq` validation pattern already documented in `AGENTS.md`; no further promotion or feature action was needed.

## Consolidated Memory (2026-11-15 22:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-13 review. New signal: the snapshot update again attempted to call the unavailable shell `apply_patch` helper; delivery and verification had already succeeded. This repeats the runtime-tooling pattern already documented in `TOOLS.md`; use the agent patch tool or a controlled fallback. No new feature request or sensitive item; no further promotion was needed.

## Consolidated Memory (2026-11-16 00:04 UTC)

- Reviewed `.learnings` across all workspace roots for the last day. New signal: the 2026-11-15 snapshot update again encountered the unavailable shell `apply_patch` helper; delivery and Gmail verification had already succeeded. This repeats the runtime-tooling pattern already documented in `TOOLS.md`; no additional promotion, feature action, or sensitive item was found.

## Consolidated Memory (2026-11-16 18:04 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-16 00:04 review. One new Kali health observation confirms nominal gateway/Discord health while the failed global-install update attempt, loopback-only exposure, and route-precedence drift persist. These are recurring operational/admin-sensitive signals; retain for admin review only. No safe auto-promotion, remediation, or new feature request was found.

## Consolidated Memory (2026-11-17 10:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-16 18:04 review. One new Kali health observation confirms nominal gateway/connectivity health while the failed global-install update attempt, loopback-only exposure, and route-precedence drift persist. These remain operational/admin-sensitive; retain for admin review only. No safe auto-promotion, remediation, or new feature request was found.

## Consolidated Memory (2026-11-18 16:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-17 10:45 review. One new Kali health observation confirms nominal gateway/config health while the failed global-install update preflight, loopback-only binding, Discord reconnects, and skill/route-precedence drift persist. These remain operational/admin-sensitive; no safe auto-promotion or remediation was made, and no new feature request was found.

## Consolidated Memory (2026-11-20 10:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-11-18 review. New signals: one repeated `python`-instead-of-`python3` scheduled probe failure (already covered by `TOOLS.md`) and a Kali health observation confirming nominal gateway/Discord health alongside recurring update/install, loopback-binding, legacy-heartbeat, shared-runtime, and route/skill-precedence drift. The latter is operational/admin-sensitive; retain for admin review only. No further auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-11-21 22:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-11-20 review. New signal: Kali health remains nominal, while failed global-install update state, loopback-only binding, Discord reconnects, and route-precedence drift persist. These remain operational/admin-sensitive; retain for admin review only. No auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-11-22 10:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-11-21 review. New signal: Kali health remains nominal, while the failed global-install update state, loopback-only binding, and route-precedence drift persist. These remain operational/admin-sensitive; retain for admin review only. No safe auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-11-22 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the last day and since the 2026-11-22 10:45 UTC review. No new entries were found. Existing Kali update/install, loopback-binding, and route-precedence drift remains operational/admin-sensitive and already has the correct admin-review handling. No auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-11-25 00:04 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-22 12:04 UTC review. New entries were the 2026-11-23 and 2026-11-24 Kali health observations. They confirm nominal gateway/config/connectivity health alongside recurring global-install update failure, loopback-only binding, Discord reconnects, skill/route-precedence collision, and legacy session-owner migration drift. These remain operational/admin-sensitive; retain redacted evidence and route for admin-desk review only. No auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-11-25 10:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-25 00:04 UTC review. New signal: the 2026-11-25 Kali health observation confirms nominal gateway/config/connectivity health while recurring global-install update failure and loopback-only binding remain admin-review drift; prior Discord reconnect, migration, and skill-precedence signals remain historical. No safe auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-11-26 00:04 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-25 10:45 UTC review. No new entries were added after the 2026-11-25 Kali health observation. Existing global-install update failure and loopback-only binding remain operational/admin-sensitive drift; retain redacted evidence for admin-desk review. No auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-11-26 10:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-11-26 00:04 UTC review. New signal: one Kali health observation confirms nominal gateway/config/connectivity health while recurring global-install update failure and loopback-only binding remain admin-review drift. This is operational/admin-sensitive; no safe auto-promotion, remediation, or new feature action was made.

## Consolidated Memory (2026-11-28 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-11-26 10:45 UTC review. New signal: one Kali health observation confirms nominal gateway/config/connectivity health while recurring global-install update failure, loopback-only binding, and route-precedence drift remain admin-review items. The `rg` fallback note is low-risk and already documented in `AGENTS.md`/`TOOLS.md`; no further promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-11-29 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-11-27 10:45 UTC review. New signal: one Kali health observation confirms nominal gateway/config/connectivity health while recurring global-install update failure, loopback-only binding, and skill-precedence collision remain admin-review items; its bounded-timeout and explicit-failure delivery guidance is operational/admin-sensitive. The Gmail response-shape correction is already covered by `AGENTS.md`. No safe auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-11-30 00:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-11-29 12:04 UTC review. No new entries were added. Existing Gmail response-shape, `python3`, fail-fast, and shell-tool fallback fixes are already durable; recurring Kali update/install, loopback-binding, and precedence drift remains operational/admin-sensitive. No auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-12-01 00:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-11-30 00:04 UTC review. New signal: one Kali health observation confirms nominal gateway/config/connectivity health while recurring global-install update failure and loopback-only binding remain admin-review drift; prior route-precedence and skill-collision signals remain historical. Existing low-risk tooling and validation fixes are already durable in `AGENTS.md`/`TOOLS.md`; no safe auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-12-01 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-12-01 00:04 UTC review. New signal: one Kali health observation confirms nominal gateway/config/connectivity health; recurring global-install update failure and loopback-only binding remain admin-review drift. The `rg` fallback and bounded redacted-evidence guidance are already durable; delivery confirmation remains operational/admin-sensitive. No safe auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-12-02 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-12-01 12:04 UTC review. New signals: two Kali health observations confirm nominal gateway/config/connectivity health while the recurring global-install update failure and loopback-only binding persist. The `rg`/`find`/`sed` fallback and redacted evidence guidance are already durable; exact admin-desk delivery confirmation remains operationally sensitive. No new feature request or safe auto-promotion was needed.

## Consolidated Memory (2026-12-02 18:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-12-02 12:04 UTC review. No new entries were added. The latest Kali health observation remains nominal for gateway/config/connectivity while recurring global-install update failure and loopback-only binding remain operational/admin-sensitive drift; exact admin-desk delivery confirmation is also sensitive. Existing `rg`/`find`/`sed` fallback and redacted-evidence guidance are durable. No safe auto-promotion, remediation, or new feature request was needed.

## Consolidated Memory (2026-12-03 06:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day and since the 2026-12-02 18:04 UTC review. No new entries were added. Existing Kali update/install and loopback-binding drift remains operational/admin-sensitive; the low-risk `rg`/`find`/`sed` fallback and redacted-evidence guidance are already durable. No safe auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-12-05 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day. One new Kali health observation reports recurring loopback-only gateway binding, Discord websocket reconnects, and prior global-install/update failure; `rg` fallback and redacted-evidence handling are already durable. These remain operational/admin-sensitive, including delivery-status confirmation; no safe auto-promotion, remediation, or new feature action was needed.

## Consolidated Memory (2026-12-07 00:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day. One new Kali health observation confirms nominal config/gateway/Discord health while recurring global-install/update failure and loopback-only binding remain admin-review drift. The `rg`/`find`/`grep`/`sed` fallback and redacted-evidence guidance are already durable; explicit admin-desk delivery confirmation remains operationally sensitive. No further auto-promotion, remediation, or feature action was needed.

## Consolidated Memory (2026-12-07 10:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-12-07 00:04 UTC review. New signal: the 2026-12-07 Kali health observation again confirms nominal config/gateway/Discord health while loopback-only binding and the prior global-install/update failure remain admin-review drift; the `rg` fallback and redacted-evidence guidance are already durable. No new feature request or safe auto-promotion was needed; retain delivery-status and infrastructure changes for admin review.

## Consolidated Memory (2026-12-08 16:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-12-07 10:45 UTC review. New signal: one 2026-12-07 Kali health observation confirms nominal config/gateway/Discord health while loopback-only binding and the prior global-install/update failure remain admin-review drift; `rg` fallback and redacted-evidence guidance are already durable. No new feature request or safe auto-promotion was needed; retain delivery-status and infrastructure changes for admin review.

## Consolidated Memory (2026-12-14 16:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-12-08 review. New signal: one 2026-12-14 Kali health observation confirms nominal config/gateway/Discord health while loopback-only binding, recurring global-install/update failure, and broad untracked-workspace drift remain operational/admin-sensitive. The `rg`/`find`/`grep`/`sed` fallback and redacted-evidence guidance are already durable; no new feature request or safe auto-promotion was found.

## Consolidated Memory (2026-12-15 18:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day. New signals: one 2026-12-15 Kali health observation confirms nominal config/gateway/Discord health while loopback-only binding, recurring global-install/update failure, missing backup status, and workspace drift remain operational/admin-sensitive; one resolved, non-reproducible Python send-wrapper syntax error was caught before delivery. Existing redacted-evidence, fallback-tooling, JSON-shape, and fail-fast guidance is already durable. No new feature request or repeated low-risk issue warranted auto-promotion; retain infrastructure and delivery-status items for admin review.

## Consolidated Memory (2026-12-17 04:45 UTC)

- Reviewed `.learnings` across all workspace roots since the 2026-12-15 18:04 UTC review. New signals: the 2026-12-16 Kali health observation again reports nominal gateway/config/Discord health alongside recurring update/install failure, loopback-only binding, missing backups, and unavailable security tools; these remain operational/admin-sensitive. Manager-bot also recorded the unavailable cron-shell `apply_patch` helper and a malformed literal-escape `jq` fallback; both repeat existing durable tooling guidance in `AGENTS.md`. No new feature request or additional safe auto-promotion was needed.

## Consolidated Memory (2026-12-17 16:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-12-17 04:45 UTC review. New signal: the 2026-12-17 Kali health observation again reports nominal config/gateway/Discord health alongside recurring update/install failure, loopback-only binding, missing backups, and workspace drift. These remain operational/admin-sensitive; existing fallback-tooling and redacted-evidence guidance is already durable. No new feature request or safe auto-promotion was needed.

## Consolidated Memory (2026-12-18 10:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-12-17 16:45 UTC review. New signal: the 2026-12-18 Kali health observation again confirms nominal config/gateway/Discord health while recurring update/install failure, loopback-only binding, missing package-lock/dependency status, missing backups, workspace drift, and limited security-tool availability remain operational/admin-sensitive. Existing fallback-tooling, redacted-evidence, and delivery-receipt guidance is already durable; no new feature request or safe auto-promotion was found.

## Consolidated Memory (2026-12-19 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day. New signals: one Kali health observation again reports nominal config/gateway/Discord health alongside recurring update/install failure, loopback-only binding, missing backups, workspace drift, limited security-tool availability, and an unconfirmed admin-desk delivery; these remain operational/admin-sensitive. Manager-bot also recorded another unavailable cron-shell `apply_patch` helper, already covered by durable fallback-tooling and fail-fast guidance. No new feature request or additional safe auto-promotion was needed.

## Consolidated Memory (2026-12-22 10:45 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-12-19 12:04 UTC review. New signal: manager-bot recorded another unavailable cron-shell `apply_patch` helper while appending a learning; this repeats the durable fallback-tooling guidance already present in `AGENTS.md`. No new feature requests. Kali's recurring update/install, loopback-binding, backup, workspace-drift, and delivery-status items remain operational/admin-sensitive; no further auto-promotion or remediation was warranted.

## Consolidated Memory (2026-12-23 18:04 UTC)

- Reviewed new `.learnings` across all workspace roots since the 2026-12-22 10:45 UTC review. New signals: one Kali health observation with recurring update/install, loopback-binding, reconnect, precedence, migration, and unconfirmed admin-desk delivery drift; and one UK fraud-report run that briefly selected no-change despite unavailable authoritative sources before correction and snapshot restoration. The source-availability warning gate is already durable in `AGENTS.md`; tooling fallback guidance is already durable. No new feature request or safe auto-promotion; retain infrastructure, source-gating, and delivery-status items for admin review.

## Consolidated Memory (2026-12-25 12:04 UTC)

- Reviewed `.learnings` across all workspace roots for the preceding day. New signal: one manager-bot cron entry again reports unavailable `apply_patch` and `python` aliases while updating a verified snapshot; the approved `python3` fallback and patch-helper fallback are already durable in `AGENTS.md`/`TOOLS.md`. No new feature requests or safe auto-promotion. Infrastructure and delivery-status items remain admin-review-sensitive.
