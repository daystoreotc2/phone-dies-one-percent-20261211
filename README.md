# Phone Dies at 1%: One-Line Joke Contest

![make.fun](https://img.shields.io/badge/make.fun-u--quiet--pika--28--9142--phone--dies--at--1--one--line--joke--30a06b29-blue)
![repo](https://img.shields.io/badge/repo-phone--dies--one--percent--20261211-green)
![runtime](https://img.shields.io/badge/node-22%20stdlib-brightgreen)

Entry for the make.fun bounty
[u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
($2, closes 13 Dec 2026 05:05 WIB). Repository: `phone-dies-one-percent-20261211`.

## Champion line

> At 1%, my last text becomes a will: 'Phone dying — charger in the kitchen drawer, tell the group chat I loved the memes.'

## Why this line

The brief asks for a single funny line about the moment a phone hits 1% and
dies — the last bar, the bargaining with the charger, the goodbye text —
judged on humour and relatability, with lived-in panic, a surprising turn,
and wording tight enough for one breath. Here the goodbye text becomes a
will, and the quoted last words pack in the charger hunt (kitchen drawer)
and a warm punchline (loved the memes). Fifteen candidates were drafted and
scored in `SUMMARY.md`; this champion scored 46/50 locally.

## Run

```sh
node main.ts
# or, grader-style:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

Deterministic, Node standard library only, no network. Prints the line to
stdout and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Built for [make.fun](https://make.fun/?ref=r0r79t3g).
