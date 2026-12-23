# Build notes

- Bounty: `u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec` — "Santa's Funniest Excuse for the Wrong Gift", deadline per board listing.
- Brief constraints: exactly one funny line of English, at most 200 characters, in Santa's own voice, excusing the wrong gift.
- Approach: Drafted around three excuses (reindeer GPS reroute, elf labelling mix-up, Naughty-or-Nice list autocorrect) and kept the autocorrect: it is instant to parse, clearly Santa's problem, and the eaten cookies make the wrong gift irreversible rather than a mix-up he could fix.
- `main.ts` is a small Node 22 program: it validates the text
  (1–200 characters, single line, no surrounding whitespace) and writes it to
  `process.env.OUTPUT_PATH ?? "/output/entry.txt"`, creating parent
  directories as needed, plus a best-effort copy beside the script.
- Not submitted from here; repo creation and submission are handled
  separately. Intended repo: `zalana28/santa-wrong-gift-entry`.
