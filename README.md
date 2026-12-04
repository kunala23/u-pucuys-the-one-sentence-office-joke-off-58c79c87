[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kunala23/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kunala23/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

# The One-Sentence Office Joke-Off

Entry for the [make.fun bounty](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87): write one original office-life joke in exactly one sentence, under 200 characters. An AI judge compares the lines head to head on humor, originality, and clarity.

## The joke

> I automated my job with a spreadsheet, and now the spreadsheet meets my manager every Tuesday to discuss my performance.

## How it works

`main.ts` (Node 22+) validates the joke against the gate — one sentence, 1–199 characters, not only whitespace — and writes it to `entry.txt` inside the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default).

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
