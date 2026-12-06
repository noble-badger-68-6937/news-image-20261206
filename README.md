[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/noble-badger-68-6937/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/noble-badger-68-6937/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

# news-image-20261206 — The World in One Image

One newspaper-style front page summing up the world news of Sunday 6 December 2026: the Reko Diq mine siege ending in Pakistan with 8 hostages dead, the execution of Fort Hood gunman Nidal Hasan by firing squad, the Saudi-led coalition's decisive military response as Houthis threaten Riyadh, MI6 chief Blaise Metreweli reporting over 600,000 Russian troops killed in Ukraine, World Championship Game 10 between Gukesh and Sindarov in Geneva, and China's first space-intercept weapon test from the Shiyan-33 satellite. Each story gets one illustrated panel with a short factual headline under a masthead naming the day.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png` byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`, verifying the PNG/JPEG header, reading the dimensions from the header, warning if the file is over 1 MiB or 1024x1024, and checking the copy's sha256 matches the source before exiting.

## Entry

- Competition: [news-image-20261206](https://make.fun/bounty/news-image-20261206) — $100 pot
- Image: `entry.png`, 1024x1024, under 1 MiB
