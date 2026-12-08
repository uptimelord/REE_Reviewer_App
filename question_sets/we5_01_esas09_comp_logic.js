window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we5_01_esas09_comp_logic",
  "title": "ESAS 09: Computer Programming & Logic Circuits",
  "shortTitle": "ESAS 09: Comp Prog & Logic",
  "subject": "ESAS 09",
  "weekTag": "Weekly Exam 5 (Dec 12)",
  "recommendedMinutes": 40,
  "description": "25 Python-verified REE board-exam items closing the ESAS 09 Notes gap: C/pseudocode traces, loops, switch fall-through, pointers, bitwise masks, number systems, 2's complement, Gray/BCD, De Morgan, K-maps, adders, MUX, flip-flops, and counters.",
  "questions": [
    {
      "id": "esas09-01",
      "number": 1,
      "subtopic": "Errors & Translators",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A C program for computing feeder voltage drop compiles with zero warnings and runs cleanly to completion, but it outputs $248\\text{ V}$ instead of $212\\text{ V}$ because the programmer accidentally wrote `+` instead of `-` in the formula. What type of error is this?",
      "choices": [
        "Syntax error",
        "Runtime error",
        "Logic error",
        "Linker error"
      ],
      "answerIndex": 2,
      "solution": "Because the code obeys all C grammar rules, the compiler accepts it (no **syntax error**) and links all symbols cleanly (no **linker error**). Because it finishes without crashing (e.g., no divide-by-zero or illegal memory access), there is no **runtime error**. Producing the wrong answer due to a flawed formula or wrong operator is a **logic error**.",
      "calculatorTip": "Conceptual check—no calculator needed. Syntax = caught before running; Runtime = crashes while running; Logic = runs cleanly, wrong result.",
      "trap": "Students often call any bad output a 'runtime error' just because they noticed the wrong number at runtime.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Computer Fundamentals",
        "Errors & Translators"
      ]
    },
    {
      "id": "esas09-02",
      "number": 2,
      "subtopic": "Flowcharts",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "In standard ANSI program flowcharts, which symbol MUST be used to represent a conditional test such as `if (current > 100)` or a `while` loop condition?",
      "choices": [
        "Parallelogram",
        "Diamond",
        "Rectangle",
        "Oval (Terminator)"
      ],
      "answerIndex": 1,
      "solution": "Standard flowchart symbols: **Diamond** = Decision / branching test (yes/no or true/false); **Parallelogram** = Input/Output (`scanf`, `printf`); **Rectangle** = Process / assignment calculation; **Oval** = Start/Stop terminator.",
      "calculatorTip": "Mnemonic: a **Diamond** has corners pointing in different directions—just like a True/False branch.",
      "trap": "Parallelograms are frequently confused with Diamonds; remember Parallelogram = I/O (Read/Print), Diamond = Decision.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Flowcharts"
      ]
    },
    {
      "id": "esas09-03",
      "number": 3,
      "subtopic": "Operators & Integer Division",
      "category": "Computation",
      "twistType": "Integer Truncation Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What value is stored in `x` after executing the following C code?\n\n```c\nint a = 17, b = 5;\ndouble x = a / b + a % b;\n```",
      "choices": [
        "`5.0`",
        "`5.4`",
        "`3.0`",
        "`6.0`"
      ],
      "answerIndex": 0,
      "solution": "Both `a` and `b` are declared as `int`, so `a / b` performs **integer division**, truncating $17 / 5 = 3.4$ down to `3` BEFORE converting the final sum to `double`. Meanwhile, the modulo operator `%` gives the remainder: `17 % 5 = 2`. Therefore `a / b + a % b` evaluates to `3 + 2 = 5`, which is stored in `double x` as **`5.0`**.",
      "calculatorTip": "In C/C++, `int / int` ALWAYS drops the decimal part (truncates toward zero). You only get `3.4` if at least one operand is a `double`/`float`, like `17.0 / 5`.",
      "trap": "Choice B (`5.4`) falls for assuming `double x` on the left-hand side forces floating-point division on the right-hand side—it does NOT!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Operators & Integer Division"
      ]
    },
    {
      "id": "esas09-04",
      "number": 4,
      "subtopic": "Increment Operators",
      "category": "Computation",
      "twistType": "Order-of-Update Trace",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the exact output of the following C code fragment?\n\n```c\nint i = 4;\nint a = i++;\nint b = ++i;\nprintf(\"%d %d\", a, b);\n```",
      "choices": [
        "`4 5`",
        "`5 6`",
        "`5 5`",
        "`4 6`"
      ],
      "answerIndex": 3,
      "solution": "Trace line by line:\n\n1. `i` starts at `4`.\n2. `a = i++;` is **post-increment**: use the current value of `i` (`4`) to assign `a = 4`, then increment `i` to `5`.\n3. `b = ++i;` is **pre-increment**: increment `i` first from `5` to `6`, then assign `b = 6`.\n\nSo `printf` outputs **`4 6`**.",
      "calculatorTip": "Write a 3-column trace table (`i`, `a`, `b`) on scratch paper—takes 5 seconds and prevents mental skips.",
      "trap": "Choice A (`4 5`) forgets that `i++` still incremented `i` to `5` after assigning `a`; Choice B (`5 6`) treats `i++` as pre-increment.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Increment Operators"
      ]
    },
    {
      "id": "esas09-05",
      "number": 5,
      "subtopic": "Loops & Control Flow",
      "category": "Concept/Twist",
      "twistType": "Edge-Case Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the final value of `k` after this C loop finishes?\n\n```c\nint k = 10;\ndo {\n    k += 3;\n} while (k < 10);\n```",
      "choices": [
        "`10` (the loop body never executes)",
        "`13` (the loop body executes once)",
        "`16` (the loop body executes twice)",
        "Infinite loop"
      ],
      "answerIndex": 1,
      "solution": "A `do-while` loop is a **post-test** loop: it always runs the body **at least once** before checking the condition at the bottom. Starting at `k = 10`, the body runs and sets `k = 13`. Then the condition `13 < 10` is evaluated, found false, and the loop exits with **`k = 13`**.",
      "calculatorTip": "Rule of thumb: `for` and `while` = pre-test (minimum **0** runs); `do-while` = post-test (minimum **1** run).",
      "trap": "Choice A (`10`) confuses `do-while` with a standard `while (k < 10)` loop, which checks the condition first and skips the body completely.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Loops & Control Flow"
      ]
    },
    {
      "id": "esas09-06",
      "number": 6,
      "subtopic": "Loops & Control Flow",
      "category": "Computation",
      "twistType": "Control-Flow Trace",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the final value of `sum` after the following C `for` loop executes?\n\n```c\nint sum = 0;\nfor (int i = 1; i <= 8; i++) {\n    if (i % 3 == 0) continue;\n    if (i == 7) break;\n    sum += i;\n}\n```",
      "choices": [
        "`19`",
        "`21`",
        "`12`",
        "`27`"
      ],
      "answerIndex": 2,
      "solution": "Trace `i` from `1` to `8`:\n\n- `i = 1`: added $\\to$ `sum = 1`\n- `i = 2`: added $\\to$ `sum = 3`\n- `i = 3`: `3 % 3 == 0` $\\to$ `continue` skips `sum += i`\n- `i = 4`: added $\\to$ `sum = 7`\n- `i = 5`: added $\\to$ `sum = 12`\n- `i = 6`: `6 % 3 == 0` $\\to$ `continue` skips\n- `i = 7`: `i == 7` $\\to$ `break` exits the loop immediately (so `7` and `8` are never added).\n\nFinal value: **`sum = 12`**.",
      "calculatorTip": "`continue` skips ONLY the rest of the current iteration; `break` terminates the entire enclosing loop right away.",
      "trap": "Choice A (`19`) accidentally adds `7` before breaking; Choice B (`21`) ignores `continue`; Choice D (`27`) ignores `break`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Loops & Control Flow"
      ]
    },
    {
      "id": "esas09-07",
      "number": 7,
      "subtopic": "Switch-Case",
      "category": "Computation",
      "twistType": "Fall-Through Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the final value of `x` after executing the following C `switch` statement?\n\n```c\nint x = 1, code = 2;\nswitch (code) {\n    case 1: x += 2; break;\n    case 2: x += 5;\n    case 3: x += 4; break;\n    default: x += 10;\n}\n```",
      "choices": [
        "`5`",
        "`6`",
        "`20`",
        "`10`"
      ],
      "answerIndex": 3,
      "solution": "Execution jumps to `case 2:` and runs `x += 5` (`x` becomes `6`). Because `case 2` has **no `break;`**, control **falls through** directly into `case 3:` and executes `x += 4` (`x` becomes `10`). The `break;` at the end of `case 3:` then exits the `switch`, skipping `default:`. Final result: **`x = 10`**.",
      "calculatorTip": "Always scan every `case` block for a `break;` before picking an answer on `switch` questions.",
      "trap": "Choice B (`6`) assumes `case 2` stops automatically; Choice C (`20`) falls all the way into `default`, missing the `break;` on `case 3`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Switch-Case"
      ]
    },
    {
      "id": "esas09-08",
      "number": 8,
      "subtopic": "Functions & Pointers",
      "category": "Concept/Twist",
      "twistType": "Value vs. Reference Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Consider the C program below. What values are printed by `main()`?\n\n```c\nvoid adjust(int x, int *y) {\n    x += 10;\n    *y *= 2;\n}\nint main(void) {\n    int a = 5, b = 7;\n    adjust(a, &b);\n    printf(\"%d %d\", a, b);\n}\n```",
      "choices": [
        "`5 14`",
        "`15 14`",
        "`5 7`",
        "`15 7`"
      ],
      "answerIndex": 0,
      "solution": "`a` is passed **by value**, so `adjust()` receives only a local copy in `x`; adding `10` to `x` leaves `a = 5` unchanged in `main()`. Meanwhile, `&b` passes the memory address of `b` (pass **by pointer/reference**), so `*y *= 2` directly doubles `b` from `7` to `14`. Output: **`5 14`**.",
      "calculatorTip": "Spot the `&` in the call and `*` in the parameter: plain variable = copy (safe), pointer/reference = modifies the caller's original variable.",
      "trap": "Choice B (`15 14`) assumes changing parameter `x` inside a function automatically updates caller variable `a`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Functions & Pointers"
      ]
    },
    {
      "id": "esas09-09",
      "number": 9,
      "subtopic": "Bitwise Operations",
      "category": "Engineering Application",
      "twistType": "Mask-and-Shift Trace",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An 8-bit microcontroller status register holds `reg = 0xB4` (binary `10110100`). Firmware executes `unsigned char out = (reg & 0x0F) << 1;` to isolate the lower 4-bit fault nibble and scale it by $2$. What is the decimal value of `out`?",
      "choices": [
        "`4`",
        "`2`",
        "`8`",
        "`11`"
      ],
      "answerIndex": 2,
      "solution": "Step 1 — Bitwise AND with `0x0F` (`00001111`): clears the upper 4 bits and keeps the lower 4 bits of `10110100`, giving `00000100` (decimal $4$). Step 2 — Left-shift by 1 (`<< 1`): shifts all bits one place left (multiplying by $2^1 = 2$), giving `00001000` = **`8`** (or `0x08`).",
      "calculatorTip": "Remember: `<< k` multiplies an unsigned value by $2^k$, and `>> k` divides (truncating) by $2^k$. On Casio `MODE BASE-N`, you can verify hex/binary directly.",
      "trap": "Choice A (`4`) forgets the `<< 1` shift; Choice B (`2`) shifts right instead of left; Choice D (`11`) extracts the upper nibble `0xB` instead of the lower nibble `0x4`.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Programming",
        "Bitwise Operations"
      ]
    },
    {
      "id": "esas09-10",
      "number": 10,
      "subtopic": "Memory & Boot Firmware",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "When power is suddenly cut from a desktop computer, which pair accurately describes what happens to data in **RAM** versus the startup **BIOS/UEFI firmware** stored in ROM/Flash?",
      "choices": [
        "Both RAM and ROM/Flash lose their contents immediately because both are volatile.",
        "RAM loses its contents (volatile), while ROM/Flash retains the BIOS/UEFI firmware (non-volatile).",
        "RAM retains its contents until overwritten, while ROM/Flash clears itself during POST.",
        "Neither loses data as long as the CPU cache is enabled."
      ],
      "answerIndex": 1,
      "solution": "**RAM** (DRAM/SRAM) is **volatile** memory—it requires continuous electrical power to hold running programs and variables, so its contents vanish on power loss. **ROM / Flash** is **non-volatile**, which is why permanent boot firmware (BIOS/UEFI and POST routines) is stored there.",
      "calculatorTip": "Conceptual check from ESAS 09 fundamentals: RAM = volatile working desk; ROM/Flash = non-volatile permanent handbook.",
      "trap": "Don't confuse CPU cache (fast **volatile** SRAM) with non-volatile storage like ROM, Flash, or SSDs.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Computer Fundamentals",
        "Memory & Boot Firmware"
      ]
    },
    {
      "id": "esas09-11",
      "number": 11,
      "subtopic": "Base Conversion",
      "category": "Computation",
      "twistType": "Fractional Radix Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Convert the hexadecimal number $(3\\text{B}.4)_{16}$ to its exact base-$10$ (decimal) equivalent.",
      "choices": [
        "$59.40$",
        "$60.25$",
        "$58.25$",
        "$59.25$"
      ],
      "answerIndex": 3,
      "solution": "Recall hex digits $\\text{A}=10$, $\\text{B}=11$, $\\text{C}=12$. Expand each place value in powers of $16$: $$(3\\text{B}.4)_{16} = 3(16^1) + 11(16^0) + 4(16^{-1}) = 48 + 11 + \\frac{4}{16} = 59 + 0.25 = 59.25$$",
      "calculatorTip": "Wait before using `BASE-N` mode—scientific calculators only handle **integers** in `BASE-N`! Always convert fractional hex digits manually as $d_{-1}/16 + d_{-2}/256$.",
      "trap": "Choice A ($59.40$) treats `.4` as $4/10$ instead of $4/16$; Choice B ($60.25$) miscounts $\\text{B} = 12$; Choice C ($58.25$) miscounts $\\text{B} = 10$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Number Systems & Codes",
        "Base Conversion"
      ]
    },
    {
      "id": "esas09-12",
      "number": 12,
      "subtopic": "2's Complement",
      "category": "Computation",
      "twistType": "1's vs. 2's Complement Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the **8-bit 2's complement** binary representation of the signed decimal integer $-45_{10}$?",
      "choices": [
        "`11010011`",
        "`11010010`",
        "`10101101`",
        "`00101101`"
      ],
      "answerIndex": 0,
      "solution": "Step 1: Write $+45$ in 8-bit binary: $32 + 8 + 4 + 1 \\implies$ `00101101`. Step 2: Take the **1's complement** (invert every bit): `11010010`. Step 3: Add `1` to get the **2's complement**: `11010010 + 1 = 11010011`. Quick check: $-128 + 64 + 16 + 2 + 1 = -45$.",
      "calculatorTip": "Shortcut: keep all bits from the right up to and including the first `1`, then flip every bit to its left! `0010110[1]` $\\to$ `11010011`.",
      "trap": "Choice B (`11010010`) stops at 1's complement (forgot `+1`); Choice C (`10101101`) is sign-magnitude; Choice D (`00101101`) is $+45$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Number Systems & Codes",
        "2's Complement"
      ]
    },
    {
      "id": "esas09-13",
      "number": 13,
      "subtopic": "2's Complement",
      "category": "Concept/Twist",
      "twistType": "Asymmetric Range Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "What is the exact range of signed decimal integers that can be represented in an **8-bit 2's complement** register?",
      "choices": [
        "$0$ to $+255$",
        "$-127$ to $+127$",
        "$-128$ to $+127$",
        "$-128$ to $+128$"
      ],
      "answerIndex": 2,
      "solution": "An $n$-bit 2's complement system has a unique representation for zero (`00000000`), leaving one extra pattern on the negative side (`10000000` $= -2^{n-1}$). The exact range is $-2^{n-1}$ to $+2^{n-1} - 1$. For $n = 8$: $-2^7$ to $+2^7 - 1$, which is **$-128$ to $+127$** ($256$ distinct values total).",
      "calculatorTip": "Always check the total count: $\\text{max} - \\text{min} + 1$ MUST equal $2^8 = 256$. Here $127 - (-128) + 1 = 256$.",
      "trap": "Choice B ($-127$ to $+127$) is the 1's complement / sign-magnitude range (which wastes a code on `-0`); Choice D ($-128$ to $+128$) has $257$ values—impossible in 8 bits!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Number Systems & Codes",
        "2's Complement"
      ]
    },
    {
      "id": "esas09-14",
      "number": 14,
      "subtopic": "Gray Code",
      "category": "Computation",
      "twistType": "Direction-of-Conversion Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Convert the 4-bit standard binary number $(1101)_2$ into its equivalent **4-bit Gray code**.",
      "choices": [
        "`1011`",
        "`1001`",
        "`0010`",
        "`1110`"
      ],
      "answerIndex": 0,
      "solution": "To convert Binary $B_3 B_2 B_1 B_0 = 1101$ to Gray $G_3 G_2 G_1 G_0$: keep the MSB ($G_3 = B_3 = 1$), then XOR each adjacent pair of **binary** bits: $G_2 = B_3 \\oplus B_2 = 1 \\oplus 1 = 0$, $G_1 = B_2 \\oplus B_1 = 1 \\oplus 0 = 1$, $G_0 = B_1 \\oplus B_0 = 0 \\oplus 1 = 1$. Result: **`1011`**.",
      "calculatorTip": "Fast rule for Binary $\\to$ Gray: write the binary number, shift it right 1 place (dropping the rightmost bit), and XOR them: `1101 XOR 0110 = 1011`.",
      "trap": "Choice B (`1001`) accidentally performs Gray-to-Binary instead of Binary-to-Gray; Choice C (`0010`) just inverts all bits.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Number Systems & Codes",
        "Gray Code"
      ]
    },
    {
      "id": "esas09-15",
      "number": 15,
      "subtopic": "BCD",
      "category": "Concept/Twist",
      "twistType": "Comparison Twist",
      "sourceTag": "In Notes/Handouts",
      "prompt": "How many bits are required to encode the decimal number $259$ in **8421 BCD** versus **pure unsigned binary**?",
      "choices": [
        "$9$ bits in BCD and $12$ bits in pure binary",
        "$8$ bits in BCD and $8$ bits in pure binary",
        "$12$ bits in BCD and $8$ bits in pure binary",
        "$12$ bits in BCD and $9$ bits in pure binary"
      ],
      "answerIndex": 3,
      "solution": "**8421 BCD** encodes each decimal digit separately into 4 bits: `2` $\\to$ `0010`, `5` $\\to$ `0101`, `9` $\\to$ `1001`, requiring $3 \\times 4 = \\mathbf{12\\text{ bits}}$. In **pure unsigned binary**, 8 bits only reach $2^8 - 1 = 255$, so $259 = 256 + 2 + 1 = (100000011)_2$ requires $\\mathbf{9\\text{ bits}}$.",
      "calculatorTip": "8 bits max out at $255$! Any integer from $256$ to $511$ needs $9$ pure binary bits.",
      "trap": "Choice C ($12$ and $8$) misses that $259 > 255$; Choice A swaps BCD and pure binary (BCD ALWAYS uses at least as many bits as pure binary).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Number Systems & Codes",
        "BCD"
      ]
    },
    {
      "id": "esas09-16",
      "number": 16,
      "subtopic": "Universal Gates",
      "category": "Concept/Twist",
      "twistType": "Minimum-Gate Count",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Because NAND is a universal gate, any logic function can be built using only 2-input NAND gates. What is the **minimum number** of 2-input NAND gates required to build a single **2-input OR gate**?",
      "choices": [
        "$2$",
        "$3$",
        "$4$",
        "$1$"
      ],
      "answerIndex": 1,
      "solution": "By De Morgan's Theorem: $$A + B = \\overline{\\overline{A + B}} = \\overline{\\bar{A} \\cdot \\bar{B}}$$ This takes **3** 2-input NAND gates: Gate 1 inverts $A$ ($\\overline{A \\cdot A} = \\bar{A}$), Gate 2 inverts $B$ ($\\overline{B \\cdot B} = \\bar{B}$), and Gate 3 NANDs those two outputs to produce $\\overline{\\bar{A}\\cdot\\bar{B}} = A + B$.",
      "calculatorTip": "Memorize NAND gate counts: NOT = 1, AND = 2, **OR = 3**, XOR = 4. (For NOR gates, AND and OR swap: NOT = 1, OR = 2, AND = 3.)",
      "trap": "Choice A ($2$) is the count for building an AND gate (not OR!) from NAND gates; Choice C ($4$) is the count for an XOR gate.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Universal Gates"
      ]
    },
    {
      "id": "esas09-17",
      "number": 17,
      "subtopic": "Boolean Simplification",
      "category": "Computation",
      "twistType": "De Morgan Simplification",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Use De Morgan's Theorem to simplify the Boolean expression: $$F = \\overline{(\\bar{A} + B)\\cdot(A + \\bar{B})}$$",
      "choices": [
        "$A + B$",
        "$A \\cdot B$",
        "$A \\oplus B$",
        "$\\overline{A \\oplus B}$"
      ],
      "answerIndex": 2,
      "solution": "Apply De Morgan's Theorem (break the outer bar, change AND to OR): $$F = \\overline{\\bar{A} + B} + \\overline{A + \\bar{B}}$$ Apply De Morgan's again to each term: $$F = (A\\bar{B}) + (\\bar{A}B) = A \\oplus B$$ Quick truth-table check: when $A=1, B=0$, $(\\bar{A}+B)(A+\\bar{B}) = (0)(1) = 0$, so $F = \\bar{0} = 1$.",
      "calculatorTip": "Fastest exam check: test 2 input pairs like $(A,B) = (0,0)$ and $(1,0)$. Here $F(0,0) = 0$ and $F(1,0) = 1$, immediately ruling out $A\\cdot B$ and XNOR!",
      "trap": "Choice D (XNOR) forgets the outer complement bar; remember $(\\bar{A}+B)(A+\\bar{B})$ is the POS form of XNOR, so its complement is XOR.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Boolean Simplification"
      ]
    },
    {
      "id": "esas09-18",
      "number": 18,
      "subtopic": "Boolean Simplification",
      "category": "Computation",
      "twistType": "Absorption Identity",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Simplify the Boolean expression $Y = A + \\bar{A}B + A\\bar{B}C$ to its minimal form.",
      "choices": [
        "$A + B + C$",
        "$A + BC$",
        "$A + \\bar{B}C$",
        "$A + B$"
      ],
      "answerIndex": 3,
      "solution": "Group the first and third terms by factoring $A$: $$Y = A(1 + \\bar{B}C) + \\bar{A}B = A(1) + \\bar{A}B = A + \\bar{A}B$$ Now apply the key absorption identity $A + \\bar{A}B = A + B$: $$Y = A + B$$ Notice $C$ cancels completely!",
      "calculatorTip": "Test $(A,B,C) = (0,0,1)$: $Y = 0 + 0 + 0 = 0$, which eliminates $A+B+C$ and $A+\\bar{B}C$. Test $(0,1,0)$: $Y = 1$, eliminating $A+BC$.",
      "trap": "Students who forget the identity $A + \\bar{A}B = A + B$ get stuck thinking $\\bar{A}B$ cannot be reduced.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Boolean Simplification"
      ]
    },
    {
      "id": "esas09-19",
      "number": 19,
      "subtopic": "Karnaugh Maps",
      "category": "Computation",
      "twistType": "Overlapping K-Map Groups",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Using a 3-variable Karnaugh Map (with $A$ as MSB and $C$ as LSB), find the minimal Sum-of-Products (SOP) expression for: $$F(A, B, C) = \\sum m(1, 3, 5, 6, 7)$$",
      "choices": [
        "$C + AB$",
        "$C + A$",
        "$B + C$",
        "$AC + AB$"
      ],
      "answerIndex": 0,
      "solution": "Write the 5 minterms in binary $(A,B,C)$: $m_1=001$, $m_3=011$, $m_5=101$, $m_6=110$, $m_7=111$. Notice every odd minterm $\\{1, 3, 5, 7\\}$ has $C = 1$, forming a 4-cell **quad** $= C$. The remaining cell $m_6$ (`110`) pairs with $m_7$ (`111`) (reusing $m_7$ is allowed and optimal!), eliminating $C$ to give the **pair** $= AB$. Minimal SOP: **$F = C + AB$**.",
      "calculatorTip": "Verify with edge minterms: $m_4 = (1,0,0)$ is NOT in the list, so $F(1,0,0)$ must be $0$ (eliminates $C+A$); $m_2=(0,1,0)$ is NOT in the list (eliminates $B+C$); $m_1=(0,0,1)$ IS in the list (eliminates $AC+AB$).",
      "trap": "Refusing to reuse $m_7$ leaves $m_6$ ungrouped as $AB\\bar{C}$, giving a non-minimal answer $C + AB\\bar{C}$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Karnaugh Maps"
      ]
    },
    {
      "id": "esas09-20",
      "number": 20,
      "subtopic": "Adders",
      "category": "Engineering Application",
      "twistType": "Half vs. Full Adder Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Inside a digital processor's ALU, a single-bit **Full Adder** receives inputs $A = 1$, $B = 1$, and carry-in $C_{\\text{in}} = 1$. What are its Sum ($S$) and Carry-out ($C_{\\text{out}}$) outputs?",
      "choices": [
        "$S = 0,\\; C_{\\text{out}} = 1$",
        "$S = 1,\\; C_{\\text{out}} = 1$",
        "$S = 1,\\; C_{\\text{out}} = 0$",
        "$S = 0,\\; C_{\\text{out}} = 0$"
      ],
      "answerIndex": 1,
      "solution": "A Full Adder adds three 1-bit numbers: $1 + 1 + 1 = 3_{10} = (11)_2$, so **$S = 1$** and **$C_{\\text{out}} = 1$**. By Boolean formulas: $S = A \\oplus B \\oplus C_{\\text{in}} = 1 \\oplus 1 \\oplus 1 = 1$, and $C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B) = 1 + 0 = 1$.",
      "calculatorTip": "Just add the three input bits in ordinary decimal ($0, 1, 2,$ or $3$) and write the 2-bit binary result as $(C_{\\text{out}} S)_2$!",
      "trap": "Choice A ($S=0, C_{\\text{out}}=1$) is the output of a **Half Adder** (only adding $A+B = 1+1 = 10_2$), ignoring $C_{\\text{in}} = 1$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Adders"
      ]
    },
    {
      "id": "esas09-21",
      "number": 21,
      "subtopic": "Multiplexers",
      "category": "Engineering Application",
      "twistType": "Ceiling Power-of-2 Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A substation SCADA telemetry unit must route any **1 of 20** temperature sensor channels onto a single analog-to-digital converter line using a digital Multiplexer (MUX). What is the **minimum number of select lines** required?",
      "choices": [
        "$4$ select lines",
        "$10$ select lines",
        "$5$ select lines",
        "$20$ select lines"
      ],
      "answerIndex": 2,
      "solution": "A multiplexer with $n$ binary select lines can address up to $2^n$ input channels. With $n = 4$, $2^4 = 16 < 20$ (not enough!). With $n = 5$, $2^5 = 32 \\ge 20$. Therefore, we need $\\lceil \\log_2(20) \\rceil = \\mathbf{5\\text{ select lines}}$.",
      "calculatorTip": "Always round $\\log_2(N)$ **UP** to the next integer when $N$ is not an exact power of $2$.",
      "trap": "Choice A ($4$) rounds $\\log_2(20) \\approx 4.32$ down instead of up, leaving 4 sensors unreachable; Choice B ($10$) divides $20 / 2$ instead of taking $\\log_2$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Multiplexers"
      ]
    },
    {
      "id": "esas09-22",
      "number": 22,
      "subtopic": "Flip-Flops",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Compare an active-high **SR flip-flop** and a **JK flip-flop** when both inputs are held HIGH ($S = R = 1$ and $J = K = 1$) at an active clock edge. What happens to each output $Q$?",
      "choices": [
        "SR enters an invalid/forbidden state, whereas JK toggles ($Q_{\\text{next}} = \\bar{Q}$).",
        "SR toggles ($Q_{\\text{next}} = \\bar{Q}$), whereas JK resets to $0$.",
        "Both SR and JK hold their previous state ($Q_{\\text{next}} = Q$).",
        "Both SR and JK set $Q_{\\text{next}} = 1$."
      ],
      "answerIndex": 0,
      "solution": "The main reason the **JK flip-flop** was invented is to eliminate the **invalid/indeterminate state** of the SR flip-flop when both inputs are `1`. At the active clock edge, $S = R = 1$ is forbidden in an SR flip-flop, whereas $J = K = 1$ cleanly **toggles** a JK flip-flop ($Q_{\\text{next}} = \\bar{Q}$).",
      "calculatorTip": "Memorize the JK truth table in 4 words: `00` = Hold, `01` = Reset, `10` = Set, `11` = **Toggle**.",
      "trap": "Students mix up `00` (Hold) with `11` (Toggle in JK / Invalid in SR).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Flip-Flops"
      ]
    },
    {
      "id": "esas09-23",
      "number": 23,
      "subtopic": "Latches & Counters",
      "category": "Concept/Twist",
      "twistType": "Timing & Architecture Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Which statement correctly distinguishes **latches vs. flip-flops** and **asynchronous (ripple) vs. synchronous counters**?",
      "choices": [
        "Latches are edge-triggered and flip-flops are level-triggered; ripple counters have zero propagation delay.",
        "Both latches and flip-flops are purely combinational circuits with no memory.",
        "Asynchronous counters share a single common clock on every flip-flop, while synchronous counters daisy-chain outputs into clocks.",
        "Latches are level-triggered while flip-flops are edge-triggered; ripple counters suffer cumulative propagation delay across stages."
      ],
      "answerIndex": 3,
      "solution": "A **latch** is transparent (responds continuously) whenever its enable level is active (**level-triggered**), whereas a **flip-flop** updates only on a rising or falling clock transition (**edge-triggered**). In an **asynchronous (ripple)** counter, each flip-flop clocks the next stage, so propagation delays add up across stages—whereas a **synchronous** counter clocks all flip-flops simultaneously.",
      "calculatorTip": "Keyword pairing: **Latch = Level**, **Flip-Flop = Edge**; **Ripple = chained clocks (slow)**, **Synchronous = shared clock (fast)**.",
      "trap": "Choice A reverses Latch/Flip-Flop; Choice C reverses Asynchronous/Synchronous counter wiring.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Latches & Counters"
      ]
    },
    {
      "id": "esas09-24",
      "number": 24,
      "subtopic": "Frequency Dividers",
      "category": "Engineering Application",
      "twistType": "Scaling Factor Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A digital timing circuit cascades **4 JK flip-flops** wired in toggle mode ($J = K = 1$) as a 4-bit binary ripple counter driven by a $64\\text{ kHz}$ square-wave clock. What is the output frequency at the **4th (final)** flip-flop?",
      "choices": [
        "$16\\text{ kHz}$",
        "$4\\text{ kHz}$",
        "$8\\text{ kHz}$",
        "$2\\text{ kHz}$"
      ],
      "answerIndex": 1,
      "solution": "Each toggle flip-flop divides its input frequency by $2$. Cascading $n = 4$ flip-flops forms a Mod-$2^4$ = Mod-$16$ divider: $$f_{\\text{out}} = \\frac{f_{\\text{in}}}{2^n} = \\frac{64\\text{ kHz}}{2^4} = \\frac{64\\text{ kHz}}{16} = 4\\text{ kHz}$$",
      "calculatorTip": "Type `64 ÷ 2^4 = 4`. Stage-by-stage check: $64 \\to 32 \\to 16 \\to 8 \\to 4\\text{ kHz}$.",
      "trap": "Choice A ($16\\text{ kHz}$) divides linearly by $4$ instead of $2^4 = 16$; Choice C ($8\\text{ kHz}$) stops after only 3 stages ($2^3$).",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Frequency Dividers"
      ]
    },
    {
      "id": "esas09-25",
      "number": 25,
      "subtopic": "Logic Design from Specs",
      "category": "Engineering Application",
      "twistType": "Word-to-Logic Translation",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An industrial motor safety interlock triggers a trip signal ($Y = 1$) whenever **Overheat ($A = 1$)** occurs, OR when **both Overcurrent ($B = 1$) AND Undervoltage ($C = 1$)** occur together—**EXCEPT** when a technician activates **Maintenance Override ($M = 1$)**, which forces $Y = 0$. Which Boolean equation implements $Y$?",
      "choices": [
        "$Y = \\bar{M} + A + BC$",
        "$Y = M(A + BC)$",
        "$Y = \\bar{M}(A + BC)$",
        "$Y = \\bar{M}(AB + C)$"
      ],
      "answerIndex": 2,
      "solution": "Translate each clause step by step: 'Overheat OR (Overcurrent AND Undervoltage)' gives $(A + BC)$. 'EXCEPT when $M = 1$ (which forces $Y = 0$)' means the trip is enabled only when $M = 0$ ($\\bar{M} = 1$), so we **AND** the entire condition with $\\bar{M}$: $$Y = \\bar{M}(A + BC)$$ Check: if $M = 1$, $\\bar{M} = 0$, forcing $Y = 0$ regardless of $A, B, C$.",
      "calculatorTip": "Always sanity-check the override condition! Plug $M = 1, A = 1$ into each choice—only expressions with $\\bar{M}$ ANDed outside guarantee $Y = 0$.",
      "trap": "Choice A ($\\bar{M} + A + BC$) uses OR instead of AND, so setting $M = 1$ fails to stop $A = 1$ from tripping the motor; Choice B ($M(A+BC)$) flips the sense of the override switch.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Logic Circuits",
        "Logic Design from Specs"
      ]
    }
  ],
  "codes": {
    "Computer Programming & Logic Circuits": "ESAS 09"
  },
  "mockExam": "Weekly Exam 5 · Sat, Dec 12"
});
