# Alarm Clock Excuse Entry

![make.fun entry](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b.svg)
![make.fun rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/zalana28/alarm-clock-excuse-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/zalana28/alarm-clock-excuse-entry/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=alarm-clock-excuse-entry)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Alarm
Clock Gave for Not Waking You": one funny English line, at most 160
characters, spoken by the alarm clock itself.

## The line

> I rang at 6, you slapped me into next week, so this morning I demanded hazard pay and let your boss do the screaming.

117 characters, one line.

## How to run

Node 22 or newer runs the TypeScript directly, no build step:

```sh
node main.ts
```

Writes to `/output/entry.txt` by default; set `OUTPUT_PATH` to write
elsewhere:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates before writing: 1–160 characters, a single line,
no surrounding whitespace. Draft candidates and edit reasoning live in
comments at the top of `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
