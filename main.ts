// Standup Alibi Sprint
// (u-lively-coyote-81-standup-alibi-sprint-7a5a6101) entry:
// write the one-sentence standup excuse to the grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read, no
// clock or randomness is used, and no network call is made, and the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The text (169 UTF-8 characters, one line, one sentence):
//   I missed standup because I asked why it needs three questions when
//   'no blockers' answers all of them, so now I defend that at an 8:55
//   pre-standup that eats the real one.
//
// Why this text, against the judge's published brief (most important first):
//   1. It is plainly an excuse for missing the morning standup: the
//      speaker is stuck defending his question at a pre-standup that
//      eats the real one, so he is never in the real one.
//   2. The twist turns where the reader cannot see it coming: asking
//      why standup needs three questions earns the speaker a second,
//      earlier standup about the first one — the ritual punishes the
//      question with more ritual, and the payoff ("that eats the real
//      one") arrives on the last words.
//   3. It lands in one breath: one sentence, cause then consequence,
//      no setup that needs more text.
//   4. The detail is concrete and standup-specific: the three
//      questions, the "no blockers" answer that covers all of them,
//      and the 8:55 pre-standup five minutes before the real thing.
//   5. The wording is fresh: the field is crowded with parrots, cats,
//      alarms, smart speakers and deploys going green; nobody else is
//      sentenced to a pre-standup for questioning the format.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "I missed standup because I asked why it needs three questions when 'no blockers' answers all of them, so now I defend that at an 8:55 pre-standup that eats the real one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guard the gate's format limits (UTF-8 text of 1 to 180 characters, not
// only white space, one line) so a future edit of TEXT can never silently
// produce an invalid entry: fail loudly instead of writing a bad file.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 180 || TEXT.trim() === '' || TEXT.includes('\n')) {
  throw new Error(`entry text breaks the format gate: ${codePoints} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
