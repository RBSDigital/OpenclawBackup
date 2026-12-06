# Medication Reminder Schedule

Source of truth for the `#medication-reminders` channel.

## Rules

- Every medication on the active list must have an explicit next trigger date before a reminder is posted.
- If a medication has no confirmed date, pause and repair the schedule instead of omitting it.
- Channel posts should include all medications that are due for that run, not just the first item recovered from chat history.

## Current Trigger Dates

- `Atorvastatin 20mg tablets` - `2026-12-23 08:00 UTC` - `56 tablets` / `56 day` supply
- `Amlodipine 5mg tablets` - `2027-01-20 08:00 UTC` - `56 tablets` / `56 day` supply
- `Losartan 100mg tablets` - `2027-01-20 08:00 UTC` - `56 tablets` / `56 day` supply
- `Indapamide 1.5mg modified-release tablets` - `2026-12-14 08:00 UTC` - `56 tablets` / `56 day` supply
- `Mounjaro KwikPen 5mg/0.6ml solution for injection` - `2026-12-14 08:00 UTC` - weekly injection / `2 pens` supply
- `Metformin 500mg modified-release tablets` - `2026-12-23 08:00 UTC` - `224 tablets` / `56 day` supply at four daily

## Notes

- The losartan omission on `2026-08-21` happened because the reminder set was being reconstructed from partial channel history instead of a durable schedule manifest.
- The fix is to keep this file up to date and require a full list check before every reminder post.
- NHS app confirmation on `2026-10-16` supplied the next permitted dates for every active item: Amlodipine and Losartan `2026-11-27`; Atorvastatin and Metformin `2026-10-30`; Indapamide and Mounjaro `2026-10-20`; and GlucoRx needles `2026-10-29`. These are the earliest permitted reminder dates, set at `09:00 UTC`.
- User update on `2026-11-06`: Atorvastatin supply is now `56 tablets`; assuming the supply was received on this date, the next trigger is `2027-01-01 09:00 UTC`.
- NHS app update on `2026-12-05` supersedes the prior dates: Amlodipine and Losartan `2027-01-20`; Atorvastatin and Metformin `2026-12-23`; Indapamide and Mounjaro `2026-12-14`. The current reminder time for all six is `08:00 UTC`.
- GlucoRx needles were present in the earlier `2026-10-16` listing but are absent from the latest `2026-12-05` active listing; they are therefore not in the current active trigger set pending confirmation.

## Delivery Controls

- Destination channel: `#medication-reminders`
- Destination Discord channel ID: `1537422220391874590`
- Delivery account: `default`
- Delivery mode: `announce`
- A reminder run is successful only when the manifest is valid, the automation is enabled, the destination is verified, `lastRunStatus` is `ok`, `lastDeliveryStatus` is `delivered`, and the resulting message is independently confirmed in the destination channel.
- `lastRunStatus: ok` by itself is not sufficient; it only proves that the automation execution completed.

## Automation Register

- Atorvastatin: `61968706-6860-41da-a75f-7439e9d2feea`
- Amlodipine: `9a2d5f5b-a8cd-495f-9228-ed15f30b09f4`
- Losartan: `fefe1740-ddfb-42c0-9b27-f547824a33c8`
- Indapamide: `8934a1fb-fe05-4842-afbf-ffa406f9acb8`
- Mounjaro: `5d9c6a2a-7310-41c3-8012-dd661c6a9df6`
- Metformin: `a1722f72-74b0-45c9-af4a-4e04513593f2`

The Mounjaro and Indapamide delivery targets were corrected on `2026-12-05` from a stale channel target to the verified medication-reminders channel ID. Their next scheduled run must be checked for `delivered` status; the prior `Unknown Channel` result remains historical evidence of the defect.
