# Security — source brief for site and social copy (2026-12-16)

Everything in this file is safe to read in public. It holds only what Darpan already
does on production and how to talk about it.

## Tone

- Security is part of how Darpan is built, from the first release. Copy shows layers
  that were already in place and a team that looks at every attempt as a habit.
- Positive and calm. The attempt below is proof that the layers work, not news of a
  close call. Never "we were attacked, so we added…".
- Describe protections in plain words. Leave out how they are tuned, what they watch
  for and when they fire.
- Never "SOC 2 compliant" or "certified". Banned site words still apply (real-time,
  seamless, AI-powered and the rest in the darpan-copy skill).

## The story (draft)

Turn: someone went slowly and patiently to avoid notice, and the patience bought
them nothing, because getting into Darpan was never about the password alone.

> About 2,500 tries in a night. None got in.
>
> One night in December, someone set about guessing their way into Darpan, a few tries
> at a time from a dozen different cloud addresses, patient enough that no single one
> stood out.
>
> Patience didn't help. Every customer account signs in with a second step after the
> password, a passkey or a code from an authenticator app, so even a right guess would
> have stopped at the door, and repeated wrong guesses lock the account anyway.
>
> The next morning the team read through the night, as it does with every attempt, and
> whatever an attempt teaches goes into Darpan's defences the same day.

Footnote option: *Counts rounded from Darpan's own logs, December 2026.*

The story is optional. A security page reads well with the section below alone.

## What protects every account (live; fine to state)

| Control | Plain words |
|---|---|
| Two-factor sign-in for every customer account | Every sign-in takes a second step after the password |
| Passkeys and security keys | Touch ID, Windows Hello, phone passkeys, YubiKey |
| Slow password hashing, 12-character minimum | Stored passwords can't be read back |
| Failed sign-in lockout | Repeated wrong guesses lock the account |
| Field-level encryption with a rotatable key | Connection credentials are encrypted one field at a time |
| Private, encrypted database; TLS everywhere | Encrypted at rest and in transit |
| Admin audit log the application can't edit | Every admin action is recorded and the record can't be rewritten |
| A year of security logs, daily backups, a managed web firewall | Evidence kept for a year; known scanners turned away at the edge |
| Threat detection with alerts that reach a person | Suspicious activity reaches the team, not an unread inbox |
| Every attempt reviewed | Each attempt is read the next morning and its lessons applied |

## Facts register entries (add when published)

- "About 2,500 tries in a night": about 2,500 requests in one night, 15–16 Dec 2026
  (firewall and application logs). Rounded.
- "A dozen cloud addresses": the attempt rotated through about 12 addresses.
- "None got in": sign-in history for the night shows failed sign-ins only.
