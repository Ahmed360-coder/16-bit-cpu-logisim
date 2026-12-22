# Milestone 1: datapath

The registers, common bus, ALU and memory, driven by hand. The control unit came in Milestone 2.

![Milestone 1 datapath](../docs/milestone-1-datapath.png)

The task was `M[4] = M[0] / -M[1] - (M[3] + 1)`, done with these register transfers:

## Phase 1: `M[2] = M[0] / -M[1]`

1. `AR ← 0`: Select address of M[0]
2. `DR ← M[AR]`: Read M[0] from memory
3. `AC ← DR`: Load M[0] into AC
4. `AR ← 1`: Select address of M[1]
5. `DR ← M[AR]`: Read M[1] from memory
6. `AC ← DR`: Load M[1] into AC
7. `AC ← Comp AC`: Take 1’s complement of M[1]
8. `AC ← AC + 1`: Complete 2’s complement → −M[1]
9. `TR ← AC`: Store −M[1] in TR
10. `AR ← 0`: Select address of M[0] again
11. `DR ← M[AR]`: Read M[0] again
12. `AC ← DR`: Load M[0] into AC
13. `AC ← AC / TR`: Divide M[0] by −M[1]
14. `AR ← 2`: Select destination address
15. `M[AR] ← AC`: Store result in M[2]

## Phase 2: `M[4] = M[2] − (M[3] + 1)`

16. `AR ← 3`: Select address of M[3]
17. `DR ← M[AR]`: Read M[3]
18. `AC ← DR`: Load M[3] into AC
19. `AC ← AC + 1`: Compute M[3] + 1
20. `TR ← AC`: Store (M[3]+1) in TR
21. `AR ← 2`: Select address of M[2]
22. `DR ← M[AR]`: Read M[2]
23. `AC ← DR − TR`: Compute M[2] − (M[3]+1)
24. `AR ← 4`: Select destination address
25. `M[AR] ← AC`: Store result in M[4]
