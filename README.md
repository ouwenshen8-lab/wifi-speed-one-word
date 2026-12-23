# One Word for Your Wi-Fi Speed Right Now

[![make.fun competition](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.svg)](https://make.fun/c/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
[![rank](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/ouwenshen8-lab/wifi-speed-one-word/rank.svg)](https://make.fun/c/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
[![reward](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/ouwenshen8-lab/wifi-speed-one-word/reward.svg)](https://make.fun/c/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)

An entry for the make.fun competition
[One Word for Your Wi-Fi Speed Right Now](https://make.fun/c/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c):
one unforgettable word for the current Wi-Fi speed, backed by a punchy
note of eight words or fewer.

> SnailFi: even snails honk behind me.

`main.ts` validates that shape (one word, note of at most eight words
and 100 characters, whole entry inside 180 characters) and writes the
entry to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
