---
title: Building Orbitron: infrastructure agents that show their work
date: 2026-12-19
summary: Nine months of building an AI DevOps platform, the audit that showed much of it was pretend, and the rewrite where every result has to say whether it really ran.
image: /images/orbitron-architecture.png
---
Orbitron takes a Git repository and gets it running. It reads the code, writes a Dockerfile, OpenTofu for AWS, Google Cloud or Azure and a GitHub Actions workflow, scans and prices that bundle with real tools, waits for a person before production, then builds the app, runs it and keeps it answering.

That sentence took nine months to make true. This is how it went.

![A sample Orbitron run, replayed row by row: tofu validate, Checkov, Hadolint, tofu plan and AWS prices marked REAL, tofu apply HELD, GCP prices NOT RUN](/images/orbitron-run.gif =858x389 "A sample run, with the same labels as the dashboard. Apply stays HELD until a person approves it.")

## Why I built it

My day job is keeping build and release pipelines healthy. A lot of that work is the same steps for every new service: write the Dockerfile, write the infrastructure, write the workflow, run the linters, check the cost, ask someone to approve, deploy, watch it. I wanted to see how much of that an agent could do, and, more importantly, whether I could trust what it told me.

## How it started, and what went wrong

The first commit, in March 2026, was called "Autonomous DevOps & Self-Healing Platform". Over the next months it grew fast: a NestJS and Next.js rewrite, a dashboard, billing, notifications, multi-cloud providers, SSO, a FinOps view, even natural-language changes to infrastructure. On screen it looked finished.

In December I audited it properly, and the results were uncomfortable. A lot of what the product showed came from templates, not tools:

- Stage output had fixed text appended, like "Checkov: 24 Passed, 0 Failed", so every deployment reported a clean scan.
- Scans and plans ran on built-in sample files, not on the deployment's own bundle.
- A failed agent stage was recorded as completed.
- The budget gate only checked `budget < 15`, never cost against budget.
- When the repository analysis failed, it quietly returned a NestJS and PostgreSQL stack.
- The model wrote its "observations" before any tool had run.

None of these were hard bugs. They were the result of building the screens before the substance. That audit became the turning point of the project.

## One rule: every result says whether it ran

The rewrite started from a single rule. Every check records whether the tool ran, whether it passed, a summary and the tool's raw output. The labels on screen come from that record:

- `REAL` is a tool's own output.
- `NOT RUN` means the tool wasn't available and nothing was filled in.
- `HELD` waits for a person.
- Prices are `LIVE` from a public price list, or an `ESTIMATE`.

A stage's verdict comes from those checks, never from text a model wrote. A failed stage stops the run, and the stages after it show as not run, never as passed. The bundle is generated once and stored, so the files that were scanned are the files that ship.

The refactor that put all this in place touched 268 files, with about 19,900 lines added and 30,200 removed. Deleting the pretend parts was most of the work.

## How the agents split the work

There are five agents, and they are definitions, not separate services. Each owns some stages and gets only the tools it needs:

| Agent | Stages | Tools |
|-------|--------|-------|
| Analyst | Analyze | `repo.analyze`, `bundle.show` |
| Infrastructure | Generate, provision | `bundle.show`, `scan.validate`, `iac.plan` |
| Delivery | Validate and scan | `scan.validate`, `scan.checkov`, `scan.hadolint` |
| Cost | Cost and budget | `cost.estimate`, `cost.compare` |
| Reliability | Build, run, probe; incidents | `release.status`, `release.logs`, `release.restart` |

The checks run whether or not a model is configured. With a model, the stage's agent reads the real results and writes a short review. When an agent works in a loop, the model asks for a tool, the tool runs, and the model sees the real output, up to a step limit. One small client talks to Gemini, Claude, OpenAI and Ollama, and sends only the settings each model family accepts. Current Claude and OpenAI models reject a sampling temperature, for example, and Gemini 3 takes a thinking level instead.

## The architecture

![Orbitron components: web console, API with the pipeline and agents, PostgreSQL, the runner, scan jobs and released apps](/images/orbitron-architecture.png =1720x840 "The dashed line is the only way into Docker.")

The pipeline, the agents and the release watcher run inside the API. The API never touches Docker. Every build, scan and release goes through a small runner service, which is the only holder of the Docker socket and accepts only a short list of calls. Scans run in throw-away containers with no network.

## The hard parts

**Taking Docker away from the API.** Early on, the API mounted the Docker socket, which means anyone who could make it run a command owned the host. Moving that into a runner with an allow-list, and keeping everything working, was the most delicate change. I wrote it up separately in [Taking the Docker socket away from the API](/blog/docker-socket-runner/).

**Making real tools fast enough.** Running `tofu`, Checkov and Hadolint for real is slower than printing a result. Each job downloaded its providers again until I added a read-only provider mirror. More in [A provider mirror for OpenTofu jobs](/blog/opentofu-provider-mirror/).

**Testing against the real thing.** Integration tests against a real PostgreSQL found that two migration files contained pasted error output, so a fresh database could not be created at all. Browser tests found muted text at 3.3 to 4.0:1 contrast, stages that never ran shown as "pending", and a GitHub rate limit reported as "access denied". A CI run found that one unquoted colon had switched CI off entirely: [One colon that turned off CI](/blog/yaml-colon-ci/).

**Prices.** Live AWS prices from the public Price List came out at $76.77 a month for the sample production setup, against $82.40 from my static model. Small difference, but now the number is real and labelled as such.

## What I learned

- **A demo that always passes is worse than no demo.** It hides the exact failures the product exists to catch. Label what actually ran.
- **Give each part the least it needs.** One narrow runner with an allow-list is easier to reason about than an API that can do anything.
- **Test against real services.** Mocks agreed with my code. Real PostgreSQL, real Docker and a real browser did not, and they were right.
- **Deleting code is progress.** The project got better in a refactor that removed 10,000 more lines than it added.
- **Let tools decide, let the model explain.** The verdict comes from tool output. The model is optional and adds a review on top.
- **Error messages should name the real cause.** "Access denied" sent people to reconnect their account when the real problem was a rate limit.

Most of the December work I did pairing with AI coding agents, which fits the project: they were fast, and the same rule applied to them as to Orbitron's own agents. Nothing counted until a test or a real tool said so.

## What's next

1. Apply to real cloud accounts from the runner, with short-lived OIDC credentials, behind the same approval.
2. Releases to Kubernetes from the generated manifests.
3. Google Cloud prices from the Cloud Billing Catalog.

The code is open source under MIT: [github.com/bugrasurucu/autonomous-devops-platform](https://github.com/bugrasurucu/autonomous-devops-platform). The architecture and the full list of stages are on the [project page](/projects/orbitron/).
