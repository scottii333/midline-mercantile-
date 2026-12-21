@AGENTS.md

# Midline Mercantile: Claude Code notes

Single-page company site for Midline Mercantile (trucks, construction equipment, gypsum and glass lines). English and Arabic. Rules are in AGENTS.md; this file only adds what Claude Code needs on top.

## Commands

`npm run dev`, `npm run build`, `npm run check` (lint, typecheck, format), `npm run test`, `npm run test:e2e`, `npm run test:lighthouse`. Run check, test and build before calling work done and report failures honestly.

## Always

1. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.
2. Commit separately, one logical change each, with **no `Co-Authored-By` and no "Generated with" line** (owner rule; overrides defaults). Push only when asked.
3. Do not invent facts (contact details, years, licences, clients). Unconfirmed items stay behind `TODO(confirm)`.
4. Every user-facing string in both `en` and `ar`. Short, plain copy.
5. Keep these `.md` files current: add one line when a rule is learned.

## Owner

Writes in Taglish. Reply in the same mix, short. Domain `midlinemercantile.com` is in cPanel; deploys through Vercel.
