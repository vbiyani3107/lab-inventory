# Lab Inventory

ServiceNow Fluent (Now SDK) app.

| | |
|---|---|
| Scope | `x_jtis2_lab_inv` |
| scopeId | `00d32782d61a4ab0ac05d727d58a7bfa` |
| Instance | https://accenturejtiworkshopgenaipov.service-now.com (SDK auth alias `jtiws`) |
| SDK | `@servicenow/sdk` 4.14.0 |

Never change `scope` or `scopeId` in `now.config.json`.

## Setup

```bash
npm install
npx @servicenow/sdk auth --add https://accenturejtiworkshopgenaipov.service-now.com --type basic --alias jtiws
```

The instance uses MFA, so run SDK commands from an interactive terminal and enter the code when prompted.
For `query`, pass `--timeout 180000`; the 30 s default can expire while you type the code.

## Scripts

| Command | What it does |
|---|---|
| `npm run build` | Compile Fluent source into `dist/` |
| `npm run deploy` | Install the build on the instance (`jtiws`) |
| `npm run pull` | Pull on-instance changes back into Fluent source (`jtiws`) |
| `npm run types` | Download type definitions for instance dependencies |

## Sync workflow

Git is the source of truth. There are three places changes can start:

**1. Local (VS Code / Claude Code)**

```bash
npm run build
npm run deploy
git add . && git commit -m "..." && git push
```

**2. ServiceNow IDE on the instance (connected to this repo)**

Edit and commit/push from the IDE, then locally:

```bash
git pull
```

Connect the IDE with a fine-grained GitHub PAT scoped to this repo only (Contents: read/write).
Do not use classic Studio "Link to Source Control" with this repo; it commits instance XML,
not Fluent source, and will conflict.

**3. Classic forms on the instance (outside the IDE)**

These changes are not in source until pulled. Commit first, because `pull` overwrites local files:

```bash
git add . && git commit -m "WIP before pull"
npm run pull
git diff            # review what came back
git add . && git commit -m "Pull instance changes" && git push
```

## Conventions

| Artifact | Pattern | Example |
|---|---|---|
| Table | `<scope>_<name>` | `x_jtis2_lab_inv_item` |
| Column | lowercase_snake | `created_at` |
| Role | `<scope>.<name>` | `x_jtis2_lab_inv.user` |
| System property | `<scope>.<name>` | `x_jtis2_lab_inv.max_items` |
| `$id` keys | scope-prefixed lowercase_snake | `Now.ID['x_jtis2_lab_inv_item_read_acl']` |
| Fluent files | kebab-case under `src/fluent/<type>/` | `business-rules/clean-name.now.ts` |
| Server scripts | `src/server/` | `src/server/clean-name.ts` |

Avoid seeding custom-table rows with `Record()`; reinstalls can fail with "invalid scope".
Create demo data manually or with a script.
