# As submitted, May 2026

`milestone-2.circ` is the circuit our team handed in. It was built on top of `Milestone1Solution.circ`.

![The submitted circuit](../docs/submitted-cpu.png)

On the test program the fetch cycle, `XOR`, `ADD`, `STA` and `BUN` work. Three instructions don't:

| Instruction | What goes wrong | In the corrected version |
|---|---|---|
| `LDA` | Loads 0, because the ALU isn't told to pass DR through | The ALU select includes `LDA` |
| `DIV` | Ends one step early, before dividing. The divider's inputs are also swapped | Ends after T4, and divides AC by DR |
| `ISZ` | Clears DR where it should add 1 | DR counts up at T4 |

To run it, set the `Read` input and the unlabelled input under the flip-flop to 1.
