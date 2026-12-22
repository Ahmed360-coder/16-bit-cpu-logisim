# 16-bit CPU in Logisim

A small accumulator-based processor built from gates, registers and a common bus. Team project for *Computer Organization* (Spring 2026) at the German University in Cairo.

![The CPU: memory and registers on a shared bus, with the control unit on the right](docs/cpu.png)

## Try it in the browser

[`simulator/`](simulator) is the same CPU as a web page. Step the clock and watch each value travel along the bus, see every control signal, or write your own program. Open `simulator/index.html`; there is nothing to install.

Its model uses the control unit's own equations. `node simulator/test.mjs` checks it against the results below and 500 random programs.

## Architecture

- 16-bit words, 8-bit addresses and 256 words of memory
- Registers: AR (address), PC (program counter), DR (data), AC (accumulator), IR (instruction), TR (temporary)
- One shared bus, with a multiplexer choosing which register or memory drives it
- Hardwired control: a sequence counter gives the timing steps T0, T1, T2…, a decoder reads the opcode, and gates combine the two into control signals

An instruction holds its opcode in the top four bits and its address in bits 11 to 4.

| Opcode | Instruction | What it does |
|---|---|---|
| 0 | `XOR` | AC ← AC xor M |
| 1 | `ADD` | AC ← AC + M |
| 2 | `LDA` | AC ← M |
| 3 | `STA` | M ← AC |
| 4 | `BUN` | Jump to the address |
| 5 | `DIV` | AC ← AC ÷ M |
| 6 | `ISZ` | Add 1 to M, and skip the next instruction if it becomes 0 |

Every instruction starts with the same three steps:

```
T0: AR ← PC
T1: IR ← M[AR], PC ← PC + 1
T2: decode the opcode, AR ← address
```

From T3 on, each instruction has its own steps. The control unit turns the opcode and the time step into every signal in the machine:

![The control unit: decoders, shared steps and control signals](docs/control-unit.png)

The ALU works out all its results at once, and a multiplexer picks one:

![The ALU](docs/alu.png)

## Testing

`test-program.hex` runs a loop three times using all seven instructions:

| Address | Value | Start | End |
|---|---|---|---|
| 11 | A | 15 | 101 |
| 12 | B | 5 | 5 |
| 13 | C | 0 | 35 |
| 14 | i | -3 | 0 |

The circuit was also run on 40 random programs, and the memory matched a software model of the CPU every time.

## Run it

1. Open `cpu.circ` in [Logisim 2.7.1](http://www.cburch.com/logisim/).
2. Right-click the memory, choose **Load Image** and pick `test-program.hex`.
3. Press Ctrl+T to step the clock, or Ctrl+K to let it run.

Double-click the control unit or the ALU to look inside.

## Versions

| Path | What it is |
|---|---|
| `cpu.circ` | The corrected version, December 2026. Three instructions were fixed after the course and the circuit was redrawn |
| [`submitted/`](submitted) | The circuit as handed in, May 2026, and what was wrong with it |
| [`milestone-1/`](milestone-1) | The earlier datapath, before the control unit |

## Team

Ahmed Ouda Sweillem · Kareem Amr Elbanhawy · Mahmoud Ouda Sweillem · Mohamed Hany Aley Eldin Ahmed Ouf · Mohamed Mostafa Hassan Mohamed · Yassin Mohamed Hesham El Agamy
