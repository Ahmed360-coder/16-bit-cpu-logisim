// node simulator/test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "./cpu.js";
import "./programs.js";
const { CPU, PROGRAMS } = globalThis;

function run(words, limit = 20000) {
  let s = CPU.create(words);
  while (!CPU.stopped(s) && s.cycles < limit) s = CPU.clock(s);
  assert(CPU.stopped(s), "program did not stop");
  return s;
}
const at = (p, s, name) => s.mem[p.labels.get(name.toLowerCase())];

// The first example is the repo's test-program.hex, word for word.
const hexFile = readFileSync(new URL("../test-program.hex", import.meta.url), "utf8").split("\n").slice(1).join(" ").trim().split(/\s+/).map((w) => parseInt(w, 16));
const [test, multiply, fib, swap] = PROGRAMS.map((p) => CPU.assemble(p.code));
assert.deepEqual(test.words, hexFile);

// Same results as the table in the README.
let s = run(test.words);
assert.deepEqual(["A", "B", "C", "i"].map((n) => at(test, s, n)), [101, 5, 35, 0]);
assert.equal(at(multiply, run(multiply.words), "total"), 42);
assert.equal(at(fib, run(fib.words), "b"), 89);
s = run(swap.words);
assert.deepEqual([at(swap, s, "a"), at(swap, s, "b")], [5678, 1234]);

// Random programs against a separate instruction-level model that knows nothing of clocks or signals.
function model(words) {
  const m = new Uint16Array(256);
  m.set(words);
  let [pc, ac, steps] = [0, 0, 0];
  const states = [];
  while (steps++ < 300) {
    const w = m[pc], a = (w >> 4) & 255;
    pc = (pc + 1) & 255;
    switch (w >> 12) {
      case 0: ac ^= m[a]; break;
      case 1: ac = (ac + m[a]) & 0xffff; break;
      case 2: ac = m[a]; break;
      case 3: m[a] = ac; break;
      case 4: pc = a; break;
      case 5: ac = Math.floor(ac / (m[a] || 1)); break;
      case 6: m[a] = (m[a] + 1) & 0xffff; if (!m[a]) pc = (pc + 1) & 255;
    }
    states.push([pc, ac, m.join()].join("|"));
  }
  return states;
}
let seed = 7;
const rnd = (n) => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) >>> 8) % n;
for (let k = 0; k < 500; k++) {
  const words = Array.from({ length: 256 }, () => (rnd(8) ? (rnd(7) << 12) | (rnd(256) << 4) : rnd(65536)));
  let c = CPU.create(words);
  for (const expected of model(words)) {
    do c = CPU.clock(c); while (c.T !== 0);
    assert.equal([c.PC, c.AC, c.mem.join()].join("|"), expected, `random program ${k}`);
  }
}

// Mistakes are reported with their line.
const bad = CPU.assemble("LDA x\nJMP 3\n99999\nx: 1\nx: 2\nADD");
assert.deepEqual(bad.errors.map((e) => e.line), [2, 3, 5, 6]);
console.log("all passed");
