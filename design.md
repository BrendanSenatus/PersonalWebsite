# Design rules for brendansenatus.com

Every visual or copy change follows these rules, whoever makes it.

## Who the site is for

- **Recruiters and non-technical readers** skim for about 30 seconds. The first screen must show name, specialization, Centene, results, and availability, in plain language. Keep the homepage short; depth belongs on project pages.
- **Engineers and security leads** want depth: architecture, decisions, evidence, what went wrong, honest limitations. That lives on project pages.

Each project page: plain-language short version first, technical detail after.

## Tokens

Direction B: forest green field, brass accent, white page.

| Token | Value | Tailwind | Use |
|---|---|---|---|
| field | `#0F2620` | `bg-field` | Header, the band at the top of each page, contact band, footer. Also the page canvas, so short pages and overscroll match |
| on-field | `#F2F4F1` | `text-on-field` | Text on the field (14.4:1) |
| on-field-2 | `#DCE4DF` | `text-on-field-2` | Secondary text on the field (12.3:1) |
| brass | `#D4AF62` | `text-brass`, `border-brass` | The accent, **on the field only**: eyebrows, the active nav underline, link underlines, focus outlines (7.7:1) |
| brass-text | `#7A5A17` | `text-brass-text` | Eyebrows and step numbers on white (6.4:1) |
| brass-deep | `#8C6A1F` | `text-brass-deep` | Marks and the identity lane on white (5.0:1) |
| ink | `#0F2620` | `text-ink`, `border-ink`, `bg-ink` | Headings, body, primary buttons, heavy rules (15.9:1) |
| ink-2 | `#3D5249` | `text-ink-2` | Secondary body text (8.4:1) |
| muted | `#55675E` | `text-muted` | Captions, metadata (6.0:1 on white, 5.4:1 on panel) |
| green | `#1D6B4C` | `text-green` | Links, "verified", the network lane, focus outlines on white (6.4:1) |
| rule | `#C9D3CE` | `border-rule` | Light dividers |
| panel | `#F1F4F2` | `bg-panel` | Code blocks |

All text colors pass WCAG AA on their backgrounds. Brass never sits on white.

## Type

Loaded with `next/font/google` in `pages/_app.js`; no other font sources.

- **Display: Bricolage Grotesque**, narrowed (`wdth` 85). `.d` headings (700, `opsz` 48), `.d-name` the name (750, `opsz` 96), `.d-quote` pull quotes and the statement (600, `opsz` 36), `.d-small` the header wordmark. Bricolage draws `~` almost flat: use `<Tilde />` inside display type.
- **Body: Hanken Grotesk**, 17px, line-height 1.6. Eyebrows (`.eb`) are 15px semibold, sentence case.
- **Mono: DM Mono** (`.mo`, `<Mono>`), only for literal identifiers: file names, variables, commands, CLI output. Long identifiers may break after an underscore.

## Layout and components

- Page column: `.wrap` (max 1280px, side padding `clamp(20px, 5vw, 64px)`, so 1152px of content on desktop).
- Every page opens with a field band under the header (title, one-line intro, key facts); the body is white; the footer is field.
- Separate sections with thin rules (`border-rule`) or a heavy rule (`border-ink`) above a major block. No cards.
- Buttons: square corners, at least 48px tall (`ButtonLink`). Text links (`ArrowLink`, `.al`) are underlined with an arrow and at least 44px tall. Every touch target at least 44px.
- Evidence marks (`Mark`): filled circle = verified, half = observed, ring = untested. Always shape plus a text label, never color alone.
- Screenshots are real (`Shot`), bordered, with a narrower crop for phones through `<picture>` where text would be unreadable. Captions say what was cropped or covered, and phones get a link to the full image.
- Code blocks: on phones, comments sit above their line and the block runs edge to edge; the font scales so the longest line (50 characters) fits at 390px. No page-wide horizontal scroll, ever.
- Long write-ups get an "On this page" jump list at the bottom of the band.
- Sections stack at phone width (390px). Check every changed page at 1280px and 390px.

## Link previews

- `<Seo>` sets per-page title, description, canonical, `og:image` and alt text. Pass the page title without the name; `Seo` appends " · Brendan Senatus".
- Cards are 1200×630: `public/og-image.png` (default, portrait and statement) and `public/og-storm.png` (the walkthrough: title, one line, stack). Render them in the site's own fonts.
- Favicon: a bold "B" on the field (`favicon.svg`, `favicon.ico` 16/32/48, `apple-touch-icon.png` 180).

## Banned

- Dark backgrounds with neon or blue glow accents
- Rounded bordered cards for every section; colored accent stripes on cards (left-border callouts included)
- Emoji as icons
- All-caps micro-labels
- Purple or indigo gradients, glassmorphism
- Scroll-reveal, fade-in, or page-transition animation
- "Case file" terminology and decorative numbering (numbered steps that are a real sequence are fine)
- Invented metrics, testimonials, or claims (next section)

