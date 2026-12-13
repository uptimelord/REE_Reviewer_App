window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-09",
  "subject": "ESAS",
  "code": "ESAS 09",
  "title": "Computer Programming, Microprocessors & Logic Circuits",
  "subtitle": "From C code tracing and binary arithmetic to Boolean algebra, Karnaugh maps, flip-flops, counters, and microprocessor architecture.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 09",
  "readMinutes": 24,
  "practiceHash": "#/ESAS/Computer%20Programming%20%26%20Logic%20Circuits",
  "intro": "Starts from the basics—no prior coding or digital-hardware background assumed. Part 1 covers how computers run code and trace C programs. Part 2 covers binary, logic gates, Karnaugh maps, adders, flip-flops, and counters. Part 3 deepens **Microprocessor Systems** (registers, Von Neumann vs. Harvard, interrupts vs. polling vs. DMA, memory bus sizing, and pipelining).",
  "sections": [
    {
      "id": "how-computers-work",
      "heading": "1. How a Computer Runs Code (Hardware, Flowcharts & Errors)",
      "lead": "A computer is simply a very fast switchboard that follows a written recipe one instruction at a time.",
      "blocks": [
        {
          "type": "concept",
          "title": "Memory Basics: RAM vs. ROM & What Happens at Startup",
          "body": "Inside every computer, data lives in two very different kinds of memory. As an everyday analogy (not literal wiring), **RAM** (Random Access Memory) is your active desk surface—fast to work on, but wiped clean the moment power turns off (**volatile**). **ROM** (Read-Only Memory) and **Flash** are like a printed instruction book on the shelf—they keep their data even without power (**non-volatile**).",
          "bullets": [
            "**BIOS / UEFI** (Basic Input/Output System): Permanent startup software stored in ROM/Flash. When you press the power button, it wakes up first.",
            "**POST** (Power-On Self-Test): The quick hardware health check BIOS runs before loading Windows or Linux.",
            "**CPU Cache** (Central Processing Unit Cache): Tiny, super-fast volatile memory built right beside the processor so it does not wait for main RAM."
          ],
          "variations": [
            "Exams ask which memory loses data during a sudden power outage: both **RAM** and **CPU Cache** are volatile (wiped); **ROM**, **Flash**, and **SSD/HDD** are non-volatile (saved).",
            "Questions on boot order always follow: Power ON $\\to$ **BIOS/UEFI** wakes up from ROM $\\to$ **POST** checks RAM/keyboard/drives $\\to$ OS loads into RAM."
          ],
          "example": "A student is editing an unsaved document when the breaker trips. The unsaved edits vanish because they sat in **RAM** (volatile), while the computer still knows how to restart next time because **BIOS/UEFI** lives in **ROM/Flash** (non-volatile).",
          "problem": "A student is editing an unsaved report when the circuit breaker trips and power cuts out. Which memory loses the unsaved edits immediately, and which memory keeps the startup instructions so the computer can still boot next time?",
          "answer": "**RAM** loses the unsaved edits (volatile); **ROM / Flash** keeps the **BIOS/UEFI** startup firmware (non-volatile).",
          "walkthrough": "Power loss wipes every **volatile** memory tier (main **RAM** and **CPU Cache**), erasing unsaved work. Permanent boot firmware (**BIOS/UEFI** and **POST**) sits in **non-volatile ROM/Flash**, so the PC knows how to wake up once power returns."
        },
        {
          "type": "table",
          "caption": "Flowcharts: Drawing a Program's Steps Before Coding",
          "headers": [
            "Shape",
            "Name / Role",
            "What Goes Inside"
          ],
          "rows": [
            [
              "**Oval**",
              "Terminator (Start / Stop)",
              "Always marks the entry (`Start`) and exit (`End`) of the diagram."
            ],
            [
              "**Parallelogram**",
              "Input / Output (I/O)",
              "Reading keyboard/sensor values (`Input x`) or printing results (`Print y`)."
            ],
            [
              "**Rectangle**",
              "Process / Calculation",
              "Any math or value update (`total = a + b`)."
            ],
            [
              "**Diamond**",
              "Decision (Yes / No question)",
              "A true/false check (`Is I > 100?`) with two outgoing arrows: Yes and No."
            ],
            [
              "**Circle**",
              "On-page Connector",
              "Links two far-apart arrows on the same page cleanly."
            ],
            [
              "**Arrows**",
              "Flowlines",
              "Shows which step runs next."
            ]
          ],
          "note": "Board exams love swapping Parallelogram (Input/Output) and Diamond (Decision). Remember: a Diamond has pointed corners pointing two ways—like a Yes/No fork.",
          "problem": "While drawing an ANSI program flowchart for an overcurrent protection routine, which standard shape must you draw for the test `if (I > 100)` versus the output step `Print \"TRIP\"`?",
          "answer": "**Diamond** for `if (I > 100)` (Decision); **Parallelogram** for `Print \"TRIP\"` (Input/Output).",
          "walkthrough": "Conditional branches (`if`, `while`, `for` tests) always use a **Diamond** with Yes/No arrows coming off its corners. Reading input or printing output always uses a slanted **Parallelogram**."
        },
        {
          "type": "table",
          "caption": "Translators: Turning Human Code into 1s and 0s",
          "headers": [
            "Tool",
            "Plain-English Explanation",
            "Common Examples"
          ],
          "rows": [
            [
              "**Compiler**",
              "Reads your **entire** code file and translates all of it into machine code (1s and 0s) before anything runs. Fast once built.",
              "C, C++"
            ],
            [
              "**Interpreter**",
              "Reads and runs your code **one line at a time** while the program is running. Easy to test, slower to run.",
              "Python, JavaScript"
            ],
            [
              "**Assembler**",
              "Translates low-level Assembly shorthand (like `ADD` or `MOV`) directly into machine code.",
              "Microcontroller / CPU Assembly"
            ]
          ],
          "problem": "How does a **Compiler** (used by C/C++) differ from an **Interpreter** (used by Python) and an **Assembler** when turning source code into machine 1s and 0s?",
          "answer": "A **Compiler** translates the entire high-level program before running; an **Interpreter** translates and runs one line at a time; an **Assembler** translates low-level Assembly mnemonics (`ADD`, `MOV`).",
          "walkthrough": "Compiled executables run fastest because all translation finishes upfront. Interpreted scripts start immediately and are easy to test line by line, while Assemblers map short hardware instructions directly into machine opcodes."
        },
        {
          "type": "table",
          "caption": "The Three Types of Programming Errors",
          "headers": [
            "Error Type",
            "When You Catch It",
            "Plain-English Meaning & Example"
          ],
          "rows": [
            [
              "**Syntax Error**",
              "Before the program runs",
              "You broke the language's grammar rules (like forgetting a semicolon `;` or misspelling `printf`). The compiler stops and refuses to run."
            ],
            [
              "**Runtime Error**",
              "While the program is running",
              "Grammar was fine, so it started—then crashed mid-way (like dividing by `0` or reading past the end of an array)."
            ],
            [
              "**Logic Error**",
              "Runs cleanly, wrong answer",
              "No crash and no warnings, but your math or step order was wrong (like typing `+` instead of `-` in a voltage-drop formula)."
            ]
          ],
          "problem": "A C voltage-drop program compiles with zero warnings and finishes running without crashing, yet prints `248 V` instead of `212 V` because the programmer typed `+` instead of `-`. What type of programming error is this?",
          "answer": "**Logic error**.",
          "walkthrough": "Because the code passed the compiler cleanly, there is no **syntax error**; because it finished without crashing (like divide-by-zero), there is no **runtime error**. Running cleanly to a wrong answer due to a flawed formula is a **logic error**."
        }
      ]
    },
    {
      "id": "variables-operators",
      "heading": "2. Variables, Math Operators & Classic C Traps",
      "lead": "In C (the main language in REE exams), a variable is a labeled box that holds one type of data—like a whole number (`int`) or a decimal (`double`).",
      "blocks": [
        {
          "type": "concept",
          "title": "Whole-Number Division (`/`), Remainder (`%`) & Equals (`=` vs. `==`)",
          "body": "Two rules trip up beginners immediately in C: first, dividing two whole numbers (`int`) **throws away the decimal part** (it does NOT round up). Second, a single `=` means **store this value**, while double `==` asks **are these two equal?**",
          "code": "int a = 17, b = 5;\nint q = a / b;           // 17 / 5 = 3.4 -> decimal dropped -> q is 3\nint r = a % b;           // % (modulo) gives remainder: 17 = 3*5 + 2 -> r is 2\ndouble exact = 17.0 / 5; // 17.0 is a decimal -> exact is 3.4",
          "steps": [
            "Check the data type of BOTH numbers on either side of `/` before dividing.",
            "If both are integers (`int`), divide normally and drop everything after the decimal point (truncate toward zero).",
            "For modulo (`%`), find what is left over after pulling out whole copies of the divisor: $\\text{remainder} = a - (q \\times b)$.",
            "In `if (...)` checks, read `=` as **overwrite variable** and `==` as **compare values**."
          ],
          "variations": [
            "Assigning integer division into a decimal box (`double x = 17 / 5;`) STILL gives `3.0` because C evaluates `17 / 5` first as integers.",
            "Casting one side (`(double)a / b` or `17.0 / 5`) forces decimal division and gives `3.4`.",
            "Writing `if (x = 5)` by accident sets `x` to `5` (non-zero = **true** in C!), so the `if` branch ALWAYS runs."
          ],
          "example": "Given `int a = 17, b = 5`: `a / b` drops `.4` to give **`3`**; `a % b` gives the leftover **`2`** (since $3 \\times 5 + 2 = 17$); `17.0 / 5` has a decimal on the left, so it gives **`3.4`**.",
          "trap": "Writing `double x = 17 / 5;` STILL gives `3.0`, not `3.4`! Make at least one operand a decimal (`17.0` or `(double)17`) BEFORE dividing.",
          "problem": "Given the C declarations below, find the exact values stored in `q`, `r`, and `exact` (and note why `double x = a / b;` would NOT give `3.4`).",
          "problemCode": "int a = 17, b = 5;\nint q = a / b;\nint r = a % b;\ndouble exact = 17.0 / 5;",
          "answer": "`q = 3`, `r = 2`, `exact = 3.4`",
          "walkthrough": "1. Both `a` and `b` are `int`, so `17 / 5` truncates `3.4` down to **`3`** (even if assigned to a `double`!).\n2. Modulo `%` returns the integer remainder: $17 - 3(5) = $ **`2`**.\n3. Because `17.0` is a floating-point literal, `17.0 / 5` performs decimal division and yields **`3.4`**."
        },
        {
          "type": "concept",
          "title": "Increment Shortcuts: `++i` (Before) vs. `i++` (After)",
          "body": "Writing `i++` or `++i` adds `1` to `i` (and `i--` / `--i` subtracts `1`). The only difference is **timing** when you assign or print it on the same line:",
          "bullets": [
            "**Post-increment (`i++`):** Use `i`'s **current** value first, then add `1` to `i` afterward.",
            "**Pre-increment (`++i`):** Add `1` to `i` **first**, then use the new value."
          ],
          "code": "int i = 4;\nint a = i++;  // a gets 4 first, THEN i becomes 5\nint b = ++i;  // i becomes 6 first, THEN b gets 6\n// Final values: a = 4, b = 6, i = 6",
          "steps": [
            "Draw one small column on scratch paper for every variable (`i`, `a`, `b`).",
            "On a line with `i++`, copy `i`'s old number into the formula first, then cross out `i` and write `i + 1`.",
            "On a line with `++i`, cross out `i` and write `i + 1` first, then copy that brand-new number into the formula."
          ],
          "variations": [
            "Standalone lines (`i++;` or `++i;` with nothing else on the line) do the exact same thing: both simply raise `i` by `1`.",
            "Inside a `while (i++ < 5)` check, `i` is compared **before** adding `1`, so `i` is already incremented when entering the loop body.",
            "Decrements (`--i` and `i--`) follow the exact same before-vs-after timing, just subtracting `1`."
          ],
          "example": "Start with `i = 4`. Line 1 (`a = i++`) copies `4` into `a`, then updates `i` to `5`. Line 2 (`b = ++i`) updates `i` to `6` first, then copies `6` into `b`. Final values: **`a = 4`, `b = 6`, `i = 6`**.",
          "trap": "Never trace increments in your head—write tiny columns (`i`, `a`, `b`) on scratch paper and cross out old numbers line by line.",
          "problem": "Trace the C code fragment below line by line. What are the final values of `a`, `b`, and `i`?",
          "problemCode": "int i = 4;\nint a = i++;\nint b = ++i;",
          "answer": "`a = 4`, `b = 6`, `i = 6`",
          "walkthrough": "1. Start with `i = 4`.\n2. `a = i++;` (**post-increment**): copy old `4` into `a` first, then increment `i` to `5`.\n3. `b = ++i;` (**pre-increment**): increment `i` first from `5` to `6`, then copy `6` into `b`."
        },
        {
          "type": "table",
          "caption": "Logical Operators (True/False) vs. Bitwise Operators (Bit-by-Bit)",
          "headers": [
            "Operator",
            "Name",
            "Plain-English Meaning & Example"
          ],
          "rows": [
            [
              "`&&`",
              "Logical AND",
              "True only if **both** sides are true. **Short-circuits:** if the left side is false, C skips checking the right side."
            ],
            [
              "`||`",
              "Logical OR",
              "True if **at least one** side is true. Short-circuits if the left side is already true."
            ],
            [
              "`!`",
              "Logical NOT",
              "Flips true to false, and false to true (`!0` is `1`)."
            ],
            [
              "`&`, `|`, `^`, `~`",
              "Bitwise AND, OR, XOR, NOT",
              "Applies logic to **every individual bit** of two numbers. Example: `0101 & 0011 = 0001` (used to isolate or mask sensor bits)."
            ],
            [
              "`<< k` / `>> k`",
              "Left Shift / Right Shift",
              "Slides every binary bit left or right by $k$ slots (see formula cards below)."
            ]
          ],
          "problem": "In C, what is the difference between evaluating `5 & 2` (bitwise AND) versus `5 && 2` (logical AND)?",
          "answer": "`5 & 2 = 0` (bitwise); `5 && 2 = 1` (logical true).",
          "walkthrough": "In binary, `5` is `0101` and `2` is `0010`. Bitwise `&` compares matching bit columns (`0101 & 0010 = 0000` $= 0$). Logical `&&` only asks whether both operands are non-zero (both are true, so it returns `1`)."
        },
        {
          "type": "concept",
          "title": "Bitwise Shifts & Fast Multiply/Divide by Powers of 2",
          "body": "Sliding every binary bit left or right is the fastest math a CPU can do—just like adding or dropping zeros in base-10 multiplies or divides by $10$, shifting bits in base-2 multiplies or divides by $2$:",
          "formulas": [
            {
              "label": "Unsigned Left Shift (Multiply by Powers of 2)",
              "eq": "x \\ll k = x \\times 2^k",
              "vars": [
                [
                  "$x$",
                  "starting unsigned integer"
                ],
                [
                  "$k$",
                  "number of bit positions shifted to the left"
                ],
                [
                  "$2^k$",
                  "multiplier (each 1-bit shift left doubles the number)"
                ]
              ],
              "steps": [
                "Write down the starting integer $x$ and shift count $k$.",
                "Compute $2^k$ (for example, $2^1=2$, $2^2=4$, $2^3=8$).",
                "Multiply $x$ by $2^k$ (or shift the binary bits left by $k$ slots and pad $k$ zeros on the right)."
              ],
              "variations": [
                "Shifting left by `1` (`x << 1`) simply doubles $x$; shifting left by `4` multiplies by $16$.",
                "If a fixed-width register (e.g., 8-bit) overflows on the left, the leftmost bits fall off and are lost.",
                "Used to build single-bit masks: `1 << k` creates a binary number with a single `1` in bit position $k$."
              ],
              "example": "Given `x = 5` and `k = 3`: plug into $5 \\times 2^3 = 5 \\times 8 = $ **`40`** (in binary: `00000101` slides 3 slots left to `00101000` $= 32 + 8 = 40$).",
              "trap": "Do not confuse bitwise `&` (compares each bit) with logical `&&` (true/false check): `5 & 2` is `0` (`0101 & 0010 = 0000`), whereas `5 && 2` is `1` (true)!",
              "problem": "An unsigned microcontroller variable holds `x = 5` (binary `00000101`). What decimal value does the bitwise expression `x << 3` produce?",
              "answer": "**`40`** (binary `00101000`).",
              "walkthrough": "Left-shifting by $k = 3$ multiplies by $2^3 = 8$: $5 \\times 2^3 = 5 \\times 8 =$ **`40`**. Visually, `00000101` slides 3 positions left to `00101000` ($32 + 8 = 40$)."
            },
            {
              "label": "Unsigned Right Shift (Whole-Number Divide by Powers of 2)",
              "eq": "x \\gg k = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor",
              "vars": [
                [
                  "$x$",
                  "starting non-negative integer"
                ],
                [
                  "$k$",
                  "number of bit positions shifted to the right"
                ],
                [
                  "$\\lfloor \\cdot \\rfloor$",
                  "floor symbol: drop any remainder / decimal part"
                ]
              ],
              "steps": [
                "Compute the divisor $2^k$.",
                "Divide $x$ by $2^k$.",
                "Drop any decimal remainder (bits shifted past the rightmost slot simply fall off)."
              ],
              "variations": [
                "Shifting right by `1` (`x >> 1`) halves $x$ and drops `.5` if $x$ was odd.",
                "Combine right shift with `& 1` (`(x >> k) & 1`) to read whether bit $k$ of a sensor word is `0` or `1`.",
                "For **negative** signed integers, arithmetic right shift preserves the leftmost sign bit (`1`), unlike unsigned logical shift which fills with `0`."
              ],
              "example": "Given `x = 25` and `k = 2`: plug into $\\lfloor 25 / 2^2 \\rfloor = \\lfloor 25 / 4 \\rfloor = \\lfloor 6.25 \\rfloor = $ **`6`** (binary `11001` drops its last 2 bits `01`, leaving `110` $= 6$).",
              "problem": "An unsigned integer holds `x = 25` (binary `11001`). What exact value does the right-shift expression `x >> 2` produce?",
              "answer": "**`6`** (binary `110`).",
              "walkthrough": "Right-shifting by $k = 2$ divides by $2^2 = 4$ and drops any remainder: $\\lfloor 25 / 4 \\rfloor = \\lfloor 6.25 \\rfloor =$ **`6`**. In binary, `11001` drops its rightmost 2 bits (`01`), leaving `110` $= 6$."
            }
          ]
        }
      ]
    },
    {
      "id": "control-functions",
      "heading": "3. Decisions, Loops, Arrays & Functions",
      "lead": "Normally a program runs from top to bottom. Decisions let it choose paths, loops let it repeat work, arrays hold lists, and functions package reusable steps.",
      "blocks": [
        {
          "type": "concept",
          "title": "Loops: Pre-Test (`for`, `while`) vs. Post-Test (`do-while`)",
          "body": "A **loop** repeats a block of code while a condition stays true. The key exam question is: **when** is the condition checked?",
          "bullets": [
            "**`while` and `for` (pre-test loops):** Check the rule at the **top** before entering. If the rule starts false, the body runs **0 times**.",
            "**`do-while` (post-test loop):** Runs the body **first**, then checks the rule at the **bottom**. So it ALWAYS runs **at least 1 time**, even if the rule is already false!",
            "**`break`:** Immediately quits the entire loop and jumps to the line after it.",
            "**`continue`:** Skips ONLY the rest of the **current turn** and jumps straight to the next turn of the loop."
          ],
          "code": "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue; // skip adding 3, go straight to i = 4\n    if (i == 5) break;    // stop the whole loop immediately\n    sum += i;\n} // Final sum = 1 + 2 + 4 = 7\n\nint k = 10;\ndo { k += 3; } while (k < 10); // runs ONCE -> k becomes 13, then stops",
          "steps": [
            "Make a tiny trace table with one column per loop variable (`i`, `sum`) and one row per pass.",
            "For `for (init; check; step)`, run `init` once, test `check` BEFORE each pass, and run `step` AFTER each pass (even after `continue`!).",
            "If you hit `continue`, skip the remaining lines inside `{ ... }` for that pass and jump straight to the next pass's `step` and `check`.",
            "If you hit `break`, stop immediately—do NOT run the remaining lines or any more passes."
          ],
          "variations": [
            "**Condition starts false:** `while (k < 10)` with `k = 10` runs **0 times** (`k` stays `10`), while `do { k += 3; } while (k < 10);` runs **1 time** (`k` becomes `13`).",
            "**Off-by-one boundary:** `for (i = 0; i < 5; i++)` runs **5 times** (`0,1,2,3,4`), whereas `i <= 5` runs **6 times** (`0..5`).",
            "**Semicolon trap:** Putting a stray semicolon after `while (i < 5);` makes an empty loop body (often an infinite loop!)."
          ],
          "example": "Tracing the `for` loop above: `i=1` adds `1` (`sum=1`); `i=2` adds `2` (`sum=3`); `i=3` hits `continue` (skipped); `i=4` adds `4` (`sum=7`); `i=5` hits `break` (exits). Final **`sum = 7`**. In the `do-while`, `k` starts at `10`, adds `3` to become **`13`**, then fails `13 < 10` and stops.",
          "problem": "Trace both C loops below. What are the final values of `sum` and `k`?",
          "problemCode": "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    sum += i;\n}\n\nint k = 10;\ndo {\n    k += 3;\n} while (k < 10);",
          "answer": "`sum = 7` and `k = 13`",
          "walkthrough": "In the `for` loop: `i = 1` adds `1` (`sum = 1`); `i = 2` adds `2` (`sum = 3`); `i = 3` hits `continue` (skips adding `3`); `i = 4` adds `4` (`sum = 7`); `i = 5` hits `break` (exits immediately). In the `do-while` loop, the body always runs **once** before testing, so `k` becomes `13`, then fails `13 < 10` and stops."
        },
        {
          "type": "concept",
          "title": "`switch-case` and the Missing `break;` Trap",
          "body": "A `switch` checks one integer or character and jumps to the matching `case`. Unlike everyday expectations, C does **not** automatically stop at the end of a `case`—if you forget `break;`, execution **falls straight through** into the next `case` below it!",
          "code": "int x = 1, code = 2;\nswitch (code) {\n    case 2: x += 5;         // runs (x=6), NO break -> falls through!\n    case 3: x += 4; break;  // ALSO runs (x=10), then stops at break\n    default: x += 10;       // skipped because case 3 had break\n}",
          "steps": [
            "Find the exact value inside `switch (expr)`.",
            "Jump straight to the matching `case` label (or `default:` if no `case` matches).",
            "Execute every statement downward line by line—ignoring later `case` labels—until you hit a `break;` or the closing `}` of the `switch`."
          ],
          "variations": [
            "**Intentional grouping:** Two stacked labels like `case 'a': case 'A':` share the same code cleanly.",
            "**No matching case:** Execution jumps to `default:`. If `default:` is missing, the entire `switch` does nothing.",
            "**Fall-through into `default:`:** If the last matching `case` above `default:` omits `break;`, `default:` runs too!"
          ],
          "example": "Given `x = 1` and `code = 2`: jump to `case 2` (`x` becomes $1 + 5 = 6$). There is no `break;`, so it falls through into `case 3` (`x` becomes $6 + 4 = 10$), then hits `break;` and exits. Final answer: **`x = 10`**.",
          "trap": "Always scan for a `break;` at the end of every matching `case` before answering a `switch` trace!",
          "problem": "What is the final value of `x` after this C `switch` statement executes? (Watch carefully for `break;`!)",
          "problemCode": "int x = 1, code = 2;\nswitch (code) {\n    case 2: x += 5;\n    case 3: x += 4; break;\n    default: x += 10;\n}",
          "answer": "`x = 10`",
          "walkthrough": "Execution jumps to `case 2:` and runs `x += 5` (`x = 6`). Because `case 2` omits `break;`, control **falls through** into `case 3:` and runs `x += 4` (`x = 10`). The `break;` at `case 3` exits the `switch`, skipping `default:`."
        },
        {
          "type": "concept",
          "title": "Arrays, Functions (Value vs. Pointer), Scope & Recursion",
          "body": "Five clean rules explain every function, pointer, and array question on the exam:",
          "bullets": [
            "**Arrays start at index `0`:** An array `int a[5]` holds 5 slots numbered `a[0], a[1], a[2], a[3], a[4]`. There is NO `a[5]`.",
            "**Pass by Value (sends a photocopy):** Calling `adjust(a)` gives the function a copy of `a`. Changing it inside `adjust` does **NOT** change the original `a` in `main`.",
            "**Pass by Pointer / Reference (sends the home address):** Calling `adjust(&b)` sends the memory address (`&`) of `b`. Inside the function, `*y += 10` goes directly to `b`'s address and changes the original `b`!",
            "**Scope (who can see a variable):** **Local** variables exist only inside their function and vanish when it ends; **Global** variables live outside all functions and can be seen everywhere; **`static`** local variables stay hidden inside their function but **remember** their last value across calls.",
            "**Recursion:** A function that calls itself to solve a smaller version of the same job. It MUST have a **base case** (stopping rule), or it repeats until memory runs out (**stack overflow**)."
          ],
          "code": "void adjust(int x, int *y) {\n    x += 10;   // changes only the local copy x\n    *y += 10;  // follows pointer y to change original variable\n}\n// In main(): int a = 5, b = 5; adjust(a, &b); -> a is 5, b is 15",
          "steps": [
            "Check each function argument: plain variable (`a`) = copy only; address (`&b`) = direct link to the original box.",
            "When tracing a pointer `*y`, follow the arrow back to the variable whose address (`&b`) was passed in and update that original variable.",
            "For `static` local variables, initialize them ONLY on the very first call—on later calls, keep whatever value was left behind.",
            "For recursion, unwind calls down to the base case first, then substitute answers back up one level at a time."
          ],
          "variations": [
            "**Array name as pointer:** Passing an array `arr` to a function automatically passes its starting address, so changes to `arr[i]` DO change the original array!",
            "**`static` counter twist:** Calling a function with `static int c = 0; c++; return c;` three times returns `1`, then `2`, then `3` (not `1, 1, 1`).",
            "**Out-of-bounds array index:** Accessing `a[5]` in `int a[5]` is an off-by-one bug (valid indices are `0` through `4`)."
          ],
          "example": "In `main()`, `a = 5` and `b = 5`. Calling `adjust(a, &b)` sets local copy `x = 15` (thrown away on return, so `a` stays **`5`**) and updates `*y` at `b`'s address (`b` becomes $5 + 10 =$ **`15`**).",
          "problem": "In the C program below, `main()` starts with `a = 5` and `b = 5`, then calls `adjust(a, &b)`. What are the values of `a` and `b` right after the call returns?",
          "problemCode": "void adjust(int x, int *y) {\n    x += 10;\n    *y += 10;\n}\nint main(void) {\n    int a = 5, b = 5;\n    adjust(a, &b);\n}",
          "answer": "`a = 5`, `b = 15`",
          "walkthrough": "`a` is passed **by value** (local copy `x` becomes `15` and is discarded on return, leaving `a = 5`). `&b` passes `b`'s memory address into pointer `*y`, so `*y += 10` directly modifies `b` in `main()` to **`15`**."
        }
      ]
    },
    {
      "id": "number-systems",
      "heading": "4. Number Systems: Binary, Octal, Hex & Signed Numbers",
      "lead": "Humans count in tens (0–9) because we have 10 fingers. Computers only have ON/OFF switches, so they count in twos (0 and 1).",
      "blocks": [
        {
          "type": "concept",
          "title": "How Any Number Base Works (Place Values & Fast Grouping)",
          "body": "In everyday decimal (base 10), each digit place is a power of $10$ (ones, tens, hundreds). In **any** base $b$, each place is simply a power of $b$—positive powers left of the dot, negative powers right of the dot.",
          "formulas": [
            {
              "label": "Base-$b$ to Decimal Expansion (Place-Value Formula)",
              "eq": "(d_2 d_1 d_0 . d_{-1} d_{-2})_b = d_2 b^2 + d_1 b^1 + d_0 b^0 + d_{-1} b^{-1} + d_{-2} b^{-2}",
              "vars": [
                [
                  "$b$",
                  "base (radix): `2` for binary, `8` for octal, `10` for decimal, `16` for hexadecimal"
                ],
                [
                  "$d_k$",
                  "digit sitting at position $k$ (in hex, `A=10, B=11, C=12, D=13, E=14, F=15`)"
                ],
                [
                  "$b^k$",
                  "place weight ($b^0 = 1$ right before the dot; $b^{-1} = 1/b$ right after the dot)"
                ]
              ],
              "steps": [
                "Label positions starting at `0` immediately left of the dot (`..., 2, 1, 0`), and `-1, -2, ...` to the right.",
                "Replace any hex letters (`A–F`) with `10–15`.",
                "Multiply each digit by $b^k$ and add all terms together to get the base-10 value."
              ],
              "variations": [
                "**Decimal to base $b$ (reverse):** Repeatedly divide the whole part by $b$ and read remainders **bottom-to-top**; repeatedly multiply the fractional part by $b$ and read whole digits **top-to-bottom**.",
                "**Fast Binary $\\leftrightarrow$ Octal (base $8 = 2^3$):** Group bits in **3s** outward from the binary point (pad outer ends with `0`s).",
                "**Fast Binary $\\leftrightarrow$ Hex (base $16 = 2^4$):** Group bits in **4s** outward from the binary point (1 hex digit = 4 bits)."
              ],
              "example": "Binary $(10110.101)_2 = 1(16) + 0(8) + 1(4) + 1(2) + 0(1) + 1(0.5) + 0(0.25) + 1(0.125) =$ **`22.625`**. Hex $(3\\text{B}.4)_{16} = 3(16) + 11(1) + 4/16 = 48 + 11 + 0.25 =$ **`59.25`**.",
              "trap": "Always group binary bits **outward from the decimal/binary point**—never from the far left or far right end!",
              "problem": "Convert both the fractional binary number $(10110.101)_2$ and the fractional hexadecimal number $(3\\text{B}.4)_{16}$ to exact base-$10$ (decimal).",
              "answer": "$(10110.101)_2 = \\mathbf{22.625}$ and $(3\\text{B}.4)_{16} = \\mathbf{59.25}$",
              "walkthrough": "Expand each digit by its power of base $b$:\n- Binary: $1(16) + 0(8) + 1(4) + 1(2) + 0(1) + 1(0.5) + 0(0.25) + 1(0.125) = \\mathbf{22.625}$.\n- Hex ($\\text{B} = 11$): $3(16) + 11(1) + 4/16 = 48 + 11 + 0.25 = \\mathbf{59.25}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Negative Numbers in Binary: 1's Complement vs. 2's Complement",
          "body": "Because circuits only have 0s and 1s (no minus sign wire!), computers store negative integers using **2's complement**. The leftmost bit (**MSB** = Most Significant Bit) acts as the sign: `0` means positive or zero, `1` means negative.",
          "formulas": [
            {
              "label": "Exact $n$-Bit 2's Complement Signed Range",
              "eq": "-2^{n-1} \\le x \\le 2^{n-1} - 1",
              "vars": [
                [
                  "$n$",
                  "total number of bits in the register (for example, $n = 8$ bits)"
                ],
                [
                  "$x$",
                  "any signed integer that fits without overflow"
                ],
                [
                  "$-2^{n-1}$",
                  "most negative number possible (for 8 bits: $-2^7 = -128$)"
                ],
                [
                  "$2^{n-1} - 1$",
                  "largest positive number possible (for 8 bits: $2^7 - 1 = +127$)"
                ]
              ],
              "steps": [
                "To encode a negative number $-N$ in $n$ bits, first write $+N$ in full $n$-bit binary (pad left with `0`s).",
                "**1's Complement:** Flip every single bit (`0` $\\to$ `1`, `1` $\\to$ `0`).",
                "**2's Complement:** Add `1` to the 1's complement (drop any carry past bit $n$)."
              ],
              "variations": [
                "**Fast shortcut:** Reading right-to-left, keep every bit up to and including the **first `1`**, then flip all remaining bits to its left.",
                "**Decoding a negative binary number (MSB = `1`):** Take the 2's complement again to get its positive size, then put a minus sign in front.",
                "**Unsigned vs. 1's complement range:** Unsigned $n$-bit holds $0$ to $2^n - 1$ (`0` to `255` for 8-bit); 1's complement holds $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ (`-127` to `+127`)."
              ],
              "example": "Encode $-45$ in 8-bit 2's complement: $+45 =$ `00101101` $\\to$ flip bits (1's comp) = `11010010` $\\to$ add `1` = **`11010011`**. For $n=8$ bits, the valid signed range is $-2^7 =$ **`-128`** to $2^7 - 1 =$ **`+127`**.",
              "trap": "Why do computers prefer 2's complement over 1's complement? 1's complement wastes two codes on `+0` and `-0`, while 2's complement has only **one zero** (`00000000`), freeing one extra negative value (`-128`).",
              "problem": "Write the signed decimal integer $-45_{10}$ in **8-bit 2's complement** binary, and state the exact range of signed decimal integers an 8-bit 2's complement register can store.",
              "answer": "**`11010011`**; exact 8-bit signed range is **$-128$ to $+127$**.",
              "walkthrough": "1. Write $+45$ in 8-bit binary: $32 + 8 + 4 + 1 \\implies$ `00101101`.\n2. Invert all bits (1's complement): `11010010`.\n3. Add `1` (2's complement): **`11010011`**.\n4. Range formula for $n = 8$: $-2^7$ to $+(2^7 - 1) =$ **$-128$ to $+127$**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Binary Codes Used in Digital Hardware (BCD, Gray, ASCII)",
          "headers": [
            "Code",
            "Full Name & Everyday Purpose",
            "Rule & Exam Must-Know"
          ],
          "rows": [
            [
              "**8421 BCD**",
              "**Binary-Coded Decimal** — used in digital clocks and calculators so each decimal digit displays cleanly.",
              "Replace **each** decimal digit (`0–9`) with its own 4-bit binary code. Patterns `1010`–`1111` (10–15) are **invalid**. Example: `259` = `0010 0101 1001` (12 bits, whereas pure binary only needs 9 bits)."
            ],
            [
              "**Gray Code**",
              "Unit-distance code — used in rotating shaft sensors so a wheel never glitches while turning between steps.",
              "Neighboring numbers change by **only 1 bit** (see conversion formula card below)."
            ],
            [
              "**ASCII**",
              "**American Standard Code for Information Interchange** — assigns a number to every keyboard letter/symbol.",
              "Standard ASCII uses **7 bits** ($2^7 = 128$ characters). Extended ASCII uses **8 bits** ($2^8 = 256$ characters)."
            ]
          ],
          "problem": "How many bits are needed to encode the decimal number $259$ in **8421 BCD** versus **pure unsigned binary**, and how many bits does **standard ASCII** use?",
          "answer": "**12 bits** in 8421 BCD (`0010 0101 1001`), **9 bits** in pure binary (`100000011`), and **7 bits** for standard ASCII ($128$ characters).",
          "walkthrough": "8421 BCD gives each decimal digit its own 4-bit group ($3 \\times 4 = 12$ bits). In pure binary, 8 bits max out at $255$, so $259 = 256 + 2 + 1$ needs $9$ bits. Standard ASCII defines $2^7 = 128$ codes (7 bits)."
        },
        {
          "type": "concept",
          "title": "Binary-to-Gray & Gray-to-Binary Conversion",
          "body": "In ordinary binary, stepping from `0111` (7) to `1000` (8) flips **4 bits at once**—if one mechanical sensor switch is a microsecond slow, the computer briefly reads a garbage angle. **Gray code** guarantees only **1 bit** changes between consecutive counts.",
          "formulas": [
            {
              "label": "Binary to Gray Code Rule",
              "eq": "G_{\\text{MSB}} = B_{\\text{MSB}}, \\quad G_i = B_{i+1} \\oplus B_i",
              "vars": [
                [
                  "$B_i$",
                  "binary bit at position $i$ (`0` or `1`)"
                ],
                [
                  "$G_i$",
                  "resulting Gray-code bit at position $i$ (`0` or `1`)"
                ],
                [
                  "$\\text{MSB}$",
                  "Most Significant Bit (the leftmost bit)"
                ],
                [
                  "$\\oplus$",
                  "XOR (Exclusive OR): `1` if the two bits are **different**, `0` if **same**"
                ]
              ],
              "steps": [
                "Copy the leftmost binary bit straight down as the leftmost Gray bit ($G_{\\text{MSB}} = B_{\\text{MSB}}$).",
                "Move right one pair at a time: compare each adjacent pair of **original binary** bits.",
                "Write `0` if the two neighboring binary bits match (`0,0` or `1,1`), or `1` if they differ (`0,1` or `1,0`)."
              ],
              "variations": [
                "**Reverse (Gray $\\to$ Binary):** Copy $B_{\\text{MSB}} = G_{\\text{MSB}}$, then XOR the **already-found binary bit** with the next Gray bit ($B_i = B_{i+1} \\oplus G_i$).",
                "**Bit-length check:** Gray code always has the **exact same number of bits** as its binary equivalent.",
                "**K-Map connection:** K-map headers `00, 01, 11, 10` are literally 2-bit Gray code!"
              ],
              "example": "Convert Binary `1101` to Gray: keep leftmost `1`; then `1 XOR 1 = 0`, `1 XOR 0 = 1`, `0 XOR 1 = 1` $\\to$ Gray **`1011`**. Reverse check (`1011` $\\to$ Binary): keep `1`; `1 XOR 0 = 1`; `1 XOR 1 = 0`; `0 XOR 1 = 1` $\\to$ Binary **`1101`**.",
              "trap": "Do not mix up the directions: Binary $\\to$ Gray XORs adjacent **input** bits, while Gray $\\to$ Binary chains the **previous output** bit with the next input bit!",
              "problem": "Convert the 4-bit standard binary number $(1101)_2$ into its equivalent **4-bit Gray code**, then verify by converting back to binary.",
              "answer": "Gray code **`1011`** (reverse check returns **`1101`**).",
              "walkthrough": "Keep the leftmost bit ($G_3 = B_3 = 1$), then XOR each adjacent pair of **original binary** bits: $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 1 = 1 \\implies$ **`1011`**. Reverse (Gray $\\to$ Binary): keep `1`; `1 XOR 0 = 1`; `1 XOR 1 = 0`; `0 XOR 1 = 1` $\\implies$ `1101`."
            }
          ]
        }
      ]
    },
    {
      "id": "logic-boolean-kmap",
      "heading": "5. Logic Gates, Boolean Algebra & Karnaugh Maps",
      "lead": "Logic gates are tiny electronic decision-makers. Boolean algebra is the math of simplifying those decisions so you buy fewer chips.",
      "blocks": [
        {
          "type": "table",
          "caption": "All Seven Logic Gates in Plain English",
          "headers": [
            "Gate",
            "Symbol / Math",
            "When Is Output = 1 (ON)?"
          ],
          "rows": [
            [
              "**NOT** (Inverter)",
              "$\\bar{A}$",
              "Flips the input: `0` becomes `1`, `1` becomes `0`."
            ],
            [
              "**AND**",
              "$A \\cdot B$ or $AB$",
              "Only when **ALL** inputs are `1`."
            ],
            [
              "**OR**",
              "$A + B$",
              "When **AT LEAST ONE** input is `1`."
            ],
            [
              "**NAND** (Universal)",
              "$\\overline{AB}$",
              "Opposite of AND (`0` only when all inputs are `1`)."
            ],
            [
              "**NOR** (Universal)",
              "$\\overline{A + B}$",
              "Opposite of OR (`1` only when all inputs are `0`)."
            ],
            [
              "**XOR** (Exclusive OR)",
              "$A \\oplus B = A\\bar{B} + \\bar{A}B$",
              "When inputs are **different** (or an **odd** number of inputs are `1`)."
            ],
            [
              "**XNOR**",
              "$A \\odot B = AB + \\bar{A}\\bar{B}$",
              "When inputs are **equal** (equality detector)."
            ]
          ],
          "note": "**Universal Gates:** **NAND** and **NOR** can each build ANY other gate all by themselves! Minimum 2-input NAND gates needed: NOT $= 1$, AND $= 2$, **OR $= 3$**, XOR $= 4$. (For NOR gates, AND and OR swap: NOT $= 1$, OR $= 2$, AND $= 3$.)",
          "problem": "NAND and NOR are both universal gates. What is the **minimum number** of 2-input **NAND** gates needed to build a single **2-input OR gate**, versus the minimum 2-input **NOR** gates needed to build a **2-input AND gate**?",
          "answer": "**3** 2-input NAND gates for an OR gate; **3** 2-input NOR gates for an AND gate.",
          "walkthrough": "By De Morgan's rule, $A + B = \\overline{\\bar{A} \\cdot \\bar{B}}$: use 2 NAND gates as inverters for $\\bar{A}$ and $\\bar{B}$, then 1 final NAND gate (total **3**). The exact mirror applies to building AND from NOR ($A \\cdot B = \\overline{\\bar{A} + \\bar{B}}$ = **3** NOR gates)."
        },
        {
          "type": "concept",
          "title": "Boolean Simplification Laws & De Morgan's Theorems",
          "body": "In Boolean math, variables can only be `0` (OFF/False) or `1` (ON/True). `+` means **OR** and multiplication means **AND**. Master these four compact formula cards to simplify almost every board-exam expression:",
          "formulas": [
            {
              "label": "Idempotent & Complement Laws",
              "eq": "\\begin{aligned} A + A &= A, \\quad A \\cdot A = A \\\\ A + \\bar{A} &= 1, \\quad A \\cdot \\bar{A} = 0 \\end{aligned}",
              "vars": [
                [
                  "$A$",
                  "binary logic signal (`0` or `1`)"
                ],
                [
                  "$\\bar{A}$",
                  "NOT $A$ (inverted signal; `0` if $A=1$, `1` if $A=0$)"
                ],
                [
                  "$+$",
                  "logical OR (NOT ordinary addition: $1 + 1 = 1$)"
                ],
                [
                  "$\\cdot$",
                  "logical AND (`1` only when both sides are `1`)"
                ]
              ],
              "steps": [
                "Look for duplicate copies of the same term being OR-ed (`X + X`) or AND-ed (`X · X`) and collapse them to a single `X`.",
                "Factor out a common term to expose $(B + \\bar{B})$ inside parentheses, then replace $(B + \\bar{B})$ with `1`.",
                "Delete any product term containing both a letter and its bar ($A\\bar{A} = 0$)."
              ],
              "variations": [
                "**Null & Identity twins:** $A + 1 = 1$ (OR with `1` swallows everything), $A + 0 = A$, $A \\cdot 1 = A$, $A \\cdot 0 = 0$.",
                "**Multi-letter version:** $AB + A\\bar{B} = A(B + \\bar{B}) = A(1) = A$ (the single most common K-map pairing rule!).",
                "**Duplicate term trick:** You are allowed to copy an existing term (`A + B = A + A + B`) whenever you need it to pair with two different neighbors."
              ],
              "example": "Simplify $Y = AB + A\\bar{B} + A\\bar{A}C$: drop $A\\bar{A}C = 0$, then factor $A$ out of the first two terms $\\to A(B + \\bar{B}) = A(1) =$ **$A$**.",
              "problem": "Simplify the Boolean expression $Y = AB + A\\bar{B} + A\\bar{A}C$ to its simplest form.",
              "answer": "**$Y = A$**",
              "walkthrough": "First drop $A\\bar{A}C = 0$ (Complement Law: $A\\bar{A} = 0$). Factor $A$ out of the remaining pair: $A(B + \\bar{B}) = A(1) =$ **$A$**."
            },
            {
              "label": "Absorption Laws (Dropping Extra Terms)",
              "eq": "\\begin{aligned} A + AB &= A \\\\ A + \\bar{A}B &= A + B \\end{aligned}",
              "vars": [
                [
                  "$A, B$",
                  "binary logic signals (`0` or `1`)"
                ],
                [
                  "$\\bar{A}$",
                  "inverted signal of $A$"
                ]
              ],
              "steps": [
                "Check if a lone term $A$ also appears inside a longer product ($AB$ or $ABC$): if so, the longer term gets swallowed ($A + AB = A$).",
                "Check if a lone term $A$ appears **complemented** inside another product ($\\bar{A}B$): drop the $\\bar{A}$ and keep $A + B$.",
                "Repeat factoring until no more terms collapse."
              ],
              "variations": [
                "**Complemented leader:** $\\bar{A} + AB = \\bar{A} + B$ (same rule—whichever form stands alone cancels its opposite inside the pair).",
                "**Dual POS form:** $A(A + B) = A$ and $A(\\bar{A} + B) = AB$.",
                "**Three-variable chain:** $A + A\\bar{B}C = A(1 + \\bar{B}C) = A$ because `1 + anything = 1`."
              ],
              "example": "Simplify $Y = A + \\bar{A}B + A\\bar{B}C$: factor $A$ from the 1st and 3rd terms $\\to A(1 + \\bar{B}C) + \\bar{A}B = A + \\bar{A}B$. Apply absorption $A + \\bar{A}B =$ **$A + B$** (the $C$ wire vanishes completely!).",
              "trap": "Exam speed check: plug 1 or 2 test cases like $(A,B,C) = (0,1,0)$ and $(1,0,0)$ into the original and each choice—wrong choices fail instantly.",
              "problem": "Reduce the Boolean expression $Y = A + \\bar{A}B + A\\bar{B}C$ to its minimal form.",
              "answer": "**$Y = A + B$**",
              "walkthrough": "Factor $A$ from the 1st and 3rd terms: $A(1 + \\bar{B}C) + \\bar{A}B = A(1) + \\bar{A}B = A + \\bar{A}B$. Apply the Absorption identity $A + \\bar{A}B =$ **$A + B$** (notice $C$ drops out completely)."
            },
            {
              "label": "Consensus Theorem (Redundant Term Removal)",
              "eq": "AB + \\bar{A}C + BC = AB + \\bar{A}C",
              "vars": [
                [
                  "$A, \\bar{A}$",
                  "the pivot variable that appears unbarred in one term and barred in another"
                ],
                [
                  "$B, C$",
                  "the two partner terms paired with $A$ and $\\bar{A}$"
                ],
                [
                  "$BC$",
                  "the redundant consensus term formed by the two partners"
                ]
              ],
              "steps": [
                "Scan three 2-letter product terms for one variable that appears **unbarred** in one term ($A$) and **barred** in another ($\\bar{A}$).",
                "Multiply the two leftover partners together ($B$ and $C \\to BC$).",
                "If that exact partner product ($BC$) is the third term, cross it out—it is 100% redundant!"
              ],
              "variations": [
                "**POS (Product-of-Sums) dual:** $(A + B)(\\bar{A} + C)(B + C) = (A + B)(\\bar{A} + C)$.",
                "**Hardware hazard note:** Engineers sometimes deliberately **keep** the redundant $BC$ term in real circuits to prevent tiny switching glitches (**static-1 hazards**).",
                "**With inverted partners:** $A\\bar{B} + \\bar{A}C + \\bar{B}C = A\\bar{B} + \\bar{A}C$ (just match the exact partners)."
              ],
              "example": "Simplify $F = XY + \\bar{X}Z + YZ$: $X$ appears as $X$ (partner $Y$) and $\\bar{X}$ (partner $Z$). Their partner product is $YZ$, which matches the 3rd term—drop $YZ$ to get **$XY + \\bar{X}Z$** (verified identical for all 8 binary inputs).",
              "problem": "Eliminate the redundant term in $F = XY + \\bar{X}Z + YZ$ without expanding a full truth table.",
              "answer": "**$F = XY + \\bar{X}Z$**",
              "walkthrough": "Notice $X$ appears unbarred with partner $Y$ ($XY$) and barred with partner $Z$ ($\\bar{X}Z$). Their partner product is $YZ$, which matches the 3rd term—by the Consensus Theorem, $YZ$ is 100% redundant and drops out."
            },
            {
              "label": "De Morgan's Theorems (Break the Bar, Flip the Sign)",
              "eq": "\\begin{aligned} \\overline{A + B} &= \\bar{A} \\cdot \\bar{B} \\\\ \\overline{A \\cdot B} &= \\bar{A} + \\bar{B} \\end{aligned}",
              "vars": [
                [
                  "$\\overline{A + B}$",
                  "NOR of $A$ and $B$ (NOT of $A$ OR $B$)"
                ],
                [
                  "$\\overline{A \\cdot B}$",
                  "NAND of $A$ and $B$ (NOT of $A$ AND $B$)"
                ],
                [
                  "$\\bar{A}, \\bar{B}$",
                  "individually inverted inputs"
                ]
              ],
              "steps": [
                "Split the long overhead bar right above the main operator (`+` or `·`).",
                "Flip that operator: OR (`+`) becomes AND (`·`), and AND (`·`) becomes OR (`+`).",
                "Cancel any double bars ($\\overline{\\overline{A}} = A$) left over."
              ],
              "variations": [
                "**3+ variables:** $\\overline{A + B + C} = \\bar{A}\\bar{B}\\bar{C}$ and $\\overline{ABC} = \\bar{A} + \\bar{B} + \\bar{C}$.",
                "**Nested expressions:** Keep parentheses when flipping `+` to `·`! For example, $\\overline{AB + C} = \\overline{(AB)} \\cdot \\bar{C} = (\\bar{A} + \\bar{B})\\bar{C}$.",
                "**Gate equivalence:** A **NAND** gate equals an OR gate with bubbles on its inputs; a **NOR** gate equals an AND gate with bubbles on its inputs."
              ],
              "example": "Simplify $Y = \\overline{\\bar{A} + B}$: break the top bar and flip `+` to `·` $\\to \\overline{\\bar{A}} \\cdot \\bar{B}$. Cancel the double bar on $A$ to get **$A\\bar{B}$** (true only when $A=1$ and $B=0$).",
              "trap": "NEVER assume $\\overline{A + B}$ equals $\\bar{A} + \\bar{B}$! Breaking a bar ALWAYS flips the sign underneath it.",
              "problem": "Use De Morgan's Theorem to simplify $Y = \\overline{\\bar{A} + B}$ into a single product term.",
              "answer": "**$Y = A\\bar{B}$**",
              "walkthrough": "Break the overhead bar and flip OR (`+`) to AND (`·`): $\\overline{\\bar{A}} \\cdot \\bar{B}$. Cancel the double bar on $A$ to get **$A\\bar{B}$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "SOP, POS & Karnaugh Maps (K-Maps) Made Visual",
          "body": "Every truth table can be written two standard ways: **SOP** (Sum of Products, $\\sum m$) lists every input row (**minterm**) where the output is **`1`**; **POS** (Product of Sums, $\\prod M$) lists every row (**maxterm**) where the output is **`0`**. A **Karnaugh Map (K-Map)** puts those `1`s onto a visual grid so you can simplify by drawing boxes instead of doing algebra:",
          "steps": [
            "Label rows and columns in **Gray-code order** (`00, 01, 11, 10`)—NEVER `00, 01, 10, 11`—so every touching square differs by just 1 bit.",
            "Place `1` in every minterm square and `X` in any **Don't-Care** square (inputs that never happen in real life).",
            "Draw the **largest possible rectangular groups** containing only `1`s (and optional `X`s) whose size is a **power of 2**: $1, 2, 4, 8,$ or $16$ squares. Opposite edges wrap around like a cylinder, and reusing a `1` in overlapping groups is allowed!",
            "Read each group: any variable that **changes** (`0` to `1`) inside the box **drops out**! A group of $2^k$ squares eliminates $k$ variables."
          ],
          "variations": [
            "**Using Don't-Cares (`X`):** Include an `X` ONLY if it lets you double a group's size (e.g., pair $\\to$ quad); never draw a group made purely of `X`s.",
            "**Minimal POS from a K-Map:** Group the **`0`** squares instead of `1`s, write each variable flipped (`0` $\\to A$, `1` $\\to \\bar{A}$), OR them inside parentheses, and AND the groups together.",
            "**4-Corner wrap-around:** On a 4-variable K-map, the 4 outer corners (`m0, m2, m8, m10`) touch by wrap-around and form one valid quad ($\\bar{B}\\bar{D}$)!"
          ],
          "example": "For $F(A,B,C) = \\sum m(1,3,5,6,7)$, the four squares $\\{1,3,5,7\\}$ all have $C=1$ while $A$ and $B$ change, giving the quad **$C$**. Square $6$ (`110`) pairs with square $7$ (`111`, where $C$ changes), giving **$AB$**. Final minimal SOP: **$C + AB$**.",
          "trap": "Groups of size `3`, `6`, or `12` are ILLEGAL—every K-map box must contain exactly $1, 2, 4, 8,$ or $16$ cells!",
          "problem": "Use a 3-variable Karnaugh Map ($A$ = MSB, $C$ = LSB) to find the minimal Sum-of-Products (SOP) expression for $F(A, B, C) = \\sum m(1, 3, 5, 6, 7)$.",
          "answer": "**$F = C + AB$**",
          "walkthrough": "All four odd minterms $\\{1, 3, 5, 7\\}$ share $C = 1$ while $A$ and $B$ vary, forming a 4-cell **quad** $= C$. Minterm $6$ (`110`) pairs with already-covered minterm $7$ (`111`, eliminating $C$), giving the **pair** $= AB$. Minimal SOP: **$C + AB$**."
        }
      ]
    },
    {
      "id": "circuits-memory",
      "heading": "6. Combinational vs. Sequential Circuits (Adders, MUX, Flip-Flops & Counters)",
      "lead": "Digital circuits split into two families: **Combinational** (reacts only to inputs right now—no memory) and **Sequential** (has memory and a heartbeat clock).",
      "blocks": [
        {
          "type": "concept",
          "title": "Half Adder & Full Adder (How Computers Add Binary)",
          "body": "Adding two single bits ($A + B$) needs a **Half Adder**, which outputs a **Sum** bit ($S$) and a **Carry** bit ($C$). To add multi-bit numbers column by column, you must also include a carry coming from the previous column ($C_{\\text{in}}$)—that takes a **Full Adder** (built from **2 Half Adders + 1 OR gate**).",
          "formulas": [
            {
              "label": "Half Adder (2 Inputs: $A, B$)",
              "eq": "\\begin{aligned} S &= A \\oplus B \\\\ C &= A \\cdot B \\end{aligned}",
              "vars": [
                [
                  "$A, B$",
                  "the two single-bit inputs being added (`0` or `1`)"
                ],
                [
                  "$S$",
                  "Sum output bit (ones place of $A + B$)"
                ],
                [
                  "$C$",
                  "Carry output bit (twos place of $A + B$)"
                ]
              ],
              "steps": [
                "Add $A + B$ in everyday arithmetic (result is `0`, `1`, or `2`).",
                "Write that result in 2-bit binary: the right bit is **Sum ($S$)** and the left bit is **Carry ($C$)**.",
                "Or use the gates directly: $S = 1$ when $A \\ne B$ (XOR); $C = 1$ only when both $A=1$ and $B=1$ (AND)."
              ],
              "variations": [
                "**Gate count:** A Half Adder takes just **1 XOR gate + 1 AND gate**.",
                "**Limitation:** A Half Adder has no $C_{\\text{in}}$ input, so it can only add the **rightmost (LSB)** column of a multi-bit addition.",
                "**Half Subtractor contrast:** Difference $D = A \\oplus B$ (same!), but Borrow $B_{\\text{out}} = \\bar{A} B$."
              ],
              "example": "Given $A = 1, B = 1$: $S = 1 \\oplus 1 =$ **`0`**, $C = 1 \\cdot 1 =$ **`1`** (matching $1 + 1 = 2 = (10)_2$).",
              "problem": "A 1-bit **Half Adder** receives inputs $A = 1$ and $B = 1$. Find its Sum ($S$) and Carry ($C$) outputs.",
              "answer": "**$S = 0,\\; C = 1$**",
              "walkthrough": "In binary, $1 + 1 = 2_{10} = (10)_2$, so Carry $C = 1$ and Sum $S = 0$. Checking the gates: $S = 1 \\oplus 1 = 0$ and $C = 1 \\cdot 1 = 1$."
            },
            {
              "label": "Full Adder (3 Inputs: $A, B, C_{\\text{in}}$)",
              "eq": "\\begin{aligned} S &= A \\oplus B \\oplus C_{\\text{in}} \\\\ C_{\\text{out}} &= AB + C_{\\text{in}}(A \\oplus B) \\end{aligned}",
              "vars": [
                [
                  "$A, B$",
                  "the two input bits in the current column (`0` or `1`)"
                ],
                [
                  "$C_{\\text{in}}$",
                  "carry bit arriving from the column to the right (`0` or `1`)"
                ],
                [
                  "$S$",
                  "Sum output bit (`1` when an **odd** number of inputs are `1`)"
                ],
                [
                  "$C_{\\text{out}}$",
                  "Carry-out bit (`1` when **2 or 3** inputs are `1`)"
                ]
              ],
              "steps": [
                "Count how many of the three inputs ($A, B, C_{\\text{in}}$) equal `1` (the count is `0, 1, 2,` or `3`).",
                "Convert that count to 2-bit binary: `0`=`00`, `1`=`01`, `2`=`10`, `3`=`11`.",
                "Read the right bit as **$S$** and the left bit as **$C_{\\text{out}}$**."
              ],
              "variations": [
                "**Building blocks:** Every Full Adder equals **2 Half Adders + 1 OR gate**.",
                "**Alternative $C_{\\text{out}}$ form:** $C_{\\text{out}} = AB + BC_{\\text{in}} + AC_{\\text{in}}$ (majority-of-three rule: ON if at least two inputs are `1`).",
                "**$n$-bit Parallel Adder:** Adding two $n$-bit numbers requires $n$ Full Adders (or $n-1$ Full Adders + 1 Half Adder for the LSB)."
              ],
              "example": "Given $A = 1, B = 1, C_{\\text{in}} = 1$: add in decimal $1 + 1 + 1 = 3 = (11)_2$, so Sum **$S = 1$** and Carry-out **$C_{\\text{out}} = 1$**.",
              "problem": "A 1-bit **Full Adder** inside an ALU receives $A = 1$, $B = 1$, and carry-in $C_{\\text{in}} = 1$. Find its Sum ($S$) and Carry-out ($C_{\\text{out}}$), and state how many Half Adders build one Full Adder.",
              "answer": "**$S = 1,\\; C_{\\text{out}} = 1$**; built from **2 Half Adders + 1 OR gate**.",
              "walkthrough": "Add all three bits in decimal: $1 + 1 + 1 = 3_{10} = (11)_2$, reading $(C_{\\text{out}}\\,S)_2 = (11)_2 \\implies S = 1, C_{\\text{out}} = 1$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Other Combinational Building Blocks (MUX, DEMUX, Decoders, Encoders)",
          "headers": [
            "Device",
            "Everyday Picture (Analogy)",
            "Sizing Rule"
          ],
          "rows": [
            [
              "**Multiplexer (MUX)**",
              "Like a TV remote choosing **1 of many** channels onto 1 screen (analogy only).",
              "A $2^n$-to-$1$ MUX needs $n$ select lines (see formula card below)."
            ],
            [
              "**Demultiplexer (DEMUX)**",
              "Reverse of MUX: routes **1** signal to **1 of many** destinations.",
              "$1$-to-$2^n$ DEMUX uses $n$ select lines."
            ],
            [
              "**Decoder** ($n$-to-$2^n$)",
              "Takes an $n$-bit address code and turns ON exactly **1** matching output line.",
              "Used to pick which memory chip wakes up."
            ],
            [
              "**Encoder** ($2^n$-to-$n$)",
              "Reverse of Decoder: turns 1 pressed button out of $2^n$ into its $n$-bit binary number.",
              "Used in keypads and priority interrupt lines."
            ]
          ],
          "problem": "Which combinational circuit routes **many input lines onto 1 shared output**, versus which circuit activates **1 of $2^n$ outputs** from an $n$-bit binary address?",
          "answer": "**Multiplexer (MUX)** selects 1 of many inputs onto 1 output; **Decoder** ($n$-to-$2^n$) activates 1 of $2^n$ outputs from an $n$-bit code.",
          "walkthrough": "MUX = data selector (many-to-1); DEMUX = data distributor (1-to-many); Decoder = $n$-bit address to 1-of-$2^n$ active output; Encoder = reverse of Decoder ($2^n$ buttons into an $n$-bit binary code)."
        },
        {
          "type": "concept",
          "title": "Sizing Multiplexer Select Lines & Address Bits",
          "body": "Whenever a problem asks how many select wires a MUX needs—or how many address bits a decoder needs—to handle $N$ inputs or channels, you just find the smallest power of 2 that is at least $N$:",
          "formulas": [
            {
              "label": "Minimum Select / Address Lines",
              "eq": "n = \\lceil \\log_2 N \\rceil",
              "vars": [
                [
                  "$N$",
                  "total number of input channels, sensors, or output lines needed"
                ],
                [
                  "$n$",
                  "minimum number of binary select (or address) lines"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling symbol: always round **UP** to the next whole integer"
                ]
              ],
              "steps": [
                "List powers of 2: $2^1=2,\\; 2^2=4,\\; 2^3=8,\\; 2^4=16,\\; 2^5=32,\\; 2^6=64$.",
                "Pick the first power of 2 that is greater than or equal to $N$ ($2^n \\ge N$).",
                "That exponent $n$ is the minimum number of select lines required."
              ],
              "variations": [
                "**Reverse question (capacity):** Given $n$ select lines, the maximum channels handled is $2^n$ (e.g., a 3-select MUX handles $2^3 = 8$ inputs).",
                "**Decoder outputs:** An $n$-to-$2^n$ decoder has $n$ inputs and $2^n$ outputs (e.g., 4-to-16 decoder).",
                "**Unused inputs:** If $N$ is not an exact power of 2, the extra $2^n - N$ MUX inputs are simply left unused (tied to `0`)."
              ],
              "example": "A monitoring panel must select 1 of $N = 20$ sensors: $2^4 = 16$ is too small, while $2^5 = 32 \\ge 20$, so $n = \\lceil \\log_2 20 \\rceil =$ **`5` select lines**.",
              "problem": "A substation telemetry panel must route any **1 of 20** temperature sensors onto a single ADC channel using a Multiplexer. What is the **minimum number of select lines** required?",
              "answer": "**$5$ select lines**.",
              "walkthrough": "Check powers of $2$: $2^4 = 16 < 20$ (too small), while $2^5 = 32 \\ge 20$. Therefore $n = \\lceil \\log_2 20 \\rceil =$ **`5` select lines** (leaving $32 - 20 = 12$ unused inputs)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Sequential Circuits: Latches vs. Flip-Flops (1-Bit Memory)",
          "headers": [
            "Circuit",
            "How It Updates",
            "What You Must Remember"
          ],
          "rows": [
            [
              "**Latch**",
              "**Level-triggered** — output follows inputs continuously the whole time its Enable signal is HIGH.",
              "Transparent while enabled; no clock edge needed."
            ],
            [
              "**Flip-Flop (FF)**",
              "**Edge-triggered** — takes a snapshot and updates ONLY at the exact rising or falling tick of a clock.",
              "Main 1-bit memory block in computers and counters."
            ],
            [
              "**SR Flip-Flop**",
              "Set (`10`) $\\to 1$; Reset (`01`) $\\to 0$; Hold (`00`); **`11` is INVALID/FORBIDDEN**.",
              "Never apply $S=1$ and $R=1$ at the same time."
            ],
            [
              "**D Flip-Flop** (Data/Delay)",
              "$Q_{\\text{next}} = D$ (copies input $D$ to output $Q$ on clock edge).",
              "Used to build registers and RAM storage."
            ],
            [
              "**JK Flip-Flop**",
              "Same as SR, except **`11` TOGGLES** ($Q_{\\text{next}} = \\bar{Q}$, flips `0` $\\leftrightarrow$ `1`).",
              "Invented to fix the SR invalid state!"
            ],
            [
              "**T Flip-Flop** (Toggle)",
              "$Q_{\\text{next}} = T \\oplus Q$ (`T=0` holds; `T=1` flips every clock tick).",
              "Ideal building block for binary counters."
            ]
          ],
          "problem": "How does a **Latch** differ from a **Flip-Flop** in timing, and what happens when both inputs are `1` on an **SR flip-flop** ($S=R=1$) versus a **JK flip-flop** ($J=K=1$)?",
          "answer": "A **Latch** is **level-triggered**, while a **Flip-Flop** is **edge-triggered**. At `11`, **SR is invalid/forbidden**, while **JK cleanly toggles** ($Q_{\\text{next}} = \\bar{Q}$).",
          "walkthrough": "Latches respond continuously whenever Enable is active; Flip-Flops sample only at a rising or falling clock edge. The JK flip-flop was specifically designed to replace SR's forbidden `11` state with a clean Toggle."
        },
        {
          "type": "concept",
          "title": "Tracing Flip-Flop Waveforms & Next-State Questions",
          "body": "Board problems often give a starting output $Q$ and a sequence of clock-edge inputs for a D, JK, or T flip-flop and ask for the output after each clock tick:",
          "steps": [
            "Write down the starting state $Q$ before Clock Tick 1.",
            "Read the input(s) right at the active clock edge (rising $\\uparrow$ or falling $\\downarrow$); ignore any input changes between edges.",
            "Apply the flip-flop's rule: **D** copies $D$; **T** flips $Q$ if $T=1$ and holds if $T=0$; **JK** uses `00`=Hold, `01`=Reset(`0`), `10`=Set(`1`), `11`=Toggle($\\bar{Q}$).",
            "Carry the new $Q$ forward as the starting state for the next clock tick."
          ],
          "variations": [
            "**Turning JK into T or D:** Tie $J = K = T$ to make a **T flip-flop**; tie $J = D$ and $K = \\bar{D}$ (via an inverter) to make a **D flip-flop**.",
            "**Asynchronous Preset / Clear:** Active Preset forces $Q=1$ and active Clear forces $Q=0$ **immediately**, overriding the clock!",
            "**SR forbidden state:** If an SR flip-flop receives $S=1, R=1$, the answer is **Invalid / Race condition** (not Toggle!)."
          ],
          "example": "A JK flip-flop starts at $Q = 0$ and receives four clock ticks with $(J,K) = (1,0),\\; (1,1),\\; (0,0),\\; (0,1)$: Tick 1 sets $Q = 1$; Tick 2 toggles to $Q = 0$; Tick 3 holds $Q = 0$; Tick 4 resets to $Q = 0$. Output sequence: **`1, 0, 0, 0`**.",
          "problem": "A rising-edge **JK flip-flop** starts at $Q = 0$ and receives four clock ticks with inputs $(J,K) = (1,0),\\; (1,1),\\; (0,0),\\; (0,1)$. Find the output sequence $Q$ after each tick.",
          "answer": "**`1, 0, 0, 0`**",
          "walkthrough": "Apply the 4-word JK table (`00`=Hold, `01`=Reset, `10`=Set, `11`=Toggle) starting from $Q = 0$:\n- Tick 1 `(1,0)` Set $\\to Q = 1$\n- Tick 2 `(1,1)` Toggle $\\to Q = 0$\n- Tick 3 `(0,0)` Hold $\\to Q = 0$\n- Tick 4 `(0,1)` Reset $\\to Q = 0$."
        },
        {
          "type": "concept",
          "title": "Counters, Frequency Dividers & Shift Registers",
          "body": "Each toggle flip-flop flips once per clock pulse, so its output runs at **half** the clock frequency (divides by 2). Chaining $k$ flip-flops creates a binary counter with $2^k$ states that divides clock frequency by $2^k$ (or by $N$ for a custom **Mod-$N$** counter that resets after $N$ counts).",
          "formulas": [
            {
              "label": "Minimum Flip-Flops for a Mod-$N$ Counter",
              "eq": "k = \\lceil \\log_2 N \\rceil",
              "vars": [
                [
                  "$N$",
                  "modulus of the counter: how many distinct states it counts before repeating (e.g., Mod-10 counts `0` to `9`)"
                ],
                [
                  "$k$",
                  "minimum number of flip-flops required"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling symbol: round **UP** to the next whole integer"
                ]
              ],
              "steps": [
                "Identify the counter modulus $N$ (note: a counter counting `0` through `M` has $N = M + 1$ states!).",
                "Find the smallest power of 2 such that $2^k \\ge N$.",
                "That exponent $k$ is the minimum number of flip-flops needed."
              ],
              "variations": [
                "**Unused (skipped) states:** A Mod-$N$ counter using $k$ flip-flops has $2^k - N$ unused states (e.g., Mod-10 skips $16 - 10 = 6$ states).",
                "**Maximum decimal count:** A full $k$-bit binary counter counts from `0` up to $2^k - 1$ (e.g., 4-bit counts `0` to `15`, which is 16 states).",
                "**Shift register loading:** Loading $n$ bits serially into an $n$-bit shift register takes **$n$ clock pulses**."
              ],
              "example": "A **Mod-10 (decade)** counter counts `0` through `9` ($N = 10$ states). Since $2^3 = 8 < 10 \\le 16 = 2^4$, it requires $k = \\lceil \\log_2 10 \\rceil =$ **`4` flip-flops**, with $16 - 10 =$ **`6` unused states**.",
              "trap": "Do not confuse maximum count value with modulus! A counter that counts from `0` to `9` has modulus **$N = 10$** (not 9).",
              "problem": "How many flip-flops are required to build a **Mod-10 (decade)** counter counting `0` through `9`, and how many binary states go unused?",
              "answer": "**$4$ flip-flops**, with **$6$ unused states**.",
              "walkthrough": "Mod-10 has $N = 10$ states. Since $2^3 = 8 < 10 \\le 16 = 2^4$, it requires $k = \\lceil \\log_2 10 \\rceil =$ **`4` flip-flops**, leaving $2^4 - 10 = 16 - 10 =$ **`6` unused states**."
            },
            {
              "label": "Counter Output Frequency (Frequency Division)",
              "eq": "f_{\\text{out}} = \\frac{f_{\\text{in}}}{N}",
              "vars": [
                [
                  "$f_{\\text{in}}$",
                  "incoming clock frequency (Hz or kHz)"
                ],
                [
                  "$f_{\\text{out}}$",
                  "output frequency at the final flip-flop stage (Hz or kHz)"
                ],
                [
                  "$N$",
                  "counter modulus ($N = 2^k$ for a full $k$-flip-flop binary counter)"
                ]
              ],
              "steps": [
                "Find the modulus $N$: if given $k$ binary flip-flops with no reset logic, compute $N = 2^k$; if given a Mod-$N$ counter, use $N$ directly.",
                "Divide the input clock frequency $f_{\\text{in}}$ by $N$.",
                "Keep the same frequency unit (Hz or kHz) unless the question asks to convert."
              ],
              "variations": [
                "**Cascaded counters:** Feeding a Mod-$N_1$ counter into a Mod-$N_2$ counter gives total modulus $N_{\\text{total}} = N_1 \\times N_2$ (e.g., Mod-6 into Mod-10 = Mod-60).",
                "**Finding required flip-flops from frequencies:** Compute $N = f_{\\text{in}} / f_{\\text{out}}$, then find $k = \\lceil \\log_2 N \\rceil$.",
                "**Clock period (time):** Output period stretches by the same factor: $T_{\\text{out}} = N \\cdot T_{\\text{in}}$."
              ],
              "example": "4 toggle JK flip-flops fed by a $64\\text{ kHz}$ clock have $N = 2^4 = 16$, giving $f_{\\text{out}} = 64 / 16 =$ **`4 kHz`**.",
              "problem": "A 4-bit binary ripple counter cascades **4 toggle JK flip-flops** driven by a $64\\text{ kHz}$ square-wave clock. What is the output frequency at the 4th (final) flip-flop?",
              "answer": "**$4\\text{ kHz}$**",
              "walkthrough": "Four cascaded toggle flip-flops divide by $N = 2^4 = 16$: $f_{\\text{out}} = 64\\text{ kHz} / 16 =$ **`4 kHz`** (stage-by-stage: $64 \\to 32 \\to 16 \\to 8 \\to 4\\text{ kHz}$)."
            }
          ],
          "bullets": [
            "**Asynchronous (Ripple) Counter:** Only the 1st flip-flop receives the external clock; each stage clocks the next. Simple wiring, **but** switching delays stack up from stage to stage.",
            "**Synchronous Counter:** Every flip-flop receives the exact same clock wire simultaneously. Faster and cleaner, with zero ripple delay.",
            "**Shift Registers (SISO, SIPO, PISO, PIPO):** A line of D flip-flops that shifts bits one slot per clock tick (S = Serial, P = Parallel, I = In, O = Out). Loading $n$ bits serially takes **$n$ clock pulses**."
          ]
        }
      ]
    },
    {
      "id": "microprocessor-systems",
      "heading": "7. Microprocessor Systems & Computer Architecture",
      "lead": "Understand how the CPU fetches instructions, talks to memory and peripherals, and speeds up execution via pipelining.",
      "blocks": [
        {
          "type": "table",
          "caption": "CPU Building Blocks & Internal Registers (Decision Pair)",
          "headers": [
            "Unit / Register",
            "Exact Job During Fetch–Decode–Execute"
          ],
          "rows": [
            [
              "**ALU** (Arithmetic Logic Unit)",
              "Performs binary arithmetic (`+`, `-`) and bitwise logic (`AND`, `OR`, `XOR`, shifts)."
            ],
            [
              "**Control Unit (CU)**",
              "Decodes the binary opcode and generates timing/control signals across all buses."
            ],
            [
              "**Program Counter (PC)**",
              "Holds the **memory address of the NEXT instruction** to be fetched (updates on jumps/calls)."
            ],
            [
              "**Instruction Register (IR)**",
              "Holds the **current binary instruction opcode** actively being decoded."
            ],
            [
              "**Stack Pointer (SP)**",
              "Points to the **top of the RAM stack** storing subroutine/interrupt return addresses."
            ],
            [
              "**Flag / Status Register**",
              "Stores 1-bit ALU outcome flags (**Zero, Carry, Sign, Overflow**) tested by conditional branches."
            ],
            [
              "**System Buses**",
              "**Address bus** (unidirectional CPU $\\to$ memory), **Data bus** (bidirectional), **Control bus** (Read/Write/IRQ/Clock)."
            ]
          ],
          "problem": "**Decision Pair (PC vs. IR vs. SP):** During an interrupt call inside a microcontroller, which register supplies the **next instruction address**, which holds the **opcode currently being decoded**, and which tracks where the **return address** is pushed in RAM?",
          "answer": "**Program Counter (PC)** holds the next instruction address; **Instruction Register (IR)** holds the current opcode; **Stack Pointer (SP)** tracks the top of the return stack.",
          "walkthrough": "Keep address vs. instruction separate: PC always holds an **address**, whereas IR holds the **instruction bits themselves**."
        },
        {
          "type": "table",
          "caption": "Von Neumann vs. Harvard Architecture (Decision Pair)",
          "headers": [
            "Architecture",
            "Memory & Bus Layout",
            "Strength & Trade-Off"
          ],
          "rows": [
            [
              "**Von Neumann**",
              "**One shared memory** and **one shared bus** for both program instructions and data.",
              "Simpler wiring, but suffers the **Von Neumann bottleneck** (cannot fetch code and read data in the same bus cycle)."
            ],
            [
              "**Harvard**",
              "**Separate instruction memory and data memory** with independent buses.",
              "Fetches the next instruction **simultaneously** while reading/writing data—used in DSPs, PIC/AVR microcontrollers, and modern L1 I-cache/D-cache splits."
            ]
          ],
          "problem": "**Decision Pair (Von Neumann vs. Harvard):** Why do real-time digital signal processors (DSPs) and microcontrollers favor **Harvard architecture** over classic **Von Neumann**?",
          "answer": "**Harvard** separates instruction and data buses so the CPU can fetch instructions and access data **in the same clock cycle**, removing the Von Neumann shared-bus bottleneck.",
          "walkthrough": "Modern desktop CPUs combine both: separate L1 Instruction and L1 Data caches (**Modified Harvard**) backed by unified main RAM (**Von Neumann**)."
        },
        {
          "type": "table",
          "caption": "Microprocessor I/O Transfers: Polling vs. Interrupts vs. DMA",
          "headers": [
            "I/O Method",
            "How Data Moves",
            "Best Use Case & Trade-Off"
          ],
          "rows": [
            [
              "**Polling** (Programmed I/O)",
              "CPU loops continuously checking a peripheral status bit until ready.",
              "Simplest code, but **wastes CPU cycles** waiting on slow peripherals."
            ],
            [
              "**Interrupt-Driven I/O**",
              "CPU runs main code until device asserts **IRQ**, jumping to an **ISR** (Interrupt Service Routine).",
              "Efficient for sporadic events (keyboards, trip alarms, timers), still costs per-byte ISR overhead at high rates."
            ],
            [
              "**DMA** (Direct Memory Access)",
              "Dedicated DMA controller transfers entire data blocks **directly between peripheral and RAM**, bypassing the CPU.",
              "Best for **high-speed bulk streams** (ADC fault recorders, disk/network bursts); CPU only sets up start/count and gets one completion interrupt."
            ]
          ],
          "problem": "**Decision Pair (Polling vs. Interrupts vs. DMA):** A relay microcontroller handles (1) a rare push-button reset press and (2) a continuous $8\\text{ MB/s}$ waveform stream from an ADC to RAM. Which I/O method fits each task?",
          "answer": "**Interrupt-driven I/O** for the rare push-button; **DMA** for the continuous $8\\text{ MB/s}$ ADC stream.",
          "walkthrough": "Polling wastes cycles checking a rarely pressed button, while per-byte interrupts would overload the CPU at $8\\text{ MB/s}$—DMA offloads bulk RAM transfers cleanly."
        },
        {
          "type": "concept",
          "title": "Bus Sizing, Memory Bank Expansion, CPU Speed & Pipelining",
          "body": "Four quantitative microprocessor formulas connect pin counts, chip arrays, clock speed, and pipeline speedup:",
          "formulas": [
            {
              "label": "Address Bus Capacity ($n$-Bit Byte-Addressable CPU)",
              "eq": "\\text{Max Locations} = 2^n \\quad (2^{10}=1\\text{ KiB},\\; 2^{20}=1\\text{ MiB},\\; 2^{30}=1\\text{ GiB})",
              "vars": [
                [
                  "$n$",
                  "number of address bus lines (bits)"
                ],
                [
                  "$2^n$",
                  "maximum directly addressable memory locations (bytes for byte-addressable CPU)"
                ]
              ],
              "steps": [
                "Express the exponent as a sum of $10$s plus a small remainder (e.g., $2^{24} = 2^4 \\times 2^{20} = 16\\text{ MiB}$).",
                "To find required address pins $n$ for a target size, rewrite the size as $2^n$ (or take $\\lceil\\log_2 N\\rceil$)."
              ],
              "variations": [
                "Word-addressable memory multiplies $2^n$ locations by the word width in bytes."
              ],
              "example": "A $24\\text{-bit}$ byte-addressable bus reaches $2^{24} = 2^4 \\times 2^{20} =$ **`16 MiB`**. Addressing $64\\text{ KiB} = 2^6 \\times 2^{10} = 2^{16}$ needs **`16` address lines**.",
              "trap": "Adding 1 address line **doubles** addressable memory—it never adds linearly!",
              "problem": "What maximum RAM can a **$24\\text{-bit}$** byte-addressable address bus reach—and how many address lines are needed to address **$64\\text{ KiB}$** directly?",
              "answer": "**$16\\text{ MiB}$** for 24 bits; **$16$ address lines** for $64\\text{ KiB}$.",
              "walkthrough": "$2^{24} = 2^4 \\times 2^{20} = 16\\text{ MiB}$. Conversely, $64\\text{ KiB} = 2^6 \\times 2^{10} = 2^{16}$, requiring $16$ address lines."
            },
            {
              "label": "Memory Chip Bank Expansion (Depth $\\times$ Width)",
              "eq": "N_{\\text{chips}} = \\left(\\frac{D_{\\text{target}}}{D_{\\text{chip}}}\\right) \\times \\left(\\frac{W_{\\text{target}}}{W_{\\text{chip}}}\\right)",
              "vars": [
                [
                  "$D_{\\text{target}}, D_{\\text{chip}}$",
                  "required and single-chip word depth (e.g., $64\\text{K}$ vs. $16\\text{K}$)"
                ],
                [
                  "$W_{\\text{target}}, W_{\\text{chip}}$",
                  "required and single-chip data bit width (e.g., $8\\text{-bit}$ vs. $4\\text{-bit}$)"
                ]
              ],
              "steps": [
                "Divide target depth by chip depth to get rows (decoded by top address lines).",
                "Divide target bit width by chip bit width to get chips wired in parallel per row.",
                "**Multiply** rows $\\times$ columns for total chips."
              ],
              "variations": [
                "Number of decoder select inputs needed for $R$ depth rows is $\\lceil \\log_2 R \\rceil$."
              ],
              "example": "Building a $64\\text{K} \\times 8$ memory bank from $16\\text{K} \\times 4$ chips takes $(64/16) \\times (8/4) = 4 \\times 2 =$ **`8 chips`**.",
              "trap": "Never ADD depth and width factors ($4 + 2 = 6$ is wrong)—memory arrays always **multiply**!",
              "problem": "How many **$16\\text{K} \\times 4\\text{-bit}$** SRAM chips are required to assemble a **$64\\text{K} \\times 8\\text{-bit}$** memory bank?",
              "answer": "**$8$ chips** ($4$ rows deep $\\times$ $2$ chips wide).",
              "walkthrough": "Depth ratio $= 64\\text{K}/16\\text{K} = 4$; width ratio $= 8/4 = 2$. Total chips $= 4 \\times 2 = 8$."
            },
            {
              "label": "CPU Execution Time & MIPS Performance",
              "eq": "T_{\\text{exec}} = \\frac{\\text{IC} \\times \\text{CPI}}{f_{\\text{clk}}}, \\quad \\text{MIPS} = \\frac{f_{\\text{clk}}}{\\text{CPI} \\times 10^6}",
              "vars": [
                [
                  "$\\text{IC}$",
                  "total dynamic instruction count executed"
                ],
                [
                  "$\\text{CPI}$",
                  "average clock cycles per instruction"
                ],
                [
                  "$f_{\\text{clk}}$",
                  "CPU clock frequency in Hz"
                ]
              ],
              "steps": [
                "Multiply $\\text{IC} \\times \\text{CPI}$ to find total clock cycles.",
                "Divide total clock cycles by clock frequency $f_{\\text{clk}}$ (in Hz) to get $T_{\\text{exec}}$ in seconds.",
                "Divide $f_{\\text{clk}}$ (in MHz) by CPI to get throughput in MIPS."
              ],
              "variations": [
                "Notice $\\text{IC} / (T_{\\text{exec}} \\times 10^6)$ gives the exact same MIPS."
              ],
              "example": "A $100\\text{ MHz}$ CPU executing $5 \\times 10^6$ instructions at $\\text{CPI} = 2.0$ takes $T_{\\text{exec}} = (5 \\times 10^6)(2.0)/(100 \\times 10^6) =$ **`0.10 s`** at **`50 MIPS`**.",
              "trap": "Higher **CPI** means MORE cycles per instruction (slower!), so CPI multiplies $T_{\\text{exec}}$ and divides MIPS.",
              "problem": "A **$100\\text{ MHz}$** processor executes **$5.0 \\times 10^6$ instructions** with an average **$\\text{CPI} = 2.0$**. Find total execution time **$T_{\\text{exec}}$** and **MIPS**.",
              "answer": "**$T_{\\text{exec}} = 0.10\\text{ s}$** ($100\\text{ ms}$) and **$50\\text{ MIPS}$**.",
              "walkthrough": "$T_{\\text{exec}} = (5\\times 10^6 \\times 2.0)/(100\\times 10^6) = 0.10\\text{ s}$; $\\text{MIPS} = 100 / 2.0 = 50\\text{ MIPS}$."
            },
            {
              "label": "RISC vs. CISC & $k$-Stage Pipeline Cycles / Speedup",
              "eq": "C_{\\text{piped}} = k + (N - 1), \\quad S = \\frac{k \\cdot N}{k + N - 1}",
              "vars": [
                [
                  "$k$",
                  "number of equal pipeline stages (e.g., Fetch, Decode, Execute, Writeback)"
                ],
                [
                  "$N$",
                  "total number of consecutive instructions executed"
                ],
                [
                  "$S$",
                  "pipeline speedup over an unpipelined CPU taking $k\\cdot N$ cycles"
                ]
              ],
              "steps": [
                "First instruction takes $k$ cycles to fill and finish; the remaining $(N - 1)$ instructions exit at 1 per clock cycle.",
                "Compute unpipelined cycles $k \\cdot N$ and divide by $k + (N - 1)$ for speedup $S$."
              ],
              "variations": [
                "**RISC** (fixed-length load/store instructions) pipelines cleanly, whereas **CISC** uses variable-length multi-cycle instructions.",
                "Pipelining raises **throughput** (instructions/sec), NOT single-instruction latency—and real pipelines face **data, control (branch), and structural hazards**."
              ],
              "example": "A $4\\text{-stage}$ pipeline running $N = 50$ instructions takes $4 + 49 =$ **`53 cycles`** vs. $4 \\times 50 = 200$ unpipelined, giving speedup $S = 200/53 =$ **`3.77×`**.",
              "trap": "Use $k + (N - 1)$, never $k + N$—verify on $N = 1$ instruction, which must take exactly $k$ cycles!",
              "problem": "An ideal **$4\\text{-stage}$** pipelined CPU runs **$N = 50$ instructions** with zero stalls. How many clock cycles does it take versus unpipelined ($4$ cycles/instruction), and what is its speedup?",
              "answer": "**$53$ cycles** (vs. $200$ unpipelined); speedup **$3.77\\times$**.",
              "walkthrough": "$C_{\\text{piped}} = 4 + (50 - 1) = 53$ cycles; $S = (4 \\times 50) / 53 = 200 / 53 \\approx 3.77\\times$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "8. Glossary & High-Frequency Exam Contrasts",
      "lead": "High-yield computer-architecture terms, hardware quirks, and real-world digital engineering facts that board exams love to slip into objective questions.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Computer Architecture & Digital Logic Deep Cuts",
          "intro": "Each card translates one favorite exam side-topic into everyday English, connects it to real hardware or software, and flags the exact wording trap to watch out for.",
          "items": [
            {
              "term": "Compiler vs. Interpreter vs. Assembler & Linker",
              "tag": "Translators",
              "meaning": "A **Compiler** translates an entire high-level program (like C) into 1s and 0s before running it. An **Interpreter** translates and runs code one line at a time (like Python). An **Assembler** turns low-level Assembly shorthand (`ADD`, `MOV`) into machine code. A **Linker** stitches separate compiled object files and pre-built libraries (like `printf`) into one final runnable program.",
              "application": "Microcontrollers inside protective relays run compiled, linked machine code so trips happen in microseconds; test engineers use Python interpreters to tweak lab automation scripts on the fly.",
              "twist": "Exams love asking which tool combines object files (`.obj`/`.o`) and libraries into an executable: the answer is the **Linker** (not the compiler!), and a missing function body causes a **linker error**.",
              "problem": "Which build tool combines separate compiled object files (`.obj`/`.o`) and standard libraries like `printf` into one executable—and what error occurs if a referenced function body is missing?",
              "answer": "**Linker** (causes a **linker error**, not a compiler syntax error)."
            },
            {
              "term": "Volatile (RAM) vs. Non-Volatile Memory (ROM, EEPROM & Flash)",
              "tag": "Memory Types",
              "meaning": "**Volatile** memory (**RAM**) needs continuous power and wipes clean the moment electricity shuts off. **Non-volatile** memory keeps data with power OFF: **ROM** is factory-fixed, **EEPROM** can be electrically erased one byte at a time, and **Flash** erases and rewrites data in fast multi-byte blocks.",
              "application": "Computers load active apps into RAM for speed, while SSDs, USB drives, and PLC (Programmable Logic Controller) logic live in Flash or EEPROM so settings survive power outages.",
              "twist": "Both **EEPROM** and **Flash** are non-volatile and electrically erasable—the classic exam difference is erase size: EEPROM erases **byte-by-byte**, while Flash erases **block/sector-by-sector**.",
              "problem": "Both **EEPROM** and **Flash** are electrically erasable non-volatile memories. What is the key hardware difference in how they erase data?",
              "answer": "**EEPROM** erases **byte-by-byte**, whereas **Flash** erases in fast **multi-byte blocks/sectors**."
            },
            {
              "term": "SRAM vs. DRAM (Flip-Flops vs. Refreshing Capacitors)",
              "tag": "RAM Hardware",
              "meaning": "**SRAM** (Static RAM) stores each bit in a tiny flip-flop circuit (usually 6 transistors), holding data steadily while powered. **DRAM** (Dynamic RAM) stores each bit as charge on a microscopic capacitor (1 transistor + 1 capacitor) that slowly leaks, so hardware must **periodically refresh** (recharge) it every few milliseconds.",
              "application": "Fast, pricey **SRAM** sits right inside the CPU as **L1/L2/L3 cache**; compact, cheaper **DRAM** provides gigabytes of main system memory (DDR RAM sticks).",
              "twist": "Both SRAM and DRAM are **volatile** (both wipe clean when power turns off!). \"Static\" only means SRAM needs **no periodic refresh**—never mistake it for non-volatile memory.",
              "problem": "Why is L1/L2 CPU cache built from **SRAM** while main system memory uses **DRAM**—and does \"Static\" mean SRAM keeps data after power is turned off?",
              "answer": "**SRAM** uses 6-transistor latches (no refresh needed, ultra-fast); **DRAM** uses leaky capacitors (needs constant refresh, denser/cheaper). **Both are volatile** and erase on power-off!"
            },
            {
              "term": "Stack vs. Heap Memory & Pass-by-Value vs. Pass-by-Reference",
              "tag": "C Memory",
              "meaning": "As an everyday analogy (not literal chip wiring), the **Stack** is an automatic tray pile that creates and clears local variables as functions start and return, while the **Heap** is an open warehouse where your code manually requests space (`malloc`) and gives it back (`free`). **Pass-by-value** hands a function a disposable copy; **pass-by-reference** (using pointers `&x` and `*p` in C) passes the variable's address so the function alters the original.",
              "application": "Short-lived loop variables live on the fast Stack; large sensor logs whose size is unknown until runtime live on the Heap.",
              "twist": "Runaway recursion fills the Stack and triggers a **stack overflow**; forgetting `free()` on Heap memory causes a **memory leak**; passing an array name in C automatically passes its address, modifying the caller's original array.",
              "problem": "What error happens when runaway recursion fills the **Stack**, versus forgetting to `free()` memory allocated on the **Heap**?",
              "answer": "Runaway recursion causes a **stack overflow**; unfreed Heap allocations cause a **memory leak**."
            },
            {
              "term": "Little-Endian vs. Big-Endian Byte Order",
              "tag": "Byte Order",
              "meaning": "Multi-byte numbers (like the 2-byte hex number `0x1234`) can sit in memory in two byte orders: **Big-Endian** puts the **most significant** (biggest-value) byte `0x12` at the lowest address first, while **Little-Endian** puts the **least significant** byte `0x34` at the lowest address first.",
              "application": "Most PCs and phones (x86-64 and typical ARM processors) store numbers in **Little-Endian**, whereas Internet packets (TCP/IP) and industrial Modbus registers transmit bytes in **Big-Endian**.",
              "twist": "Endianness only reverses the order of **whole bytes**, NOT the bits inside each byte—and **Network Byte Order is always Big-Endian**.",
              "problem": "When storing the 2-byte value `0x1234` in memory, which byte sits at the lowest address in **Little-Endian** (PCs) versus **Big-Endian** (TCP/IP network packets)?",
              "answer": "**Little-Endian** puts the least-significant byte **`0x34`** first; **Big-Endian** (Network Byte Order) puts the most-significant byte **`0x12`** first."
            },
            {
              "term": "ASCII (7-Bit) vs. Extended ASCII vs. Unicode (UTF-8)",
              "tag": "Text Codes",
              "meaning": "Computers store letters by giving each character a number. **Standard ASCII** uses **7 bits** ($2^7 = 128$ codes: English letters, digits, punctuation, control keys). **Extended ASCII** uses **8 bits** ($2^8 = 256$ codes). **Unicode** assigns a unique code to nearly every world alphabet and emoji, and **UTF-8** encodes it in 1–4 bytes while keeping standard ASCII identical in 1 byte.",
              "application": "Older serial monitors and PLC displays use 7-bit/8-bit ASCII, while modern websites, JSON files, and operating systems use **UTF-8** so symbols like `₱` and `Ω` render cleanly anywhere.",
              "twist": "Memorize three anchor ASCII numbers: `'0'` = 48, `'A'` = 65, `'a'` = 97 (lowercase is always uppercase + 32—a single bit flip!). And standard ASCII is strictly **7 bits (128 chars)**, not 8.",
              "problem": "How many bits does **Standard ASCII** use, and what decimal offset separates uppercase `'A'` (`65`) from lowercase `'a'` (`97`)?",
              "answer": "**7 bits** ($128$ characters); lowercase is always **uppercase + 32** (`'0'=48, 'A'=65, 'a'=97`)."
            },
            {
              "term": "Why 2's Complement Beat Signed-Magnitude & 1's Complement",
              "tag": "Signed Binary",
              "meaning": "Signed-Magnitude (a separate sign bit) and 1's Complement (flipping every bit) both suffered from **two confusing zeros** (`+0` and `-0`) and needed extra subtraction circuits. **2's Complement** (flip all bits, then add `1`) has **only ONE zero** (`0000...0`) and lets the CPU compute $A - B$ by simply adding $A + (-B)$ with the exact same adder hardware.",
              "application": "Virtually every modern CPU, DSP, and microcontroller Arithmetic Logic Unit (ALU) uses 2's complement so one simple adder handles both positive and negative math at full speed.",
              "twist": "Because there is no wasted `-0`, an $n$-bit 2's complement range always reaches **one step further on the negative side**: $-2^{n-1}$ to $+(2^{n-1} - 1)$ (for 8 bits: `-128` to `+127`, NOT `-127` to `+127`).",
              "problem": "What are the two hardware reasons modern CPUs use **2's complement** instead of **signed-magnitude** or **1's complement**?",
              "answer": "It has **strictly ONE zero** (no `+0`/`-0` duplicate) and lets **one standard adder** perform both signed addition and subtraction cleanly."
            },
            {
              "term": "Gray Code in Rotary Shaft Encoders",
              "tag": "Sensors",
              "meaning": "In normal binary, stepping from `7` (`0111`) to `8` (`1000`) flips **4 bits simultaneously**. In **Gray code** (a unit-distance code), every consecutive step flips **only 1 single bit**—never two or more at the same time.",
              "application": "Absolute **rotary shaft encoders** on servo motors, robot joints, and wind turbines print Gray-code rings on a spinning disc. If the shaft pauses right on a boundary, only 1 optical sensor is borderline, so the reading is either the old angle or the next angle—never a wild glitch jump.",
              "twist": "Gray code is **unweighted** (unlike 8421 BCD, bit positions have no fixed 8-4-2-1 weights)—and Karnaugh map headers (`00, 01, 11, 10`) are literally 2-bit Gray code!",
              "problem": "Why do absolute rotary shaft encoders on motors and robots use **Gray code** instead of standard binary?",
              "answer": "Because adjacent Gray-code steps differ by **only 1 single bit**, preventing wild multi-bit reading glitches right on a sensor boundary."
            },
            {
              "term": "Moore vs. Mealy Finite State Machines (FSM)",
              "tag": "State Machines",
              "meaning": "A **Finite State Machine** is a clocked controller that moves through fixed states (like traffic lights or elevators). In a **Moore machine**, outputs depend **ONLY on the current state**. In a **Mealy machine**, outputs depend on **both the current state AND the current inputs**.",
              "application": "Industrial safety interlocks and traffic controllers often use **Moore** outputs so relays never chatter mid-cycle; fast serial protocol receivers use **Mealy** designs to react immediately with fewer flip-flops.",
              "twist": "A **Mealy** machine usually needs **fewer states** and responds **1 clock cycle faster**, but input noise can glitch its output right away; a **Moore** output changes cleanly only on clock edges.",
              "problem": "How do **Moore** and **Mealy** finite state machines differ in what controls their output—and which one can pass an input glitch straight to the output between clock edges?",
              "answer": "**Moore** output depends **only on current state** (glitch-free, updates on clock edges); **Mealy** output depends on **current state AND current input** (faster reaction, but input glitches can leak through)."
            },
            {
              "term": "Propagation Delay, Fan-Out & Noise Margin",
              "tag": "Gate Limits",
              "meaning": "Real logic chips have physical limits: **Propagation Delay ($t_{pd}$)** is the tiny nanosecond lag between an input changing and the output updating; **Fan-Out** is the maximum number of standard gate inputs one output can safely drive; **Noise Margin** is the largest stray interference voltage a gate can absorb without misreading a `0` as a `1`.",
              "application": "Chip designers sum delays along the slowest chain of gates (the critical path) to set maximum clock speed ($f_{\\max} \\le 1/t_{\\text{crit}}$), and favor **CMOS** over older **TTL** logic in electrically noisy substations for higher fan-out and wider noise margins.",
              "twist": "Do not confuse **Fan-In** (number of inputs entering one gate) with **Fan-Out** (number of downstream gate inputs driven by one output)—exceeding fan-out pulls output voltages into the invalid zone.",
              "problem": "What is the difference between **Fan-In** and **Fan-Out** of a digital logic gate, and what does **Noise Margin** measure?",
              "answer": "**Fan-In** = number of inputs entering one gate; **Fan-Out** = max downstream gate inputs one output can safely drive; **Noise Margin** = max stray voltage tolerated without misreading `0`/`1`."
            },
            {
              "term": "JK Flip-Flop Race-Around Condition & Master-Slave Fix",
              "tag": "Timing Quirk",
              "meaning": "In a simple level-triggered JK latch set to toggle ($J = K = 1$), if the clock stays HIGH longer than the gate's propagation delay ($t_{\\text{pulse}} > t_{pd}$), the output feeds back and **toggles wildly back and forth** (`0 -> 1 -> 0 -> 1...`) during a single pulse, leaving an unpredictable result called the **race-around condition**.",
              "application": "Real counters and CPU registers eliminate race-around using **edge-triggered** flip-flops (which sample inputs only on the razor-thin clock transition) or **Master-Slave** flip-flops (two cascaded stages clocked on opposite halves of the pulse).",
              "twist": "Race-around happens specifically in a **level-triggered JK flip-flop** when **$J = K = 1$** and **$t_{\\text{pulse}} > t_{pd}$**—never confuse it with the **SR invalid state ($S = R = 1$)**!",
              "problem": "Under what exact conditions does the **race-around condition** happen in a JK flip-flop, and how do real chips prevent it?",
              "answer": "In a **level-triggered JK flip-flop** with **$J = K = 1$** and **$t_{\\text{pulse}} > t_{pd}$**; fixed using **edge-triggered** or **Master-Slave** flip-flops."
            },
            {
              "term": "Synchronous vs. Asynchronous (Ripple) Counters",
              "tag": "Counters",
              "meaning": "In an **Asynchronous (Ripple) counter**, only the first flip-flop gets the main clock wire and each output clocks the next stage—like falling dominoes (analogy only). In a **Synchronous counter**, **every** flip-flop shares one common clock wire and updates together at the exact same instant.",
              "application": "Low-power digital watches and basic frequency dividers use simple ripple counters, while high-speed CPU timers and precision frequency meters use synchronous counters so all bits stay aligned.",
              "twist": "In an $n$-bit **ripple counter**, switching delays pile up to $n \\cdot t_{pd}$ (capping clock speed at $f_{\\max} = 1/(n\\,t_{pd})$) and produce brief **decoding glitches**; a **synchronous counter** avoids ripple delay at the cost of extra steering gates.",
              "problem": "Why is an $n$-bit **synchronous counter** faster and cleaner than an $n$-bit **asynchronous (ripple) counter**?",
              "answer": "A **synchronous counter** clocks all flip-flops simultaneously on one shared wire, avoiding the cumulative $n \\cdot t_{pd}$ delay and decoding glitches of a ripple counter."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
