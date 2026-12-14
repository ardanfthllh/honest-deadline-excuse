# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/ardanfthllh/honest-deadline-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/ardanfthllh/honest-deadline-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

## Entry

> Sorry, it's late because I spent Tuesday bravely avoiding it, Wednesday feeling guilty about avoiding it, and this morning finally doing in 40 minutes what I had feared all week.

One line for the boss: honest enough to be slightly unsafe, specific enough
to be recognisable from anyone's working week, and it ends on the most
damning detail of all — the feared task took forty minutes.

## Run

```sh
node main.ts
```

Writes the line to `$OUTPUT_DIR/entry.txt` (falling back to
`$MAKEFUN_OUTPUT_DIR`, then `/output/entry.txt`). Node stdlib only,
no network.

## Gate

`entry.txt` must be UTF-8 text of 1–280 characters, not only whitespace.
`main.ts` validates the line (non-blank, single line, within the character
limit) before writing anything.