## Accuracy rules

Every factual sentence is one of: **measured** (a number we have), **observed** (seen in a scan, portal, log, or screenshot), **inference** (labeled as such), or **planned** (labeled as next steps). Anything else is cut.

**Automated Incident Response Test Environment (Centene internship)**
- Naming: the project is the "Automated Incident Response Test Environment". STORM was Brendan's team name at Centene and appears on his demo deck. Keep `/projects/storm`, the deck's title and file name, and the Terraform variable names (`storm_*`); don't call the project STORM in new copy.
- Ownership: designed and built on his own. State it once per page.
- Timing: about 10 minutes to set up through the pipeline, **demonstrated**; about 3 hours by hand, **estimated**. It covers setup only, not the whole lifecycle. Always say which number is demonstrated and which is estimated.
- Containment is operator-initiated infrastructure as code: Brendan changes a variable, pushes, and the pipeline applies it after he approves the manual apply job. Terraform switches the inbound rule from Allow to Deny, or disables the test account. Never imply it detects or triggers itself.
- Network and identity containment were separate changes and separate runs (network 29 June 2026, identity 6 July 2026). Never imply one run did both.
- The compromise is simulated (an open inbound rule and an account treated as compromised). No claim an attacker signed in.
- Files: resources are defined in `main.tf`; containment is controlled through variables in `variables.tf` (`storm_nsg_access`, `storm_user_account_enabled`, whose defaults are now the contained values `"Deny"` and `false`); GitLab CI/CD runs Terraform and stores its remote state (HTTP backend in `providers.tf`). Never say "a single main.tf". It builds one Ubuntu 22.04 VM.
- After containment: nmap reported the host as down (VM state not separately verified); the account showed Disabled in the Entra admin center. A rejected sign-in wasn't tested, and existing sessions weren't revoked: session revocation was never built, and disabling an account alone may leave sessions that were already signed in active.
- nmap verifies only the network side of containment; Entra verifies the identity side. Never credit nmap with both.
- Network containment blocks new inbound connections. Azure documents NSGs as stateful; whether an established SSH session survives the switch to Deny wasn't tested. Don't say it cuts them.
- Never say the pipeline identity has least privilege. Say what was restricted (the role-assignment condition) and that it still has more access than it strictly needs.
- The Graph permissions are what Brendan granted, not a proven minimum.
- The first external scan (before the NSG was associated) showed the host up with all 1,000 scanned ports filtered. Say "1,000 scanned ports," never "every port."
- The pipeline's service principal has User Access Administrator with Azure's built-in "all roles except privileged administrator roles" condition, at subscription scope because teardown destroyed resource-group-scoped assignments. Present it as a lab trade-off, with narrowing it as a next step.
- State drift: deleting resources by hand left Terraform's state out of sync with Azure, and deployments failed until it was reconciled. Don't describe the mechanism further unless Brendan confirms it.
- No claim every build was identical or teardown always succeeded. Key Vault now purges on destroy; deleting the resource group in the portal became the reliable reset.
- The deck is "the original presentation" from summer 2026. Keep its "Looking back" notes on slides 3, 7 and 8, where it claims more than was verified, and label the download as the original deck.
- Published screenshots cover the lab's public IP and crop out terminal prompts. Keep both in any new crop.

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
- Done: Phase 0 (FastAPI on k3s; non-root, read-only filesystem, no capabilities, seccomp; Falco → Falcosidekick → Discord on a shell in the pod) and the start of Phase 1 (dedicated service account). Kubescape baseline: 53.85% (24 of 26 controls, 35 resources), from Brendan's audit against NSA and CISA hardening guidance. Call it the initial baseline.
- Everything else in the README (RBAC, network policy, Kyverno, CI scanning, automated responder, AWS) is planned. Label it as next steps, never as done.

**Handshake AI Fellowship**
- AI Trainer & Reviewer, AI safety, security and coding, June–October 2026, remote. Agent actions were assessed for security risk; code samples were reviewed for correctness, not security. Keep the two separate. 70+ AI-generated code samples reviewed on a 1–7 rubric; agent actions assessed for security risk, most often over-scoped cloud permissions. Never name the AI labs or models behind the work.

**People and dates**
- Centene internship: May–August 2026 (ended). KSBCP Event Coordinator: June 2024 – December 2025 (ended). Home lab: March–May 2025.
- Education always includes the minor: B.S. Cybersecurity, minor in Computer Science, Kennesaw State, May 2027.
- Don't name colleagues or mentors.

**Résumé** (`public/resume.pdf`)
- Built from the AutomatedJobs repo (`selections/portfolio-master.json`), not edited by hand. Its Centene bullets are the five shown on the Experience page; the first two (the build and containment) use identical text.

## Voice

Plain, specific, first person. No filler ("passionate," "leveraging," "cutting-edge"). Explain acronyms the first time on recruiter-facing text.
