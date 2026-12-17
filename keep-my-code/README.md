<!-- modjolt:generated start -->

# prettier/prettier: Options to keep the way code is written: multi-line method chains and…

**ModJolt**

A community mod. Not reviewed by ModJolt. Not endorsed by prettier.

Options to keep the way code is written: multi-line method chains and destructuring, no slash in void HTML tags, and prettier-ignore-start/end in JavaScript, TypeScript, CSS and HTML

No evidence has been approved.

## Use

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** There is no link to paste. The request appears when the mod is published. Until then this copy is the mod.

To run it yourself: approve it in your own terminal, then `modjolt use`.

Nothing from the mod runs until you approve it in your own terminal. ModJolt is tested with Node.js 20, 22 and 24.

## Share

Nothing is sent until you approve a publish plan in your own terminal. The repository would be under your GitHub account. The description would not call it an official ModJolt mod.

## Where it runs, and what was checked

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. The checks ran the app on the host. | Code: commit `1e091656dc8f` (from tag `3.10.3`), mod content `a7b1f264f3f7`. Environment: macOS 27.3 (Apple silicon), on the host. Checks: chains passed, destructuring passed, void-tags passed, ranges passed, boundaries passed, unchanged passed. Date: 2026-12-17. ModJolt 0.4.0-rc.6. |
| Linux | Not recorded. | Not recorded. |

ModJolt has not reviewed this mod. The author's own verification is not assumed: ModJolt runs every check again on your machine when you import it. The checks ran with Node 22.22.1.

## What it does and does not do

It changes these files of prettier/prettier at commit `1e091656dc8f` (from tag `3.10.3`):

- `docs/ignore.md`
- `docs/options.md`
- `src/common/common-options.evaluate.js`
- `src/index.d.ts`
- `src/language-css/print/sequence.js`
- `src/language-html/options.js`
- `src/language-html/print-preprocess.js`
- `src/language-html/print/tag.js`
- `src/language-js/options.js`
- `src/language-js/print/array.js`
- `src/language-js/print/class-body.js`
- `src/language-js/print/function-parameters.js`
- `src/language-js/print/ignored-range.js`
- `src/language-js/print/member-chain.js`
- `src/language-js/print/member.js`
- `src/language-js/print/object.js`
- `src/language-js/print/statement-sequence.js`
- `src/language-js/print/switch-statement.js`
- `src/language-js/utilities/should-keep-newline-before-property.js`
- `tests/format/html/ignore-range/__snapshots__/format.test.js.snap`
- `tests/format/html/ignore-range/format.test.js`
- `tests/format/html/ignore-range/range.html`
- `tests/format/html/void-tag-slash/__snapshots__/format.test.js.snap`
- `tests/format/html/void-tag-slash/format.test.js`
- `tests/format/html/void-tag-slash/void.html`
- `tests/format/js/destructuring-wrap/__snapshots__/format.test.js.snap`
- `tests/format/js/destructuring-wrap/format.test.js`
- `tests/format/js/destructuring-wrap/patterns.js`
- `tests/format/js/method-chain-wrap/__snapshots__/format.test.js.snap`
- `tests/format/js/method-chain-wrap/chains.js`
- …

| Check | What it shows | Command |
|---|---|---|
| `chains` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/keep.mjs" chains` |
| `destructuring` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/keep.mjs" destructuring` |
| `void-tags` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/keep.mjs" void-tags` |
| `ranges` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/keep.mjs" ranges` |
| `boundaries` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/keep.mjs" boundaries` |
| `unchanged` | guard: passed with and without the mod | `node "$MODJOLT_CHECKS/keep.mjs" unchanged` |

The app's own tests: run by the author with this mod (`modjolt test`): no new failures among the tests that ran. This is a partial answer: the app's own tests already fail on the untouched version here (2 failing line(s), exit 1), so some of them may have stopped early o.

Flagged by the automatic screen (shown again before you approve):

- names a new network address: jestjs.io (tests/format/html/ignore-range/__snapshots__/format.test.js.snap, tests/format/html/void-tag-slash/__snapshots__/format.test.js.snap, tests/format/js/destructuring-wrap/__snapshots__/format.test.js.snap, tests/format/js/method-chain-wrap/__snapshots__/format.test.js.snap)

It does not touch your existing copies of prettier or their data: your agent fetches a fresh copy. Undo restores code, not data the app stored while the mod ran. A check proves the behaviour it tests, not that the code is safe.

**Safety.** Someone else's code. Its checks, dependency install and build then run in the operating system's sandbox and with no network (the dependency download alone reaches package registries, and runs no scripts; the dependencies' install scripts, the app's own lifecycle scripts such as `prepare`, and builds then run sandboxed without network). The app then runs with your own rights.

## Licence

- Upstream: [prettier/prettier](https://github.com/prettier/prettier), MIT; its licence file: [UPSTREAM-LICENSE](UPSTREAM-LICENSE) (`LICENSE`). The change follows the upstream licence.
- This repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)), unless their creator says otherwise.
- This mod: ModJolt
- Independent of the prettier/prettier project. Licence notices stay if the credit below is removed.

<!-- modjolt:generated end -->

Made with [ModJolt](https://github.com/modjolt/modjolt). This line may be removed. The licence notice stays.
