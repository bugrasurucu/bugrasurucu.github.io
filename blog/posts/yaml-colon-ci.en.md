---
title: One colon that turned off CI
date: 2026-12-19
summary: A step name with a colon made a GitHub Actions workflow invalid YAML. No job failed. No job ran at all, for two pushes.
---
This one is short, and a little embarrassing.

I renamed a step in Orbitron's CI workflow to describe what the integration tests cover:

```yaml
- name: Integration tests (real PostgreSQL: tenant isolation, auth, Stripe webhook)
```

Looks harmless. But in YAML, a colon followed by a space inside a plain, unquoted value starts a new mapping. The whole file stopped being valid YAML.

## Why I didn't notice

A broken workflow file doesn't produce a red check on your commit. GitHub can't parse it, so it never creates the jobs. There is no failing test, no failing build, just nothing. For two pushes nothing ran, and "no red" looked a lot like "green".

## The fix

One character:

```yaml
- name: Integration tests (real PostgreSQL - tenant isolation, auth, Stripe webhook)
```

Quoting the value works too. Then I parsed every workflow locally before pushing again:

```bash
ruby -ryaml -e 'ARGV.each { |f| YAML.load_file(f) }' .github/workflows/*.yml
```

## What I do now

- Parse workflow files before pushing, or use a linter such as `actionlint`.
- Look for the checks on a commit, not just for the absence of red ones. A commit with no checks at all is a signal too.
