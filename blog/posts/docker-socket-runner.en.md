---
title: Taking the Docker socket away from the API
date: 2026-12-19
summary: In Orbitron the API used to mount /var/run/docker.sock. Now one small runner holds it and accepts a short list of calls. Here is why and how.
---
Mounting `/var/run/docker.sock` into a container is the quickest way to let it start other containers. It is also the quickest way to give it the whole host: whoever can talk to that socket can start a privileged container, mount `/` and do anything.

In Orbitron, the API did exactly that, because it built and ran the apps it deployed. The API is also the part that faces users, parses repositories and calls language models. That's the last place the socket should be.

## The change

I moved every Docker call into a new service, the **runner**. It's a small Node program with no dependencies, and it is the only thing that mounts the socket. The API talks to it over HTTP with a token, and the runner decides what is allowed:

- Containers it manages must be named `orbitron-live-*`. Anything else is refused.
- Host ports come from a fixed range (4500 to 4899).
- Memory is capped at 2048 MB and CPU at 4.
- Images, flags and mounts from the caller never reach `docker`. The runner builds the command itself.
- A build context must resolve to a real path inside the downloaded source, so a symbolic link can't point a build at the runner's own files.

On the API side, a small `ContainerRuntime` interface hides where containers come from: the remote runner in production, the local Docker CLI in development. The API image no longer even contains the Docker CLI.

## Checking it

Tests with a fake Docker cover the allow-list. Then I checked it against real Docker: a page served through the runner, memory and CPU raised and the container restarted, calls with foreign names and calls without the token rejected, and no Docker CLI or socket inside the API image. CI now starts the runner on real Docker on every push.

## The lesson

The question isn't "is my API secure?" but "what's the worst a bug in my API can do?". Before, the answer was "anything on the host". Now it's "ask the runner for one of a few things, within limits". That's a much easier promise to keep.
