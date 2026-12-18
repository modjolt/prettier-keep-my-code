# Prettier that keeps your line breaks

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official [ModJolt](https://github.com/modjolt/modjolt) mod.** ModJolt: you describe the feature you want in an app, Claude Code builds it, and ModJolt keeps it working when the app updates. Not endorsed by the Prettier project.

![The same code through Prettier and through the mod: method chains, destructuring, void tags and an ignored range stay as they were written](images/keep-my-code.gif)

| Request | Votes | Open since | In `.prettierrc` |
|---|---|---|---|
| [No slash in void tags](https://github.com/prettier/prettier/issues/5246): `<br>` | 410 | 2018 | `"voidTagSlash": false` |
| [Ignore a range of lines](https://github.com/prettier/prettier/issues/5287) in JavaScript, TypeScript, CSS and HTML | 363 | 2018 | nothing to set |
| [Keep method chains on several lines](https://github.com/prettier/prettier/issues/7884) | 339 | 2020 | `"methodChainWrap": "preserve"` |
| [Keep destructuring on several lines](https://github.com/prettier/prettier/issues/2550) | 288 | 2017 | `"destructuringWrap": "preserve"` |

**Try it now, nothing to install:** download [`prettier-keep-my-code.html`](https://github.com/modjolt/prettier-keep-my-code/releases/latest/download/prettier-keep-my-code.html) (4 MB) and open it in your browser. Paste your own code and see Prettier's result and this one next to each other. Your code stays on your computer.

**Or use it in your project**, in place of the `prettier` you have:

```bash
npm i -D "prettier@https://github.com/modjolt/prettier-keep-my-code/releases/download/3.10.3-1/prettier.tgz"
```

One change to [Prettier](https://github.com/prettier/prettier) **3.10.3** for four open requests (votes counted on 2026-12-17):

Without these settings and comments, the output is the same as Prettier's.

**Asked for in** [prettier #5246](https://github.com/prettier/prettier/issues/5246) ([our answer](https://github.com/prettier/prettier/issues/5246#issuecomment-7823545160)), [prettier #5287](https://github.com/prettier/prettier/issues/5287), [prettier #7884](https://github.com/prettier/prettier/issues/7884) ([our answer](https://github.com/prettier/prettier/issues/7884#issuecomment-7802404359)), [prettier #2550](https://github.com/prettier/prettier/issues/2550).

## Install

**Runs on macOS.** Not tried on Linux yet.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me prettier/prettier with this exact mod: https://github.com/modjolt/prettier-keep-my-code/tree/aaffa30b0c0fed79877433438a22e309e63e670a/keep-my-code and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the Prettier version the mod names. Before the install, run corepack enable yarn if yarn is missing, then run modjolt config install "yarn install --immutable" in that copy, and set the build command with modjolt config build to exactly this: node scripts/build/build.js --no-minify && rm -rf "$MODJOLT_BUILD/prettier" && cp -R dist/prettier "$MODJOLT_BUILD/prettier" (the checks need the built files). Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `aaffa30b0c0fed79877433438a22e309e63e670a`.

## What it does and does not do

**Method chains.** If there is a line break before one of the calls, the chain stays on several lines, one call on each. A chain on one line stays on one line as long as Prettier would keep it there. It is the rule Prettier already has for objects.

**Destructuring.** The same: a line break after the `{` keeps it on several lines. It also works in the parameters of a function, for example the props of a React component.

**Void tags.** `<br>`, `<img>`, `<input>` and the others lose the slash in HTML, Vue and Angular. JSX and SVG need it, so they keep it, and so does a component such as `<Link />`.

**Ranges.** Everything from `// prettier-ignore-start` to `// prettier-ignore-end` stays as you wrote it:

```js
// prettier-ignore-start
const identity = [1, 0,
                  0, 1];
const mirror   = [-1, 0,
                   0, 1];
// prettier-ignore-end
```

Both comments stand between the same neighbours: statements, class members, properties, items of an array, `case` blocks, CSS rules and declarations, or HTML elements. In CSS and HTML, use their own comments. A start without an end does nothing.

**Your editor and plugins.** The package is called `prettier` and its version is `3.10.3+modjolt.1`, so editors and plugins that use your project's Prettier use this one. To go back, run `npm i -D prettier@3.10.3` and take the settings out of `.prettierrc`.

**Work in Prettier itself.** Two of these have open pull requests by others: [20653](https://github.com/prettier/prettier/pull/20653) and [8926](https://github.com/prettier/prettier/pull/8926) for ranges, and [18155](https://github.com/prettier/prettier/pull/18155) for destructuring, whose option has the same name and the same values here. Prettier's maintainers are also discussing [void tags without an option](https://github.com/prettier/prettier/issues/15336). If you need only the void tags, the plugin [`@awmottaz/prettier-plugin-void-html`](https://www.npmjs.com/package/@awmottaz/prettier-plugin-void-html) does that with the regular Prettier. This mod was written separately and is not a replacement for that work.

**Limits.** Ranges do not work between JSX children, or in YAML, JSON and GraphQL. Markdown has its own ranges already. `import { … }` is not destructuring, so it is wrapped as before.

**Without ModJolt.** It is an ordinary patch. With Node.js 22:

```bash
git clone --depth 1 -b 3.10.3 https://github.com/prettier/prettier.git prettier-keep-my-code-app
cd prettier-keep-my-code-app
curl -fsSL https://raw.githubusercontent.com/modjolt/prettier-keep-my-code/main/keep-my-code/patch.diff | git apply
corepack yarn install --immutable --mode=skip-build
node scripts/build/build.js
```

The result is `dist/prettier`.

**Tests.** The checks run the built `prettier` command with a `.prettierrc`, twice on every example, because a second run must change nothing. Each of the five proofs fails in plain Prettier 3.10.3 and works with the mod. Without the new settings, 7,280 files gave the same result as the official package, character for character. Ranges were also put at about 9,300 random places in JavaScript, TypeScript and CSS code, to see that the program stays the same; this found mistakes, which are fixed. Prettier's own tests give the same result as without the mod.

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. | 2026-12-17, on a Mac, with ModJolt 0.4.0-rc.6. Code: Prettier 3.10.3, mod tree `aaffa30b0c0fed79877433438a22e309e63e670a`. Evidence: `keep-my-code/images/keep-my-code.gif` in that tree. Checks: `chains`, `destructuring`, `void-tags`, `ranges`, `boundaries` and `unchanged`. |
| Linux | The app can run on Linux. | Not recorded. |

Checked with Node.js 22. Node.js 22, with yarn turned on (corepack enable). The build makes the prettier package in about 10 seconds. The checks need no browser.

## Licence

Independent mod, not endorsed by the Prettier project; the code change follows Prettier's MIT licence ([UPSTREAM-LICENSE](keep-my-code/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
