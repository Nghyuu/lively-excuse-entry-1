# One Line: The Funniest Excuse for Being Late to Work

[![make.fun bounty](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/Nghyuu/lively-excuse-entry-1/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/Nghyuu/lively-excuse-entry-1/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

An entry for the [make.fun](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61) bounty "One Line: The Funniest Excuse for Being Late to Work". The program writes a single one-line excuse (at most 160 characters) to `entry.txt` in the directory named by `$MAKEFUN_OUTPUT_DIR`.

## Run

Requires Node.js 22.18 or newer. No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/lively-excuse-out node main.ts
cat /tmp/lively-excuse-out/entry.txt
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset and writes only inside that directory.

## License

MIT — see [LICENSE](LICENSE).
