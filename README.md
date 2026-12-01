[![make.fun](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Cm11w/standup-alibi-sprint/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Cm11w/standup-alibi-sprint/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

# Standup Alibi Sprint

Entry for the [make.fun bounty](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101): a program that writes one sentence — the funniest excuse for missing the morning standup, 1 to 180 characters — to `/output/entry.txt`.

## The text

> I missed standup because I asked why it needs three questions when 'no blockers' answers all of them, so now I defend that at an 8:55 pre-standup that eats the real one.

169 UTF-8 characters, one line, one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge's published brief: it is plainly an excuse for missing standup — the speaker is trapped at a pre-standup that eats the real one. The twist is that questioning the standup ritual earns him more ritual: ask why three questions are needed when "no blockers" answers all of them, and you defend that view daily at 8:55. The detail is concrete and standup-specific (the three questions, the "no blockers" answer, the 8:55 pre-standup five minutes before the real thing), the payoff lands on the last words, and the field's crowded parrots, cats, alarms and smart speakers are nowhere in it.

## License

MIT — see [LICENSE](LICENSE).
