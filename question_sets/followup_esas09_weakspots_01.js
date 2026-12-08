window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "followup_esas09_weakspots_01",
  "title": "ESAS 09 Weak-Spot Recovery Drill 01 (14 Missed Subtopics)",
  "shortTitle": "Weak-Spot Drill 01 (ESAS 09)",
  "subject": "ESAS 09",
  "weekTag": "Targeted Weak-Spot Recovery",
  "recommendedMinutes": 40,
  "description": "28 fresh Python-verified follow-up items targeting ONLY your 14 missed ESAS 09 subtopics (2 items per weak subtopic: C integer division, pre/post increment, loops, pointers, bitwise masks, 2's complement, signed binary arithmetic, universal gates, Boolean simplification, adders, flip-flops, frequency dividers, SRAM/DRAM memory, and Moore/Mealy FSMs).",
  "codes": {
    "Computer Programming & Logic Circuits": "ESAS 09"
  },
  "questions": [
    {
      "id": "fu01-01",
      "number": 1,
      "subtopic": "Operators & Integer Division",
      "category": "Computation",
      "twistType": "Integer Truncation Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What exact value is stored in `r` after executing the following C statements?\n\n```c\nint p = 23, q = 4;\ndouble r = p / q + (p % q) / 2.0;\n```",
      "choices": [
        "`7.25`",
        "`6.5`",
        "`6.0`",
        "`5.5`"
      ],
      "answerIndex": 1,
      "solution": "Evaluate each term separately using C's operand types:\n\n1. `p / q`: both `p` and `q` are `int`, so `23 / 4` performs **integer division**, chopping off the `.75` to give **`5`**.\n2. `p % q`: remainder of $23 \\div 4$ is **`3`**.\n3. `(p % q) / 2.0`: because `2.0` is a `double`, `3` is promoted to `3.0`, giving `3.0 / 2.0 = 1.5`.\n\nAdding both terms yields `5 + 1.5` = **`6.5`**.",
      "calculatorTip": "Check EVERY `/` operator individually: `int / int` ALWAYS chops the decimal, while `int / 2.0` (with `.0`) keeps the decimal.",
      "trap": "Choice A (`7.25`) mistakenly evaluates `23 / 4` as `5.75` just because `r` is a `double`; Choice C (`6.0`) forgets that `2.0` triggers floating-point division.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-02",
      "number": 2,
      "subtopic": "Operators & Integer Division",
      "category": "Computation",
      "twistType": "Integer Truncation Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "After running the C snippet below, what values are stored in `u` and `v`?\n\n```c\nint a = 9, b = 4;\ndouble u = (double)(a / b);\ndouble v = (double)a / b;\n```",
      "choices": [
        "`u = 2.25`, `v = 2.25`",
        "`u = 2.0`, `v = 2.0`",
        "`u = 2.0`, `v = 2.25`",
        "`u = 2.25`, `v = 2.0`"
      ],
      "answerIndex": 2,
      "solution": "Watch where the parentheses sit:\n\n- In `u = (double)(a / b);`, the parentheses force `a / b` to run **first** as integer division (`9 / 4 = 2`). Casting to `double` afterward turns `2` into **`2.0`**—the lost `.25` never comes back!\n- In `v = (double)a / b;`, the cast applies to `a` **first** (`9.0`), so `9.0 / 4` performs real floating-point division, giving **`2.25`**.",
      "calculatorTip": "Think of `(double)(a / b)` as putting a receipt in a shredder first, then taping it to a fancy clipboard—the decimal is already gone!",
      "trap": "Choice A assumes placing `(double)` anywhere on the line stops integer truncation; it only works if at least one operand is already floating-point **before** the division runs.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-03",
      "number": 3,
      "subtopic": "Increment Operators",
      "category": "Computation",
      "twistType": "Order-of-Update Trace",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What is the exact output printed by the following C code?\n\n```c\nint m = 7;\nint x = ++m;\nint y = m--;\nprintf(\"%d %d %d\", x, y, m);\n```",
      "choices": [
        "`8 8 7`",
        "`8 7 7`",
        "`7 8 7`",
        "`8 7 6`"
      ],
      "answerIndex": 0,
      "solution": "Trace one line at a time:\n\n1. Start: `m = 7`.\n2. `x = ++m;` (**pre-increment**): raise `m` first from `7` to `8`, then hand `8` to `x` $\\implies$ `x = 8`, `m = 8`.\n3. `y = m--;` (**post-decrement**): hand the **current** `m` (`8`) to `y` first, then drop `m` to `7` $\\implies$ `y = 8`, `m = 7`.\n\nTherefore `printf` outputs **`8 8 7`**.",
      "calculatorTip": "Read `++m` as '**change first, then use**' and `m--` as '**use first, then change**'. Always jot `m` in its own column on scratch paper.",
      "trap": "Choice B (`8 7 7`) accidentally treats `m--` as pre-decrement (`--m`), handing the already-lowered `7` to `y`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-04",
      "number": 4,
      "subtopic": "Increment Operators",
      "category": "Computation",
      "twistType": "Order-of-Update Trace",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What exact output does the following C code fragment print?\n\n```c\nint n = 3;\nint p = n++ * 2;\nint q = ++n * 2;\nprintf(\"%d %d\", p, q);\n```",
      "choices": [
        "`6 8`",
        "`8 10`",
        "`6 12`",
        "`6 10`"
      ],
      "answerIndex": 3,
      "solution": "Follow `n` step by step:\n\n1. Start: `n = 3`.\n2. `p = n++ * 2;`: post-increment uses the **old** value `3` inside `3 * 2 = 6` (`p = 6`), then bumps `n` to `4`.\n3. `q = ++n * 2;`: pre-increment bumps `n` from `4` to `5` **first**, then multiplies `5 * 2 = 10` (`q = 10`).\n\nOutput: **`6 10`**.",
      "calculatorTip": "Double-check `n` between lines! Even though `n++` used `3`, `n` is ALREADY `4` by the time the semicolon finishes.",
      "trap": "Choice A (`6 8`) forgets that `n++` still incremented `n` to `4` after computing `p`; Choice B (`8 10`) treats `n++` like `++n`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-05",
      "number": 5,
      "subtopic": "Loops & Control Flow",
      "category": "Concept/Twist",
      "twistType": "Edge-Case Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What values are printed when this C snippet runs?\n\n```c\nint a = 5, b = 5;\nwhile (a < 5) { a += 2; }\ndo { b += 2; } while (b < 5);\nprintf(\"%d %d\", a, b);\n```",
      "choices": [
        "`5 5`",
        "`5 7`",
        "`7 7`",
        "`7 5`"
      ],
      "answerIndex": 1,
      "solution": "Compare the test timing of both loops:\n\n- `while (a < 5)` is **pre-test**: it checks `5 < 5` immediately, sees **false**, and skips the body completely (`0` runs), so **`a = 5`**.\n- `do { b += 2; } while (b < 5);` is **post-test**: it executes `b += 2` **once** before testing (`b` becomes `7`), then checks `7 < 5` (false) and stops, so **`b = 7`**.\n\nPrinted output: **`5 7`**.",
      "calculatorTip": "Memorize minimum runs when the condition starts false: `while` / `for` = **0 runs**; `do-while` = **1 run**.",
      "trap": "Choice A (`5 5`) assumes both loops skip when the condition is initially false; Choice C (`7 7`) forgets `while` checks at the top.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-06",
      "number": 6,
      "subtopic": "Loops & Control Flow",
      "category": "Computation",
      "twistType": "Control-Flow Trace",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What is the final value of `total` after this C `for` loop finishes?\n\n```c\nint total = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;\n    if (i == 9) break;\n    total += i;\n}\n```",
      "choices": [
        "`25`",
        "`36`",
        "`16`",
        "`45`"
      ],
      "answerIndex": 2,
      "solution": "Trace every pass of `i`:\n\n- Even values (`2, 4, 6, 8`) hit `continue`, skipping `total += i` and jumping straight to `i++`.\n- Odd values `1, 3, 5, 7` reach `total += i`: $1 + 3 + 5 + 7 = \\mathbf{16}$.\n- At `i = 9`, `i % 2 == 0` is false, then `if (i == 9) break;` exits the **entire loop** immediately before `total += 9` can run.\n\nFinal result: **`total = 16`**.",
      "calculatorTip": "Read `continue` as '**skip just this round**' and `break` as '**pull the emergency stop—leave the loop right now**'.",
      "trap": "Choice A (`25`) accidentally adds `9` before breaking; Choice B (`36`) ignores `continue` and adds all integers `1` through `8`; Choice D (`45`) ignores `continue` and also includes `9`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-07",
      "number": 7,
      "subtopic": "Functions & Pointers",
      "category": "Concept/Twist",
      "twistType": "Value vs. Reference Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What exact values are printed by `main()` in the C program below?\n\n```c\nvoid scale(int *p, int q) {\n    *p = *p + 4;\n    q = q * 3;\n}\nint main(void) {\n    int v1 = 6, v2 = 5;\n    scale(&v1, v2);\n    printf(\"%d %d\", v1, v2);\n}\n```",
      "choices": [
        "`10 5`",
        "`10 15`",
        "`6 5`",
        "`6 15`"
      ],
      "answerIndex": 0,
      "solution": "Check how each argument is passed:\n\n- `&v1` sends the **memory address** of `v1` into pointer `int *p`. Dereferencing `*p = *p + 4` edits the original `v1` in `main()`, changing it from `6` to **`10`**.\n- `v2` is passed **by value** (photocopy only) into `int q`. Changing `q` to `15` inside `scale()` never touches `v2`, which remains **`5`**.\n\nOutput: **`10 5`**.",
      "calculatorTip": "Quick scan rule: `&` in the call + `*` in the function = edits the **original**; plain variable = edits a **disposable copy**.",
      "trap": "Choice B (`10 15`) assumes every parameter changed inside a function automatically updates the caller's variable.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-08",
      "number": 8,
      "subtopic": "Functions & Pointers",
      "category": "Computation",
      "twistType": "Value vs. Reference Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What exact output does this C pointer code print?\n\n```c\nint a = 8, b = 12;\nint *ptr = &a;\n*ptr += 5;\nptr = &b;\n*ptr -= 3;\nprintf(\"%d %d\", a, b);\n```",
      "choices": [
        "`8 9`",
        "`10 12`",
        "`13 12`",
        "`13 9`"
      ],
      "answerIndex": 3,
      "solution": "Track which variable `ptr` is aimed at on each line:\n\n1. `ptr = &a;` aims `ptr` at `a`.\n2. `*ptr += 5;` follows the arrow to `a` and adds `5`, making **`a = 13`**.\n3. `ptr = &b;` moves the arrow so `ptr` now aims at `b` (`a` keeps its updated `13`).\n4. `*ptr -= 3;` follows the arrow to `b` and subtracts `3`, making **`b = 9`**.\n\nOutput: **`13 9`**.",
      "calculatorTip": "Remember the difference: changing `ptr` (no star) changes **where it points**; changing `*ptr` (with star) changes the **value inside that box**.",
      "trap": "Choice B (`10 12`) applies `-= 3` to `a` instead of noticing `ptr` was retargeted to `&b`; Choice A (`8 9`) forgets `*ptr += 5` already modified `a`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-09",
      "number": 9,
      "subtopic": "Bitwise Operations",
      "category": "Engineering Application",
      "twistType": "Mask-and-Shift Trace",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "An 8-bit PLC status byte stores `status = 0xD6` (binary `11010110`). Firmware isolates the upper 4-bit device code with `unsigned char hi = (status & 0xF0) >> 4;`. What is the decimal value of `hi`?",
      "choices": [
        "`6`",
        "`13`",
        "`208`",
        "`26`"
      ],
      "answerIndex": 1,
      "solution": "Break it into two clean bit steps:\n\n1. **Mask (`& 0xF0`):** `11010110 & 11110000 = 11010000` (`0xD0`), keeping only the upper 4 bits and zeroing the lower 4 bits.\n2. **Right-shift by 4 (`>> 4`):** slides `1101` down four slots into the ones place, giving `00001101`.\n3. Convert `1101` to decimal: $8 + 4 + 0 + 1 = \\mathbf{13}$ (which matches hex digit `D` $= 13$).",
      "calculatorTip": "In hex, each digit is **exactly 4 bits**! Masking with `0xF0` keeps the left hex digit (`D`), and `>> 4` moves it into the right slot (`0x0D = 13`).",
      "trap": "Choice A (`6`) reads the lower nibble (`0x06`) instead of the upper nibble; Choice C (`208`) forgets to shift right by 4 (leaving `0xD0 = 13 × 16 = 208`).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-10",
      "number": 10,
      "subtopic": "Bitwise Operations",
      "category": "Engineering Application",
      "twistType": "Mask-and-Shift Trace",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "An 8-bit relay register holds `reg = 0x25` (binary `00100101`). Embedded firmware runs `reg = (reg | 0x08) ^ 0x01;` to force bit 3 HIGH and toggle bit 0. What is the resulting hexadecimal value of `reg`?",
      "choices": [
        "`0x2D`",
        "`0x2E`",
        "`0x2C`",
        "`0x24`"
      ],
      "answerIndex": 2,
      "solution": "Work bit by bit in binary:\n\n1. **Bitwise OR (`| 0x08` = `00001000`):** forces bit 3 to `1` without disturbing any other bit: `00100101 | 00001000 = 00101101` (`0x2D`).\n2. **Bitwise XOR (`^ 0x01` = `00000001`):** flips bit 0 (`1` becomes `0`, no carry!): `00101101 ^ 00000001 = 00101100`.\n3. Split into nibbles: `0010` = `2`, `1100` = `12` (`C`) $\\implies$ **`0x2C`**.",
      "calculatorTip": "Three golden bit-mask rules: **AND (`&`) with 0 clears**, **OR (`|`) with 1 sets**, **XOR (`^`) with 1 toggles** (never carries!).",
      "trap": "Choice A (`0x2D`) forgets the final `^ 0x01` toggle; Choice B (`0x2E`) mistakenly adds `+ 1` (carrying into bit 1) instead of XORing; Choice D (`0x24`) skips the `| 0x08` bit-set.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-11",
      "number": 11,
      "subtopic": "2's Complement",
      "category": "Computation",
      "twistType": "1's vs. 2's Complement Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What is the **8-bit 2's complement** binary representation of the signed decimal integer $-74_{10}$?",
      "choices": [
        "`10110110`",
        "`10110101`",
        "`11001010`",
        "`01001010`"
      ],
      "answerIndex": 0,
      "solution": "Step 1 — Write $+74$ in 8-bit binary: $64 + 8 + 2 = 74 \\implies$ `01001010`.\n\nStep 2 — Take the **1's complement** (flip every bit): `10110101`.\n\nStep 3 — Add `1` for the **2's complement**: `10110101 + 1` = **`10110110`**.\n\nWeight check: $-128 + 32 + 16 + 4 + 2 = -74$.",
      "calculatorTip": "Zero-carry shortcut: copy from the right up to and including the **first `1`**, then flip every bit to its left: `010010[10]` $\\to$ `10110110`.",
      "trap": "Choice B (`10110101`) is **1's complement** (stopped before adding `+1`); Choice C (`11001010`) only flipped the sign bit (**signed-magnitude**); Choice D (`01001010`) is $+74$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-12",
      "number": 12,
      "subtopic": "2's Complement",
      "category": "Concept/Twist",
      "twistType": "Asymmetric Range Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A compact **6-bit** signed register in a digital sensor stores integers using **2's complement** representation. What is the exact range of decimal integers it can represent?",
      "choices": [
        "$-31$ to $+31$",
        "$-32$ to $+32$",
        "$0$ to $+63$",
        "$-32$ to $+31$"
      ],
      "answerIndex": 3,
      "solution": "For any $n$-bit **2's complement** register, the exact signed range is:\n$$-2^{n-1} \\text{ to } +(2^{n-1} - 1)$$\nSubstituting $n = 6$ gives $-2^5$ to $+(2^5 - 1)$, which is **$-32$ to $+31$**. Why one extra negative number? Because zero uses one positive-sign slot (`000000`), leaving $31$ positive numbers (`1..31`), one zero (`0`), and $32$ negative numbers (`-1..-32`), totaling $31 + 1 + 32 = 64 = 2^6$ patterns.",
      "calculatorTip": "Always check the total count: $\\text{max} - \\text{min} + 1$ MUST equal $2^n$. Here $31 - (-32) + 1 = 64 = 2^6$.",
      "trap": "Choice A ($-31$ to $+31$) is the symmetric 1's complement / sign-magnitude range (wastes one code on `-0`); Choice B ($-32$ to $+32$) requires $65$ patterns, which cannot fit in $6$ bits!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-13",
      "number": 13,
      "subtopic": "Binary Arithmetic & Data Representation",
      "category": "Computation",
      "twistType": "Signed-Representation Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "An 8-bit register contains the bit pattern `11111010`. What signed decimal integer does this exact bit pattern represent under **(1) 2's complement**, **(2) 1's complement**, and **(3) signed-magnitude**?",
      "choices": [
        "$-5$, $-6$, and $-122$",
        "$-6$, $-5$, and $-122$",
        "$-6$, $-122$, and $-5$",
        "$-122$, $-6$, and $-5$"
      ],
      "answerIndex": 1,
      "solution": "Since the MSB is `1`, the number is negative in all three systems—decode each by its own rule:\n\n1. **2's complement:** invert all bits (`00000101` $= 5$) and add $1$ (`00000110` $= 6$) $\\implies$ **$-6$**.\n2. **1's complement:** simply invert all bits (`00000101` $= 5$) $\\implies$ **$-5$**.\n3. **Signed-magnitude:** MSB `1` means minus, and the remaining 7 bits `1111010` $= 64+32+16+8+2 = 122$ $\\implies$ **$-122$**.",
      "calculatorTip": "Fast sanity check for all-ones prefixes like `11111xxx`: in 2's complement `11111111` $= -1$, whereas in 1's complement `11111111` $= -0$—so every negative 2's complement value is always **1 more negative** than its 1's complement reading!",
      "trap": "Choice A swaps 1's complement (`-5`) and 2's complement (`-6`)—remember 2's complement shifts negative codes down by 1 because it has no `-0`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-14",
      "number": 14,
      "subtopic": "Binary Arithmetic & Data Representation",
      "category": "Computation",
      "twistType": "Signed-Representation Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "An 8-bit 2's complement ALU adds $(-35) + (+20)$ by summing their 8-bit 2's complement binary codes. What is the 8-bit binary sum, and does **signed overflow** occur?",
      "choices": [
        "`11110000`, no signed overflow",
        "`11110001`, signed overflow occurs",
        "`11110001`, no signed overflow",
        "`10001111`, no signed overflow"
      ],
      "answerIndex": 2,
      "solution": "Encode both operands in 8-bit 2's complement:\n\n- $+35 = $ `00100011` $\\implies -35 =$ `11011101`.\n- $+20 = $ `00010100`.\n- Add directly in binary: `11011101 + 00010100` = **`11110001`**.\n\nCheck: `11110001` in 2's complement is $-128 + 64 + 32 + 16 + 1 = -15$, which matches $-35 + 20 = -15$ exactly. Furthermore, adding two numbers of **opposite signs** can **never** produce signed overflow.",
      "calculatorTip": "Signed overflow ONLY happens when two **positive** numbers produce a negative sign bit, or two **negative** numbers produce a positive sign bit!",
      "trap": "Choice B sees the leading `1` in `11110001` and falsely cries overflow—that `1` simply means the valid answer (`-15`) is negative! Choice D (`10001111`) writes `-15` in signed-magnitude instead of 2's complement.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-15",
      "number": 15,
      "subtopic": "Universal Gates",
      "category": "Concept/Twist",
      "twistType": "Minimum-Gate Count",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "NOR is a universal gate just like NAND. What is the **minimum number** of 2-input **NOR** gates required to build a single **2-input AND gate**?",
      "choices": [
        "$3$",
        "$2$",
        "$1$",
        "$4$"
      ],
      "answerIndex": 0,
      "solution": "Apply De Morgan's Theorem to rewrite AND using NOR:\n$$A \\cdot B = \\overline{\\overline{A \\cdot B}} = \\overline{\\bar{A} + \\bar{B}}$$\nThis needs **3** 2-input NOR gates: Gate 1 inverts $A$ ($\\overline{A + A} = \\bar{A}$), Gate 2 inverts $B$ ($\\overline{B + B} = \\bar{B}$), and Gate 3 NORs those two outputs to yield $\\overline{\\bar{A} + \\bar{B}} = A \\cdot B$.",
      "calculatorTip": "Remember the exact mirror symmetry:\n- From **NAND**: NOT = 1, AND = 2, **OR = 3**, XOR = 4.\n- From **NOR**: NOT = 1, OR = 2, **AND = 3**, XNOR = 4.",
      "trap": "Choice B ($2$) is the count for building an **OR** gate from NOR gates (just NOR + inverter), not an AND gate!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-16",
      "number": 16,
      "subtopic": "Universal Gates",
      "category": "Concept/Twist",
      "twistType": "Minimum-Gate Count",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "What is the **minimum number** of 2-input **NAND** gates needed to implement a single **2-input XOR gate** ($A \\oplus B$)?",
      "choices": [
        "$2$",
        "$3$",
        "$5$",
        "$4$"
      ],
      "answerIndex": 3,
      "solution": "Sharing the common term $G_1 = \\overline{AB}$ builds XOR with just **4** 2-input NAND gates:\n\n1. $G_1 = \\overline{AB}$\n2. $G_2 = \\overline{A \\cdot G_1}$\n3. $G_3 = \\overline{B \\cdot G_1}$\n4. $Y = \\overline{G_2 \\cdot G_3} = A\\bar{B} + \\bar{A}B = A \\oplus B$\n\n(Building XNOR from 2-input NAND gates adds one final inverter, taking $5$ gates.)",
      "calculatorTip": "Lock in the NAND ladder **1–2–3–4–5**: NOT = **1**, AND = **2**, OR = **3**, **XOR = 4**, XNOR = **5**.",
      "trap": "Choice C ($5$) is either XNOR from NAND or an unoptimized XOR that wastes extra inverters on $\\bar{A}$ and $\\bar{B}$ instead of sharing $\\overline{AB}$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-17",
      "number": 17,
      "subtopic": "Boolean Simplification",
      "category": "Computation",
      "twistType": "De Morgan Simplification",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "Use De Morgan's Theorem to simplify the Boolean expression:\n$$F = \\overline{\\overline{A + \\bar{B}} + \\overline{\\bar{A} + B}}$$",
      "choices": [
        "$A \\oplus B$",
        "$\\overline{A \\oplus B}$",
        "$A + B$",
        "$A \\cdot B$"
      ],
      "answerIndex": 1,
      "solution": "Apply De Morgan's rule (**break the top bar, flip `+` to `·`**):\n$$F = \\overline{\\overline{A + \\bar{B}}} \\cdot \\overline{\\overline{\\bar{A} + B}}$$\nDouble bars cancel immediately:\n$$F = (A + \\bar{B})(\\bar{A} + B) = A\\bar{A} + AB + \\bar{B}\\bar{A} + \\bar{B}B = AB + \\bar{A}\\bar{B} = \\overline{A \\oplus B}$$\nThat is **XNOR** (outputs `1` whenever $A$ and $B$ match).",
      "calculatorTip": "Plug $(A, B) = (0, 0)$ into the original $F$: $\\overline{\\overline{0+1} + \\overline{1+0}} = \\overline{0 + 0} = 1$. That single plug-in immediately kills $A\\oplus B$, $A+B$, and $A\\cdot B$!",
      "trap": "Choice A ($A \\oplus B$) either drops the outer bar or forgets that breaking the top bar turns the middle OR (`+`) into an AND (`·`).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-18",
      "number": 18,
      "subtopic": "Boolean Simplification",
      "category": "Computation",
      "twistType": "Absorption Identity",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "Reduce the Boolean expression $Y = B + \\bar{B}C + B\\bar{C}D + \\bar{B}CD$ to its simplest form.",
      "choices": [
        "$B + C + D$",
        "$B + CD$",
        "$B + C$",
        "$B + \\bar{C}D$"
      ],
      "answerIndex": 2,
      "solution": "Group terms sharing common factors and apply the absorption law $X + XY = X$:\n\n1. $B + B\\bar{C}D = B(1 + \\bar{C}D) = B$\n2. $\\bar{B}C + \\bar{B}CD = \\bar{B}C(1 + D) = \\bar{B}C$\n\nNow combine what remains using the key identity $B + \\bar{B}C = B + C$:\n$$Y = B + \\bar{B}C = B + C$$\nNotice $D$ vanishes completely!",
      "calculatorTip": "Fast 2-point plug-in test: try $(B,C,D) = (0,0,1) \\implies Y = 0$ (kills $B+C+D$ and $B+\\bar{C}D$); try $(B,C,D) = (0,1,0) \\implies Y = 1$ (kills $B+CD$).",
      "trap": "Students often leave $\\bar{B}C$ unreduced or keep $D$ around because it appears twice—always factor $(1 + \\text{anything}) = 1$ first, then apply $X + \\bar{X}Y = X + Y$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-19",
      "number": 19,
      "subtopic": "Adders",
      "category": "Engineering Application",
      "twistType": "Half vs. Full Adder Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A 1-bit **Full Adder** inside a CPU arithmetic unit receives inputs $A = 1$, $B = 0$, and carry-in $C_{\\text{in}} = 1$. What are its Sum ($S$) and Carry-out ($C_{\\text{out}}$)?",
      "choices": [
        "$S = 0,\\; C_{\\text{out}} = 1$",
        "$S = 1,\\; C_{\\text{out}} = 0$",
        "$S = 1,\\; C_{\\text{out}} = 1$",
        "$S = 0,\\; C_{\\text{out}} = 0$"
      ],
      "answerIndex": 0,
      "solution": "Add all three input bits in ordinary decimal:\n$$A + B + C_{\\text{in}} = 1 + 0 + 1 = 2_{10} = (10)_2$$\nReading $(C_{\\text{out}}\\,S)_2 = (10)_2$ gives **$S = 0$** and **$C_{\\text{out}} = 1$**.\n\nFormula check: $S = 1 \\oplus 0 \\oplus 1 = 0$, and $C_{\\text{out}} = (1\\cdot 0) + 1(1 \\oplus 0) = 0 + 1 = 1$.",
      "calculatorTip": "Never memorize the 8-row Full Adder table—just count how many of $(A, B, C_{\\text{in}})$ are `1`: count `0` $\\to 00$, `1` $\\to 01$, **`2` $\\to 10$**, `3` $\\to 11$ (Carry first, Sum second!).",
      "trap": "Choice B ($S = 1, C_{\\text{out}} = 0$) only adds $A + B = 1 + 0$ like a **Half Adder**, completely forgetting to include $C_{\\text{in}} = 1$!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-20",
      "number": 20,
      "subtopic": "Adders",
      "category": "Concept/Twist",
      "twistType": "Half vs. Full Adder Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "Which exact set of subcircuits is required to build **one 1-bit Full Adder** from **Half Adders**?",
      "choices": [
        "1 Half Adder and 1 OR gate",
        "2 Half Adders and 1 AND gate",
        "2 Half Adders and 1 XOR gate",
        "2 Half Adders and 1 OR gate"
      ],
      "answerIndex": 3,
      "solution": "A **Full Adder** must handle three input bits ($A, B, C_{\\text{in}}$):\n\n1. **Half Adder 1** adds $A$ and $B$, outputting partial sum $S_1 = A \\oplus B$ and carry $C_1 = AB$.\n2. **Half Adder 2** adds $S_1$ and $C_{\\text{in}}$, outputting final sum $S = S_1 \\oplus C_{\\text{in}}$ and second carry $C_2 = S_1 C_{\\text{in}}$.\n3. **1 OR gate** combines the two carries ($C_{\\text{out}} = C_1 + C_2$), because a carry out happens if **either** stage generated a carry.\n\nTotal: **2 Half Adders and 1 OR gate**.",
      "calculatorTip": "Picture a 2-step checkout: Half Adder 1 adds $A+B$, Half Adder 2 adds in $C_{\\text{in}}$, and an **OR** gate catches a carry from **either** step.",
      "trap": "Choice B (`1 AND gate`) is wrong because $C_1$ and $C_2$ can NEVER both be `1` at the same time—ANDing them would force $C_{\\text{out}} = 0$ forever!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-21",
      "number": 21,
      "subtopic": "Flip-Flops",
      "category": "Computation",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A rising-edge-triggered **JK flip-flop** initially holds $Q = 1$. Over three consecutive rising clock edges, its inputs are set as follows:\n\n- Edge 1: $J = 0,\\; K = 0$\n- Edge 2: $J = 1,\\; K = 1$\n- Edge 3: $J = 1,\\; K = 0$\n\nWhat is the sequence of output values $Q$ right after Edges 1, 2, and 3?",
      "choices": [
        "$0,\\; 1,\\; 1$",
        "$1,\\; 0,\\; 1$",
        "$1,\\; 1,\\; 0$",
        "$1,\\; 0,\\; 0$"
      ],
      "answerIndex": 1,
      "solution": "Use the 4-word JK rule (`00` = Hold, `01` = Reset to `0`, `10` = Set to `1`, `11` = Toggle) starting from $Q = 1$:\n\n- **Edge 1** ($J=0, K=0$ $\\to$ **Hold**): $Q$ stays **`1`**.\n- **Edge 2** ($J=1, K=1$ $\\to$ **Toggle**): $Q$ flips from `1` to **`0`**.\n- **Edge 3** ($J=1, K=0$ $\\to$ **Set**): $Q$ is forced to **`1`**.\n\nOutput sequence: **`1, 0, 1`**.",
      "calculatorTip": "Think of **$J$ = Jump up to 1 (Set)** and **$K$ = Kill down to 0 (Reset)**; both off (`00`) = **Hold**, both on (`11`) = **Toggle**.",
      "trap": "Choice A (`0, 1, 1`) mistakenly thinks `J = 0, K = 0` resets $Q$ to `0` instead of holding its previous value; Choice D (`1, 0, 0`) swaps Set (`10`) and Reset (`01`).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-22",
      "number": 22,
      "subtopic": "Flip-Flops",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "How do the two classic single-input flip-flops—the **D flip-flop** and the **T flip-flop**—behave at each active clock edge?",
      "choices": [
        "D toggles when $D = 1$ and holds when $D = 0$; T copies $T$ directly to $Q$.",
        "Both D and T enter an invalid/forbidden state whenever their input is `1`.",
        "D copies its input straight to the output ($Q_{\\text{next}} = D$); T toggles when $T = 1$ and holds when $T = 0$ ($Q_{\\text{next}} = T \\oplus Q$).",
        "D always resets to $0$ on a clock edge; T always sets to $1$ on a clock edge."
      ],
      "answerIndex": 2,
      "solution": "Both are built cleanly from a JK flip-flop with zero forbidden states:\n\n- **D (Data / Delay) flip-flop** wires $K = \\bar{J}$ (only `01` Reset or `10` Set can happen), so at every clock edge **$Q_{\\text{next}} = D$**—it stores/delays the input bit.\n- **T (Toggle) flip-flop** wires $J = K = T$ (only `00` Hold or `11` Toggle can happen), so it **holds** when $T = 0$ and **toggles** ($\\bar{Q}$) when $T = 1$, written **$Q_{\\text{next}} = T \\oplus Q$**.",
      "calculatorTip": "Easy names: **D = Data copy** (register/memory storage), **T = Toggle** (counters and frequency dividers).",
      "trap": "Choice A swaps the definitions of D and T; Choice B mistakenly carries over the SR flip-flop's forbidden state to D and T.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-23",
      "number": 23,
      "subtopic": "Frequency Dividers",
      "category": "Engineering Application",
      "twistType": "Scaling Factor Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A 6-bit binary ripple counter cascades **6 toggle flip-flops** driven by a $512\\text{ kHz}$ square-wave clock. What is the output frequency at the **6th (final)** flip-flop?",
      "choices": [
        "$8\\text{ kHz}$",
        "$85.33\\text{ kHz}$",
        "$16\\text{ kHz}$",
        "$4\\text{ kHz}$"
      ],
      "answerIndex": 0,
      "solution": "Each toggle flip-flop cuts its input frequency in **half** ($\\div 2$). Cascading $n = 6$ flip-flops divides by $2^6 = 64$:\n$$f_{\\text{out}} = \\frac{f_{\\text{in}}}{2^n} = \\frac{512\\text{ kHz}}{2^6} = \\frac{512\\text{ kHz}}{64} = 8\\text{ kHz}$$\nStage-by-stage check: $512 \\to 256 \\to 128 \\to 64 \\to 32 \\to 16 \\to \\mathbf{8\\text{ kHz}}$.",
      "calculatorTip": "Type `512 ÷ 2^6 = 8`. Never divide by $n$ linearly—every flip-flop multiplies the divisor by $2$, so $n$ stages divide by $2^n$.",
      "trap": "Choice B ($85.33\\text{ kHz}$) divides linearly by $6$ ($512/6$) instead of $2^6 = 64$; Choice C ($16\\text{ kHz}$) stops at $5$ stages ($2^5 = 32$).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-24",
      "number": 24,
      "subtopic": "Frequency Dividers",
      "category": "Engineering Application",
      "twistType": "Scaling Factor Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A digital clock divider receives a $1024\\text{ kHz}$ input signal and must step it down to exactly $32\\text{ kHz}$ using cascaded toggle flip-flops. What is the **minimum number of flip-flops** required?",
      "choices": [
        "$16$ flip-flops",
        "$32$ flip-flops",
        "$6$ flip-flops",
        "$5$ flip-flops"
      ],
      "answerIndex": 3,
      "solution": "First find the required total frequency division ratio:\n$$M = \\frac{f_{\\text{in}}}{f_{\\text{out}}} = \\frac{1024\\text{ kHz}}{32\\text{ kHz}} = 32$$\nSince $n$ cascaded toggle flip-flops divide by $2^n$, solve $2^n = 32$:\n$$n = \\log_2(32) = 5\\text{ flip-flops}$$\nCheck: $1024 \\to 512 \\to 256 \\to 128 \\to 64 \\to 32\\text{ kHz}$ ($5$ halving steps).",
      "calculatorTip": "Count halving steps on your fingers (`512, 256, 128, 64, 32` $\\to$ **5** fingers) or compute $\\ln(32) / \\ln(2) = 5$.",
      "trap": "Choice B ($32$) confuses the **modulus / division factor** ($32$) with the number of flip-flops ($n = 5$); Choice A ($16$) mistakenly divides $32$ by $2$ instead of taking $\\log_2(32)$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-25",
      "number": 25,
      "subtopic": "Computer Architecture & Memory",
      "category": "Concept/Twist",
      "twistType": "Static vs. Non-Volatile Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "Why is **SRAM** called \"static\" and **DRAM** called \"dynamic,\" and what happens to their stored data when computer power is switched off?",
      "choices": [
        "SRAM is called static because it is non-volatile and keeps data without power; DRAM is volatile and loses data when power is off.",
        "SRAM holds bits in transistor flip-flop latches so it needs no periodic refresh while powered; DRAM stores charge on tiny leaky capacitors that must be continually refreshed. Both are **volatile** and lose data on power loss.",
        "SRAM uses leaky capacitors that need refresh; DRAM uses 6-transistor latches that never need refresh. Both are non-volatile.",
        "DRAM is faster and more expensive per bit than SRAM, so CPUs use DRAM for L1 cache and SRAM for main system RAM."
      ],
      "answerIndex": 1,
      "solution": "**Static** vs. **Dynamic** describes whether the memory needs **refresh pulses while power is ON**, NOT whether it survives power-off:\n\n- **SRAM (Static RAM):** each bit sits in a bistable transistor latch (typically 6 transistors), so it holds steady with **no refresh** while powered—making it ultra-fast for L1/L2 CPU cache.\n- **DRAM (Dynamic RAM):** each bit is a charge on one tiny capacitor + one transistor (1T1C). Because the capacitor leaks away in milliseconds, it must be **dynamically refreshed** hundreds of times per second.\n- **Volatility:** **Both** SRAM and DRAM are **volatile**—pull the plug and both wipe clean!",
      "calculatorTip": "Decode the word **Static** as '**stays put without refresh while plugged in**'—NOT 'permanent without electricity' (that's **non-volatile**: ROM / Flash / SSD).",
      "trap": "Choice A is the #1 board-exam trap in Computer Architecture: equating **Static** with **Non-Volatile**. Choice D flips SRAM (fast/expensive cache) and DRAM (dense/cheaper main RAM).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-26",
      "number": 26,
      "subtopic": "Computer Architecture & Memory",
      "category": "Engineering Application",
      "twistType": "Static vs. Non-Volatile Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "Order these four computer memory tiers from **fastest access (closest to the CPU)** to **slowest**, and identify which tier is **non-volatile**:\n\n1. L1/L2 Cache (SRAM)\n2. CPU Registers\n3. Main Memory (DRAM)\n4. Firmware/Storage (ROM / Flash SSD)",
      "choices": [
        "SRAM Cache $\\to$ Registers $\\to$ DRAM $\\to$ ROM/Flash; both SRAM Cache and ROM/Flash are non-volatile.",
        "Registers $\\to$ DRAM $\\to$ SRAM Cache $\\to$ ROM/Flash; only DRAM is non-volatile.",
        "Registers $\\to$ SRAM Cache $\\to$ DRAM $\\to$ ROM/Flash; **only ROM/Flash** is non-volatile.",
        "Registers $\\to$ SRAM Cache $\\to$ DRAM $\\to$ ROM/Flash; all four tiers are volatile."
      ],
      "answerIndex": 2,
      "solution": "The classic memory pyramid trades speed for capacity as you move away from the CPU core:\n\n1. **CPU Registers** (fastest, inside ALU, volatile)\n2. **L1/L2 Cache (SRAM)** (very fast, volatile)\n3. **Main System Memory (DRAM)** (large working memory, volatile)\n4. **ROM / Flash / SSD** (slowest of the four, **non-volatile**—keeps BIOS/OS/files with power off).",
      "calculatorTip": "Memory pyramid from top (fastest) to bottom (permanent): **R–C–M–S** = **Registers $\\to$ Cache (SRAM) $\\to$ Main (DRAM) $\\to$ Storage (ROM/Flash)**; only the bottom tier survives power loss.",
      "trap": "Choice A makes two classic mistakes at once: putting Cache faster than CPU Registers and labeling SRAM as non-volatile.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-27",
      "number": 27,
      "subtopic": "Sequential Logic & State Machines",
      "category": "Engineering Application",
      "twistType": "Moore-vs-Mealy Swap Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "A substation interlock is built as a clocked **Mealy** finite state machine. Halfway **between** two rising clock edges, a noisy sensor input briefly spikes from `0` to `1` and back to `0`. How does the **Mealy** output behave compared to a **Moore** machine?",
      "choices": [
        "The Mealy output can glitch immediately between clock edges because it depends on **both current state and current input**, whereas a Moore output depends **only on current state** and stays steady until a clock edge updates the state.",
        "The Moore output glitches immediately between clock edges because it depends on current input, whereas the Mealy output waits for the clock edge.",
        "Neither machine responds to inputs at any time because finite state machines are purely combinational.",
        "Both machines always glitch identically because flip-flops pass input noise straight to outputs between clock edges."
      ],
      "answerIndex": 0,
      "solution": "Compare the output equations of both finite state machines:\n\n- **Moore machine:** $\\text{Output} = f(\\text{Current State})$ **ONLY**. Since state flip-flops only update on clock edges, an input glitch between clock edges cannot alter the Moore output.\n- **Mealy machine:** $\\text{Output} = f(\\text{Current State},\\; \\text{Current Input})$. Because the current input feeds directly into the output combinational logic, an input spike can cause an **immediate output change (or glitch)** even before the next clock edge arrives.",
      "calculatorTip": "Remember **MOOre** = **O**utput depends **O**nly on state (slower by up to 1 clock, but clean and glitch-free). **Mealy** = **M**ix of state + input (fast reaction, but sensitive to input glitches).",
      "trap": "Choice B swaps Moore and Mealy—always check the double-O clue (**Moore = Only state**) before choosing!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    },
    {
      "id": "fu01-28",
      "number": 28,
      "subtopic": "Sequential Logic & State Machines",
      "category": "Concept/Twist",
      "twistType": "Moore-vs-Mealy Swap Trap",
      "sourceTag": "Weak-Spot Follow-Up",
      "prompt": "While reviewing a digital controller's state diagram, you see only state names (`S0`, `S1`, `S2`) inside the circles, while every transition arrow carries an `input / output` label (such as `1 / 0` or `0 / 1`). Which type of finite state machine is drawn?",
      "choices": [
        "A **Moore** machine, because outputs are always drawn along the transition arrows.",
        "A **Moore** machine, because it has three state circles and therefore no input dependency.",
        "A purely combinational logic circuit, because arrows represent instantaneous wire connections with no memory.",
        "A **Mealy** machine, because the output is tied to each transition arrow (depending on both the current state and the incoming input)."
      ],
      "answerIndex": 3,
      "solution": "You can identify Moore vs. Mealy state diagrams in 2 seconds just by looking at **where the output is written**:\n\n- **Moore diagram:** outputs sit **inside each state circle** (written `State / Output`, e.g., `S1 / 1`), because the output depends **only** on which state you are in.\n- **Mealy diagram:** outputs sit **on the transition arrows** (written `Input / Output`, e.g., `1 / 0`), because the output depends on **both** the state you are leaving **and** the input causing the transition.",
      "calculatorTip": "Visual hook: the circle `O` in **MOOre** holds the **O**utput (`S1 / 1`). If the output rides on the **arrow** (`in / out`), it's **Mealy**!",
      "trap": "Choice A flips the diagram convention—never assume arrows hold Moore outputs; Moore outputs stay strictly inside the state bubble.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Weak-Spot Recovery Drill 01"
      ]
    }
  ]
});
