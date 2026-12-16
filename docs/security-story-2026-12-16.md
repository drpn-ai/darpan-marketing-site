# Security as marketing material — source brief (2026-12-16)

Aditi 2026-12-16: "the measures we took to ensure security as well as the additional
measures we took after a brute force unsuccessful attack are marketing material."

Source of every fact: `roadmap/BACKLOG.md` (DAR-OPS-044, -047, -048, -050, -051,
DAR-BE-507, DAR-DOCS-018) and `roadmap/archive/BACKLOG-shipped.md` (DAR-BE-264, -265,
-268, -270, -297, -301, -399, DAR-OPS-018, -019) in the wrapper repo. Nothing here
is published yet.

## 1. The story (draft, darpan-copy recipe)

Turn: someone went slowly on purpose so nothing would trip, and still got nothing,
because a password was never enough to get in.

> About 2,500 tries in three hours. None got in.
>
> Late one night in December, someone set about guessing their way into Darpan. They
> came from a dozen cloud addresses in turn, each trying a few sign-ins and a few
> password resets before handing over to the next, slow enough that no single address
> looked like an attack.
>
> It made no difference. Every Darpan account needs a second step after the password,
> a passkey or a code from an authenticator app, so even a right guess would have
> stopped at the door. The sign-in records for that night show wrong passwords and
> nothing else.
>
> By lunchtime the next day, patience had its own alarm: a run of quiet reset requests
> or anonymous calls now reaches the team's alerts room within minutes, and the firewall
> keeps a record of every address behind a surge.

Footnote option: *Counts rounded from Darpan's own logs, 15–16 December 2026.*

Notes for the writer:
- "Within minutes" rests on the alarm windows (15 minutes to 1 hour). Keep it
  vague; never print thresholds or windows.
- The kicker says the alarms are new. That admits they weren't there before, told as
  a response. If that reads as a mistake story (see `public-copy-no-mistake-narratives`),
  end on the second paragraph instead.
- Founder-voice version (LinkedIn): the same order in "I", starting from the
  password-reset email that showed up in the morning, ending on the lunchtime
  alarms. Get Aditi's yes before naming the reset email.

## 2. What protects every account (live on prod; fine to state)

| Control | Plain words for the site | Source |
|---|---|---|
| Two-factor for everyone since 2 Dec 2026 | Every account signs in with a second step | DAR-BE-297, -264 |
| Passkeys and security keys | Touch ID, Windows Hello, phone passkeys, YubiKey | DAR-BE-270, -301 |
| Slow password hashing (PBKDF2), 12-character minimum | Passwords are stored so they can't be read back | DAR-BE-268 |
| Failed-login lockout | Repeated wrong guesses lock the account | DAR-BE-399 |
| Field-level encryption, key can be rotated | Connection secrets are encrypted one field at a time | DAR-OPS-019 |
| Encrypted private database, TLS 1.2/1.3 everywhere | Encrypted at rest and in transit | SOC2 readiness 2026-11-12 |
| Admin audit log the app cannot edit | Every admin action is recorded, and nobody can rewrite the record | DAR-BE-265 |
| CloudTrail, 365-day logs, 14-day backups, web firewall | A year of evidence; managed firewall rules turn scanners away | DAR-OPS-018 |
| GuardDuty and security alarms to the alerts room | Threat detection that reaches a person, not an inbox | DAR-OPS-044, -047 |
| Cost-anomaly alerts | Unusual spend is flagged the same day | DAR-OPS-044 |

## 3. Added after the 15 Dec attempt

| Measure | Status 2026-12-16 | OK to claim publicly? |
|---|---|---|
| Five alarms for slow probing (resets, anonymous calls, admin calls, bad API keys, refused sign-ins) | Live, test-fired | Yes, in general terms |
| Firewall counts sign-in and reset surges across all addresses together | Live, count only, no blocking | Say "records"; never "blocks" |
| Anonymous callers reach only sign-in and reset (one generic answer for everything else) | On UAT; prod waits for a hotfix cut | Not until it is on prod |
| Developer portal lists no operator endpoints | Live | No: it reads as admitting they were listed |
| Code repositories private (CLI and Homebrew tap stay public) | In progress | Not until done |

## 4. Never publish

- Alarm thresholds, windows, firewall rule details, or that the surge rules only count.
- Which accounts or email addresses were targeted, the attacker's origin (cloud
  provider, region), or exact times.
- That anonymous calls could learn parameter names, or any other root cause. Per
  `public-copy-no-mistake-narratives`, security fixes stay generic ("hardening").
- "SOC 2 compliant" or "certified": the governance docs are drafts and there is no
  audit yet. "Built to SOC 2 controls" needs Aditi's yes.
- Banned site words: real-time, seamless, AI-powered, and the rest in the darpan-copy skill.

## 5. Facts register entries (add when published)

- "About 2,500 tries in three hours": about 2,500 requests from 23:45 to 02:24 IST,
  15–16 Dec 2026 (WAF, ALB and app logs). Rounded.
- "A dozen cloud addresses": 12 rotating IPs.
- "None got in": prod USER_LOGIN_HISTORY for the targeted accounts shows only failed rows.
- "By lunchtime the next day": DAR-OPS-047 live 11:21 IST, DAR-OPS-048 live 11:41 IST, 16 Dec.
