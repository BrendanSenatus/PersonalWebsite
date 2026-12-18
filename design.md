# Design rules for brendansenatus.com

Every visual or copy change follows these rules, whoever makes it.

## Who the site is for

- **Recruiters and non-technical readers** skim for about 30 seconds. The first screen must show name, specialization, Centene, results, and availability, in plain language.
- **Engineers and security leads** want depth: architecture, decisions, evidence, what went wrong, honest limitations. That lives on project pages.

Each project page: plain-language short version first, technical detail after.

## Tokens

| Token | Value | Tailwind | Use |
|---|---|---|---|
| paper | `#F5F3EE` | `bg-paper` | Page background |
| ink | `#1A1A1A` | `text-ink`, `border-ink`, `bg-ink` | Headings, body, primary buttons, heavy rules |
| ink-2 | `#3D3B37` | `text-ink-2` | Secondary body text |
| muted | `#5C5A55` | `text-muted` | Labels, metadata, captions |
| rule | `#D8D4CA` | `border-rule` | Light dividers |
| signal | `#A8321F` | `text-signal`, `border-signal` | The one accent. Use sparingly: the key metric, the Contain step, the availability marker, focus outlines |

All text colors pass WCAG AA on paper.

## Type

- **Serif (Newsreader)** `font-serif`: name, headings, short-version paragraphs. Italic only for the specialization line.
- **Sans (IBM Plex Sans)** `font-sans`: body, 17px, line-height 1.6.
- **Mono (IBM Plex Mono)** `font-mono`: labels, metadata, stack lists, code, metrics. Sentence case.

## Layout

- Page column: `.wrap` (max 1120px, side padding `clamp(20px, 5vw, 48px)`).
- Separate sections with thin rules (`border-rule`) or a heavy rule (`border-ink`) above a major block. No cards.
- Buttons: square corners, at least 48px tall (`ButtonLink`). Every touch target at least 44px.
- Sections stack and wrap at phone width (390px) with no horizontal scroll.

## Banned

- Dark backgrounds with neon or blue glow accents
- Rounded bordered cards for every section; colored accent stripes on cards (left-border callouts included)
- Emoji as icons
- All-caps micro-labels
- Purple or indigo gradients, glassmorphism
- Scroll-reveal, fade-in, or page-transition animation
- "Case file" terminology and decorative numbering
- Invented metrics, testimonials, or claims (next section)

## Accuracy rules

Every factual sentence is one of: **measured** (a number we have), **observed** (seen in a scan, portal, log, or screenshot), **inference** (labeled as such), or **planned** (labeled as next steps). Anything else is cut.

**STORM**
- ~3 hrs → ~10 min is environment **setup** only, not the whole lifecycle.
- Containment is operator-initiated infrastructure as code: Brendan changes a variable, the pipeline applies it after manual approval. Never imply it detects or triggers itself.
- The compromise is simulated (an open inbound rule and an account treated as compromised). No claim an attacker signed in.
- After containment: nmap reported the host as down (VM state not separately verified); the account showed Disabled in Entra (sessions not revoked; revocation was never built).
- No claim every build was identical or teardown always succeeded.
- It builds one Ubuntu 22.04 VM, from a single `main.tf`.
- nmap verifies only the network side of containment; Entra verifies the identity side. Never credit nmap with both.
- Network containment blocks new inbound connections. Established connections weren't tested; don't say it cuts them.
- Never say the pipeline identity has least privilege. Say what was restricted (the role-assignment condition) and that it still has more access than it strictly needs.
- The Graph permissions are what Brendan granted, not a proven minimum.
- The first external scan (before the NSG was associated) showed the host up with all 1,000 scanned ports filtered. Say "1,000 scanned ports," never "every port."
- The pipeline's service principal has User Access Administrator with Azure's built-in "all roles except privileged administrator roles" condition, at subscription scope because teardown destroyed resource-group-scoped assignments. Present it as a lab trade-off, with narrowing it as a next step.

**Home lab**
- Two telemetry paths (host `auth.log`; network IDS `eve.json`), both shipped by standalone Filebeat. Elastic Agent + Fleet ran alongside for management; no claim about Fleet health or duplicate prevention.
- The SSH dashboard is Filebeat's built-in one, extended with Brendan's custom Lens visualization "SSH Brute Force Attempts by Host". He also built "Failed SSH Logins by Host". Say "custom visualizations," not "custom dashboards."
- Test data is local (127.0.0.1, test user) and from controlled IDS triggers. Don't attribute it to the Kali VM.
- The missing-alerts problem has no single confirmed root cause; tell it as stage-by-stage troubleshooting. Don't claim which command freed the Filebeat lock.
- The alerts were in Elasticsearch all along under `filebeat-*`; the problem was they didn't show in Kibana. Never say they didn't reach the SIEM.
- Disk: 93% of 9.8 GB was observed. The read-only block is the likely mechanism but no error was captured; don't present it as confirmed.

**Sentinel lab**
- Built by following Mad Hat's three-part tutorial. Credit it; no claims beyond the repo README. The README says the rules alert on successful RDP sign-ins; don't call them brute-force detections.

**BLAST RADIUS** (github.com/BrendanSenatus/blast-radius)
- Done: Phase 0 (FastAPI on k3s; non-root, read-only filesystem, no capabilities, seccomp; Falco → Falcosidekick → Discord on a shell in the pod) and the start of Phase 1 (dedicated service account). Kubescape baseline: 53.85% (24 of 26 controls, 35 resources), from Brendan's audit.
- Everything else in the README (RBAC, network policy, Kyverno, CI scanning, automated responder, AWS) is planned. Label it as next steps, never as done.

**Handshake AI Fellowship**
- AI Trainer & Reviewer, AI safety/security and coding, June–October 2026, remote. Agent actions were assessed for security risk; code samples were reviewed for correctness, not security. Keep the two separate. 70+ AI-generated code samples reviewed on a 1–7 rubric; agent actions assessed for security risk, most often over-scoped cloud permissions. Never name the AI labs or models behind the work.

**People and dates**
- Centene internship: May–August 2026 (ended). KSBCP Event Coordinator: June 2024 – December 2025 (ended). Home lab: March–May 2025.
- Don't name colleagues or mentors.

## Voice

Plain, specific, first person. No filler ("passionate," "leveraging," "cutting-edge"). Explain acronyms the first time on recruiter-facing text.
