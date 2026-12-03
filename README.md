# One Emoji for Your Wallet Today

Entry for the make.fun bounty [u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9): submit exactly one emoji that shows what your wallet looks like today.

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/toirant/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/toirant/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

## The entry

🪫

One emoji, nothing else. The wallet today is drained — running on 0%, dead battery, nothing left in the tank. Every trader instantly reads it as "my wallet is empty".

## How it works

`main.ts` is a small, deterministic Node program with no network and no input files. It holds the single emoji as a constant, self-checks the gate before writing (UTF-8 text, 1–280 characters, not only whitespace, exactly one emoji), writes it to `$OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back and re-checks the gate on what was actually written.

Run it:

```sh
node main.ts
# or, to test locally:
OUTPUT_DIR=/tmp/emoji-test-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
