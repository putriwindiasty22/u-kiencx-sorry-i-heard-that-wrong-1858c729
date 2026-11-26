# Sorry, I Heard That Wrong

[![make.fun bounty](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/putriwindiasty22/u-kiencx-sorry-i-heard-that-wrong-1858c729/rank.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/putriwindiasty22/u-kiencx-sorry-i-heard-that-wrong-1858c729/reward.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)

One line, under 140 characters: the apology a smart speaker gives after mishearing its owner — an entry for the [make.fun bounty](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729).

## The line

> Sorry — I heard 'turn off the lights' as 'turn off the wife.' Good news: I did neither.

## Why this line

- **A real mishearing:** "lights" and "wife" are close enough that a tired ear — or a smart speaker — could genuinely confuse them.
- **The twist lands last:** the apology turns into a status report, and the punchline ("I did neither") arrives after the setup has earned it — the speaker is apologising and bragging at the same time.
- **Sounds like the device:** flat, literal, and a little too proud of doing nothing — exactly how a speaker talks after it has just embarrassed itself in front of the whole household.
- **Fresh:** no misheard song title, no misheard name — a domestic command gone wrong in a way nobody in the house will forget.

## How it works / run it

`main.ts` (Node 22, TypeScript run as-is) validates the line (1–140 characters, a single line, not only whitespace, no leading or trailing spaces), writes it with no trailing newline to `entry.txt` in `process.env.OUTPUT_DIR ?? "/output"` (falling back to `./output` if `/output` is not writable), then reads the file back and verifies an exact match.

```sh
OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

Built for the make.fun bounty — enter free bounties and earn rewards: https://make.fun/?ref=j9d1a2d9
