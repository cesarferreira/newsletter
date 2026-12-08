---
title: "Tuesday afternoon · 8 Dec 2026"
date: 2026-12-08T14:10:00+00:00
slot: afternoon
---

Local Qwen4 put to the test, a curve that may be broken, and a tiny Nokia throwback.

- **[Local LLM Development is here?](https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/)** — Real work task, Qwen4 35B A3B running locally vs GPT Terra 6.1 through Copilot. Planning was about as good and generation speed was similar, but the local model needed 10 corrections vs 4 and missed two security issues. A 35B-A3B MoE at Q4 is a tight fit on a 24GB Mac, so worth a try. (~78 HN, [discussion](https://news.ycombinator.com/item?id=50806994))
- **[Yes, P-256 is probably cooked](https://www.int08h.com/post/how-cooked-are-your-keys/)** — A timeline of this week's cryptography news, all pointing to P-256 giving a lot less than 128-bit security. Pair it with Seth Larson's [guide to finding and upgrading your SSH/PGP keys](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys). (Lobsters)
- **[Chrome prerendering is weird](https://tombennet.dev/blog/chrome-prerendering-is-weird)** — Chrome can fully prerender the top omnibox suggestion, JS and `localStorage` writes included, before you press Enter. Good to know if you're debugging flaky first-visit state. (~67 HN)
- **[Nokia Composer in 512 bytes](https://zserge.com/posts/nokia/)** — zserge writes an RTTTL ringtone player and editor in about 512 bytes of JS. Pure 3310 nostalgia, and a nice lesson in squeezing code down. (~52 HN)
- **[How to stop generic type explosion in Rust](https://edvong.com/stop-generic-type-explosion/)** — Keep generics at the type-safety boundary, then erase them with a trait to stop monomorphization bloat and pages-long type errors. (Lobsters)
- **[They are vibecoding in the field](https://fig.blue/posts/they-are-vibecoding-in-the-field/)** — Reef conservationists with barely any electricity are building their own software with AI agents. A good read on who's actually using coding agents now. (~618 HN)
