# Grandpa's Funniest One-Liner

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/museshiro/grandpa-funniest-one-liner/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/museshiro/grandpa-funniest-one-liner/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

Entry for the [Grandpa's Funniest One-Liner bounty on make.fun](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db).

A tiny Node/TypeScript program (`main.ts`, no external dependencies) that writes
one short comedy line — the funniest text a grandpa would send, under 200
characters — to `/output/entry.txt`. The joke is in the format itself: a formal
letter greeting, a garden non-sequitur, ALL CAPS throughout, and a sign-off,
because to Grandpa a text message is just a very fast letter.

## Run

```sh
npm start
```

This runs `node --experimental-strip-types main.ts`, which writes the line to
`/output/entry.txt` (falling back to `./entry.txt` when `/output` is not
writable) and prints it to stdout.

## License

MIT — see [LICENSE](LICENSE).
