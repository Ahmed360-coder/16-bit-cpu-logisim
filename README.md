# 16-bit CPU in Logisim

A small accumulator-based processor built from gates, registers and a common bus. Team project for *Computer Organization* (Spring 2026) at the German University in Cairo.

![The full CPU: memory, registers, bus and control unit](docs/cpu.png)

## Architecture

- 16-bit words, 8-bit addresses and 256 words of memory
- Registers: AR (address), PC (program counter), DR (data), AC (accumulator), IR (instruction), TR (temporary)
- One shared bus, with a multiplexer choosing which register or memory drives it
- Hardwired control: a sequence counter gives the timing steps T0, T1, T2…, a decoder reads the opcode, and gates combine the two into control signals

An instruction holds its opcode in the top four bits and its address in bits 11 to 4.

| Opcode | Instruction | What it is designed to do |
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

![The ALU](docs/alu.png)

## Status

This is the circuit as submitted. Run on `test-program.hex`, the fetch cycle, `XOR`, `ADD`, `STA` and `BUN` work. Three instructions don't finish correctly yet:

- `LDA` loads 0, because the ALU isn't told to pass DR through
- `DIV` ends one step early, before the division
- `ISZ` clears DR where it should add 1

## Run it

1. Open `cpu.circ` in [Logisim 2.7.1](http://www.cburch.com/logisim/).
2. With the poke tool, set the `Read` input to 1, and the unlabelled input under the flip-flop at the lower left to 1.
3. Right-click the RAM, choose **Load Image** and pick `test-program.hex`.
4. Press Ctrl+T to step the clock, or Ctrl+K to let it run.

[`milestone-1/`](milestone-1) has the earlier datapath, before the control unit.

## Team

Ahmed Ouda Sweillem · Kareem Amr Elbanhawy · Mahmoud Ouda Sweillem · Mohamed Hany Aley Eldin Ahmed Ouf · Mohamed Mostafa Hassan Mohamed · Yassin Mohamed Hesham El Agamy
