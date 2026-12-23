# Santa's Funniest Excuse for the Wrong Gift — Entry

[![make.fun entry](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=santa-wrong-gift-entry)
[![make.fun rank](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/zalana28/santa-wrong-gift-entry/rank.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=santa-wrong-gift-entry)
[![make.fun reward](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/zalana28/santa-wrong-gift-entry/reward.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=santa-wrong-gift-entry)

Entry for the make.fun bounty "Santa's Funniest Excuse for the Wrong Gift": exactly one funny line of English, at most 200 characters, in Santa's own voice, excusing the wrong gift.

## The text

> Ho ho ho — sorry, kid: the Naughty-or-Nice list autocorrected your name to your cousin's, and by the time I noticed, I'd eaten your cookies and fully committed.

160 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the text to `/output/entry.txt` by default (and best-effort
beside the script). Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry before writing: 1–200 characters, a single line,
no surrounding whitespace.

## License

MIT — see [LICENSE](LICENSE).
