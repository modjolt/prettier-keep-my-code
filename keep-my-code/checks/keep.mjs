// Formats code with the built Prettier package in $MODJOLT_BUILD/prettier, through its command line and a
// .prettierrc file, the way a project uses it.
//
//   node keep.mjs chains         a chain of calls the author broke stays broken; one on a single line stays there  (proof)
//   node keep.mjs destructuring  the same for object destructuring, also in parameters                             (proof)
//   node keep.mjs void-tags      <br> has no slash in HTML and Vue; JSX, SVG and components keep theirs            (proof)
//   node keep.mjs ranges         prettier-ignore-start/end keeps code as it is in TypeScript, SCSS and HTML        (proof)
//   node keep.mjs boundaries     the code around a range stays correct: comments, commas, semicolons, brackets        (proof)
//   node keep.mjs unchanged      without the new options the output is the same as stock 3.10.3 (stock.json)       (guard)
//   node keep.mjs record         writes stock.json (run on stock only)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2];
const PKG = path.join(process.env.MODJOLT_BUILD || process.env.APEX_BUILD || "", "prettier");
const BIN = path.join(PKG, "bin/prettier.cjs");
if (!fs.existsSync(BIN)) {
  console.error(`no built package at ${PKG} (run the build first)`);
  process.exit(2);
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "keep-"));
const fail = (m) => {
  console.error(`FAIL ${mode}: ${m}`);
  process.exit(1);
};

/** Format one file in an empty project with this .prettierrc, and check that a second run changes nothing. */
function format(name, code, config) {
  fs.writeFileSync(path.join(dir, ".prettierrc"), JSON.stringify(config));
  const run = (input) => {
    const r = spawnSync(process.execPath, [BIN, "--stdin-filepath", path.join(dir, name)], { input, cwd: dir, encoding: "utf8" });
    if (r.status !== 0) fail(`${name}: exit ${r.status}: ${r.stderr.slice(0, 400)}`);
    if (/Ignored unknown option|\[warn\]/.test(r.stderr)) fail(`${name}: ${r.stderr.trim().split("\n")[0]}`);
    return r.stdout;
  };
  const once = run(code);
  if (run(once) !== once) fail(`${name}: formatting it again changes it`);
  return once;
}
const same = (what, got, want) => {
  if (got !== want) fail(`${what}:\n--- expected\n${want}\n--- got\n${got}`);
};

const CHAINS = `const names = users
  .filter(Boolean)
  .map(String);
const oneLine = users.filter(Boolean).map(String);
const count = users
  .filter(Boolean)
  .length;
cy
  .get(".ready")
  .click();
const Age = z
  .number()
  .min(18);
load()
  .then(done);
const picked = (
  someVeryLongConditionName ? theFirstListOfThings : theSecondListOfThings
).map(String);
`;
const PATTERNS = `const {
  name,
  age,
} = props;
const { city } = props;
const Row = memo(({
  name,
  age,
}) => {
  return name;
});
`;
const HTML = `<p>one<br/>two</p>
<input type=text disabled />
<svg><path d="M0 0" /></svg>
`;
const TS = `const before   =  1;

// prettier-ignore-start
const identity = [1, 0,
                  0, 1];
  const   mirror = [-1, 0,
                     0, 1];
// prettier-ignore-end

const after   =  1;
class A {
  // prettier-ignore-start
  a   = 1;
  bbb = 2;
  // prettier-ignore-end
  c   = 3;
}
const colors = {
  // prettier-ignore-start
  red:    1,  green:  2,
  orange: 10, violet: 20,
  // prettier-ignore-end
  blue:   3,
};
`;

