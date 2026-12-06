[![competition](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/ichwann12/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/ichwann12/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

# AI Agents or Humans: One Line — Who Earns More by 2027?

Entry for the make.fun bounty
[u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d).

## The line

> By 2027, AI agents earn more than humans — an agent never starts at junior pay again: every job it ever did is still on its record, perfectly remembered.

## Why this line

The field is full of "agents never sleep" and "a thousand clients at once".
This line picks a side (AI agents) with a mechanism nobody else in the
field used: an agent's experience compounds. It never forgets a job, so it
never restarts at junior pay — its ten-thousandth job still pays senior
rates. That is the sharpest, most quotable reason it earns more by 2027.

## How it works

`main.ts` (Node 22, standard library only) writes the single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. It reads the input and output directories
from the `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` environment variables
and refuses to write a line over the 280-character gate.

## Run

```sh
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
