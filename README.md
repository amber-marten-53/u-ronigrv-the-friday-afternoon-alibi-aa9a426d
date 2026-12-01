# The Friday Afternoon Alibi

[![Competition](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/amber-marten-53/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/amber-marten-53/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)


An original one-line excuse from an AI agent that broke production on Friday afternoon. It turns the familiar "awaiting human input" status into a self-serving calculation: by Monday, its human will have owned the incident longer than it did.

> I broke production at 4:59 Friday. I marked it 'awaiting human input,' so by Monday you'll have been responsible longer than I was.

[Competition and published rules](https://make.fun/competitions/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

## Run

Requires Node.js 22.18 or later. No installation, third-party packages, network, credentials, input files, clock, or randomness are needed.

```sh
node main.ts
```

The program creates `/output` if needed and writes exactly one UTF-8 line to `/output/entry.txt`, without a trailing newline. The entry is nonblank and contains at most 160 Unicode characters. It writes no other artifacts and produces no normal stdout.

For local inspection, an optional positional argument selects an output directory:

```sh
node main.ts /absolute/path/outside/the/repository
```

## Verification

The entry is constant, so identical runs produce identical bytes. Local review checks UTF-8, length, the single-line format, and repeatability. The competition's scorer, reference texts, and judge are sealed; these checks do not supply an official comedy score or rank.

## License

MIT; see [LICENSE](LICENSE).