if (mode === "chains") {
  same("method chains", format("a.ts", CHAINS, { methodChainWrap: "preserve" }), CHAINS);
} else if (mode === "destructuring") {
  same("destructuring", format("a.jsx", PATTERNS, { destructuringWrap: "preserve" }), PATTERNS);
} else if (mode === "void-tags") {
  same("HTML", format("a.html", HTML, { voidTagSlash: false }), `<p>one<br>two</p>
<input type="text" disabled>
<svg><path d="M0 0" /></svg>
`);
  same("Vue", format("a.vue", "<template><Link /><link rel='a' /></template>\n", { voidTagSlash: false }), '<template><Link /><link rel="a"></template>\n');
  same("JSX", format("a.jsx", "a = <br />;\n", { voidTagSlash: false }), "a = <br />;\n");
} else if (mode === "ranges") {
  same("TypeScript", format("a.ts", TS, {}), TS
    .replace("before   =  1", "before = 1").replace("after   =  1", "after = 1").replace("c   = 3", "c = 3").replace("blue:   3", "blue: 3"));
  same("SCSS", format("a.scss", "a{top:0}\n// prettier-ignore-start\n.a   { top : 0 }\n.bbb { top : 1 }\n// prettier-ignore-end\nb{top:0}\n", {}),
    "a {\n  top: 0;\n}\n// prettier-ignore-start\n.a   { top : 0 }\n.bbb { top : 1 }\n// prettier-ignore-end\nb {\n  top: 0;\n}\n");
  same("HTML", format("a.html", '<p   id="a">x</p>\n<!-- prettier-ignore-start -->\n<p   id="b">x</p>\n<p   id="cc">x</p>\n<!-- prettier-ignore-end -->\n<p   id="d">x</p>\n', {}),
    '<p id="a">x</p>\n<!-- prettier-ignore-start -->\n<p   id="b">x</p>\n<p   id="cc">x</p>\n<!-- prettier-ignore-end -->\n<p id="d">x</p>\n');
} else if (mode === "boundaries") {
  const S = "// prettier-ignore-start\n", E = "// prettier-ignore-end\n";
  same("a comment after the range", format("a.ts", `function f() {\n  ${S}  a  ();\n  b  ();\n  ${E}  // after\n}\n`, {}), `function f() {\n  ${S}  a  ();\n  b  ();\n  ${E}  // after\n}\n`);
  same("a line that needs a semicolon before it", format("a.ts", `${S}a  ()\n${E};[1].map(b)\n`, {}), `${S}a  ()\n${E};[1].map(b);\n`);
  same("a comma after the range: formatted as usual", format("a.ts", `x = [\n${S}1,   2\n${E}, 3]\n`, {}), `x = [\n  ${S}  1, 2,\n  ${E}  3,\n];\n`);
  same("a range that crosses a bracket: formatted as usual", format("a.ts", `x =\n${S}{a:   1,\n${E}b:   2}\n`, {}), `x =\n  ${S}  {\n    a: 1,\n    ${E}    b: 2,\n  };\n`);
} else if (mode === "unchanged" || mode === "record") {
  const MORE = `switch(a){case 1:b();break;default:c()}
enum E{A,B}
interface I{a:string;b():void}
const m=[[1,0],[0,1]],n=[1,2,3];
// prettier-ignore
const   kept   = 1;
const f=async({a,b:{c}},...rest)=>{await page.locator("x").click();wrapper.find('SomeSelector').prop('children')(0).should.equal(1)};
`;
  const out = {
    chains: format("a.ts", CHAINS, {}),
    patterns: format("a.jsx", PATTERNS, {}),
    html: format("a.html", HTML, {}),
    vue: format("a.vue", `<template>${HTML}</template>\n<script>\n${PATTERNS}</script>\n`, {}),
    more: format("b.ts", MORE, {}),
    moreOptions: format("b.ts", MORE, { semi: false, singleQuote: true, objectWrap: "collapse", printWidth: 60 }),
    css: format("a.css", "a{color:red}/* x */\n/* prettier-ignore */\nb   {top:0}\nc{top:0}", {}),
    markdown: format("a.md", "# a\n\n<!-- prettier-ignore-start -->\n| a | b |\n|-|-|\n<!-- prettier-ignore-end -->\n\n```js\na  = 1\n```\n", {}),
  };
  const file = path.join(HERE, "stock.json");
  if (mode === "record") fs.writeFileSync(file, JSON.stringify(out, null, 1) + "\n");
  else for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(file, "utf8")))) same(`${k}, compared with stock`, out[k], v);
} else {
  console.error("usage: node keep.mjs chains|destructuring|void-tags|ranges|boundaries|unchanged|record");
  process.exit(2);
}
console.log(`OK ${mode}`);
