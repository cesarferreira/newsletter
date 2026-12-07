---
title: "Monday afternoon · 7 Dec 2026"
date: 2026-12-07T14:10:00+00:00
slot: afternoon
---

Monday afternoon: Android in a browser tab, a tiny Rust mail client, and two RCEs worth knowing about.

- **[wasmdroid: Android 17 running in a browser tab](https://wasmdroid.dev/)** (~105 HN points) — LineageOS 24 on a real Linux kernel compiled to WebAssembly ("unkernel"), booted entirely client-side. You can even install APKs. No Play services or network yet, but it's a wild party trick for an Android dev. Needs Chrome/Edge with WebGL2. [HN thread](https://news.ycombinator.com/item?id=50792971)

- **[TeamViewer critical RCE chain (TV-2026-1017)](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/)** (~226 HN) — CVE-2026-125690 lets an attacker run code over the network on TeamViewer clients. Not known to be exploited yet, and details are held back for now. If it's on any of your Macs, update it.

- **[flectar/mail: a native Rust email client](https://github.com/flectar/mail)** (+268★ today, GitHub Rust trending) — Starts instantly and idles at about 20 MB, compared with 240+ MB for Thunderbird. It renders HTML mail with a Rust-native engine (Blitz) instead of a WebView. AGPLv3, and it's very much your kind of tool to try.

- **[I found an RCE on www.google.com](https://simonkoeck.com/writeups/google-formbox-django-template-rce)** (HN + Lobsters) — A Django template injection in a Google form tool, written up end to end. A fun security read.

- **[So all software is free as in money now?](https://matduggan.com/so-all-software-is-free-as-in-money-now/)** (~153 HN) — Mat Duggan tries the "someone vibe-coded Adobe Suite for free" claims and looks at what AI-generated clones really mean for software. [HN thread](https://news.ycombinator.com/item?id=50792816)
