---
title: A provider mirror for OpenTofu jobs
date: 2026-12-19
summary: Every Orbitron scan job downloaded the AWS provider again. A read-only mirror cut validate from 13 to 21 seconds down to 3, and taught me two small lessons on the way.
---
Orbitron runs `tofu validate`, `tofu plan` and `tofu apply` in throw-away containers. Throw-away is the point: no state survives a job, and a job has no network beyond what it needs. The cost is that every job ran `tofu init` from scratch and downloaded the AWS provider, well over 100 MB, every single time.

## The mirror

A trusted job, started only by the runner, fills a named Docker volume with `tofu providers mirror`. The list of providers comes from the runner's own configuration, never from a caller. The same job writes a CLI config file next to the packages:

```hcl
provider_installation {
  filesystem_mirror {
    path    = "/mirror"
    include = ["registry.opentofu.org/hashicorp/aws"]
  }
  direct {
    exclude = ["registry.opentofu.org/hashicorp/aws"]
  }
}
```

Mirrored providers come only from the mirror, and everything else still comes from the registry. Scan and provisioning jobs mount the volume **read-only**, so one deployment can't poison the providers of another. If the mirror is missing or half filled, the jobs fall back to the registry, so a cold start is slower but never broken.

## The numbers

Measured on real Docker with LocalStack:

| Step | Before | With the mirror |
|------|--------|-----------------|
| validate | 13 to 21 s | 3 s |
| re-plan | 14 to 18 s | 6 s |
| destroy | 16 to 21 s | 9 s |

The AWS mirror is 134 MB and fills in about 9 seconds. With it, `init` and `validate` work with `--network none`.

## Two small lessons

- An unfiltered `direct {}` block next to the mirror makes `tofu` try the network for everything and fail offline. The `include` and `exclude` lists matter.
- While writing the docs, the runner kept showing as unhealthy. In the Alpine image, `localhost` resolved to IPv6 first and the health check failed. Using `127.0.0.1` fixed it.

The trade-off, written in the docs: a mirrored provider resolves only to the mirrored version, so upgrading it means refreshing the mirror.
