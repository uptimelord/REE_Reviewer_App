window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-09",
  "subject": "ESAS",
  "code": "ESAS 09",
  "title": "Computer Programming, Microprocessors & Logic Circuits",
  "subtitle": "From C code tracing and binary arithmetic to Boolean algebra, Karnaugh maps, flip-flops, counters, finite state machines, and microprocessor architecture.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 09",
  "readMinutes": 26,
  "practiceHash": "#/ESAS/Computer%20Programming%20%26%20Logic%20Circuits",
  "intro": "Starts from the fundamentals with no prior programming or digital-electronics background assumed. Part 1 explains how computers run code and how to trace C programs line by line. Part 2 covers number systems, logic gates, Boolean algebra, Karnaugh maps, adders, flip-flops, counters, and state machines. Part 3 develops **Microprocessor Systems**—registers, Von Neumann versus Harvard architecture, polling versus interrupts versus Direct Memory Access (DMA), memory bus sizing, and pipelining.",
  "sections": [
    {
      "id": "how-computers-work",
      "heading": "1. How a Computer Runs Code (Hardware, Flowcharts & Errors)",
      "lead": "At its core, a computer is an ultra-fast electronic switchboard that follows a written sequence of instructions one step at a time.",
      "blocks": [
        {
          "type": "concept",
          "title": "Memory Basics: RAM vs. ROM & What Happens at Startup",
          "body": "Inside every computer, information lives in two very different categories of memory. As an everyday analogy (not literal circuit wiring), **Random Access Memory (RAM)** is like your active desk surface: it is fast to read and write while you work, yet everything on it vanishes the moment electrical power shuts off (**volatile memory**). **Read-Only Memory (ROM)** and **Flash memory** are like a printed handbook sitting on a shelf: they keep their contents safely stored even when power is completely disconnected (**non-volatile memory**).",
          "bullets": [
            "**Basic Input/Output System (BIOS) / Unified Extensible Firmware Interface (UEFI):** Permanent startup firmware stored inside non-volatile ROM or Flash memory. The moment you press the power button, the processor wakes up and runs this firmware first.",
            "**Power-On Self-Test (POST):** The quick hardware health check that BIOS or UEFI executes immediately at startup to verify that memory, keyboard, and storage drives respond before loading the Operating System (OS).",
            "**Central Processing Unit (CPU) Cache:** Tiny, ultra-fast volatile memory placed right beside the processor core so the CPU can grab frequently used instructions and data without waiting for slower main RAM."
          ],
          "variations": [
            "**Power-outage exam question:** Both **Random Access Memory (RAM)** and **CPU Cache** are volatile and erase immediately when power fails; **Read-Only Memory (ROM)**, **Flash**, **Solid-State Drives (SSDs)**, and **Hard Disk Drives (HDDs)** are non-volatile and preserve their stored bits.",
            "**Startup sequence question:** The standard boot chain always follows this exact order: Power ON $\\to$ **BIOS/UEFI** wakes up from non-volatile ROM/Flash $\\to$ **POST** tests core hardware $\\to$ the **Operating System (OS)** loads from storage into main RAM."
          ],
          "example": "A student is typing an unsaved lab report when a circuit breaker trips and cuts power. The unsaved edits vanish because active documents sit in **RAM** (volatile memory), yet the laptop still knows how to boot once electricity returns because its **BIOS/UEFI** firmware resides in **ROM/Flash** (non-volatile memory).",
          "problem": "A student is editing an unsaved report when the circuit breaker trips and power cuts out. Which memory loses the unsaved edits immediately, and which memory keeps the startup instructions so the computer can still boot next time?",
          "answer": "**RAM** loses the unsaved edits (volatile); **ROM / Flash** keeps the **BIOS/UEFI** startup firmware (non-volatile).",
          "walkthrough": "Start by separating **volatile** memory from **non-volatile** memory. While you type an unsaved report, the word processor holds your live edits inside **Random Access Memory (RAM)** (and briefly inside **Central Processing Unit (CPU) Cache**). Because both RAM and CPU Cache are volatile, losing electrical power drains their circuits immediately and wipes out any unsaved text. By contrast, the computer's permanent startup firmware—**Basic Input/Output System (BIOS)** or **Unified Extensible Firmware Interface (UEFI)**, which performs the **Power-On Self-Test (POST)**—is stored in **non-volatile Read-Only Memory (ROM) or Flash memory**, so those boot instructions survive the outage and restart the machine cleanly once power returns."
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
              "Marks the beginning (`Start`) and ending (`End`) points of the flowchart."
            ],
            [
              "**Parallelogram**",
              "Input / Output (I/O)",
              "Reads data from a keyboard or sensor (`Input x`) or displays/prints results (`Print y`)."
            ],
            [
              "**Rectangle**",
              "Process / Calculation",
              "Performs arithmetic, variable updates, or assignments (`total = a + b`)."
            ],
            [
              "**Diamond**",
              "Decision (Yes / No question)",
              "Tests a true-or-false condition (`Is I > 100?`) with two labeled outgoing branches: Yes (True) and No (False)."
            ],
            [
              "**Circle**",
              "On-page Connector",
              "Connects two separated flowlines on the same page without crossing wires."
            ],
            [
              "**Arrows**",
              "Flowlines",
              "Shows the exact direction and sequence of execution from one box to the next."
            ]
          ],
          "note": "Board exams frequently try to swap **Parallelogram** (Input/Output) and **Diamond** (Decision). Remember the shape cue: a Diamond has sharp corners pointing outward in different directions—just like a Yes/No fork in the road.",
          "problem": "While drawing an ANSI program flowchart for an overcurrent protection routine, which standard shape must you draw for the test `if (I > 100)` versus the output step `Print \"TRIP\"`?",
          "answer": "**Diamond** for `if (I > 100)` (Decision); **Parallelogram** for `Print \"TRIP\"` (Input/Output).",
          "walkthrough": "Under American National Standards Institute (ANSI) flowchart rules, every shape has one dedicated role. First, `if (I > 100)` asks a true-or-false question that splits program execution onto either a Yes path or a No path, so it must be drawn inside a **Diamond** (Decision symbol). Second, `Print \"TRIP\"` sends a message out from the program to a display or alarm terminal, which is an **Input/Output (I/O)** operation and therefore must be drawn inside a slanted **Parallelogram** (whereas a Rectangle is reserved for internal math or assignments)."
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
              "Reads your **entire** high-level source code file and translates all of it into binary machine code (1s and 0s) before the program runs. Produces very fast executables.",
              "C, C++"
            ],
            [
              "**Interpreter**",
              "Reads, translates, and executes your high-level code **one line at a time** while the program is running. Great for quick testing, though slower during heavy loops.",
              "Python, JavaScript"
            ],
            [
              "**Assembler**",
              "Translates low-level Assembly language mnemonics (such as `ADD`, `SUB`, or `MOV`) directly one-to-one into hardware machine opcodes.",
              "Microcontroller and CPU Assembly"
            ]
          ],
          "problem": "How does a **Compiler** (used by C/C++) differ from an **Interpreter** (used by Python) and an **Assembler** when turning source code into machine 1s and 0s?",
          "answer": "A **Compiler** translates the entire high-level program before running; an **Interpreter** translates and runs one line at a time; an **Assembler** translates low-level Assembly mnemonics (`ADD`, `MOV`).",
          "walkthrough": "Compare all three translators by **what language they read** and **when translation happens**. Both a **Compiler** and an **Interpreter** read human-friendly high-level languages, but a **Compiler** (like C or C++) converts the entire program into a standalone binary executable upfront—catching grammar errors first and running at top hardware speed afterward. An **Interpreter** (like Python) translates and executes code line by line on the fly, which makes interactive debugging easy at the cost of slower loop speed. An **Assembler** works one level lower: it maps short processor-specific Assembly mnemonics (like `ADD` or `MOV`) directly into binary machine opcodes."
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
              "Before the program runs (compile time)",
              "You violated the programming language's grammar rules—such as missing a semicolon `;`, leaving out a closing brace `}`, or misspelling `printf`. The compiler refuses to build the program."
            ],
            [
              "**Runtime Error**",
              "While the program is running",
              "The grammar passed compilation, so the program launched—then crashed midway because of an illegal operation, such as dividing by `0` or accessing invalid memory."
            ],
            [
              "**Logic Error**",
              "Program finishes cleanly, wrong output",
              "There are zero compiler warnings and zero crashes, yet the final answer is wrong because your formula or step sequence was flawed (such as typing `+` instead of `-` in a voltage-drop equation)."
            ]
          ],
          "problem": "A C voltage-drop program compiles with zero warnings and finishes running without crashing, yet prints `248 V` instead of `212 V` because the programmer typed `+` instead of `-`. What type of programming error is this?",
          "answer": "**Logic error**.",
          "walkthrough": "Eliminate each error category in chronological order. First, the C compiler built the program with zero warnings, which proves the code obeyed all grammar rules—so it is **not a syntax error**. Second, the executable ran from start to finish without freezing or crashing (for instance, no division by zero occurred)—so it is **not a runtime error**. Third, the program silently produced `248 V` instead of `212 V` because the programmer wrote the wrong arithmetic sign (`+` instead of `-`). A program that compiles and completes normally yet computes the wrong result always has a **logic error**."
        },
        {
          "type": "table",
          "caption": "Computer History & Electronic Generations (Abacus to Microprocessors)",
          "headers": [
            "Era / Generation",
            "Key Hardware Milestone",
            "Size, Power & Programming Shift"
          ],
          "rows": [
            [
              "**Pre-Electronic Pioneers**",
              "**Abacus** (c. 2400 BCE beads-on-rods counter); **Charles Babbage** (1820s–1830s **Difference Engine** & programmable **Analytical Engine**)",
              "Manual/mechanical gears—no electricity. Babbage is called the *Father of the Computer*; **Ada Lovelace** wrote the first published algorithm for his Analytical Engine."
            ],
            [
              "**1st Generation** (1940s–1950s)",
              "**Vacuum Tubes** (e.g., ENIAC, UNIVAC)",
              "Room-sized, fragile, generated massive heat and power draw; programmed in raw binary **machine language** with punched cards."
            ],
            [
              "**2nd Generation** (late 1950s–early 1960s)",
              "**Transistors** (replacing bulky glass vacuum tubes)",
              "Much smaller, cooler, faster, and more reliable; shifted to **Assembly language** and early high-level languages (FORTRAN, COBOL)."
            ],
            [
              "**3rd Generation** (mid-1960s–1970s)",
              "**Integrated Circuits (ICs)** (many transistors etched onto one silicon chip)",
              "Dramatic miniaturization and speed leap; introduced keyboards, monitors, and early multi-user **Operating Systems (OS)**."
            ],
            [
              "**4th Generation** (1971–present)",
              "**Microprocessors** (VLSI / ULSI — Very / Ultra Large-Scale Integration, placing an entire CPU on one chip, e.g., Intel 4004)",
              "Desktop personal computers, laptops, smartphones, and embedded microcontrollers inside relays and appliances."
            ]
          ],
          "note": "Many textbooks list a **5th Generation** centered on **parallel computing, neural chips, and Artificial Intelligence (AI)**.",
          "problem": "Place the four electronic computer generations in exact chronological order by switching device, and identify who designed the mechanical **Analytical Engine** versus the ancient manual **Abacus**.",
          "answer": "**Vacuum Tubes $\\to$ Transistors $\\to$ Integrated Circuits (ICs) $\\to$ Microprocessors (VLSI/ULSI)**. **Charles Babbage** designed the Analytical Engine; the **Abacus** is the ancient beads-on-rods manual calculator.",
          "walkthrough": "Memorize the physical shrinking chain of electronic switches from largest to smallest: **1st Generation = Vacuum Tubes** (hot glowing glass bulbs, room-sized machines like ENIAC), **2nd Generation = Transistors** (solid-state semiconductor switches), **3rd Generation = Integrated Circuits (ICs)** (combining many transistors onto a single silicon chip), and **4th Generation = Microprocessors** (packing an entire Central Processing Unit onto one Very/Ultra Large-Scale Integration chip). Before electronics existed, the **Abacus** enabled manual bead arithmetic, while **Charles Babbage** conceived the mechanical programmable **Analytical Engine** (establishing input, mill/processor, store/memory, and output concepts)."
        },
        {
          "type": "table",
          "caption": "Classic Programming Language Roles (FORTRAN through SQL)",
          "headers": [
            "Language",
            "Full Name (Origin)",
            "Primary Role & Board-Exam Trigger Words"
          ],
          "rows": [
            [
              "**FORTRAN**",
              "*Formula Translation* (1957)",
              "**Scientific, engineering, and heavy numerical computation** (matrix solvers, power-flow, finite-element math)."
            ],
            [
              "**COBOL**",
              "*Common Business-Oriented Language* (1959)",
              "**Business data processing**, banking, payroll, billing, and legacy enterprise ledgers."
            ],
            [
              "**BASIC**",
              "*Beginner's All-purpose Symbolic Instruction Code* (1964)",
              "**Teaching beginners** and early personal microcomputers (simple English-like syntax)."
            ],
            [
              "**LISP & PROLOG**",
              "*List Processing* (1958) & *Programming in Logic* (1972)",
              "**Artificial Intelligence (AI)**, symbolic reasoning, logic rules, and expert systems."
            ],
            [
              "**C**",
              "Bell Labs systems language (1972)",
              "**Systems programming**, Operating System kernels, device drivers, and **embedded microcontrollers** (close to hardware, fast, portable)."
            ],
            [
              "**SQL**",
              "*Structured Query Language* (1970s)",
              "**Relational databases** — creating tables and querying, inserting, updating, or filtering stored records (`SELECT`, `WHERE`, `JOIN`)."
            ]
          ],
          "problem": "Match each project to its classic programming language: (a) a bank's mainframe payroll system, (b) a scientific differential-equation solver, (c) a rule-based AI fault-diagnosis expert system, (d) an embedded protective-relay firmware, and (e) querying outage records in a relational database.",
          "answer": "(a) **COBOL**, (b) **FORTRAN**, (c) **PROLOG or LISP**, (d) **C**, and (e) **SQL**.",
          "walkthrough": "Tie each language acronym straight to the problem domain it was built to solve: (a) **COBOL** (*Common Business-Oriented Language*) handles massive **business payroll, banking, and accounting** records; (b) **FORTRAN** (*Formula Translation*) excels at **scientific and engineering math**; (c) **LISP** (*List Processing*) and **PROLOG** (*Programming in Logic*) are the classic **Artificial Intelligence (AI)** languages for symbolic reasoning and rule-based expert systems; (d) **C** gives direct low-level memory and hardware control, making it dominant in **systems and embedded microcontroller firmware**; and (e) **SQL** (*Structured Query Language*) queries and manages **relational databases** (while **BASIC**—*Beginner's All-purpose Symbolic Instruction Code*—was designed for introductory teaching)."
        },
        {
          "type": "table",
          "caption": "Data Structures & Operating System Failure Modes (Stack, Queue, Thrashing & Deadlock)",
          "headers": [
            "Concept",
            "Rule / Everyday Analogy (analogy only)",
            "Where It Shows Up in Computing"
          ],
          "rows": [
            [
              "**Stack — LIFO** (Last-In, First-Out)",
              "Add (**push**) and remove (**pop**) at the **same top end**. Analogy only (not literal memory wiring): like a spring-loaded stack of cafeteria plates—the last plate placed on top is the first one lifted off.",
              "CPU **function-call stack**, recursion return addresses, **Undo (`Ctrl+Z`)** history, and expression parsing."
            ],
            [
              "**Queue — FIFO** (First-In, First-Out)",
              "Add (**enqueue**) at the **back** and remove (**dequeue**) at the **front**. Analogy only: like a single grocery checkout line—the first person in line gets served first.",
              "**Printer job spooling**, network packet buffers, keyboard buffers, and **fair OS task scheduling**."
            ],
            [
              "**OS Thrashing**",
              "When active programs demand more **Random Access Memory (RAM)** than physically exists, the **Operating System (OS)** spends nearly all its time **swapping virtual-memory pages** between RAM and slower disk storage instead of running instructions.",
              "Total CPU productivity **collapses** sharply even though disk activity hits 100%; fixed by **closing programs, reducing multiprogramming degree, or adding RAM**."
            ],
            [
              "**OS Deadlock**",
              "Two or more processes freeze **forever**, each holding one resource and waiting for a resource held by another. Analogy only: two cars stuck nose-to-nose on a one-lane bridge—neither can advance until one backs up.",
              "Requires all **4 Coffman conditions** simultaneously: (1) **Mutual Exclusion**, (2) **Hold and Wait**, (3) **No Preemption**, and (4) **Circular Wait**. Break any one condition to prevent deadlock."
            ]
          ],
          "problem": "Suppose you push `A`, then `B`, then `C` into a **Stack (LIFO)** versus inserting `A`, `B`, `C` into a **Queue (FIFO)**: what exact order do items come out? Also contrast **OS Thrashing** against **OS Deadlock**.",
          "answer": "**Stack (LIFO):** `C, B, A`. **Queue (FIFO):** `A, B, C`. **Thrashing** is excessive RAM-to-disk paging collapsing throughput; **Deadlock** is permanent mutual waiting (requires all 4 Coffman conditions).",
          "walkthrough": "Trace each container rule carefully: (1) In a **Stack (Last-In, First-Out / LIFO)**, `A` sits at the bottom, `B` in the middle, and `C` on top; popping removes from the **top** every time, so items exit in reverse order: **`C`, then `B`, then `A`**. (2) In a **Queue (First-In, First-Out / FIFO)**, `A` enters the front first, followed by `B` and `C` behind it; dequeuing removes from the **front**, so items exit in arrival order: **`A`, then `B`, then `C`**. (3) For Operating System (OS) failures: **Thrashing** happens when RAM is overloaded and the OS constantly swaps virtual-memory pages to and from disk, doing almost zero real computing; **Deadlock** happens when processes freeze permanently in a circular wait—each holding one locked resource while waiting for another—which occurs only when Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait all hold at once."
        },
        {
          "type": "concept",
          "title": "Searching Speed: Linear Search vs. Binary Search ($O(\\log_2 n)$)",
          "body": "When searching for one record inside a list of $n$ items, **Linear Search** checks elements one by one from start to finish (taking up to $n$ checks, written $O(n)$). **Binary Search** requires the list to be **already sorted**: it inspects the exact **middle** element and immediately throws away the half that cannot hold the target, cutting the search space in **half** on every single step—like opening a thick paper dictionary near the middle instead of reading from page 1 (an analogy only, not literal silicon logic).",
          "formulas": [
            {
              "label": "Binary Search Worst-Case Comparisons ($O(\\log_2 n)$)",
              "eq": "T_{\\max}(n) = \\lfloor \\log_2 n \\rfloor + 1 = O(\\log_2 n)",
              "vars": [
                [
                  "$T_{\\max}(n)$",
                  "maximum number of middle-element comparisons needed in the worst case (e.g., when the item is missing or found last)"
                ],
                [
                  "$n$",
                  "total number of items in a **pre-sorted** array or list"
                ],
                [
                  "$\\lfloor \\cdot \\rfloor$",
                  "floor symbol: round $\\log_2 n$ **down** to the nearest whole number before adding `1`"
                ]
              ],
              "steps": [
                "First confirm the list is **sorted** (ascending or descending). If unsorted, binary search FAILS and you must either sort first or use linear search!",
                "Compute $\\log_2 n$ (the power of 2 reaching $n$).",
                "Round down with the floor symbol and add `1`: $T_{\\max}(n) = \\lfloor \\log_2 n \\rfloor + 1$."
              ],
              "variations": [
                "**Doubling the database barely slows Binary Search:** Jumping from $n = 1{,}024$ to $n = 2{,}048$ sorted records doubles Linear Search's worst case ($+1{,}024$ checks) yet adds only **1 extra comparison** ($11 \\to 12$) to Binary Search!",
                "**Average-case vs. worst-case notation:** Both worst and average cases scale as $O(\\log_2 n)$; the best case (target sits right at the first midpoint) is $O(1)$."
              ],
              "example": "In a sorted list of $n = 1{,}024$ sensor IDs, $\\log_2(1{,}024) = 10$, so Binary Search finishes in at most $\\lfloor 10 \\rfloor + 1 =$ **11 comparisons**, whereas Linear Search could require **1,024 comparisons**.",
              "trap": "Always check the **sorted precondition**! Running Binary Search on an **unsorted** array can silently report 'not found' even when the target is right inside the list.",
              "problem": "A SCADA server stores **$n = 1{,}024$** substation meter IDs in **sorted order**. What is the **maximum** number of comparisons needed by **Binary Search** versus **Linear Search** in the worst case—and what fails if the list is unsorted?",
              "answer": "**Binary Search: $11$ comparisons max** ($O(\\log_2 n)$); **Linear Search: $1{,}024$ comparisons max** ($O(n)$). On an **unsorted** list, Binary Search fails to work reliably.",
              "walkthrough": "We are given a sorted array of $n = 1{,}024$ meter IDs. Step 1 (Confirm precondition): Because the array is **sorted**, Binary Search is valid; every middle-element probe cuts the remaining candidates roughly in half. Step 2 (Binary Search worst case): Apply $T_{\\max}(n) = \\lfloor \\log_2 n \\rfloor + 1$. Recognize that $2^{10} = 1{,}024$, so $\\log_2(1{,}024) = 10$. Taking the floor gives $10$, and adding $1$ gives $T_{\\max} = 10 + 1 =$ **11 comparisons** (verifying the halving chain on a high miss: $1024 \\to 512 \\to 256 \\to 128 \\to 64 \\to 32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$ takes exactly 11 probes). Step 3 (Linear Search comparison): Checking items sequentially from index 0 to index 1,023 can take all **1,024 comparisons**—nearly $93\\times$ slower. If the IDs were **unsorted**, discarding half the array after comparing the midpoint could throw away the actual target."
            }
          ]
        }
      ]
    },
    {
      "id": "variables-operators",
      "heading": "2. Variables, Math Operators & Classic C Traps",
      "lead": "In C (the primary language tested on REE board exams), a variable is a named storage box holding a specific data type—such as a whole number (`int`) or a floating-point decimal (`double`).",
      "blocks": [
        {
          "type": "concept",
          "title": "Whole-Number Division (`/`), Remainder (`%`) & Equals (`=` vs. `==`)",
          "body": "Two foundational C rules catch beginners off guard immediately. First, dividing two integers (`int / int`) **truncates (throws away) the decimal part** instead of rounding to the nearest whole number. Second, a single equals sign (`=`) is an **assignment** that overwrites a variable, whereas a double equals sign (`==`) is a **comparison** that asks whether two values are equal.",
          "code": "int a = 17, b = 5;\nint q = a / b;           // 17 / 5 = 3.4 -> decimal dropped -> q is 3\nint r = a % b;           // % (modulo) gives remainder: 17 = 3*5 + 2 -> r is 2\ndouble exact = 17.0 / 5; // 17.0 is a decimal -> exact is 3.4",
          "steps": [
            "Before evaluating `/`, inspect the data type of BOTH numbers on the left and right of the slash.",
            "If both operands are integers (`int`), perform normal division and discard everything after the decimal point (truncate toward zero).",
            "For the modulo operator (`%`), compute the leftover integer remainder after removing whole multiples of the divisor: $\\text{remainder} = a - (q \\times b)$.",
            "Inside `if (...)` conditions, read `=` as **overwrite the variable** and `==` as **check if equal**."
          ],
          "variations": [
            "**Assigning integer division into a `double`:** Writing `double x = 17 / 5;` STILL stores `3.0` (not `3.4`), because C evaluates `17 / 5` as integer division *first* and only converts the truncated `3` to `3.0` afterward.",
            "**Forcing decimal division:** Make at least one operand a floating-point number—either `17.0 / 5` or an explicit type cast `(double)a / b`—to obtain `3.4`.",
            "**Accidental assignment inside `if`:** Writing `if (x = 5)` sets `x` to `5`. Because any nonzero value counts as **true** in C, the `if` branch executes every single time!"
          ],
          "example": "With `int a = 17, b = 5`: `a / b` truncates `3.4` to **`3`**; `a % b` returns the remainder **`2`** (since $3 \\times 5 + 2 = 17$); and `17.0 / 5` promotes `5` to `5.0`, yielding **`3.4`**.",
          "trap": "Writing `double x = 17 / 5;` STILL produces `3.0`, not `3.4`! Convert at least one operand to a decimal (`17.0` or `(double)a`) BEFORE the `/` runs.",
          "problem": "Given the C declarations below, find the exact values stored in `q`, `r`, and `exact` (and note why `double x = a / b;` would NOT give `3.4`).",
          "problemCode": "int a = 17, b = 5;\nint q = a / b;\nint r = a % b;\ndouble exact = 17.0 / 5;",
          "answer": "`q = 3`, `r = 2`, `exact = 3.4`",
          "walkthrough": "Trace each line by checking the data types on both sides of the operator:\n1. In `int q = a / b;`, both `a = 17` and `b = 5` are `int`. C performs integer division, truncating the exact value $3.4$ down to **`q = 3`** (dropping `.4` completely). Even if you wrote `double x = a / b;`, C still divides two integers first to get `3`, and only converts it to `3.0` when storing into `x`.\n2. In `int r = a % b;`, the modulo operator `%` computes the integer remainder: since $5$ fits into $17$ three whole times ($3 \\times 5 = 15$), the leftover remainder is $17 - 15 =$ **`r = 2`**.\n3. In `double exact = 17.0 / 5;`, the literal `17.0` is a `double`, so C promotes `5` to `5.0` and performs true floating-point division, storing **`exact = 3.4`**."
        },
        {
          "type": "concept",
          "title": "Increment Shortcuts: `++i` (Before) vs. `i++` (After)",
          "body": "Both `i++` and `++i` add `1` to the variable `i` (just as `i--` and `--i` subtract `1`). The only difference between them is **timing** when the expression sits inside a larger assignment, comparison, or `printf` call:",
          "bullets": [
            "**Post-increment (`i++`):** Hand over `i`'s **current** value to the surrounding expression first, and add `1` to `i` immediately afterward.",
            "**Pre-increment (`++i`):** Add `1` to `i` **first**, then hand over the brand-new updated value to the surrounding expression."
          ],
          "code": "int i = 4;\nint a = i++;  // a gets 4 first, THEN i becomes 5\nint b = ++i;  // i becomes 6 first, THEN b gets 6\n// Final values: a = 4, b = 6, i = 6",
          "steps": [
            "Draw a small column on scratch paper for every variable (`i`, `a`, `b`).",
            "When you reach a line with `i++` (post-increment), copy `i`'s old value into the assignment first, then cross out `i` and write `i + 1`.",
            "When you reach a line with `++i` (pre-increment), cross out `i` and write `i + 1` first, then copy that new value into the assignment."
          ],
          "variations": [
            "**Standalone statement:** On a line by itself (`i++;` or `++i;` with no assignment or test), both forms behave identically—they simply raise `i` by `1`.",
            "**Inside a loop condition:** In `while (i++ < 5)`, C compares `i`'s old value against `5` first, then increments `i` before executing the first line inside the loop body.",
            "**Decrement operators:** `--i` (pre-decrement) and `i--` (post-decrement) follow the exact same before-versus-after rule while subtracting `1`."
          ],
          "example": "Starting from `i = 4`: `a = i++` stores `4` in `a` first and then increments `i` to `5`. Next, `b = ++i` increments `i` from `5` to `6` first and then stores `6` in `b`. Final values: **`a = 4`, `b = 6`, `i = 6`**.",
          "trap": "Never try to track multiple increments purely in your head—write tiny scratch columns (`i`, `a`, `b`) and update one line at a time.",
          "problem": "Trace the C code fragment below line by line. What are the final values of `a`, `b`, and `i`?",
          "problemCode": "int i = 4;\nint a = i++;\nint b = ++i;",
          "answer": "`a = 4`, `b = 6`, `i = 6`",
          "walkthrough": "Keep a running table for `i`, `a`, and `b` one statement at a time:\n1. After `int i = 4;`, the variable holds `i = 4`.\n2. Next, `int a = i++;` uses **post-increment** (`++` comes after `i`). That means C copies `i`'s current value (`4`) into `a` first—so **`a = 4`**—and then increments `i` by `1` to `i = 5`.\n3. Finally, `int b = ++i;` uses **pre-increment** (`++` comes before `i`). That means C increments `i` first from `5` to **`i = 6`**, and then copies that newly incremented value into `b`, giving **`b = 6`**."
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
              "Returns `1` (true) only when **both** sides are nonzero. **Short-circuits:** if the left side is false (`0`), C skips evaluating the right side completely."
            ],
            [
              "`||`",
              "Logical OR",
              "Returns `1` (true) whenever **at least one** side is nonzero. Short-circuits immediately if the left side is already true."
            ],
            [
              "`!`",
              "Logical NOT",
              "Flips true to false (`0`) and false (`0`) to true (`1`). For example, `!0` is `1` and `!5` is `0`."
            ],
            [
              "`&`, `|`, `^`, `~`",
              "Bitwise AND, OR, XOR, NOT",
              "Applies logic separately to **every matching bit column** of two binary numbers. For example, `0101 & 0011 = 0001` (heavily used to mask or test individual hardware sensor bits)."
            ],
            [
              "`<< k` / `>> k`",
              "Left Shift / Right Shift",
              "Slides every binary bit left or right by $k$ slots—fast hardware multiplication or integer division by $2^k$ (detailed in the formula cards below)."
            ]
          ],
          "problem": "In C, what is the difference between evaluating `5 & 2` (bitwise AND) versus `5 && 2` (logical AND)?",
          "answer": "`5 & 2 = 0` (bitwise); `5 && 2 = 1` (logical true).",
          "walkthrough": "Convert both numbers into 4-bit binary so you can see every bit clearly: `5` is `0101` ($4 + 1$) and `2` is `0010`. Now evaluate each operator separately:\n1. **Bitwise AND (`5 & 2`):** Line up the bit columns of `0101` and `0010` and apply AND column by column (`0&0=0`, `1&0=0`, `0&1=0`, `1&0=0`). No column has two `1`s, so the result is `0000` $= \\mathbf{0}$.\n2. **Logical AND (`5 && 2`):** C treats every nonzero integer as **true** and `0` as **false**. Because both `5` and `2` are nonzero (both true), `5 && 2` evaluates to boolean true, which C represents as **`1`**."
        },
        {
          "type": "concept",
          "title": "Bitwise Shifts & Fast Multiply/Divide by Powers of 2",
          "body": "Sliding every binary bit left or right is one of the fastest operations a Central Processing Unit (CPU) can execute. Just as shifting decimal digits left or right multiplies or divides by powers of $10$, shifting unsigned binary bits left or right by $k$ places multiplies or divides by $2^k$:",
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
                  "exact multiplier (every 1-bit shift left doubles the number)"
                ]
              ],
              "steps": [
                "Write down the starting unsigned integer $x$ and the shift count $k$.",
                "Evaluate the power of two, $2^k$ (for instance, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$).",
                "Multiply $x$ by $2^k$—or shift the binary bits $k$ positions left and pad $k$ zeros onto the right end—checking that no active `1` bits overflow past the register's fixed width."
              ],
              "variations": [
                "**Quick doublings:** Shifting left by `1` (`x << 1`) doubles $x$; shifting left by `4` (`x << 4`) multiplies $x$ by $2^4 = 16$.",
                "**Fixed-width register overflow:** Inside an 8-bit unsigned variable, any bit pushed past bit 7 falls off the left edge and disappears.",
                "**Building single-bit masks in embedded C:** Writing `1 << k` puts a single `1` in bit position $k$ (with zeros everywhere else) so you can turn on or test bit $k$ of a control register."
              ],
              "example": "Starting with `x = 5` (8-bit binary `00000101`) and `k = 3`, left-shifting computes $5 \\times 2^3 = 5 \\times 8 =$ **`40`**. Checking the bits directly: sliding `00000101` three positions left and filling three `0`s on the right gives `00101000`, which equals $32 + 8 = 40$.",
              "trap": "Do not confuse bitwise `&` (compares matching bits) with logical `&&` (checks true/false): `5 & 2` equals `0`, whereas `5 && 2` equals `1`!",
              "problem": "An unsigned microcontroller variable holds `x = 5` (binary `00000101`). What decimal value does the bitwise expression `x << 3` produce?",
              "answer": "**`40`** (binary `00101000`).",
              "walkthrough": "We are given an unsigned integer `x = 5` (`00000101` in 8-bit binary) and a left shift of $k = 3$ bit positions. Shifting an unsigned binary integer left by $k$ places multiplies its value by $2^k$, assuming no bits overflow the 8-bit width. Step 1: Compute the multiplier $2^k = 2^3 = 8$. Step 2: Multiply the starting integer by $8$: $5 \\times 8 =$ **`40`**. Step 3: Verify bit-by-bit: sliding `00000101` three slots to the left and padding three zeros on the right produces `00101000`. Checking the binary place weights ($32 + 8$) confirms **`40`** with zero overflow."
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
                  "floor symbol: discard any fractional remainder after dividing"
                ]
              ],
              "steps": [
                "Compute the power-of-two divisor $2^k$.",
                "Divide the starting integer $x$ by $2^k$.",
                "Drop any decimal remainder (equivalently, discard the $k$ rightmost binary bits as they fall off the right end)."
              ],
              "variations": [
                "**Fast halving:** `x >> 1` divides $x$ by $2$ and drops `.5` whenever $x$ is odd.",
                "**Extracting bit $k$ of a sensor word:** Combining right shift with a 1-bit mask—`(x >> k) & 1`—moves bit $k$ down to the ones column and reads whether it is `0` or `1`.",
                "**Signed negative integers:** On negative signed numbers, an **arithmetic right shift** copies the leftmost sign bit (`1`) into the newly vacated left slots so the number stays negative, unlike an unsigned logical shift which always fills with `0`."
              ],
              "example": "With `x = 25` (binary `11001`) and `k = 2`, right-shifting computes $\\lfloor 25 / 2^2 \\rfloor = \\lfloor 25 / 4 \\rfloor = \\lfloor 6.25 \\rfloor =$ **`6`**. Visually, binary `11001` drops its two rightmost bits (`01`), leaving `110` $= 4 + 2 = 6$.",
              "problem": "An unsigned integer holds `x = 25` (binary `11001`). What exact value does the right-shift expression `x >> 2` produce?",
              "answer": "**`6`** (binary `110`).",
              "walkthrough": "We are given an unsigned integer `x = 25` (binary `11001`, since $16 + 8 + 1 = 25$) and a right shift of $k = 2$ bit positions. For unsigned integers, right-shifting by $k$ positions divides by $2^k$ and truncates any remainder: $x \\gg k = \\lfloor x / 2^k \\rfloor$. Step 1: Compute the divisor $2^2 = 4$. Step 2: Divide $25$ by $4$ to get $6.25$, then apply the floor function to drop `.25`, leaving **`6`**. Step 3: Verify bit-by-bit: shifting `11001` two slots right drops the rightmost two bits (`01`), leaving `110`, whose place values $4 + 2$ confirm **`6`**."
            }
          ]
        }
      ]
    },
    {
      "id": "control-functions",
      "heading": "3. Decisions, Loops, Arrays & Functions",
      "lead": "Normally a C program runs straight from top to bottom. Decisions choose between branches, loops repeat instructions, arrays store ordered lists, and functions package reusable logic.",
      "blocks": [
        {
          "type": "concept",
          "title": "Loops: Pre-Test (`for`, `while`) vs. Post-Test (`do-while`)",
          "body": "A **loop** repeats a block of statements for as long as a test condition stays true. The number-one exam question on loops asks **when** the condition gets checked:",
          "bullets": [
            "**`while` and `for` (pre-test loops):** Test the condition at the **top** before entering the body. If the condition is already false on entry, the loop body runs **0 times**.",
            "**`do-while` (post-test loop):** Runs the loop body **first**, then checks the condition at the **bottom**. Therefore, a `do-while` loop ALWAYS runs **at least 1 time**, even when the condition begins false.",
            "**`break`:** Immediately terminates the entire enclosing loop and jumps to the first statement after it.",
            "**`continue`:** Skips ONLY the remaining lines of the **current pass** and jumps straight to the next iteration (in a `for` loop, the step update `i++` still runs!)."
          ],
          "code": "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue; // skip adding 3, go straight to i = 4\n    if (i == 5) break;    // stop the whole loop immediately\n    sum += i;\n} // Final sum = 1 + 2 + 4 = 7\n\nint k = 10;\ndo { k += 3; } while (k < 10); // runs ONCE -> k becomes 13, then stops",
          "steps": [
            "Sketch a quick trace table with one column per loop variable (`i`, `sum`) and write one row for every pass.",
            "For `for (init; check; step)`, run `init` exactly once, evaluate `check` BEFORE entering each pass, and run `step` AFTER each pass—including after a `continue;`!",
            "Whenever `continue;` triggers, ignore the remaining lines inside `{ ... }` for that pass and jump directly to `step` and `check`.",
            "Whenever `break;` triggers, exit the loop immediately without executing any later lines or passes."
          ],
          "variations": [
            "**False starting condition:** With `k = 10`, a pre-test `while (k < 10) { k += 3; }` runs **0 times** (`k` remains `10`), whereas `do { k += 3; } while (k < 10);` runs **1 time** (`k` becomes `13`).",
            "**Off-by-one boundary:** `for (i = 0; i < 5; i++)` executes **5 times** (`i = 0, 1, 2, 3, 4`), whereas `i <= 5` executes **6 times** (`0` through `5`).",
            "**Stray semicolon trap:** Placing an accidental semicolon right after `while (i < 5);` creates an empty loop body—frequently causing an infinite loop!"
          ],
          "example": "In the `for` loop above: `i = 1` adds `1` (`sum = 1`); `i = 2` adds `2` (`sum = 3`); `i = 3` hits `continue` so `3` is skipped; `i = 4` adds `4` (`sum = 7`); `i = 5` hits `break` and exits. Final **`sum = 7`**. In the `do-while` loop, `k` starts at `10`, executes `k += 3` once to become **`13`**, then fails `13 < 10` and stops.",
          "problem": "Trace both C loops below. What are the final values of `sum` and `k`?",
          "problemCode": "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    sum += i;\n}\n\nint k = 10;\ndo {\n    k += 3;\n} while (k < 10);",
          "answer": "`sum = 7` and `k = 13`",
          "walkthrough": "Trace each loop pass by pass:\n1. **First loop (`for`, pre-test):** Start with `sum = 0`.\n   - `i = 1`: neither `if` triggers, so `sum = 0 + 1 = 1`.\n   - `i = 2`: neither `if` triggers, so `sum = 1 + 2 = 3`.\n   - `i = 3`: `if (i == 3) continue;` skips `sum += i` and advances straight to `i++`.\n   - `i = 4`: neither `if` triggers, so `sum = 3 + 4 = 7`.\n   - `i = 5`: `if (i == 5) break;` exits the loop before adding `5`. Thus **`sum = 7`**.\n2. **Second loop (`do-while`, post-test):** Start with `k = 10`. Because a `do-while` loop tests its condition at the **bottom**, the body runs once unconditionally: `k` becomes $10 + 3 =$ **`13`**. Then C checks `while (13 < 10)`, which is false, so the loop stops with **`k = 13`**."
        },
        {
          "type": "concept",
          "title": "`switch-case` and the Missing `break;` Trap",
          "body": "A `switch` statement evaluates one integer or character expression and jumps directly to the matching `case` label. Unlike what many beginners expect, C does **not** automatically exit at the end of a `case` block—if a `case` omits `break;`, execution **falls straight through** into the statements of the next `case` below it!",
          "code": "int x = 1, code = 2;\nswitch (code) {\n    case 2: x += 5;         // runs (x=6), NO break -> falls through!\n    case 3: x += 4; break;  // ALSO runs (x=10), then stops at break\n    default: x += 10;       // skipped because case 3 had break\n}",
          "steps": [
            "Evaluate the integer or character value inside `switch (expr)`.",
            "Jump directly to the matching `case` label (or to `default:` if no `case` matches).",
            "Execute every statement downward line by line—ignoring subsequent `case` labels—until you hit either a `break;` statement or the closing `}` of the `switch`."
          ],
          "variations": [
            "**Intentional fall-through grouping:** Stacking empty labels like `case 'a': case 'A':` lets both lowercase and uppercase inputs share the same block cleanly.",
            "**No matching `case`:** Control jumps to `default:`. If `default:` is omitted, the entire `switch` executes nothing.",
            "**Falling into `default:`:** If the last `case` above `default:` forgets `break;`, execution falls right into `default:` and runs it too!"
          ],
          "example": "With `x = 1` and `code = 2`, control jumps to `case 2` and adds `5` (`x = 6`). Because `case 2` has no `break;`, execution falls through into `case 3` and adds `4` (`x = 10`), then hits `break;` and exits before `default:`. Final result: **`x = 10`**.",
          "trap": "Always check every matching `case` for an explicit `break;` before writing down your answer on a `switch` trace!",
          "problem": "What is the final value of `x` after this C `switch` statement executes? (Watch carefully for `break;`!)",
          "problemCode": "int x = 1, code = 2;\nswitch (code) {\n    case 2: x += 5;\n    case 3: x += 4; break;\n    default: x += 10;\n}",
          "answer": "`x = 10`",
          "walkthrough": "Start with `x = 1` and `code = 2`. Step 1: The `switch (code)` checks `2` and jumps straight to `case 2:`. Step 2: `x += 5` updates `x` from `1` to $1 + 5 = 6$. Step 3: Look closely at the end of `case 2:`—there is **no `break;`**! In C, control falls straight through into `case 3:` even though `code` is not `3`, running `x += 4` to update `x` from `6` to $6 + 4 =$ **`10`**. Step 4: Now execution hits the `break;` inside `case 3:` and immediately exits the entire `switch`, so `default: x += 10;` never executes."
        },
        {
          "type": "concept",
          "title": "Arrays, Functions (Value vs. Pointer), Scope & Recursion",
          "body": "Five clear rules explain every array, pointer, scope, and recursion question on the REE board exam:",
          "bullets": [
            "**Arrays start at index `0`:** Declaring `int a[5]` creates 5 storage slots numbered `a[0], a[1], a[2], a[3], a[4]`. There is NO `a[5]`—accessing it reads outside the array.",
            "**Pass by Value (sends a disposable copy):** Calling `adjust(a)` hands the function a photocopy of `a`'s number. Changing that copy inside `adjust` leaves the original `a` in `main` untouched.",
            "**Pass by Pointer / Reference (sends the memory address):** Calling `adjust(&b)` passes the memory address (`&`) of `b`. Inside the function, dereferencing `*y += 10` follows that address directly back to `b` and modifies the original variable in `main`!",
            "**Variable Scope (visibility and lifetime):** **Local** variables live only inside their function and vanish when it returns; **Global** variables live outside all functions and are visible everywhere; **`static`** local variables stay hidden inside their function yet **retain** their value from one call to the next.",
            "**Recursion:** A function that calls itself on a smaller version of the same problem. It MUST have a **base case** (stopping condition), or repeated calls exhaust call-stack memory and cause a **stack overflow**."
          ],
          "code": "void adjust(int x, int *y) {\n    x += 10;   // changes only the local copy x\n    *y += 10;  // follows pointer y to change original variable\n}\n// In main(): int a = 5, b = 5; adjust(a, &b); -> a is 5, b is 15",
          "steps": [
            "Inspect how each argument is passed: a plain variable (`a`) sends a copy only; an address (`&b`) grants direct access to the original variable.",
            "Whenever you trace a pointer dereference (`*y`), follow the pointer back to whichever variable's address (`&b`) was passed in and update that original variable.",
            "For `static` local variables, run their initializer (`static int c = 0;`) ONLY on the very first call—on every later call, start from whatever value remained at the end of the previous call.",
            "For recursive functions, expand the chain of calls down until you hit the base case, then plug each returned value back upward one level at a time."
          ],
          "variations": [
            "**Passing an array to a function:** In C, passing an array name (`arr`) automatically passes the memory address of `arr[0]`, so changes made to `arr[i]` inside the function DO alter the caller's original array.",
            "**`static` local counter twist:** Calling a function containing `static int c = 0; c++; return c;` three consecutive times returns `1`, then `2`, then `3` (NOT `1, 1, 1`).",
            "**Off-by-one array index:** In `int a[5]`, valid indices run strictly from `0` through `4` (`0` to `size - 1`)."
          ],
          "example": "In `main()`, `a = 5` and `b = 5`. Calling `adjust(a, &b)` sets local copy `x = 5 + 10 = 15` (discarded when `adjust` returns, so `a` stays **`5`**) and updates `*y` at `b`'s memory address to $5 + 10 =$ **`15`**, changing `b` in `main()`.",
          "problem": "In the C program below, `main()` starts with `a = 5` and `b = 5`, then calls `adjust(a, &b)`. What are the values of `a` and `b` right after the call returns?",
          "problemCode": "void adjust(int x, int *y) {\n    x += 10;\n    *y += 10;\n}\nint main(void) {\n    int a = 5, b = 5;\n    adjust(a, &b);\n}",
          "answer": "`a = 5`, `b = 15`",
          "walkthrough": "Trace both parameters carefully by checking whether a value or a memory address is passed:\n1. First argument `a` is passed **by value** into `int x`. That creates an independent local copy `x = 5` inside `adjust`. Running `x += 10` changes `x` to `15`, but when `adjust` returns, `x` vanishes—leaving `main()`'s original **`a = 5`** completely unchanged.\n2. Second argument `&b` uses the address-of operator (`&`) to pass `b`'s exact memory address into pointer `int *y`. Running `*y += 10` follows that address directly to `b`'s storage location in `main()` and adds `10` to it, changing **`b`** from `5` to **`15`**."
        }
      ]
    },
    {
      "id": "number-systems",
      "heading": "4. Number Systems: Binary, Octal, Hex & Signed Numbers",
      "lead": "Humans count in base 10 (digits 0–9) because we have ten fingers. Digital hardware uses ON/OFF transistor switches, so computers count in base 2 (binary: 0 and 1) and group bits into octal (base 8) or hexadecimal (base 16).",
      "blocks": [
        {
          "type": "concept",
          "title": "How Any Number Base Works (Place Values & Fast Grouping)",
          "body": "In everyday base-10 decimal, every digit column represents a power of $10$ (ones, tens, hundreds, tenths, hundredths). In **any** base (radix) $b$, every column works the exact same way using powers of $b$—non-negative powers ($b^0, b^1, b^2, \\dots$) to the left of the radix point, and negative powers ($b^{-1}, b^{-2}, \\dots$) to the right of the radix point.",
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
                  "digit sitting in position $k$ (in hexadecimal, letters represent `A = 10, B = 11, C = 12, D = 13, E = 14, F = 15`)"
                ],
                [
                  "$b^k$",
                  "place weight of column $k$ ($b^0 = 1$ just left of the point; $b^{-1} = 1/b$ just right of the point)"
                ]
              ],
              "steps": [
                "Number the digit positions outward from the radix point: `0, 1, 2, ...` going left, and `-1, -2, ...` going right.",
                "Convert any hexadecimal letters (`A` through `F`) into their decimal numbers (`10` through `15`).",
                "Multiply each digit $d_k$ by its column weight $b^k$ and sum all products to get the exact decimal value."
              ],
              "variations": [
                "**Reverse conversion (Decimal to base $b$):** Repeatedly divide the integer part by $b$ and read the remainders **bottom-to-top**; repeatedly multiply the fractional part by $b$ and read the peeled-off whole digits **top-to-bottom**.",
                "**Fast Binary $\\leftrightarrow$ Octal (base $8 = 2^3$):** Group binary bits in **3s** outward from the binary point, padding outer ends with `0`s if needed.",
                "**Fast Binary $\\leftrightarrow$ Hexadecimal (base $16 = 2^4$):** Group binary bits in **4s** outward from the binary point (every 4-bit nibble equals 1 hexadecimal digit)."
              ],
              "example": "Binary $(10110.101)_2$ expands as $1(16) + 0(8) + 1(4) + 1(2) + 0(1) + 1(0.5) + 0(0.25) + 1(0.125) = 22 + 0.625 =$ **`22.625`**. Hexadecimal $(3\\text{B}.4)_{16}$ (with $\\text{B} = 11$) expands as $3(16) + 11(1) + 4(1/16) = 48 + 11 + 0.25 =$ **`59.25`**.",
              "trap": "When grouping binary bits into octal (3s) or hexadecimal (4s), ALWAYS group **outward from the binary point**—never start from the far left or far right end!",
              "problem": "Convert both the fractional binary number $(10110.101)_2$ and the fractional hexadecimal number $(3\\text{B}.4)_{16}$ to exact base-$10$ (decimal).",
              "answer": "$(10110.101)_2 = \\mathbf{22.625}$ and $(3\\text{B}.4)_{16} = \\mathbf{59.25}$",
              "walkthrough": "Multiply every digit by its exact base-$b$ place weight, numbering outward from the radix point:\n1. **Binary $(10110.101)_2$ (base $b = 2$):** The weights left of the point are $2^4=16,\\; 2^3=8,\\; 2^2=4,\\; 2^1=2,\\; 2^0=1$, and right of the point are $2^{-1}=0.5,\\; 2^{-2}=0.25,\\; 2^{-3}=0.125$. Multiplying each bit by its weight gives $1(16) + 0(8) + 1(4) + 1(2) + 0(1) + 1(0.5) + 0(0.25) + 1(0.125) = (16 + 4 + 2) + (0.5 + 0.125) = 22 + 0.625 =$ **`22.625`**.\n2. **Hexadecimal $(3\\text{B}.4)_{16}$ (base $b = 16$):** Replace hex letter $\\text{B}$ with $11$. The column weights are $16^1 = 16$, $16^0 = 1$, and $16^{-1} = 1/16 = 0.0625$. Multiplying gives $3(16) + 11(1) + 4(1/16) = 48 + 11 + 0.25 =$ **`59.25`**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Negative Numbers in Binary: 1's Complement vs. 2's Complement",
          "body": "Digital wires only carry `0` and `1`—there is no separate minus-sign symbol inside a transistor. Computers store negative integers using **2's complement**, where the leftmost bit (**Most Significant Bit, MSB**) carries a negative weight ($-2^{n-1}$): `0` means zero or positive, and `1` means negative.",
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
                  "any signed integer that fits cleanly without overflow"
                ],
                [
                  "$-2^{n-1}$",
                  "most negative integer representable (for $n = 8$ bits: $-2^7 = -128$)"
                ],
                [
                  "$2^{n-1} - 1$",
                  "largest positive integer representable (for $n = 8$ bits: $2^7 - 1 = +127$)"
                ]
              ],
              "steps": [
                "To represent a negative integer $-N$ in $n$ bits, first write $+N$ in full $n$-bit binary (padding leading `0`s on the left to reach exact length $n$).",
                "Form the **1's Complement** by inverting every single bit (`0` becomes `1`, `1` becomes `0`).",
                "Form the **2's Complement** by adding `1` to the 1's complement (discard any carry that spills past the $n$-th bit)."
              ],
              "variations": [
                "**Fast right-to-left shortcut:** Scan $+N$ from right to left, copy every bit unchanged up to and including the **first `1`**, then flip every remaining bit to its left.",
                "**Decoding a negative 2's complement binary number (MSB = `1`):** Apply the 2's complement operation a second time to get its positive magnitude, then attach a minus sign.",
                "**Unsigned vs. 1's complement range comparison:** An $n$-bit unsigned integer spans $0$ to $2^n - 1$ (`0` to `255` for 8 bits); $n$-bit 1's complement spans $-(2^{n-1} - 1)$ to $+(2^{n-1} - 1)$ (`-127` to `+127`)."
              ],
              "example": "To write $-45$ in 8-bit 2's complement: first write $+45 = 32 + 8 + 4 + 1 =$ `00101101`; invert every bit (1's complement) to get `11010010`; add `1` to get **`11010011`**. For $n = 8$ bits, the signed range runs from $-2^7 =$ **`-128`** up to $2^7 - 1 =$ **`+127`**.",
              "trap": "Why did 2's complement replace 1's complement in every modern processor? Because 1's complement wastes two patterns on `+0` (`00000000`) and `-0` (`11111111`), whereas 2's complement has strictly **one zero**, freeing up one extra negative integer (`-128`).",
              "problem": "Write the signed decimal integer $-45_{10}$ in **8-bit 2's complement** binary, and state the exact range of signed decimal integers an 8-bit 2's complement register can store.",
              "answer": "**`11010011`**; exact 8-bit signed range is **$-128$ to $+127$**.",
              "walkthrough": "Follow the three-step 2's complement conversion for $-45$ in $n = 8$ bits:\n1. Express positive $+45$ as a sum of powers of 2 ($32 + 8 + 4 + 1 = 45$), padded to 8 bits: `00101101`.\n2. Take the **1's complement** by flipping every single bit (`0` to `1` and `1` to `0`): `11010010`.\n3. Add `1` to obtain the **2's complement**: `11010010 + 1 =` **`11010011`**. (Quick verification using negative MSB weight: $-128 + 64 + 16 + 2 + 1 = -45$.)\n4. Apply the $n$-bit signed range formula $-2^{n-1} \\le x \\le 2^{n-1} - 1$ with $n = 8$: the lower limit is $-2^7 = -128$ and the upper limit is $2^7 - 1 = 128 - 1 = +127$, giving **$-128$ to $+127$**."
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
              "**Binary-Coded Decimal (BCD)** — used in digital clocks, meters, and calculators so every decimal digit drives its own display cleanly.",
              "Encode **each** decimal digit (`0–9`) separately into its own 4-bit binary nibble. Patterns `1010` through `1111` (10–15) are **invalid**. Example: `259` becomes `0010 0101 1001` (12 bits, compared to only 9 bits in pure binary)."
            ],
            [
              "**Gray Code**",
              "Unit-distance (reflected) code — used on rotating shaft encoders so a turning wheel never outputs wild multi-bit glitches between adjacent angles.",
              "Every pair of consecutive numbers differs in **only 1 bit position** (see the conversion formula card below)."
            ],
            [
              "**ASCII**",
              "**American Standard Code for Information Interchange (ASCII)** — assigns a numeric code to every standard keyboard letter, digit, and symbol.",
              "Standard ASCII uses strictly **7 bits** ($2^7 = 128$ characters). Extended ASCII uses **8 bits** ($2^8 = 256$ characters)."
            ]
          ],
          "problem": "How many bits are needed to encode the decimal number $259$ in **8421 BCD** versus **pure unsigned binary**, and how many bits does **standard ASCII** use?",
          "answer": "**12 bits** in 8421 BCD (`0010 0101 1001`), **9 bits** in pure binary (`100000011`), and **7 bits** for standard ASCII ($128$ characters).",
          "walkthrough": "Evaluate each encoding separately:\n1. **8421 Binary-Coded Decimal (BCD):** Every decimal digit requires its own 4-bit group (`2` = `0010`, `5` = `0101`, `9` = `1001`). Because $259$ has $3$ decimal digits, it takes $3 \\times 4 =$ **`12 bits`** (`0010 0101 1001`).\n2. **Pure unsigned binary:** Check powers of two: $8$ bits only reach $2^8 - 1 = 255$, which is smaller than $259$. Moving up to $9$ bits covers up to $2^9 - 1 = 511$, and $259 = 256 + 2 + 1 = (100000011)_2$, requiring **`9 bits`**.\n3. **Standard American Standard Code for Information Interchange (ASCII):** Defined strictly as a **7-bit** code representing $2^7 = 128$ characters (whereas Extended ASCII adds an 8th bit for $256$ characters)."
        },
        {
          "type": "concept",
          "title": "Binary-to-Gray & Gray-to-Binary Conversion",
          "body": "In ordinary binary, counting from `7` (`0111`) to `8` (`1000`) flips **all 4 bits simultaneously**. On a physical rotary position sensor, if one optical switch transitions a microsecond slower than the others, the controller briefly reads a completely false angle. **Gray code** eliminates that hazard by guaranteeing that only **1 single bit** changes between any two consecutive counts.",
          "formulas": [
            {
              "label": "Binary to Gray Code Rule",
              "eq": "G_{\\text{MSB}} = B_{\\text{MSB}}, \\quad G_i = B_{i+1} \\oplus B_i",
              "vars": [
                [
                  "$B_i$",
                  "standard binary bit at position $i$ (`0` or `1`)"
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
                  "Exclusive OR (XOR): outputs `1` when the two bits are **different**, and `0` when they are **identical**"
                ]
              ],
              "steps": [
                "Copy the leftmost binary bit straight down as the leftmost Gray-code bit ($G_{\\text{MSB}} = B_{\\text{MSB}}$).",
                "Move across the original binary number one adjacent pair at a time from left to right, computing $B_{i+1} \\oplus B_i$.",
                "Write `0` whenever the two neighboring binary bits match (`0,0` or `1,1`), and write `1` whenever they differ (`0,1` or `1,0`)."
              ],
              "variations": [
                "**Reverse conversion (Gray to Binary):** Copy $B_{\\text{MSB}} = G_{\\text{MSB}}$, then XOR the **just-computed binary bit** with the next Gray bit ($B_i = B_{i+1} \\oplus G_i$) moving left to right.",
                "**Bit-count check:** A Gray-code word always has the **exact same number of bits** as its binary equivalent.",
                "**Karnaugh map link:** The Karnaugh map row and column labels `00, 01, 11, 10` are literally 2-bit Gray code!"
              ],
              "example": "Convert 4-bit binary `1101` to Gray: keep leftmost `1`; then `1 XOR 1 = 0`, `1 XOR 0 = 1`, `0 XOR 1 = 1` $\\to$ Gray **`1011`**. Reverse check (`1011` back to binary): keep `1`; `1 XOR 0 = 1`; `1 XOR 1 = 0`; `0 XOR 1 = 1` $\\to$ binary **`1101`**.",
              "trap": "Do not confuse the two directions: Binary-to-Gray XORs adjacent **original binary** bits, while Gray-to-Binary chains each **newly decoded binary** bit with the next Gray bit!",
              "problem": "Convert the 4-bit standard binary number $(1101)_2$ into its equivalent **4-bit Gray code**, then verify by converting back to binary.",
              "answer": "Gray code **`1011`** (reverse check returns **`1101`**).",
              "walkthrough": "Label the 4-bit binary number $(1101)_2$ as $B_3 = 1,\\; B_2 = 1,\\; B_1 = 0,\\; B_0 = 1$.\n1. **Binary to Gray ($G_{\\text{MSB}} = B_{\\text{MSB}}$ and $G_i = B_{i+1} \\oplus B_i$):**\n   - $G_3 = B_3 = \\mathbf{1}$ (copy the Most Significant Bit directly).\n   - $G_2 = B_3 \\oplus B_2 = 1 \\oplus 1 = \\mathbf{0}$ (same bits give `0`).\n   - $G_1 = B_2 \\oplus B_1 = 1 \\oplus 0 = \\mathbf{1}$ (different bits give `1`).\n   - $G_0 = B_1 \\oplus B_0 = 0 \\oplus 1 = \\mathbf{1}$ (different bits give `1`).\n   Reading left to right yields Gray code **`1011`**.\n2. **Verification (Gray `1011` back to Binary via $B_i = B_{i+1} \\oplus G_i$):**\n   - $B_3 = G_3 = \\mathbf{1}$; $B_2 = B_3 \\oplus G_2 = 1 \\oplus 0 = \\mathbf{1}$; $B_1 = B_2 \\oplus G_1 = 1 \\oplus 1 = \\mathbf{0}$; $B_0 = B_1 \\oplus G_0 = 0 \\oplus 1 = \\mathbf{1}$, recovering **`1101`** exactly."
            }
          ]
        }
      ]
    },
    {
      "id": "logic-boolean-kmap",
      "heading": "5. Logic Gates, Boolean Algebra & Karnaugh Maps",
      "lead": "Logic gates are tiny electronic decision-makers built from transistors, and Boolean algebra is the math used to simplify those decisions so circuits require fewer chips.",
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
              "Flips the input: `0` becomes `1`, and `1` becomes `0`."
            ],
            [
              "**AND**",
              "$A \\cdot B$ or $AB$",
              "Outputs `1` ONLY when **ALL** inputs are `1`."
            ],
            [
              "**OR**",
              "$A + B$",
              "Outputs `1` whenever **AT LEAST ONE** input is `1`."
            ],
            [
              "**NAND** (Universal)",
              "$\\overline{AB}$",
              "Exact opposite of AND (`0` only when all inputs are `1`; `1` otherwise)."
            ],
            [
              "**NOR** (Universal)",
              "$\\overline{A + B}$",
              "Exact opposite of OR (`1` only when all inputs are `0`; `0` otherwise)."
            ],
            [
              "**XOR** (Exclusive OR)",
              "$A \\oplus B = A\\bar{B} + \\bar{A}B$",
              "Outputs `1` when two inputs are **different** (or, for multi-input XOR, when an **odd** number of inputs equal `1`)."
            ],
            [
              "**XNOR** (Exclusive NOR)",
              "$A \\odot B = AB + \\bar{A}\\bar{B}$",
              "Outputs `1` when two inputs are **equal** (acts as a 1-bit equality comparator)."
            ]
          ],
          "note": "**Universal Gates:** Both **NAND** and **NOR** are universal—either gate alone can construct EVERY other logic gate! Minimum 2-input NAND gates needed: NOT $= 1$, AND $= 2$, **OR $= 3$**, XOR $= 4$. For 2-input NOR gates, AND and OR swap counts: NOT $= 1$, OR $= 2$, **AND $= 3$**. **Naming reminder:** Boolean **OR (`+`)** corresponds to **logical addition** (outputs `1` whenever at least one input is `1`), and Boolean **AND ($\\cdot$)** corresponds to **logical multiplication** (outputs `1` only when all inputs are `1`).",
          "problem": "NAND and NOR are both universal gates. What is the **minimum number** of 2-input **NAND** gates needed to build a single **2-input OR gate**, versus the minimum 2-input **NOR** gates needed to build a **2-input AND gate**?",
          "answer": "**3** 2-input NAND gates for an OR gate; **3** 2-input NOR gates for an AND gate.",
          "walkthrough": "Use **De Morgan's Theorem** to rewrite each target gate strictly in terms of NAND or NOR operations:\n1. **Building OR from 2-input NAND gates:** By double inversion and De Morgan's Law, $A + B = \\overline{\\overline{A + B}} = \\overline{\\bar{A} \\cdot \\bar{B}}$. Tying both inputs of one NAND gate together turns it into an inverter ($\\overline{A \\cdot A} = \\bar{A}$). So use **1 NAND gate** to invert $A$ into $\\bar{A}$, **1 NAND gate** to invert $B$ into $\\bar{B}$, and **1 final NAND gate** to combine them into $\\overline{\\bar{A} \\cdot \\bar{B}} = A + B$—a minimum of **3 NAND gates**.\n2. **Building AND from 2-input NOR gates:** By exact duality, $A \\cdot B = \\overline{\\bar{A} + \\bar{B}}$. Use **2 NOR gates** wired as inverters for $\\bar{A}$ and $\\bar{B}$, plus **1 final NOR gate** to combine them—a minimum of **3 NOR gates**."
        },
        {
          "type": "concept",
          "title": "Truth Table Construction & Bit-Alternation Rule",
          "body": "A **truth table** lists every possible `0`/`1` input combination of a logic circuit alongside its resulting output. To guarantee you never skip or duplicate a combination, list the input variables from **Most Significant Bit (MSB)** on the left to **Least Significant Bit (LSB)** on the right and count upward in standard ascending binary (for example, `000_2` to `111_2` for three inputs `(A, B, C)`). Filling each column vertically using the **bit-alternation rule** builds the entire table in seconds without converting decimal row numbers one by one.",
          "formulas": [
            {
              "label": "Truth Table Row Count & Bit-Alternation Period",
              "eq": "\\text{Rows} = 2^n, \\qquad \\text{Toggle Period of Bit } k = 2^k",
              "vars": [
                [
                  "$n$",
                  "number of distinct binary input variables (for example, $n = 3$ for $(A, B, C)$ or $n = 4$ for $(W, X, Y, Z)$)"
                ],
                [
                  "$2^n$",
                  "exact total number of input combinations (rows) in the complete truth table"
                ],
                [
                  "$k$",
                  "zero-based bit index counted right to left: $k = 0$ for the rightmost **Least Significant Bit (LSB)**, up to $k = n - 1$ for the leftmost **Most Significant Bit (MSB)**"
                ],
                [
                  "$2^k$",
                  "number of consecutive rows a column holds `0` (or `1`) before flipping: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, ..., $2^{n-1}$"
                ]
              ],
              "steps": [
                "Count the distinct input variables $n$ and compute the exact row count $\\text{Rows} = 2^n$ (for example, $2^3 = 8$ rows for 3 inputs and $2^4 = 16$ rows for 4 inputs).",
                "Write the column headers from **Most Significant Bit (MSB)** on the left to **Least Significant Bit (LSB)** on the right, starting Row 0 with all `0`s (`000_2` for 3 inputs, `0000_2` for 4 inputs) and ending at all `1`s.",
                "Fill the input columns from right to left by doubling the flip interval each step: the rightmost LSB alternates between `0` and `1` on **every single row** ($2^0 = 1$), the next bit left alternates every **$2$ rows** ($2^1 = 2$), the next every **$4$ rows** ($2^2 = 4$), and the leftmost MSB flips once halfway down every **$2^{n-1}$ rows**."
              ],
              "variations": [
                "**Standard 3-input order `(A, B, C)`:** Requires $2^3 = 8$ rows ordered from $000_2$ to $111_2$ with `A` as MSB and `C` as LSB—`C` alternates `0,1,0,1,0,1,0,1` (every `1` row), `B` runs `0,0,1,1,0,0,1,1` (every `2` rows), and `A` runs `0,0,0,0,1,1,1,1` (every `4` rows).",
                "**Doubling rule per added variable:** Every additional input variable **doubles** the truth table size (`2` inputs $\\to 4$ rows, `3` $\\to 8$, `4` $\\to 16$, `5` $\\to 32$).",
                "**Automatic binary counting:** Filling the columns with alternating runs of $1, 2, 4, \\dots, 2^{n-1}$ automatically lists consecutive binary numbers from $0$ up to $2^n - 1$."
              ],
              "example": "For a 3-input function $G(A, B, C)$ with $A$ as **MSB** and $C$ as **LSB**, the table needs $2^3 = 8$ rows from $000_2$ to $111_2$: $C$ flips every $2^0 = 1$ row (`0,1,0,1,0,1,0,1`), $B$ flips every $2^1 = 2$ rows (`0,0,1,1,0,0,1,1`), and $A$ flips once halfway down every $2^2 = 4$ rows (`0,0,0,0,1,1,1,1`).",
              "trap": "Never compute row count as $2n$! A 3-input truth table has $2^3 = 8$ rows (not $6$), and a 4-input table has $2^4 = 16$ rows (not $8$). Also keep track of which variable is labeled **MSB** versus **LSB**—swapping them changes which column flips every row!",
              "problem": "A 4-input Boolean function $F(W, X, Y, Z)$ is arranged in standard ascending binary order from $0000_2$ to $1111_2$, with $W$ as the **Most Significant Bit (MSB)** and $Z$ as the **Least Significant Bit (LSB)**. How many total rows are required, and after how many consecutive rows does each variable ($W, X, Y, Z$) alternate between `0` and `1`?",
              "answer": "**$16$ rows** ($2^4 = 16$); $Z$ alternates every **$1$ row**, $Y$ every **$2$ rows**, $X$ every **$4$ rows**, and $W$ flips once halfway down every **$8$ rows**.",
              "walkthrough": "We are given a 4-input Boolean function $F(W, X, Y, Z)$ with $n = 4$ distinct binary variables, ordered from $0000_2$ to $1111_2$, where $W$ is the **Most Significant Bit (MSB)** and $Z$ is the **Least Significant Bit (LSB)**.\n1. **Total number of rows:** Each binary input can be either `0` or `1`, so the complete truth table needs $\\text{Rows} = 2^n = 2^4 =$ **$16$ rows** (covering decimal rows `0` through `15`).\n2. **Bit-alternation period from right (LSB) to left (MSB):** Apply $2^k$ for $k = 0, 1, 2, 3$:\n   - $Z$ ($k = 0$, **LSB**): alternates every $2^0 =$ **$1$ row** (`0, 1, 0, 1, ...`).\n   - $Y$ ($k = 1$): alternates every $2^1 =$ **$2$ rows** (`0, 0, 1, 1, 0, 0, 1, 1, ...`).\n   - $X$ ($k = 2$): alternates every $2^2 =$ **$4$ rows** (`0000, 1111, 0000, 1111`).\n   - $W$ ($k = 3 = n - 1$, **MSB**): flips once halfway down every $2^3 =$ **$8$ rows** (`0` for rows `0`–`7`, then `1` for rows `8`–`15`).\n3. **Boundary sanity check:** Row `0` reads `0000_2`, Row `7` reads `0111_2`, Row `8` flips $W$ to `1` and resets $X, Y, Z$ to `0` (`1000_2`), and Row `15` finishes at `1111_2`—confirming all 16 unique combinations with no gaps or repeats."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Boolean Simplification Laws & De Morgan's Theorems",
          "body": "In Boolean algebra, every signal takes only two states: `0` (OFF/False) or `1` (ON/True). The `+` symbol denotes **OR**, multiplication denotes **AND**, and an overhead bar denotes **NOT**. Explicitly, Boolean **OR (`+`)** corresponds to **logical addition** (outputs `1` whenever at least one input is `1`, so $1 + 1 = 1$), and Boolean **AND ($\\cdot$)** corresponds to **logical multiplication** (outputs `1` only when all inputs are `1`). Because every Boolean operation maps directly onto a physical logic gate, simplifying an expression directly cuts gate count and wiring cost:",
          "diagram": {
            "id": "comp-logic-gates",
            "caption": "Standard IEEE logic gate symbols and Boolean equations for the six core gates: AND, OR, NOT, universal gates (NAND and NOR, with output inversion bubbles), and Exclusive OR (XOR)."
          },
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
                  "NOT $A$: inverted signal (`0` when $A = 1$, and `1` when $A = 0$)"
                ],
                [
                  "$+$",
                  "logical OR (NOT ordinary arithmetic: $1 + 1 = 1$)"
                ],
                [
                  "$\\cdot$",
                  "logical AND (`1` only when both inputs are `1`)"
                ]
              ],
              "steps": [
                "Spot duplicate copies of the same term being OR-ed (`X + X`) or AND-ed (`X · X`) and collapse them into a single `X` (Idempotent Law).",
                "Delete any product term containing both a variable and its own complement, because $A \\cdot \\bar{A} = 0$ (Complement Law).",
                "Factor out a shared variable from pairs of terms to reveal $(B + \\bar{B})$, then replace $(B + \\bar{B})$ with `1`."
              ],
              "variations": [
                "**Null and Identity laws:** $A + 1 = 1$ (OR-ing with `1` always forces `1`), $A + 0 = A$, $A \\cdot 1 = A$, and $A \\cdot 0 = 0$.",
                "**Classic combining rule:** $AB + A\\bar{B} = A(B + \\bar{B}) = A(1) = A$—this single identity is the mathematical engine behind every adjacent pair on a Karnaugh map!",
                "**Duplicating a term on purpose:** Because $X = X + X$, you are legally allowed to reuse an existing term twice whenever you want it to pair with two different neighbors."
              ],
              "example": "Simplify $Y = AB + A\\bar{B} + A\\bar{A}C$: since $A\\bar{A} = 0$, the third term vanishes ($0 \\cdot C = 0$). Factoring $A$ out of the first two terms yields $A(B + \\bar{B}) = A(1) =$ **$A$**.",
              "problem": "Simplify the Boolean expression $Y = AB + A\\bar{B} + A\\bar{A}C$ to its simplest form.",
              "answer": "**$Y = A$**",
              "walkthrough": "Simplify $Y = AB + A\\bar{B} + A\\bar{A}C$ one Boolean law at a time:\n1. Look at the third term, $A\\bar{A}C$. By the **Complement Law**, $A \\cdot \\bar{A} = 0$ (a signal and its opposite can never both be `1` at the same time). Multiplying by $C$ gives $0 \\cdot C = 0$, so the entire third term disappears, leaving $Y = AB + A\\bar{B}$.\n2. Factor the common variable $A$ out of both remaining terms: $Y = A(B + \\bar{B})$.\n3. Apply the **Complement Law** for OR: $B + \\bar{B} = 1$ (either $B$ or its inverse is guaranteed to be `1`).\n4. Apply the **Identity Law**: $Y = A \\cdot 1 =$ **$A$**."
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
                  "inverted (complemented) signal of $A$"
                ]
              ],
              "steps": [
                "Check whether a standalone variable $A$ also appears inside a longer product ($AB$ or $ABC$): if so, factor $A(1 + B) = A(1) = A$ so the longer term gets absorbed completely.",
                "Check whether a standalone variable $A$ appears **complemented** inside another product ($\\bar{A}B$): drop the redundant $\\bar{A}$ to simplify $A + \\bar{A}B$ directly into $A + B$.",
                "Repeat factoring until no more variables cancel or collapse."
              ],
              "variations": [
                "**Complemented leader:** $\\bar{A} + AB = \\bar{A} + B$—whichever literal stands alone eliminates its opposite inside the product term.",
                "**Dual Product-of-Sums (POS) forms:** $A(A + B) = A$ and $A(\\bar{A} + B) = AB$.",
                "**Multi-variable absorption:** $A + A\\bar{B}C = A(1 + \\bar{B}C) = A(1) = A$, because `1` OR anything always equals `1`."
              ],
              "example": "Simplify $Y = A + \\bar{A}B + A\\bar{B}C$: group the first and third terms to factor out $A$, giving $A(1 + \\bar{B}C) + \\bar{A}B = A(1) + \\bar{A}B = A + \\bar{A}B$. Applying the second Absorption Law ($A + \\bar{A}B = A + B$) gives **$A + B$**—the $C$ input has zero effect!",
              "trap": "Fast multiple-choice verification trick: plug 1 or 2 binary test cases such as $(A, B, C) = (0, 1, 0)$ and $(1, 0, 0)$ into the original expression and each answer choice—incorrect choices fail immediately.",
              "problem": "Reduce the Boolean expression $Y = A + \\bar{A}B + A\\bar{B}C$ to its minimal form.",
              "answer": "**$Y = A + B$**",
              "walkthrough": "Simplify $Y = A + \\bar{A}B + A\\bar{B}C$ step by step:\n1. Notice that both the first term ($A$) and the third term ($A\\bar{B}C$) contain $A$. Group them and factor $A$ out: $Y = A(1 + \\bar{B}C) + \\bar{A}B$.\n2. By the **Null Law** for OR, `1` OR-ed with anything equals `1`, so $(1 + \\bar{B}C) = 1$. That absorbs the entire $A\\bar{B}C$ term and leaves $Y = A + \\bar{A}B$.\n3. Now apply the second **Absorption Law** ($A + \\bar{A}B = A + B$, proven by distributing $(A + \\bar{A})(A + B) = 1 \\cdot (A + B) = A + B$). Therefore **$Y = A + B$**, and variable $C$ drops out completely."
            },
            {
              "label": "Consensus Theorem (Redundant Term Removal)",
              "eq": "AB + \\bar{A}C + BC = AB + \\bar{A}C",
              "vars": [
                [
                  "$A, \\bar{A}$",
                  "the pivot variable appearing unbarred in one product term and barred in another"
                ],
                [
                  "$B, C$",
                  "the two partner literals paired with $A$ and $\\bar{A}$"
                ],
                [
                  "$BC$",
                  "the redundant consensus term formed by multiplying the two partners together"
                ]
              ],
              "steps": [
                "Scan three product terms to spot a pivot variable appearing **unbarred** in one term ($A$) and **barred** in a second term ($\\bar{A}$).",
                "Multiply the two remaining partner factors together ($B$ and $C$ form $BC$).",
                "If that exact partner product ($BC$) appears as the third term, delete it—whenever $B=1$ and $C=1$, either $A=1$ (making $AB=1$) or $A=0$ (making $\\bar{A}C=1$), so $BC$ is 100% logically redundant!"
              ],
              "variations": [
                "**Product-of-Sums (POS) dual:** $(A + B)(\\bar{A} + C)(B + C) = (A + B)(\\bar{A} + C)$.",
                "**Hardware timing exception:** In real high-speed digital hardware, designers sometimes keep the redundant $BC$ term deliberately to prevent momentary switching glitches (**static-1 hazards**) while $A$ transitions between `0` and `1`.",
                "**Inverted partners:** $A\\bar{B} + \\bar{A}C + \\bar{B}C = A\\bar{B} + \\bar{A}C$—simply match the exact partner literals."
              ],
              "example": "In $F = XY + \\bar{X}Z + YZ$, the pivot variable $X$ appears unbarred with partner $Y$ ($XY$) and barred with partner $Z$ ($\\bar{X}Z$). Their partner product is $YZ$, which matches the third term—dropping $YZ$ leaves **$XY + \\bar{X}Z$**.",
              "problem": "Eliminate the redundant term in $F = XY + \\bar{X}Z + YZ$ without expanding a full truth table.",
              "answer": "**$F = XY + \\bar{X}Z$**",
              "walkthrough": "Inspect all three terms in $F = XY + \\bar{X}Z + YZ$ to test for the **Consensus Theorem** ($AB + \\bar{A}C + BC = AB + \\bar{A}C$):\n1. Identify the pivot variable that appears in both true and complemented forms: $X$ appears unbarred in $XY$ (with partner $Y$) and barred in $\\bar{X}Z$ (with partner $Z$).\n2. Form the consensus product by multiplying the two partners: $Y \\cdot Z = YZ$.\n3. Notice $YZ$ is literally the third term! Why is it redundant? If $Y = 1$ and $Z = 1$, then either $X = 1$ (so $XY$ already outputs `1`) or $X = 0$ (so $\\bar{X}Z$ already outputs `1`). Thus $YZ$ can never turn $F$ on by itself and drops out cleanly, leaving **$F = XY + \\bar{X}Z$**."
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
                  "individually complemented inputs"
                ]
              ],
              "steps": [
                "Break the shared overhead bar directly above the main operator (`+` or `·`) so each side gets its own individual bar.",
                "Flip the operator underneath the break: OR (`+`) turns into AND (`·`), and AND (`·`) turns into OR (`+`).",
                "Cancel any double overhead bars ($\\overline{\\overline{A}} = A$) that remain."
              ],
              "variations": [
                "**Three or more variables:** $\\overline{A + B + C} = \\bar{A}\\bar{B}\\bar{C}$ and $\\overline{ABC} = \\bar{A} + \\bar{B} + \\bar{C}$.",
                "**Nested expressions (keep parentheses!):** When flipping `+` into `·`, wrap sub-terms in parentheses so precedence stays intact: $\\overline{AB + C} = \\overline{(AB)} \\cdot \\bar{C} = (\\bar{A} + \\bar{B})\\bar{C}$.",
                "**Bubble-pushing gate equivalence:** A **NAND** gate behaves identically to an OR gate with inversion bubbles on its inputs; a **NOR** gate behaves identically to an AND gate with inversion bubbles on its inputs."
              ],
              "example": "Simplify $Y = \\overline{\\bar{A} + B}$: break the top bar over `+` and flip `+` to `·`, producing $\\overline{\\bar{A}} \\cdot \\bar{B}$. Canceling the double bar over $A$ yields **$A\\bar{B}$**.",
              "trap": "NEVER distribute a bar without flipping the operator! $\\overline{A + B}$ is NOT $\\bar{A} + \\bar{B}$—breaking a bar ALWAYS flips OR to AND, or AND to OR.",
              "problem": "Use De Morgan's Theorem to simplify $Y = \\overline{\\bar{A} + B}$ into a single product term.",
              "answer": "**$Y = A\\bar{B}$**",
              "walkthrough": "We are asked to simplify $Y = \\overline{\\bar{A} + B}$ using **De Morgan's Theorem** (\"break the bar, flip the sign\").\n1. The long overhead bar covers an **OR** operation (`+`) between $\\bar{A}$ and $B$. Break the bar directly above the `+` so each term gets an extra bar, and simultaneously flip `+` into **AND** (`·`): $Y = \\overline{\\bar{A}} \\cdot \\bar{B}$.\n2. Apply the **Double Involution Law** ($\\overline{\\bar{A}} = A$): inverting a signal twice returns the original signal $A$.\n3. Putting the factors together gives the single product term **$Y = A\\bar{B}$** (which equals `1` strictly when $A = 1$ and $B = 0$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "SOP, POS & Karnaugh Maps (K-Maps) Made Visual",
          "body": "Every digital truth table can be written in two canonical forms: **Sum of Products (SOP, $\\sum m$)** lists every input row (**minterm**) where the output equals **`1`**, while **Product of Sums (POS, $\\prod M$)** lists every input row (**maxterm**) where the output equals **`0`**. A **Karnaugh map (K-map)** arranges those minterms onto a visual grid so adjacent squares differ by only 1 bit—letting you simplify Boolean functions by circling boxes instead of grinding through algebra:",
          "diagram": {
            "id": "comp-kmap-grid",
            "caption": "A Karnaugh map orders headers in Gray code (00, 01, 11, 10) so touching cells—including wrap-around edges—differ by just one bit; circling power-of-two boxes drops every variable that changes inside the box."
          },
          "steps": [
            "Label the rows and columns in **Gray-code order** (`00, 01, 11, 10`)—NEVER normal binary (`00, 01, 10, 11`)—so every neighboring cell differs by exactly 1 bit.",
            "Write `1` in each listed minterm square and `X` in any **Don't-Care** square (input combinations that cannot occur in the real circuit).",
            "Circle the **largest possible rectangular groups** of `1`s (and optional `X`s) whose cell count is a **power of 2**: $1, 2, 4, 8,$ or $16$ cells. Remember that top-to-bottom and left-to-right edges wrap around, and overlapping groups may share `1`s.",
            "Read off each group's product term: any variable that **changes** (`0` and `1` both appear inside the box) **drops out**! A box of $2^k$ cells always eliminates $k$ variables."
          ],
          "variations": [
            "**Using Don't-Cares (`X`):** Include an `X` cell ONLY when it lets you double a group's size (for example, turning a 2-cell pair into a 4-cell quad). Never draw an extra box made exclusively of `X`s.",
            "**Reading minimal POS from a K-map:** Circle groups of **`0`**s instead of `1`s, write each constant variable flipped (`0` $\\to A$, `1` $\\to \\bar{A}$), OR the literals inside each sum term, and AND all sum terms together.",
            "**Four-corner wrap-around:** On a 4-variable K-map, the four outer corner squares (`m0, m2, m8, m10`) all touch by top/bottom and left/right wrap-around and form one valid 4-cell quad ($\\bar{B}\\bar{D}$)!"
          ],
          "example": "For $F(A,B,C) = \\sum m(1, 3, 5, 6, 7)$: minterms $\\{1, 3, 5, 7\\}$ (`001, 011, 101, 111`) all share $C = 1$ while $A$ and $B$ vary, forming a 4-cell quad $= C$. Minterm $6$ (`110`) pairs with minterm $7$ (`111`, where $C$ changes while $A=1, B=1$ stay fixed), giving $AB$. Minimal SOP: **$F = C + AB$**.",
          "trap": "Groups of size `3`, `6`, or `12` are ILLEGAL! Every valid Karnaugh map box must contain an exact power of two ($1, 2, 4, 8,$ or $16$) cells.",
          "problem": "Use a 3-variable Karnaugh Map ($A$ = MSB, $C$ = LSB) to find the minimal Sum-of-Products (SOP) expression for $F(A, B, C) = \\sum m(1, 3, 5, 6, 7)$.",
          "answer": "**$F = C + AB$**",
          "walkthrough": "First, write each listed minterm in 3-bit binary $(A\\,B\\,C)$ with $A$ as Most Significant Bit (MSB) and $C$ as Least Significant Bit (LSB): $m_1 = 001$, $m_3 = 011$, $m_5 = 101$, $m_6 = 110$, and $m_7 = 111$.\n1. **Largest group (4-cell quad):** Place those five `1`s on the 3-variable Karnaugh map. Notice that the four cells $\\{m_1, m_3, m_5, m_7\\}$ form a clean $2 \\times 2$ block (quad) covering the entire $C = 1$ region. Inside this quad, $A$ takes both `0` and `1` (drops out) and $B$ takes both `0` and `1` (drops out), while $C$ remains `1` throughout—so this quad simplifies to **`C`**.\n2. **Cover the remaining `1` (2-cell pair):** Only $m_6$ (`110`) is uncovered. Instead of isolating it alone, overlap it with adjacent cell $m_7$ (`111`) to form a 2-cell pair. Between `110` and `111`, $C$ flips (`0` to `1`, drops out) while $A = 1$ and $B = 1$ stay constant, giving **`AB`**.\n3. Combine both prime implicants with OR for the minimal Sum of Products (SOP): **$F = C + AB$**."
        }
      ]
    },
    {
      "id": "circuits-memory",
      "heading": "6. Combinational vs. Sequential Circuits (Adders, MUX, Flip-Flops, Counters & FSMs)",
      "lead": "Digital circuits fall into two broad families: **Combinational circuits** respond purely to the inputs present right now (zero memory), while **Sequential circuits** store past states in flip-flops and step forward on a heartbeat clock.",
      "blocks": [
        {
          "type": "concept",
          "title": "Half Adder & Full Adder (How Computers Add Binary)",
          "body": "Adding two single binary bits ($A + B$) uses a **Half Adder**, which produces a **Sum** bit ($S$) and a **Carry** bit ($C$). When adding multi-bit binary numbers column by column, every column past the rightmost bit must also accept a carry-in ($C_{\\text{in}}$) from the previous column—that 3-input job requires a **Full Adder**, which is built internally from **2 Half Adders plus 1 OR gate**.",
          "formulas": [
            {
              "label": "Half Adder (2 Inputs: $A, B$)",
              "eq": "\\begin{aligned} S &= A \\oplus B \\\\ C &= A \\cdot B \\end{aligned}",
              "vars": [
                [
                  "$A, B$",
                  "the two single-bit binary inputs being added (`0` or `1`)"
                ],
                [
                  "$S$",
                  "Sum output bit (the ones-place result of $A + B$)"
                ],
                [
                  "$C$",
                  "Carry output bit (the twos-place overflow sent to the next column left)"
                ]
              ],
              "steps": [
                "Add the two input bits $A + B$ in ordinary arithmetic (the sum is `0`, `1`, or `2`).",
                "Write that sum as a 2-bit binary number (`00`, `01`, or `10`): the right bit is **Sum ($S$)** and the left bit is **Carry ($C$)**.",
                "Equivalently, evaluate the gates directly: $S = A \\oplus B$ (`1` when inputs differ) and $C = A \\cdot B$ (`1` only when both inputs are `1`)."
              ],
              "variations": [
                "**Minimum hardware:** One Half Adder uses exactly **1 XOR gate + 1 AND gate**.",
                "**Multi-bit limitation:** Because a Half Adder has no $C_{\\text{in}}$ pin, it can only be used on the rightmost (**Least Significant Bit, LSB**) column of a multi-bit adder.",
                "**Half Subtractor contrast:** Difference $D = A \\oplus B$ (identical XOR gate!), whereas Borrow $B_{\\text{out}} = \\bar{A} B$."
              ],
              "example": "With inputs $A = 1$ and $B = 1$: the XOR gate gives $S = 1 \\oplus 1 =$ **`0`** and the AND gate gives $C = 1 \\cdot 1 =$ **`1`**, matching $1 + 1 = 2_{10} = (10)_2$.",
              "problem": "A 1-bit **Half Adder** receives inputs $A = 1$ and $B = 1$. Find its Sum ($S$) and Carry ($C$) outputs.",
              "answer": "**$S = 0,\\; C = 1$**",
              "walkthrough": "We are given inputs $A = 1$ and $B = 1$ entering a 1-bit **Half Adder**, whose logic equations are $S = A \\oplus B$ and $C = A \\cdot B$.\n1. **Sum output:** Because both inputs are equal (`1` and `1`), the Exclusive OR (XOR) gate outputs $S = 1 \\oplus 1 =$ **`0`**.\n2. **Carry output:** Because both inputs are `1`, the AND gate outputs $C = 1 \\cdot 1 =$ **`1`**.\n3. **Arithmetic cross-check:** Adding $1 + 1$ equals $2$ in decimal, which is $(10)_2$ in 2-bit binary—confirming Carry $C = 1$ (twos place) and Sum $S = 0$ (ones place)."
            },
            {
              "label": "Full Adder (3 Inputs: $A, B, C_{\\text{in}}$)",
              "eq": "\\begin{aligned} S &= A \\oplus B \\oplus C_{\\text{in}} \\\\ C_{\\text{out}} &= AB + C_{\\text{in}}(A \\oplus B) \\end{aligned}",
              "diagram": {
                "id": "comp-full-adder",
                "caption": "A 1-bit Full Adder chains two Half Adders and one OR gate to add A, B, and Carry-in (C_in) into Sum (S) and Carry-out (C_out)."
              },
              "vars": [
                [
                  "$A, B$",
                  "the two input bits in the current binary column (`0` or `1`)"
                ],
                [
                  "$C_{\\text{in}}$",
                  "carry bit arriving from the adjacent column to the right (`0` or `1`)"
                ],
                [
                  "$S$",
                  "Sum output bit (`1` whenever an **odd** number of inputs equal `1`)"
                ],
                [
                  "$C_{\\text{out}}$",
                  "Carry-out bit (`1` whenever **2 or 3** inputs equal `1`)"
                ]
              ],
              "steps": [
                "Count how many of the three input bits ($A, B, C_{\\text{in}}$) equal `1` (the total is `0, 1, 2,` or `3`).",
                "Write that count in 2-bit binary: `0` = `00`, `1` = `01`, `2` = `10`, `3` = `11`.",
                "Read the right bit as **Sum ($S$)** and the left bit as **Carry-out ($C_{\\text{out}}$)**."
              ],
              "variations": [
                "**Internal construction:** One Full Adder is built from **2 Half Adders + 1 OR gate** (2 XOR gates, 2 AND gates, 1 OR gate).",
                "**Equivalent majority-vote form for $C_{\\text{out}}$:** $C_{\\text{out}} = AB + BC_{\\text{in}} + AC_{\\text{in}}$—it turns ON whenever at least two of the three inputs are `1`.",
                "**$n$-bit ripple-carry parallel adder:** Adding two $n$-bit numbers requires $n$ Full Adders (or $n - 1$ Full Adders plus 1 Half Adder for the LSB column)."
              ],
              "example": "With $A = 1$, $B = 1$, and $C_{\\text{in}} = 1$, the decimal sum is $1 + 1 + 1 = 3_{10} = (11)_2$, giving **$S = 1$** and **$C_{\\text{out}} = 1$**.",
              "problem": "A 1-bit **Full Adder** inside an ALU receives $A = 1$, $B = 1$, and carry-in $C_{\\text{in}} = 1$. Find its Sum ($S$) and Carry-out ($C_{\\text{out}}$), and state how many Half Adders build one Full Adder.",
              "answer": "**$S = 1,\\; C_{\\text{out}} = 1$**; built from **2 Half Adders + 1 OR gate**.",
              "walkthrough": "We are given inputs $A = 1$, $B = 1$, and $C_{\\text{in}} = 1$ into a 1-bit **Full Adder** inside an Arithmetic Logic Unit (ALU).\n1. **Gate-by-gate trace:** The first Half Adder computes $A \\oplus B = 1 \\oplus 1 = 0$ and partial carry $A \\cdot B = 1 \\cdot 1 = 1$. The second Half Adder adds that `0` to $C_{\\text{in}} = 1$, producing final Sum $S = 0 \\oplus 1 =$ **`1`** and second partial carry $0 \\cdot 1 = 0$. Finally, the OR gate combines both partial carries: $C_{\\text{out}} = 1 + 0 =$ **`1`**.\n2. **Quick arithmetic check:** $1 + 1 + 1 = 3_{10} = (11)_2$, matching $(C_{\\text{out}}\\,S)_2 = (11)_2$.\n3. **Hardware composition:** As traced above, one Full Adder requires **2 Half Adders plus 1 OR gate**."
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
              "As an everyday analogy (not literal wiring), a MUX acts like a TV remote selecting **1 of many** channels onto 1 shared screen.",
              "A $2^n$-to-$1$ Multiplexer requires $n$ binary select lines (see formula card below)."
            ],
            [
              "**Demultiplexer (DEMUX)**",
              "Exact reverse of a MUX: routes **1** incoming signal out to **1 of many** destination wires.",
              "A $1$-to-$2^n$ Demultiplexer uses $n$ binary select lines."
            ],
            [
              "**Decoder** ($n$-to-$2^n$)",
              "Reads an $n$-bit binary address code and activates exactly **1** corresponding output wire.",
              "Used heavily to enable (chip-select) one specific memory chip in a bank."
            ],
            [
              "**Encoder** ($2^n$-to-$n$)",
              "Exact reverse of a Decoder: turns 1 active input button out of $2^n$ wires into its compact $n$-bit binary number.",
              "Used in keypads and hardware priority interrupt controllers."
            ]
          ],
          "problem": "Which combinational circuit routes **many input lines onto 1 shared output**, versus which circuit activates **1 of $2^n$ outputs** from an $n$-bit binary address?",
          "answer": "**Multiplexer (MUX)** selects 1 of many inputs onto 1 output; **Decoder** ($n$-to-$2^n$) activates 1 of $2^n$ outputs from an $n$-bit code.",
          "walkthrough": "Keep the four combinational pairs straight by direction of data flow:\n1. **Multiplexer (MUX) vs. Demultiplexer (DEMUX):** A **MUX** is a **many-to-1 data selector** that steers one chosen input line onto a single shared output line using binary select pins. A **DEMUX** runs in reverse (1-to-many data distributor).\n2. **Decoder vs. Encoder:** A **Decoder** ($n$-to-$2^n$) translates an $n$-bit binary address code into **1 active output** out of $2^n$ lines (such as selecting 1 of 4 RAM chips from 2 address bits). An **Encoder** ($2^n$-to-$n$) runs in reverse, compressing $2^n$ button or interrupt lines into an $n$-bit binary code."
        },
        {
          "type": "concept",
          "title": "Sizing Multiplexer Select Lines & Address Bits",
          "body": "Whenever an exam question asks how many select lines a Multiplexer (MUX) needs—or how many address bits a Decoder needs—to address $N$ distinct inputs or channels, you find the smallest power of $2$ that is at least $N$:",
          "formulas": [
            {
              "label": "Minimum Select / Address Lines",
              "eq": "n = \\lceil \\log_2 N \\rceil",
              "vars": [
                [
                  "$N$",
                  "total number of input channels, sensors, or output lines required"
                ],
                [
                  "$n$",
                  "minimum whole number of binary select (or address) lines"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling symbol: always round **UP** to the next whole integer"
                ]
              ],
              "steps": [
                "List powers of 2 in order: $2^1 = 2,\\; 2^2 = 4,\\; 2^3 = 8,\\; 2^4 = 16,\\; 2^5 = 32,\\; 2^6 = 64$.",
                "Find the very first power of 2 that is greater than or equal to $N$ ($2^n \\ge N$).",
                "That exponent $n$ is the minimum number of binary select or address wires required."
              ],
              "variations": [
                "**Finding maximum capacity from $n$ wires:** Given $n$ select lines, a MUX can select among up to $2^n$ inputs (for instance, 3 select lines handle $2^3 = 8$ inputs).",
                "**Decoder sizing:** An $n$-to-$2^n$ decoder takes $n$ binary address inputs and provides $2^n$ distinct output lines (such as a 4-to-16 decoder).",
                "**Unused channels:** When $N$ is not an exact power of 2, the leftover $(2^n - N)$ MUX inputs are simply left unused (typically tied to logic `0`)."
              ],
              "example": "To select any 1 of $N = 20$ temperature sensors: $2^4 = 16$ covers only 16 sensors (too few), while $2^5 = 32 \\ge 20$, so $n = \\lceil \\log_2 20 \\rceil =$ **`5` select lines**.",
              "problem": "A substation telemetry panel must route any **1 of 20** temperature sensors onto a single ADC channel using a Multiplexer. What is the **minimum number of select lines** required?",
              "answer": "**$5$ select lines**.",
              "walkthrough": "We must route any 1 of $N = 20$ sensors into a single Analog-to-Digital Converter (ADC) channel using a Multiplexer (MUX). Because $n$ binary select lines can distinguish at most $2^n$ input channels, we require the smallest whole integer $n$ satisfying $2^n \\ge 20$, which is $n = \\lceil \\log_2 20 \\rceil$. Test consecutive powers of 2: $2^4 = 16 < 20$ (leaving 4 sensors unreachable), whereas $2^5 = 32 \\ge 20$. Therefore, we need a minimum of **`5` select lines** (with $32 - 20 = 12$ unused MUX inputs)."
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
              "**Level-triggered** — output continuously follows inputs for the entire duration its Enable signal stays HIGH.",
              "Transparent while enabled; does not wait for a sharp clock edge."
            ],
            [
              "**Flip-Flop (FF)**",
              "**Edge-triggered** — samples its inputs and updates its stored bit ONLY at the exact rising ($\\uparrow$) or falling ($\\downarrow$) edge of a clock pulse.",
              "Standard 1-bit storage element inside registers, counters, and state machines."
            ],
            [
              "**SR Flip-Flop** (Set-Reset)",
              "Set (`10`) $\\to 1$; Reset (`01`) $\\to 0$; Hold (`00`); **`11` is INVALID / FORBIDDEN**.",
              "Never drive both $S = 1$ and $R = 1$ simultaneously."
            ],
            [
              "**D Flip-Flop** (Data / Delay)",
              "$Q_{\\text{next}} = D$ (copies whatever bit sits on input $D$ onto output $Q$ on the clock edge).",
              "Primary building block for CPU registers and shift registers."
            ],
            [
              "**JK Flip-Flop**",
              "Matches SR on `00`, `01`, and `10`, except **`11` TOGGLES** cleanly ($Q_{\\text{next}} = \\bar{Q}$, flipping `0` $\\leftrightarrow$ `1`).",
              "Specifically invented to eliminate the SR forbidden `11` state."
            ],
            [
              "**T Flip-Flop** (Toggle)",
              "$Q_{\\text{next}} = T \\oplus Q$ (`T = 0` holds $Q$; `T = 1` flips $Q$ on every active clock edge).",
              "Ideal 1-bit building block for binary counters and frequency dividers."
            ]
          ],
          "problem": "How does a **Latch** differ from a **Flip-Flop** in timing, and what happens when both inputs are `1` on an **SR flip-flop** ($S=R=1$) versus a **JK flip-flop** ($J=K=1$)?",
          "answer": "A **Latch** is **level-triggered**, while a **Flip-Flop** is **edge-triggered**. At `11`, **SR is invalid/forbidden**, while **JK cleanly toggles** ($Q_{\\text{next}} = \\bar{Q}$).",
          "walkthrough": "Address both comparisons clearly:\n1. **Timing (Latch vs. Flip-Flop):** A **Latch** is **level-triggered**—meaning it stays transparent and lets input changes pass straight to the output the entire time its Enable pin is active. A **Flip-Flop (FF)** is **edge-triggered**—meaning it takes a clean snapshot of its inputs ONLY at the razor-thin rising or falling transition of the clock signal, blocking mid-cycle glitches.\n2. **`11` Input State (SR vs. JK):** Applying $S = 1$ and $R = 1$ simultaneously to a Set-Reset (SR) flip-flop asks it to both Set and Reset at once, creating an **invalid / forbidden** state. The **JK flip-flop** was engineered specifically to solve that flaw: applying $J = 1$ and $K = 1$ reliably **toggles** the output to its opposite state ($Q_{\\text{next}} = \\bar{Q}$)."
        },
        {
          "type": "concept",
          "title": "Tracing Flip-Flop Waveforms & Next-State Questions",
          "body": "Exam problems routinely specify an initial output state $Q$ and a sequence of inputs arriving at consecutive clock edges for a D, JK, or T flip-flop, then ask for the resulting output sequence:",
          "steps": [
            "Record the initial output state $Q$ before Clock Tick 1.",
            "Read the input values strictly right at the active clock edge (rising $\\uparrow$ or falling $\\downarrow$), ignoring any input changes between clock ticks.",
            "Apply that flip-flop's characteristic rule: **D** copies $D$; **T** flips $Q$ when $T = 1$ and holds when $T = 0$; **JK** uses `00` = Hold, `01` = Reset (`0`), `10` = Set (`1`), and `11` = Toggle ($\\bar{Q}$).",
            "Carry the newly updated $Q$ forward as the starting state for the next clock tick."
          ],
          "variations": [
            "**Converting a JK flip-flop into T or D:** Tie $J = K = T$ to create a **T flip-flop**; wire $J = D$ and $K = \\bar{D}$ (using one inverter) to create a **D flip-flop**.",
            "**Asynchronous Preset and Clear pins:** An active Preset forces $Q = 1$ and an active Clear forces $Q = 0$ **immediately**, overriding the clock and synchronous inputs.",
            "**SR forbidden state check:** If a question feeds $S = 1, R = 1$ into an SR flip-flop, the answer is **Invalid / Forbidden** (never Toggle!)."
          ],
          "example": "A JK flip-flop starts at $Q = 0$ and receives four clock ticks with $(J, K) = (1,0),\\; (1,1),\\; (0,0),\\; (0,1)$. Tick 1 sets $Q = 1$; Tick 2 toggles $1$ to $0$; Tick 3 holds $0$; Tick 4 resets to $0$. Output sequence: **`1, 0, 0, 0`**.",
          "problem": "A rising-edge **JK flip-flop** starts at $Q = 0$ and receives four clock ticks with inputs $(J,K) = (1,0),\\; (1,1),\\; (0,0),\\; (0,1)$. Find the output sequence $Q$ after each tick.",
          "answer": "**`1, 0, 0, 0`**",
          "walkthrough": "Start from $Q_0 = 0$ and apply the JK truth table (`00` = Hold, `01` = Reset to `0`, `10` = Set to `1`, `11` = Toggle to $\\bar{Q}$) on each rising clock edge:\n- **Tick 1:** $(J, K) = (1, 0)$ means **Set**, forcing $Q$ to **`1`**.\n- **Tick 2:** $(J, K) = (1, 1)$ means **Toggle**, flipping the previous $Q = 1$ to its complement **`0`**.\n- **Tick 3:** $(J, K) = (0, 0)$ means **Hold**, keeping $Q$ unchanged at **`0`**.\n- **Tick 4:** $(J, K) = (0, 1)$ means **Reset**, setting $Q$ to **`0`**.\nReading the outputs across all four ticks gives **`1, 0, 0, 0`**."
        },
        {
          "type": "concept",
          "title": "Counters, Frequency Dividers & Shift Registers",
          "body": "Each toggle flip-flop flips once per active clock pulse, so it completes one full `0 -> 1 -> 0` cycle every **two** input clock pulses—cutting frequency in **half** (dividing by 2). Cascading $k$ flip-flops builds a binary counter with $2^k$ states that divides clock frequency by $2^k$ (or by $N$ for a **Mod-$N$** counter with reset logic that cycles through $N$ states before restarting).",
          "formulas": [
            {
              "label": "Minimum Flip-Flops for a Mod-$N$ Counter",
              "eq": "k = \\lceil \\log_2 N \\rceil",
              "vars": [
                [
                  "$N$",
                  "modulus of the counter: the exact count of distinct states before repeating (for example, a Mod-10 decade counter counts `0` through `9`, giving $N = 10$ states)"
                ],
                [
                  "$k$",
                  "minimum number of flip-flops required"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling symbol: always round **UP** to the next whole integer"
                ]
              ],
              "steps": [
                "Determine the counter modulus $N$ carefully (remember: counting `0` through `M` inclusive contains $N = M + 1$ states!).",
                "Find the smallest power of 2 satisfying $2^k \\ge N$.",
                "That exponent $k$ is the minimum number of flip-flops needed, and $2^k - N$ gives the number of unused (skipped) binary states."
              ],
              "variations": [
                "**Unused (skipped) states:** A Mod-$N$ counter built with $k$ flip-flops skips $2^k - N$ binary states (for instance, Mod-10 skips $16 - 10 = 6$ states: `1010` through `1111`).",
                "**Maximum count value:** A full $k$-bit binary counter has $2^k$ states counting from `0` up to $2^k - 1$ (a 4-bit counter counts `0` to `15`).",
                "**Shift register loading time:** Loading $n$ bits serially into an $n$-bit shift register takes exactly **$n$ clock pulses**."
              ],
              "example": "A **Mod-10 (decade)** counter cycles through `0` to `9` ($N = 10$ states). Because $2^3 = 8 < 10 \\le 16 = 2^4$, it requires $k = \\lceil \\log_2 10 \\rceil =$ **`4` flip-flops**, leaving $16 - 10 =$ **`6` unused states**.",
              "trap": "Do not confuse maximum count number with modulus! A counter that counts from `0` to `9` has **10** states ($N = 10$), not 9.",
              "problem": "How many flip-flops are required to build a **Mod-10 (decade)** counter counting `0` through `9`, and how many binary states go unused?",
              "answer": "**$4$ flip-flops**, with **$6$ unused states**.",
              "walkthrough": "A decade counter counts `0, 1, 2, 3, 4, 5, 6, 7, 8, 9` before resetting, which gives a modulus of $N = 10$ distinct states. Because $k$ flip-flops provide $2^k$ total binary combinations, we apply $k = \\lceil \\log_2 N \\rceil$. Step 1: Test powers of 2: $3$ flip-flops yield only $2^3 = 8$ states (too small for $10$), while $4$ flip-flops yield $2^4 = 16 \\ge 10$ states. Thus the counter requires **`4` flip-flops**. Step 2: Subtract the $10$ valid decade states from the $16$ total 4-bit states to find the skipped states: $16 - 10 =$ **`6` unused states** (binary `1010` through `1111`)."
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
                  "output frequency taken at the final flip-flop stage (Hz or kHz)"
                ],
                [
                  "$N$",
                  "total counter modulus ($N = 2^k$ for a full $k$-flip-flop binary counter)"
                ]
              ],
              "steps": [
                "Find the total division modulus $N$: for $k$ cascaded toggle flip-flops with no early reset, compute $N = 2^k$; for a custom Mod-$N$ counter, use $N$ directly.",
                "Divide the input clock frequency $f_{\\text{in}}$ by $N$.",
                "Keep the same frequency unit (Hz or kHz) unless the problem asks you to convert."
              ],
              "variations": [
                "**Cascading two counters in series:** Feeding a Mod-$N_1$ counter into a Mod-$N_2$ counter multiplies their moduli: $N_{\\text{total}} = N_1 \\times N_2$ (for example, Mod-6 followed by Mod-10 produces a Mod-60 seconds/minutes divider!).",
                "**Finding required flip-flops from frequencies:** Compute the needed division ratio $N = f_{\\text{in}} / f_{\\text{out}}$, then take $k = \\lceil \\log_2 N \\rceil$.",
                "**Clock period relationship:** While frequency divides by $N$, the output wave period multiplies by $N$: $T_{\\text{out}} = N \\cdot T_{\\text{in}}$."
              ],
              "example": "Cascading $k = 4$ toggle JK flip-flops gives a division modulus of $N = 2^4 = 16$. Driven by a $64\\text{ kHz}$ clock, the final stage outputs $f_{\\text{out}} = 64\\text{ kHz} / 16 =$ **`4 kHz`**.",
              "problem": "A 4-bit binary ripple counter cascades **4 toggle JK flip-flops** driven by a $64\\text{ kHz}$ square-wave clock. What is the output frequency at the 4th (final) flip-flop?",
              "answer": "**$4\\text{ kHz}$**",
              "walkthrough": "We have $k = 4$ cascaded toggle JK flip-flops driven by an input clock frequency of $f_{\\text{in}} = 64\\text{ kHz}$. Each toggle stage halves the frequency it receives, so $k$ stages divide by a total modulus of $N = 2^k$. Step 1: Compute the modulus for 4 flip-flops: $N = 2^4 = 16$. Step 2: Divide the clock frequency by $N$: $f_{\\text{out}} = 64\\text{ kHz} / 16 =$ **`4 kHz`**. Step 3: Verify stage by stage: Stage 1 outputs $64/2 = 32\\text{ kHz}$, Stage 2 outputs $32/2 = 16\\text{ kHz}$, Stage 3 outputs $16/2 = 8\\text{ kHz}$, and Stage 4 outputs $8/2 =$ **`4 kHz`**."
            }
          ],
          "bullets": [
            "**Asynchronous (Ripple) Counter:** Only the first flip-flop connects to the external clock; each stage's output triggers the next stage. Simple to wire, yet propagation delays accumulate stage by stage ($n \\cdot t_{pd}$).",
            "**Synchronous Counter:** Every flip-flop receives the exact same clock wire simultaneously, eliminating cumulative ripple delay and decoding glitches.",
            "**Shift Registers (SISO, SIPO, PISO, PIPO):** A chain of D flip-flops that shifts stored bits one slot per clock pulse (`S` = Serial, `P` = Parallel, `I` = In, `O` = Out). Shifting $n$ bits in serially requires **$n$ clock pulses**."
          ]
        },
        {
          "type": "concept",
          "title": "Finite State Machines: Moore vs. Mealy Controllers",
          "body": "Beyond simple counters, real digital controllers (such as traffic lights, elevators, and protective-relay sequence logic) are designed as **Finite State Machines (FSMs)**—clocked flip-flop networks that step through a fixed set of named states. Two classic FSM architectures differ strictly in **what determines the circuit's output**:",
          "diagram": {
            "id": "comp-moore-mealy",
            "caption": "Architecture comparison: a Moore machine generates outputs solely from its current flip-flop state, whereas a Mealy machine combines both current state and live external inputs."
          },
          "bullets": [
            "**Moore Machine:** The output depends **ONLY on the current state** stored in the flip-flops. Because flip-flops update strictly on clock edges, Moore outputs are clean and immune to mid-cycle input glitches.",
            "**Mealy Machine:** The output depends on **BOTH the current state AND the current external inputs**. A Mealy machine usually requires **fewer states** and reacts **one clock cycle faster**, but noise on an input wire can pass straight through to the output before the next clock tick."
          ],
          "steps": [
            "Inspect the state diagram or block diagram to see where output values are labeled.",
            "If output values are written **inside each state circle** (formatted as `State / Output`), the machine is a **Moore** machine.",
            "If output values are written **along the transition arrows** beside the inputs (formatted as `Input / Output`), the machine is a **Mealy** machine."
          ],
          "variations": [
            "**Choosing for safety vs. speed:** Substation interlocks and motor-starter controllers prefer **Moore** outputs so noisy sensor wires cannot cause brief relay chatter; fast serial sequence detectors often choose **Mealy** to save flip-flops and react immediately.",
            "**State-count rule:** Any Moore machine can be converted to an equivalent Mealy machine (and vice versa), though the Moore version typically needs equal or slightly more states."
          ],
          "example": "A serial bit detector looks for `101`. A **Mealy** detector needs 3 states and asserts output `1` the instant the third bit arrives, whereas a **Moore** detector needs 4 states and asserts output `1` cleanly after entering its dedicated `101-detected` state on the clock edge.",
          "trap": "Do not mix up the state-diagram labels: outputs drawn **inside the state bubble** always indicate **Moore**, while outputs drawn **on the transition arrow (`input/output`)** always indicate **Mealy**!",
          "problem": "**Decision Pair (Moore vs. Mealy FSM):** Controller A writes its output values inside each state circle and updates outputs strictly on rising clock edges. Controller B writes `input / output` labels along its transition arrows and changes output immediately if an input sensor bounces between clock edges. Identify each FSM type and explain the trade-off.",
          "answer": "Controller A is a **Moore machine** (glitch-free, state-only outputs); Controller B is a **Mealy machine** (faster response and usually fewer states, but vulnerable to input glitches).",
          "walkthrough": "Match each clue directly to the architectural definition of **Moore** versus **Mealy** Finite State Machines (FSMs):\n1. **Controller A:** Its outputs sit inside the state bubbles and change only when flip-flops latch a new state at the rising clock edge. Because the output logic reads **only the current state** and ignores live inputs directly, Controller A is a **Moore machine**—cleaner and glitch-free, at the cost of a 1-cycle output delay and potentially more states.\n2. **Controller B:** Its outputs are labeled `input / output` on the arrows and react immediately to mid-cycle input changes. Because the output logic depends on **both current state and current inputs**, Controller B is a **Mealy machine**—faster and more compact in state count, but able to pass input glitches straight to the output."
        },
        {
          "type": "table",
          "caption": "Digital Logic Families: TTL vs. CMOS & Core Gate Ratings",
          "headers": [
            "Feature / Metric",
            "TTL (Transistor–Transistor Logic)",
            "CMOS (Complementary Metal–Oxide–Semiconductor)"
          ],
          "rows": [
            [
              "**Internal Transistor**",
              "**Bipolar Junction Transistors (BJTs)** — current-controlled switches (e.g., `7400` / `74LS` series).",
              "**MOSFETs** (*Metal–Oxide–Semiconductor Field-Effect Transistors*, paired nMOS + pMOS) — voltage-controlled switches (e.g., `CD4000` / `74HC` series)."
            ],
            [
              "**Supply Voltage ($V_{CC}/V_{DD}$)**",
              "Tightly regulated **$5\\text{ V}$** ($\\pm 5\\%$ typical, i.e., $4.75\\text{–}5.25\\text{ V}$).",
              "Wide supply range (e.g., **$3\\text{–}15\\text{ V}$** for `CD4000`, **$2\\text{–}6\\text{ V}$** for `74HC`, or $1.8\\text{–}3.3\\text{ V}$ modern low-voltage logic)."
            ],
            [
              "**Static Power Consumption**",
              "**Moderate / higher** — draws steady DC current even while outputs sit idle.",
              "**Ultra-low static power** — practically zero idle current because either the pMOS or nMOS path is always OFF; power rises mainly during rapid switching."
            ],
            [
              "**Input Impedance & DC Fan-Out**",
              "**Lower input impedance** (draws measurable base input current); typical **Fan-Out = 10 (`74xx`) or 20 (`74LS`)**.",
              "**Extremely high input impedance** (insulated silicon-dioxide gate); very high DC fan-out (50+ at low frequency), though **input capacitance** limits high-speed fan-out."
            ],
            [
              "**Noise Immunity & ESD Sensitivity**",
              "Narrower typical noise margin (**$\\approx 0.4\\text{ V}$** on classic `74xx`); **rugged / less ESD-sensitive**.",
              "Wider noise margin (**$\\approx 30\\%\\text{–}45\\%$ of $V_{DD}$**); **highly ESD-sensitive** (Electrostatic Discharge punctures ultra-thin gate oxide—use grounded wrist straps & anti-static bags)."
            ],
            [
              "**Three Key Gate Ratings**",
              "**Fan-out:** max downstream gate inputs 1 output can safely drive. **Propagation delay ($t_{pd}$):** nanosecond lag from input change to output change (sets max clock speed).",
              "**Noise margin ($NM_H, NM_L$):** maximum stray noise voltage a logic HIGH or LOW signal can tolerate before risking a false flip (formulated right below)."
            ]
          ],
          "problem": "You are designing a **battery-powered** wireless substation sensor operating for 2 years on one lithium cell, exposed to dry winter air during assembly. Should you select **TTL** or **CMOS** logic—and what extra handling rule must assemblers follow?",
          "answer": "**CMOS** (ultra-low static power and wide battery-voltage tolerance). Assemblers must enforce **Electrostatic Discharge (ESD) protection** (grounded wrist straps, anti-static mats/bags) because thin MOSFET gate oxide is easily punctured by static shocks.",
          "walkthrough": "Compare the two logic families directly against both project constraints: (1) **Power & supply voltage:** A **Transistor–Transistor Logic (TTL)** chip built from **Bipolar Junction Transistors (BJTs)** needs a tightly regulated **$5\\text{ V}$** supply and burns steady quiescent DC current even while waiting—draining a small battery rapidly. By contrast, a **Complementary Metal–Oxide–Semiconductor (CMOS)** chip built from paired **Metal–Oxide–Semiconductor Field-Effect Transistors (MOSFETs)** consumes **ultra-low static power** (near zero when idle) and accepts a wide voltage range as the battery discharges, making **CMOS** the clear choice. (2) **Handling precaution:** Because CMOS gates isolate the input behind an ultra-thin oxide layer (giving huge input impedance), a static spark from dry fingers causes **Electrostatic Discharge (ESD)** failure—so assemblers must wear grounded wrist straps and store boards in anti-static bags."
        },
        {
          "type": "concept",
          "title": "Logic Gate Electrical Ratings: Noise Margin & DC Fan-Out",
          "body": "Two quick subtraction/division formulas turn datasheet voltage and current limits into exact reliability ratings. Think of **Noise Margin** (an analogy only, not literal road asphalt) like the painted shoulder lane next to a highway: it tells you how far a signal can wobble from stray electrical interference before crossing into the forbidden middle band where a gate stops knowing whether a bit is `0` or `1`. **Fan-Out** ensures one gate's output driver is not overloaded when wired to too many downstream inputs.",
          "formulas": [
            {
              "label": "High & Low Logic Noise Margins ($NM_H$, $NM_L$)",
              "eq": "NM_H = V_{OH(\\min)} - V_{IH(\\min)}, \\qquad NM_L = V_{IL(\\max)} - V_{OL(\\max)}",
              "vars": [
                [
                  "$V_{OH(\\min)}, V_{OL(\\max)}$",
                  "worst-case guaranteed driver **output** voltages for logic HIGH (minimum) and logic LOW (maximum)"
                ],
                [
                  "$V_{IH(\\min)}, V_{IL(\\max)}$",
                  "worst-case **input** voltage thresholds guaranteed to read as logic HIGH (minimum) and logic LOW (maximum)"
                ],
                [
                  "$NM_H, NM_L$",
                  "HIGH-state and LOW-state **noise margins** (volts, V); overall guaranteed noise immunity is $\\min(NM_H, NM_L)$"
                ]
              ],
              "steps": [
                "Match HIGH with HIGH for $NM_H$: subtract the receiver's minimum valid HIGH input $V_{IH(\\min)}$ from the driver's minimum guaranteed HIGH output $V_{OH(\\min)}$.",
                "Match LOW with LOW for $NM_L$: subtract the driver's maximum guaranteed LOW output $V_{OL(\\max)}$ from the receiver's maximum valid LOW input $V_{IL(\\max)}$.",
                "Report the **smaller** of the two margins whenever a problem asks for the gate's worst-case overall noise immunity."
              ],
              "variations": [
                "**Negative noise margin:** If $NM_H < 0$ or $NM_L < 0$ (for example, driving a $5\\text{ V}$ CMOS input straight from a $3.3\\text{ V}$ TTL output), the two logic families are **incompatible** without a level shifter or pull-up interface!",
                "**Propagation delay ($t_{pd}$):** Average switching lag is $t_{pd} = (t_{PHL} + t_{PLH}) / 2$; summing delays along the longest gate chain determines maximum safe clock frequency $f_{\\max} \\le 1 / t_{\\text{path}}$."
              ],
              "example": "For classic standard `74xx` TTL ($V_{OH(\\min)} = 2.4\\text{ V}$, $V_{IH(\\min)} = 2.0\\text{ V}$, $V_{IL(\\max)} = 0.8\\text{ V}$, $V_{OL(\\max)} = 0.4\\text{ V}$), $NM_H = 2.4 - 2.0 =$ **$0.4\\text{ V}$** and $NM_L = 0.8 - 0.4 =$ **$0.4\\text{ V}$**.",
              "trap": "Keep outputs and inputs in the right subtraction order so both healthy margins come out **positive**: `OH - IH` for HIGH, and `IL - OL` for LOW!",
              "problem": "A classic standard `74xx` TTL gate lists $V_{OH(\\min)} = 2.4\\text{ V}$, $V_{IH(\\min)} = 2.0\\text{ V}$, $V_{IL(\\max)} = 0.8\\text{ V}$, and $V_{OL(\\max)} = 0.4\\text{ V}$. Compute both **$NM_H$** and **$NM_L$**.",
              "answer": "**$NM_H = 0.4\\text{ V}$** and **$NM_L = 0.4\\text{ V}$**.",
              "walkthrough": "We are given the four guaranteed TTL logic voltage limits: $V_{OH(\\min)} = 2.4\\text{ V}$, $V_{IH(\\min)} = 2.0\\text{ V}$, $V_{IL(\\max)} = 0.8\\text{ V}$, and $V_{OL(\\max)} = 0.4\\text{ V}$. Step 1 (HIGH noise margin): Compare the weakest valid HIGH signal coming OUT of the driver against the lowest voltage the next gate safely reads as HIGH: $NM_H = V_{OH(\\min)} - V_{IH(\\min)} = 2.4 - 2.0 =$ **$0.4\\text{ V}$**. That means up to $0.4\\text{ V}$ of negative-going noise spike can hit a HIGH wire before risking misreading. Step 2 (LOW noise margin): Compare the highest voltage the next gate safely reads as LOW against the worst-case HIGH-ish LOW signal coming OUT of the driver: $NM_L = V_{IL(\\max)} - V_{OL(\\max)} = 0.8 - 0.4 =$ **$0.4\\text{ V}$**. Both margins are positive and equal to **$0.4\\text{ V}$**."
            },
            {
              "label": "Safe DC Fan-Out (Output Current Drive Limit)",
              "eq": "\\text{Fan-Out} = \\min\\!\\left(\\left\\lfloor \\frac{I_{OH(\\max)}}{I_{IH(\\max)}} \\right\\rfloor,\\; \\left\\lfloor \\frac{I_{OL(\\max)}}{I_{IL(\\max)}} \\right\\rfloor\\right)",
              "vars": [
                [
                  "$I_{OH(\\max)}, I_{OL(\\max)}$",
                  "maximum current the driver output can safely **source** (HIGH) or **sink** (LOW) while staying within valid voltage limits"
                ],
                [
                  "$I_{IH(\\max)}, I_{IL(\\max)}$",
                  "maximum current drawn by **each single** connected downstream gate input in the HIGH and LOW states"
                ],
                [
                  "$\\lfloor \\cdot \\rfloor$",
                  "floor symbol: always round **DOWN** because you cannot safely connect a fraction of a gate"
                ]
              ],
              "steps": [
                "Convert driver and load currents into the **same unit** (for example, both in microamperes $\\mu\\text{A}$ or both in milliamperes $\\text{mA}$) for HIGH, and similarly for LOW.",
                "Divide $I_{OH(\\max)} / I_{IH(\\max)}$ and round down to get the HIGH fan-out limit.",
                "Divide $I_{OL(\\max)} / I_{IL(\\max)}$ and round down to get the LOW fan-out limit, then pick the **smaller** integer of the two!"
              ],
              "variations": [
                "**Mixed-family unequal limits:** If a gate can drive 20 loads in HIGH state but only 10 loads in LOW state (for instance $I_{OL(\\max)} = 4\\text{ mA}$ with $I_{IL(\\max)} = 0.4\\text{ mA}$), safe Fan-Out drops to $\\min(20, 10) =$ **10** (LOW current limits it first).",
                "**Rounding rule:** Unlike break-even units (round UP), Fan-Out **ALWAYS rounds DOWN**—connecting 10.9 rounded to 11 loads overloads the driver!"
              ],
              "example": "A `74LS` Low-Power Schottky TTL gate has $I_{OH(\\max)} = 400\\text{ }\\mu\\text{A}$, $I_{IH(\\max)} = 20\\text{ }\\mu\\text{A}$, $I_{OL(\\max)} = 8\\text{ mA}$, and $I_{IL(\\max)} = 0.4\\text{ mA}$. Both ratios equal $20$, giving a safe Fan-Out of **20** downstream `74LS` inputs.",
              "trap": "Check unit prefixes carefully ($\\mu\\text{A}$ vs. $\\text{mA}$!) and ALWAYS pick the **minimum** of the HIGH and LOW limits, rounding **down**!",
              "problem": "A `74LS` TTL gate has $I_{OH(\\max)} = 400\\text{ }\\mu\\text{A}$ and $I_{OL(\\max)} = 8\\text{ mA}$. Each identical load input requires $I_{IH(\\max)} = 20\\text{ }\\mu\\text{A}$ and $I_{IL(\\max)} = 0.4\\text{ mA}$. Find its **safe Fan-Out** (and also check if $I_{OL(\\max)}$ dropped to $4\\text{ mA}$).",
              "answer": "**Fan-Out = 20** loads (if $I_{OL(\\max)} = 4\\text{ mA}$, **Fan-Out = 10** loads).",
              "walkthrough": "Evaluate the HIGH-state and LOW-state drive ratios separately while keeping matching current units. Step 1 (HIGH state, in $\\mu\\text{A}$): Divide maximum sourced output current by per-input HIGH current: $400\\text{ }\\mu\\text{A} / 20\\text{ }\\mu\\text{A} = 20$ loads. Step 2 (LOW state, in $\\text{mA}$): Divide maximum sunk output current by per-input LOW current: $8\\text{ mA} / 0.4\\text{ mA} = 20$ loads. Step 3 (Safe Fan-Out): Take the smaller whole number: $\\min(20, 20) =$ **20** downstream gate inputs. Step 4 (Reduced sink-current check): If $I_{OL(\\max)}$ dropped to $4\\text{ mA}$, LOW fan-out would fall to $4 / 0.4 = 10$ loads, pulling the safe overall Fan-Out down to $\\min(20, 10) =$ **10** loads because exceeding the LOW limit first would lift $V_{OL}$ out of spec."
            }
          ]
        }
      ]
    },
    {
      "id": "microprocessor-systems",
      "heading": "7. Microprocessor Systems & Computer Architecture",
      "lead": "Understand how a microprocessor fetches and executes instructions, communicates with memory and peripherals, and accelerates throughput through pipelining.",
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
              "**Arithmetic Logic Unit (ALU)**",
              "Executes binary arithmetic (`+`, `-`) and bitwise logic (`AND`, `OR`, `XOR`, bit shifts)."
            ],
            [
              "**Control Unit (CU)**",
              "Decodes the fetched binary opcode and generates timing and control signals across all internal buses."
            ],
            [
              "**Program Counter (PC)**",
              "Holds the **memory address of the NEXT instruction** to be fetched (automatically increments or updates on jumps and calls)."
            ],
            [
              "**Instruction Register (IR)**",
              "Holds the **current binary instruction opcode** actively being decoded by the Control Unit."
            ],
            [
              "**Stack Pointer (SP)**",
              "Points to the **top of the RAM stack**, where subroutine and interrupt return addresses are saved."
            ],
            [
              "**Flag / Status Register**",
              "Stores 1-bit ALU status flags (**Zero, Carry, Sign, Overflow**) checked by conditional branch instructions."
            ],
            [
              "**System Buses**",
              "**Address bus** (unidirectional, CPU $\\to$ memory), **Data bus** (bidirectional, carrying bytes both ways), and **Control bus** (Read, Write, Interrupt Request, and Clock lines)."
            ]
          ],
          "problem": "**Decision Pair (PC vs. IR vs. SP):** During an interrupt call inside a microcontroller, which register supplies the **next instruction address**, which holds the **opcode currently being decoded**, and which tracks where the **return address** is pushed in RAM?",
          "answer": "**Program Counter (PC)** holds the next instruction address; **Instruction Register (IR)** holds the current opcode; **Stack Pointer (SP)** tracks the top of the return stack.",
          "walkthrough": "Keep each register's exact payload separate during the CPU's Fetch–Decode–Execute cycle:\n1. The **Program Counter (PC)** always holds a **memory address**—specifically the address of the *next* instruction to fetch. When an interrupt hits, the CPU must save that PC value so it knows where to resume later.\n2. The **Instruction Register (IR)** holds the **actual binary instruction opcode** that was just fetched from memory and is currently being decoded by the Control Unit.\n3. The **Stack Pointer (SP)** holds the RAM address of the **top of the stack**, tracking exactly where the saved PC return address is pushed and later popped."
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
              "**One shared memory** and **one shared bus** carrying both program instructions and data.",
              "Simpler wiring and flexible memory allocation, but suffers the **Von Neumann bottleneck** (cannot fetch an instruction and read/write data during the exact same bus cycle)."
            ],
            [
              "**Harvard**",
              "**Separate instruction memory and data memory**, each with its own dedicated address and data buses.",
              "Fetches the next instruction **simultaneously** while reading or writing data—favored in Digital Signal Processors (DSPs), PIC/AVR microcontrollers, and modern split L1 Instruction/Data caches."
            ]
          ],
          "problem": "**Decision Pair (Von Neumann vs. Harvard):** Why do real-time digital signal processors (DSPs) and microcontrollers favor **Harvard architecture** over classic **Von Neumann**?",
          "answer": "**Harvard** separates instruction and data buses so the CPU can fetch instructions and access data **in the same clock cycle**, removing the Von Neumann shared-bus bottleneck.",
          "walkthrough": "Compare how both architectures move instructions and data between memory and the processor. In classic **Von Neumann architecture**, program code and data share a single memory space and a single system bus, so the processor must take turns—creating the **Von Neumann bottleneck** whenever tight real-time loops need heavy math data every cycle. **Harvard architecture** physically splits instruction memory and data memory onto two independent bus pathways, allowing Digital Signal Processors (DSPs) and microcontrollers to fetch the next opcode **at the exact same clock tick** that they load or store sample data. (Modern desktop CPUs blend both as **Modified Harvard**: separate L1 Instruction and L1 Data caches feeding unified Von Neumann main RAM.)"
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
              "The CPU sits in a software loop repeatedly checking a peripheral's status flag until data is ready.",
              "Simple to code for tiny dedicated loops, yet **wastes CPU cycles** waiting on slow external devices."
            ],
            [
              "**Interrupt-Driven I/O**",
              "The CPU executes normal main tasks until a peripheral asserts an **Interrupt Request (IRQ)** wire, pausing main code briefly to run an **Interrupt Service Routine (ISR)**.",
              "Ideal for infrequent, unpredictable events (keyboards, trip alarms, timers), though per-byte ISR overhead swamps the CPU at megabyte-per-second rates."
            ],
            [
              "**Direct Memory Access (DMA)**",
              "A dedicated DMA hardware controller transfers entire blocks of bytes **directly between a peripheral and RAM**, bypassing the CPU completely.",
              "Essential for **high-speed bulk data streams** (fault-recorder ADCs, disk transfers, network packets); the CPU only configures the start address and byte count, then gets one single completion interrupt."
            ]
          ],
          "problem": "**Decision Pair (Polling vs. Interrupts vs. DMA):** A relay microcontroller handles (1) a rare push-button reset press and (2) a continuous $8\\text{ MB/s}$ waveform stream from an ADC to RAM. Which I/O method fits each task?",
          "answer": "**Interrupt-driven I/O** for the rare push-button; **DMA** for the continuous $8\\text{ MB/s}$ ADC stream.",
          "walkthrough": "Match each workload's data rate to the right Input/Output (I/O) transfer mechanism:\n1. **Rare push-button reset:** **Polling** would waste thousands of CPU cycles checking a button that almost never changes state. **Interrupt-driven I/O** lets the processor focus on protection logic and only jump to a short Interrupt Service Routine (ISR) on the rare moment the button asserts an Interrupt Request (IRQ).\n2. **Continuous $8\\text{ MB/s}$ Analog-to-Digital Converter (ADC) stream:** Firing an interrupt for every single byte at $8\\text{ million bytes per second}$ would overwhelm the CPU with ISR save/restore overhead. **Direct Memory Access (DMA)** lets a dedicated DMA controller stream the waveform blocks straight from the ADC into RAM with minimal CPU involvement."
        },
        {
          "type": "concept",
          "title": "Bus Sizing, Memory Bank Expansion, CPU Speed & Pipelining",
          "body": "Four core microprocessor equations connect address-pin counts, memory chip arrays, clock-speed execution time, and instruction pipeline speedup:",
          "formulas": [
            {
              "label": "Address Bus Capacity ($n$-Bit Byte-Addressable CPU)",
              "eq": "\\text{Max Locations} = 2^n \\quad (2^{10}=1\\text{ KiB},\\; 2^{20}=1\\text{ MiB},\\; 2^{30}=1\\text{ GiB})",
              "vars": [
                [
                  "$n$",
                  "number of binary wires (bits) on the processor's address bus"
                ],
                [
                  "$2^n$",
                  "maximum number of uniquely addressable memory locations (bytes for a byte-addressable CPU)"
                ]
              ],
              "steps": [
                "Break the exponent $n$ into multiples of $10$ plus a small remainder so you can apply $2^{10} = 1\\text{ KiB}$, $2^{20} = 1\\text{ MiB}$, and $2^{30} = 1\\text{ GiB}$ cleanly.",
                "To solve in reverse for required address lines $n$, rewrite the target memory size as a power of 2 (or evaluate $n = \\lceil \\log_2 N \\rceil$)."
              ],
              "variations": [
                "**Word-addressable memory:** If each addressed slot holds a multi-byte word (say, 4 bytes per word) rather than 1 byte, multiply $2^n$ locations by the word width in bytes.",
                "**Prefix check:** In memory engineering, $1\\text{ KiB} = 1{,}024 = 2^{10}$ bytes, $1\\text{ MiB} = 2^{20}$ bytes, and $1\\text{ GiB} = 2^{30}$ bytes."
              ],
              "example": "A $24$-bit byte-addressable address bus accesses $2^{24} = 2^4 \\times 2^{20} = 16 \\times 1\\text{ MiB} =$ **`16 MiB`**. In reverse, directly addressing $64\\text{ KiB} = 2^6 \\times 2^{10} = 2^{16}$ bytes requires **`16` address lines**.",
              "trap": "Adding 1 single wire to an address bus **doubles** addressable memory—never add capacity linearly!",
              "problem": "What maximum RAM can a **$24\\text{-bit}$** byte-addressable address bus reach—and how many address lines are needed to address **$64\\text{ KiB}$** directly?",
              "answer": "**$16\\text{ MiB}$** for 24 bits; **$16$ address lines** for $64\\text{ KiB}$.",
              "walkthrough": "Use the binary-memory identity $\\text{Max Bytes} = 2^n$ along with $2^{10} = 1\\text{ KiB}$ and $2^{20} = 1\\text{ MiB}$:\n1. **Maximum RAM for $n = 24$ address lines:** Split $2^{24}$ into $2^4 \\times 2^{20}$. Since $2^4 = 16$ and $2^{20} = 1\\text{ MiB}$, a 24-bit byte-addressable bus directly addresses $16 \\times 1\\text{ MiB} =$ **`16 MiB`** (16,777,216 bytes).\n2. **Address lines needed for $64\\text{ KiB}$:** Rewrite $64$ as $2^6$ and $1\\text{ KiB}$ as $2^{10}$. Multiplying gives $64\\text{ KiB} = 2^6 \\times 2^{10} = 2^{6+10} = 2^{16}$ bytes. Reading the exponent directly shows **`16` address lines** are required."
            },
            {
              "label": "Memory Chip Bank Expansion (Depth $\\times$ Width)",
              "eq": "N_{\\text{chips}} = \\left(\\frac{D_{\\text{target}}}{D_{\\text{chip}}}\\right) \\times \\left(\\frac{W_{\\text{target}}}{W_{\\text{chip}}}\\right)",
              "vars": [
                [
                  "$D_{\\text{target}}, D_{\\text{chip}}$",
                  "required bank depth and single-chip word depth (for example, $64\\text{K}$ words versus $16\\text{K}$ words)"
                ],
                [
                  "$W_{\\text{target}}, W_{\\text{chip}}$",
                  "required bank data width and single-chip bit width (for example, $8\\text{-bit}$ versus $4\\text{-bit}$)"
                ]
              ],
              "steps": [
                "Divide target word depth by single-chip word depth ($D_{\\text{target}} / D_{\\text{chip}}$) to find how many **rows** deep the bank must be.",
                "Divide target bit width by single-chip bit width ($W_{\\text{target}} / W_{\\text{chip}}$) to find how many chips sit side-by-side in **parallel** per row.",
                "**Multiply** rows $\\times$ chips-per-row to get the total chip count $N_{\\text{chips}}$."
              ],
              "variations": [
                "**Chip-select decoder size:** Selecting among $R$ depth rows requires a $\\lceil \\log_2 R \\rceil$-to-$R$ address decoder wired to the top address lines (for $R = 4$ rows, a 2-to-4 decoder).",
                "**Total storage cross-check:** Multiply $(64\\text{K} \\times 8)$ bits and divide by $(16\\text{K} \\times 4)$ bits—it gives the exact same ratio $(512\\text{K} / 64\\text{K}) = 8$ chips."
              ],
              "example": "Assembling a $64\\text{K} \\times 8\\text{-bit}$ memory bank from $16\\text{K} \\times 4\\text{-bit}$ Static Random Access Memory (SRAM) chips requires $64\\text{K}/16\\text{K} = 4$ rows deep and $8/4 = 2$ chips wide per row, totaling $4 \\times 2 =$ **`8 chips`**.",
              "trap": "Never ADD the depth factor and the width factor ($4 + 2 = 6$ is wrong!)—memory grids always **multiply** rows by columns.",
              "problem": "How many **$16\\text{K} \\times 4\\text{-bit}$** SRAM chips are required to assemble a **$64\\text{K} \\times 8\\text{-bit}$** memory bank?",
              "answer": "**$8$ chips** ($4$ rows deep $\\times$ $2$ chips wide).",
              "walkthrough": "We are building a target memory bank of $D_{\\text{target}} = 64\\text{K}$ words by $W_{\\text{target}} = 8$ bits using smaller Static Random Access Memory (SRAM) chips sized $D_{\\text{chip}} = 16\\text{K}$ words by $W_{\\text{chip}} = 4$ bits. Apply the depth-times-width array formula $N_{\\text{chips}} = (D_{\\text{target}}/D_{\\text{chip}}) \\times (W_{\\text{target}}/W_{\\text{chip}})$.\n1. **Depth expansion (rows):** $64\\text{K} / 16\\text{K} = 4$ rows deep (selected by a 2-to-4 address decoder).\n2. **Width expansion (chips per row):** $8\\text{ bits} / 4\\text{ bits} = 2$ chips placed side by side to supply all 8 data-bus bits simultaneously.\n3. **Total chips:** Multiply rows by chips per row: $4 \\times 2 =$ **`8` SRAM chips**."
            },
            {
              "label": "CPU Execution Time & MIPS Performance",
              "eq": "T_{\\text{exec}} = \\frac{\\text{IC} \\times \\text{CPI}}{f_{\\text{clk}}}, \\quad \\text{MIPS} = \\frac{f_{\\text{clk}}}{\\text{CPI} \\times 10^6}",
              "vars": [
                [
                  "$\\text{IC}$",
                  "Instruction Count: total number of dynamic instructions executed by the program"
                ],
                [
                  "$\\text{CPI}$",
                  "Clock Cycles per Instruction: average number of clock ticks each instruction requires"
                ],
                [
                  "$f_{\\text{clk}}$",
                  "CPU clock frequency in Hertz ($\\text{Hz}$; convert $\\text{MHz} \\to \\times 10^6\\text{ Hz}$)"
                ],
                [
                  "$\\text{MIPS}$",
                  "Million Instructions Per Second (throughput rate)"
                ]
              ],
              "steps": [
                "Multiply Instruction Count ($\\text{IC}$) by average Clock Cycles per Instruction ($\\text{CPI}$) to find the total number of clock cycles the program needs.",
                "Divide total clock cycles by the clock frequency $f_{\\text{clk}}$ (in Hertz) to obtain total execution time $T_{\\text{exec}}$ in seconds.",
                "To compute throughput in Million Instructions Per Second (MIPS), divide the clock frequency in Megahertz ($\\text{MHz}$) directly by $\\text{CPI}$."
              ],
              "variations": [
                "**Alternative MIPS check:** Computing $\\text{IC} / (T_{\\text{exec}} \\times 10^6)$ always gives the exact same MIPS figure.",
                "**Weighted average CPI:** When a program mixes different instruction classes (say, 60% ALU at 1 cycle and 40% memory loads at 3 cycles), compute $\\text{CPI} = \\sum (\\text{fraction}_i \\times \\text{CPI}_i)$ first."
              ],
              "example": "A $100\\text{ MHz}$ CPU running $\\text{IC} = 5.0 \\times 10^6$ instructions at average $\\text{CPI} = 2.0$ requires $(5.0 \\times 10^6)(2.0) = 10 \\times 10^6$ clock cycles. Dividing by $100 \\times 10^6\\text{ Hz}$ yields $T_{\\text{exec}} =$ **`0.10 s`** ($100\\text{ ms}$), and $\\text{MIPS} = 100 / 2.0 =$ **`50 MIPS`**.",
              "trap": "A higher **CPI** means MORE clock cycles per instruction (slower performance!), so CPI sits in the **numerator** of execution time $T_{\\text{exec}}$ and the **denominator** of MIPS.",
              "problem": "A **$100\\text{ MHz}$** processor executes **$5.0 \\times 10^6$ instructions** with an average **$\\text{CPI} = 2.0$**. Find total execution time **$T_{\\text{exec}}$** and **MIPS**.",
              "answer": "**$T_{\\text{exec}} = 0.10\\text{ s}$** ($100\\text{ ms}$) and **$50\\text{ MIPS}$**.",
              "walkthrough": "We are given a clock frequency of $f_{\\text{clk}} = 100\\text{ MHz} = 100 \\times 10^6\\text{ Hz}$, an Instruction Count of $\\text{IC} = 5.0 \\times 10^6$ instructions, and an average Clock Cycles per Instruction of $\\text{CPI} = 2.0$.\n1. **Total clock cycles:** Multiply $\\text{IC} \\times \\text{CPI} = (5.0 \\times 10^6) \\times 2.0 = 10.0 \\times 10^6$ clock cycles.\n2. **Execution time ($T_{\\text{exec}}$):** Divide total clock cycles by clock frequency in Hertz: $T_{\\text{exec}} = (10.0 \\times 10^6) / (100 \\times 10^6\\text{ Hz}) =$ **`0.10 s`** (or $100\\text{ ms}$).\n3. **Million Instructions Per Second (MIPS):** Divide the clock rate in MHz by CPI: $\\text{MIPS} = 100 / 2.0 =$ **`50 MIPS`**. (Cross-check: executing $5.0$ million instructions in $0.10\\text{ s}$ equals $5.0 / 0.10 = 50$ million instructions per second.)"
            },
            {
              "label": "RISC vs. CISC & $k$-Stage Pipeline Cycles / Speedup",
              "eq": "C_{\\text{piped}} = k + (N - 1), \\quad S = \\frac{k \\cdot N}{k + N - 1}",
              "vars": [
                [
                  "$k$",
                  "number of equal pipeline stages (for example, Fetch, Decode, Execute, Writeback)"
                ],
                [
                  "$N$",
                  "total number of consecutive instructions executed"
                ],
                [
                  "$C_{\\text{piped}}$",
                  "total clock cycles required by an ideal stall-free $k$-stage pipeline"
                ],
                [
                  "$S$",
                  "pipeline speedup factor compared with an unpipelined CPU requiring $k \\cdot N$ cycles"
                ]
              ],
              "steps": [
                "Compute pipelined cycles: the very first instruction takes all $k$ cycles to fill and exit the pipeline, and each of the remaining $(N - 1)$ instructions exits at 1 per clock cycle, giving $C_{\\text{piped}} = k + (N - 1)$.",
                "Compute unpipelined cycles by multiplying $k \\times N$ (each instruction finishes completely before the next begins).",
                "Divide unpipelined cycles by pipelined cycles to get speedup: $S = (k \\cdot N) / (k + N - 1)$."
              ],
              "variations": [
                "**RISC vs. CISC:** **Reduced Instruction Set Computer (RISC)** processors use simple, fixed-length load/store instructions that flow smoothly through a pipeline, whereas **Complex Instruction Set Computer (CISC)** processors use variable-length multi-cycle instructions.",
                "**Throughput vs. Latency & Hazards:** Pipelining boosts **throughput** (instructions completed per second) toward an ideal limit of $k\\times$ as $N \\to \\infty$, NOT single-instruction latency—and real pipelines can stall on **data hazards**, **control (branch) hazards**, and **structural hazards**."
              ],
              "example": "A 4-stage pipeline ($k = 4$) running $N = 50$ instructions takes $4 + (50 - 1) = 4 + 49 =$ **`53 cycles`**, compared with $4 \\times 50 = 200$ unpipelined cycles. Dividing gives speedup $S = 200 / 53 =$ **`3.77×`**.",
              "trap": "Always write $k + (N - 1)$, never $k + N$! Test the formula on $N = 1$ instruction: one instruction must take $k + 0 = k$ cycles, not $k + 1$.",
              "problem": "An ideal **$4\\text{-stage}$** pipelined CPU runs **$N = 50$ instructions** with zero stalls. How many clock cycles does it take versus unpipelined ($4$ cycles/instruction), and what is its speedup?",
              "answer": "**$53$ cycles** (vs. $200$ unpipelined); speedup **$3.77\\times$**.",
              "walkthrough": "We are given a $k = 4$-stage ideal pipeline executing $N = 50$ instructions with zero hazard stalls.\n1. **Pipelined clock cycles:** Instruction #1 takes all $k = 4$ cycles to travel from stage 1 through stage 4. Once the pipeline is full, each of the remaining $N - 1 = 50 - 1 = 49$ instructions finishes at a rate of 1 per clock cycle. Adding both gives $C_{\\text{piped}} = 4 + 49 =$ **`53` cycles**.\n2. **Unpipelined clock cycles:** Without overlapping stages, every instruction takes $4$ full cycles before the next starts: $C_{\\text{unpiped}} = k \\cdot N = 4 \\times 50 =$ **`200` cycles**.\n3. **Pipeline speedup ($S$):** Divide unpipelined time by pipelined time: $S = 200 / 53 \\approx$ **`3.77×`** (approaching the ideal $4\\times$ ceiling as $N$ grows larger)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Networking: The OSI 7-Layer Model & Devices Per Layer",
          "headers": [
            "Layer",
            "Name",
            "Core Job, Key Protocols & Typical Device"
          ],
          "rows": [
            [
              "**7**",
              "**Application**",
              "User-facing network services: **HTTP** (*Hypertext Transfer Protocol*), **DNS** (*Domain Name System*), **SMTP** (*Simple Mail Transfer Protocol*)."
            ],
            [
              "**6**",
              "**Presentation**",
              "Data formatting, compression, and **encryption** (e.g., **TLS/SSL** — *Transport Layer Security / Secure Sockets Layer*)."
            ],
            [
              "**5**",
              "**Session**",
              "Opening, keeping synchronized, and closing ongoing communication dialogues between two hosts."
            ],
            [
              "**4**",
              "**Transport**",
              "End-to-end delivery, segmentation & port numbers: **TCP** (*Transmission Control Protocol*, reliable ordered) vs. **UDP** (*User Datagram Protocol*, fast low-overhead)."
            ],
            [
              "**3**",
              "**Network**",
              "Logical **IP** (*Internet Protocol*) addressing and routing packets **across different networks/subnets**. Key device: **Router (L3)**."
            ],
            [
              "**2**",
              "**Data Link**",
              "Framing, error detection, and hardware **MAC** (*Media Access Control*) physical addresses inside one Local Area Network (LAN). Key devices: **Switch (L2)**, Bridge, **NIC** (*Network Interface Card*)."
            ],
            [
              "**1**",
              "**Physical**",
              "Raw `1` and `0` bits as electrical voltages, light pulses, or radio waves over copper/fiber/air. Key devices: **Hub (L1)**, Repeater, cables."
            ]
          ],
          "note": "Classic bottom-up **OSI (*Open Systems Interconnection*)** memory sentence (Layer 1 $\\to$ Layer 7): **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (*Physical, Data Link, Network, Transport, Session, Presentation, Application*).",
          "problem": "Contrast how a **Hub (L1)**, a **Switch (L2)**, and a **Router (L3)** forward network traffic—and state which addressing scheme each uses.",
          "answer": "**Hub (L1):** blindly repeats raw bits to all ports (no addressing). **Switch (L2):** forwards frames to one port using **MAC addresses**. **Router (L3):** routes packets between different networks using **IP addresses**.",
          "walkthrough": "Walk up the bottom three layers of the **Open Systems Interconnection (OSI)** model from Layer 1 to Layer 3: (1) A **Hub** works at **Layer 1 (Physical)**: it has zero memory of addresses and simply regenerates incoming electrical bits out **every** connected port, wasting bandwidth and causing collisions. (2) A **Switch** works at **Layer 2 (Data Link)**: it reads each frame's burned-in hardware **Media Access Control (MAC) address** and sends traffic selectively out the exact port holding the destination device inside one local network. (3) A **Router** works at **Layer 3 (Network)**: it reads logical **Internet Protocol (IP) addresses** to connect **separate networks or subnets** (such as linking a substation LAN to the corporate wide-area network)."
        },
        {
          "type": "table",
          "caption": "Hardware Communication Interfaces: USB, RS-232 & RS-485",
          "headers": [
            "Interface",
            "Full Name & Signaling Method",
            "Topology, Distance & Best Engineering Use"
          ],
          "rows": [
            [
              "**USB**",
              "**Universal Serial Bus** — high-speed differential serial bus with built-in $5\\text{ V}$ power supply and hot-plug detection.",
              "Host-to-peripheral tree; short passive cable (**$\\le 5\\text{ m}$** typical). Used for laptops, flash drives, test meters, and microcontroller programming ports."
            ],
            [
              "**RS-232**",
              "**Recommended Standard 232** — **single-ended** voltage referenced to shared ground (vulnerable to electrical noise and ground shifts).",
              "**Point-to-point only** (1 transmitter $\\leftrightarrow$ 1 receiver); short distance (**$\\approx 15\\text{ m}$** / $50\\text{ ft}$ typical). Legacy PC serial console port."
            ],
            [
              "**RS-485**",
              "**Recommended Standard 485** — **balanced differential** signaling on a twisted wire pair (rejects common-mode plant/motor noise).",
              "**Multi-drop bus** (up to **32 unit loads** standard, even more with fractional-load chips); **long distance up to $\\approx 1{,}200\\text{ m}$**. Standard backbone for **Modbus RTU** (*Remote Terminal Unit*) power meters & industrial PLCs."
            ]
          ],
          "problem": "You must wire **12 digital power meters** along a **$600\\text{ m}$** electrically noisy factory floor back to one controller on a single twisted pair. Should you pick **USB**, **RS-232**, or **RS-485**—and why?",
          "answer": "**RS-485** (supports **multi-drop** networking of all 12 meters, **$600\\text{ m} \\le 1{,}200\\text{ m}$** max reach, and **differential** signaling rejects factory noise).",
          "walkthrough": "Test each standard against the three physical site constraints (**12 devices**, **$600\\text{ m}$ run**, **high electrical noise**): (1) **USB** (*Universal Serial Bus*) caps passive copper cables around $5\\text{ m}$—completely unsuitable for $600\\text{ m}$ without costly repeaters or fiber. (2) **RS-232** (*Recommended Standard 232*) allows strictly **point-to-point** links (1-to-1, so it cannot daisy-chain 12 meters on one pair), tops out near $15\\text{ m}$, and uses single-ended voltages referenced to ground that pick up motor noise easily. (3) **RS-485** (*Recommended Standard 485*) uses **balanced differential** twisted-pair signaling—canceling common-mode noise—reaches up to **$1{,}200\\text{ m}$**, and supports **multi-drop** buses of up to 32 standard unit-load meters on a single pair, making **RS-485** the clear industrial choice."
        },
        {
          "type": "table",
          "caption": "Cybersecurity Threats & Defenses (Phishing through Encryption)",
          "headers": [
            "Term",
            "Category",
            "Plain-English Definition & Core Defense"
          ],
          "rows": [
            [
              "**Phishing**",
              "Social Engineering Attack",
              "Fake emails, texts, or login pages disguised as a trusted bank/boss to trick users into handing over passwords or clicking malware. **Defense:** verify sender/URL + multi-factor authentication."
            ],
            [
              "**Ransomware**",
              "Malware Attack",
              "Malicious program that locks/encrypts a victim's files or workstation and demands ransom money for the unlock key. **Defense:** offline immutable backups + patching."
            ],
            [
              "**DDoS** (*Distributed Denial-of-Service*)",
              "Availability Attack",
              "Flooding a website or server with massive fake traffic from many hijacked devices at once so legitimate users cannot get through. **Defense:** rate limiting + upstream scrubbing/filtering."
            ],
            [
              "**Man-in-the-Middle (MitM)**",
              "Interception Attack",
              "Attacker secretly sits between two parties who think they talk directly, spying on or altering messages in transit. **Defense:** strong end-to-end encryption + verified TLS certificates."
            ],
            [
              "**SQL Injection**",
              "Database / App Attack",
              "Typing rogue **SQL** (*Structured Query Language*) commands inside an unvalidated web login/search box to read, bypass, or wipe database records. **Defense:** parameterized queries (prepared statements)."
            ],
            [
              "**Firewall**",
              "Defense (Access Gatekeeper)",
              "Hardware/software rule filter that inspects network ports, IP addresses, and packet rules to **block unauthorized connections**. Analogy only (not literal bricks): like a lobby security guard checking ID badges."
            ],
            [
              "**Encryption**",
              "Defense (Data Privacy)",
              "Scrambles readable **plaintext** into unreadable **ciphertext** using a mathematical key so eavesdroppers cannot read stolen or intercepted bytes. Analogy only: like locking a paper letter inside a combination safe."
            ]
          ],
          "problem": "Match each incident: (a) typing `' OR '1'='1` in a login box dumps customer records, (b) fake HR email steals a password, (c) thousands of hijacked cameras flood a utility portal offline, and (d) why a **Firewall** alone does NOT replace **Encryption** on public Wi-Fi.",
          "answer": "(a) **SQL Injection**, (b) **Phishing**, (c) **DDoS** (*Distributed Denial-of-Service*), and (d) a **Firewall** blocks unwanted ports/hosts, while **Encryption** hides packet contents from eavesdroppers (**MitM**) in transit.",
          "walkthrough": "Separate each attack vector and match both defenses accurately: (a) Injecting rogue database logic (`' OR '1'='1`) into a web form exploits missing input checks, which is **SQL Injection**. (b) Deceiving an employee with a convincing fake email to capture credentials is **Phishing**. (c) Overwhelming a server with flood traffic from thousands of hijacked devices to knock it offline is a **Distributed Denial-of-Service (DDoS)** attack. (d) Finally, a **Firewall** and **Encryption** solve completely different problems: a firewall enforces who is allowed to connect on which ports, whereas packets already traveling across public Wi-Fi can still be sniffed by a **Man-in-the-Middle (MitM)** attacker unless **Encryption** scrambles the actual message into unreadable ciphertext."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "8. Glossary & High-Frequency Exam Contrasts",
      "lead": "High-yield computer-architecture terms, hardware quirks, and real-world digital engineering distinctions that board exams routinely weave into objective questions.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Computer Architecture & Digital Logic Deep Cuts",
          "intro": "Each card explains one favorite exam contrast in plain everyday English, grounds it in real hardware or embedded engineering, and highlights the exact wording trap to watch out for.",
          "items": [
            {
              "term": "Compiler vs. Interpreter vs. Assembler & Linker",
              "tag": "Translators",
              "meaning": "A **Compiler** translates an entire high-level program (such as C) into binary machine code before execution begins. An **Interpreter** translates and runs code one line at a time (such as Python). An **Assembler** turns low-level Assembly mnemonics (`ADD`, `MOV`) directly into machine opcodes. A **Linker** stitches separate compiled object files and standard libraries (such as `printf`) together into one runnable executable.",
              "application": "Microcontrollers inside protective relays run compiled, linked machine code so overcurrent trips happen in microseconds, whereas test engineers often use Python interpreters to tweak lab scripts interactively.",
              "twist": "Exams love asking which build tool combines compiled object files (`.obj`/`.o`) and pre-built libraries into a final executable: the answer is the **Linker** (not the compiler!), and a missing function definition triggers a **linker error** rather than a syntax error.",
              "problem": "Which build tool combines separate compiled object files (`.obj`/`.o`) and standard libraries like `printf` into one executable—and what error occurs if a referenced function body is missing?",
              "answer": "**Linker** (causes a **linker error**, not a compiler syntax error)."
            },
            {
              "term": "Volatile (RAM) vs. Non-Volatile Memory (ROM, EEPROM & Flash)",
              "tag": "Memory Types",
              "meaning": "**Volatile memory** (**Random Access Memory, RAM**) requires continuous electrical power and wipes clean the instant power drops. **Non-volatile memory** keeps its stored bits with power OFF: **Read-Only Memory (ROM)** is factory-fixed, **Electrically Erasable Programmable Read-Only Memory (EEPROM)** erases and rewrites electrically one byte at a time, and **Flash memory** erases and rewrites rapidly in whole multi-byte blocks or sectors.",
              "application": "Computers load active programs into RAM for speed, while Solid-State Drives (SSDs), USB drives, and Programmable Logic Controller (PLC) programs live in Flash or EEPROM so settings survive blackouts.",
              "twist": "Both **EEPROM** and **Flash** are electrically erasable and non-volatile—the classic board-exam contrast is erase granularity: **EEPROM** erases **byte-by-byte**, whereas **Flash** erases **block-by-block** (or sector-by-sector).",
              "problem": "Both **EEPROM** and **Flash** are electrically erasable non-volatile memories. What is the key hardware difference in how they erase data?",
              "answer": "**EEPROM** erases **byte-by-byte**, whereas **Flash** erases in fast **multi-byte blocks/sectors**."
            },
            {
              "term": "SRAM vs. DRAM (Flip-Flops vs. Refreshing Capacitors)",
              "tag": "RAM Hardware",
              "meaning": "**Static Random Access Memory (SRAM)** stores each bit in a tiny flip-flop latch (typically 6 transistors), holding its value steadily for as long as power stays on. **Dynamic Random Access Memory (DRAM)** stores each bit as electric charge on a microscopic capacitor (1 transistor + 1 capacitor) that gradually leaks away, forcing memory hardware to **periodically refresh** (recharge) every cell every few milliseconds.",
              "application": "Ultra-fast, pricier **SRAM** is built directly onto the CPU die as **L1, L2, and L3 cache**, while compact, affordable **DRAM** delivers gigabytes of main system memory (DDR sticks).",
              "twist": "Both SRAM and DRAM are **volatile**—both lose all stored data when power turns off! The word \"Static\" only means SRAM needs **no periodic refresh cycles**; never mistake SRAM for non-volatile memory.",
              "problem": "Why is L1/L2 CPU cache built from **SRAM** while main system memory uses **DRAM**—and does \"Static\" mean SRAM keeps data after power is turned off?",
              "answer": "**SRAM** uses 6-transistor latches (no refresh needed, ultra-fast); **DRAM** uses leaky capacitors (needs constant refresh, denser/cheaper). **Both are volatile** and erase on power-off!"
            },
            {
              "term": "Stack vs. Heap Memory & Pass-by-Value vs. Pass-by-Reference",
              "tag": "C Memory",
              "meaning": "As an everyday analogy (not literal silicon layout), the **Stack** works like an automatic cafeteria tray pile that creates and clears local variables automatically as functions start and return, whereas the **Heap** works like an open storage warehouse where your program manually requests space (`malloc`) and returns it (`free`). **Pass-by-value** gives a function a disposable copy, while **pass-by-reference** (using pointers `&x` and `*p` in C) passes the variable's address so the function modifies the caller's original data.",
              "application": "Short-lived loop counters sit on the fast Stack, while large sensor data buffers whose size is determined at runtime are allocated on the Heap.",
              "twist": "Runaway recursion fills the Stack and triggers a **stack overflow**; failing to call `free()` on Heap memory causes a **memory leak**; passing an array name in C automatically passes its starting address, modifying the caller's original array.",
              "problem": "What error happens when runaway recursion fills the **Stack**, versus forgetting to `free()` memory allocated on the **Heap**?",
              "answer": "Runaway recursion causes a **stack overflow**; unfreed Heap allocations cause a **memory leak**."
            },
            {
              "term": "Little-Endian vs. Big-Endian Byte Order",
              "tag": "Byte Order",
              "meaning": "Multi-byte numbers (such as the 2-byte hexadecimal number `0x1234`) can be laid out in RAM in two orders: **Big-Endian** places the **most significant** (highest-value) byte `0x12` at the lowest memory address first, whereas **Little-Endian** places the **least significant** byte `0x34` at the lowest memory address first.",
              "application": "Most personal computers and phones (x86-64 and typical ARM processors) store multi-byte integers in **Little-Endian**, whereas Internet packets (TCP/IP) and industrial Modbus registers transmit bytes in **Big-Endian**.",
              "twist": "Endianness only reverses the order of **whole bytes**, NOT the individual bits inside each byte—and **Network Byte Order is always Big-Endian**.",
              "problem": "When storing the 2-byte value `0x1234` in memory, which byte sits at the lowest address in **Little-Endian** (PCs) versus **Big-Endian** (TCP/IP network packets)?",
              "answer": "**Little-Endian** puts the least-significant byte **`0x34`** first; **Big-Endian** (Network Byte Order) puts the most-significant byte **`0x12`** first."
            },
            {
              "term": "ASCII (7-Bit) vs. Extended ASCII vs. Unicode (UTF-8)",
              "tag": "Text Codes",
              "meaning": "Computers represent text by assigning a number to every character. **Standard American Standard Code for Information Interchange (ASCII)** uses strictly **7 bits** ($2^7 = 128$ codes covering English letters, digits, punctuation, and control keys). **Extended ASCII** uses **8 bits** ($2^8 = 256$ codes). **Unicode** assigns a unique number to almost every writing system and symbol worldwide, and **UTF-8** encodes Unicode in 1 to 4 bytes while keeping standard ASCII identical in 1 byte.",
              "application": "Legacy serial terminals and PLC displays rely on 7-bit or 8-bit ASCII, while modern websites, JSON files, and operating systems use **UTF-8** so symbols like `₱` and `Ω` display reliably everywhere.",
              "twist": "Memorize three anchor ASCII codes: `'0'` = 48, `'A'` = 65, `'a'` = 97 (every lowercase English letter equals its uppercase code `+ 32`—a single bit flip!). And remember that standard ASCII is strictly **7 bits (128 characters)**, not 8.",
              "problem": "How many bits does **Standard ASCII** use, and what decimal offset separates uppercase `'A'` (`65`) from lowercase `'a'` (`97`)?",
              "answer": "**7 bits** ($128$ characters); lowercase is always **uppercase + 32** (`'0'=48, 'A'=65, 'a'=97`)."
            },
            {
              "term": "Why 2's Complement Beat Signed-Magnitude & 1's Complement",
              "tag": "Signed Binary",
              "meaning": "Older signed formats—Signed-Magnitude (a separate sign bit) and 1's Complement (inverting all bits)—both suffered from **two separate zeros** (`+0` and `-0`) and needed extra subtraction logic. **2's Complement** (invert every bit and add `1`) has **strictly ONE zero** (`0000...0`) and lets hardware compute $A - B$ simply by adding $A + (-B)$ inside the exact same binary adder.",
              "application": "Nearly every modern CPU, Digital Signal Processor (DSP), and microcontroller Arithmetic Logic Unit (ALU) uses 2's complement so one streamlined adder performs both addition and subtraction at full clock speed.",
              "twist": "Because no pattern is wasted on `-0`, an $n$-bit 2's complement range always extends **one value further on the negative side**: $-2^{n-1}$ through $+(2^{n-1} - 1)$ (for 8 bits: `-128` to `+127`, NOT `-127` to `+127`).",
              "problem": "What are the two hardware reasons modern CPUs use **2's complement** instead of **signed-magnitude** or **1's complement**?",
              "answer": "It has **strictly ONE zero** (no `+0`/`-0` duplicate) and lets **one standard adder** perform both signed addition and subtraction cleanly."
            },
            {
              "term": "Gray Code in Rotary Shaft Encoders",
              "tag": "Sensors",
              "meaning": "In standard binary, stepping from `7` (`0111`) to `8` (`1000`) flips **4 bits at once**. In **Gray code** (a unit-distance code), every pair of neighboring counts differs by **only 1 single bit**—never two or more simultaneously.",
              "application": "Absolute **rotary shaft encoders** on servo motors, robotic joints, and wind turbines print Gray-code tracks on a spinning disc. Even if the shaft stops right on a boundary between two sectors, only one optical sensor sits on the edge, so the reading is guaranteed to be either the old step or the new step—never a wild erroneous jump.",
              "twist": "Gray code is an **unweighted** code (unlike 8421 BCD, bit positions carry no fixed 8-4-2-1 place weights)—and Karnaugh map headers (`00, 01, 11, 10`) are literally 2-bit Gray code!",
              "problem": "Why do absolute rotary shaft encoders on motors and robots use **Gray code** instead of standard binary?",
              "answer": "Because adjacent Gray-code steps differ by **only 1 single bit**, preventing wild multi-bit reading glitches right on a sensor boundary."
            },
            {
              "term": "Moore vs. Mealy Finite State Machines (FSM)",
              "tag": "State Machines",
              "meaning": "A **Finite State Machine (FSM)** is a clocked digital controller that transitions through a finite set of stored states (such as an elevator or traffic-light controller). In a **Moore machine**, outputs depend **ONLY on the current state**. In a **Mealy machine**, outputs depend on **both the current state AND the current external inputs**.",
              "application": "Industrial safety interlocks and traffic controllers favor **Moore** machines so relay outputs never chatter mid-cycle, whereas high-speed serial protocol detectors often use **Mealy** designs to react immediately with fewer flip-flops.",
              "twist": "A **Mealy** machine typically needs **fewer states** and responds **1 clock cycle sooner**, yet noisy input spikes can leak straight into its output immediately; a **Moore** output updates cleanly only on active clock edges.",
              "problem": "How do **Moore** and **Mealy** finite state machines differ in what controls their output—and which one can pass an input glitch straight to the output between clock edges?",
              "answer": "**Moore** output depends **only on current state** (glitch-free, updates on clock edges); **Mealy** output depends on **current state AND current input** (faster reaction, but input glitches can leak through)."
            },
            {
              "term": "Propagation Delay, Fan-Out & Noise Margin",
              "tag": "Gate Limits",
              "meaning": "Physical logic gates have real electrical limits: **Propagation Delay ($t_{pd}$)** is the brief nanosecond lag between an input transition and the resulting output transition; **Fan-Out** is the maximum number of standard downstream gate inputs one output pin can reliably drive; **Noise Margin** is the largest stray interference voltage a gate can absorb without misreading a `0` as a `1` (or vice versa).",
              "application": "Digital designers add propagation delays along the longest chain of gates (the critical path) to find the maximum safe clock rate ($f_{\\max} \\le 1/t_{\\text{crit}}$), and prefer **Complementary Metal-Oxide-Semiconductor (CMOS)** over legacy **Transistor-Transistor Logic (TTL)** inside electrically noisy substations for higher fan-out and wider noise margins.",
              "twist": "Never mix up **Fan-In** (the number of inputs entering a single gate) with **Fan-Out** (the number of downstream gate inputs driven by one output)—exceeding fan-out degrades output voltage levels into the invalid logic zone.",
              "problem": "What is the difference between **Fan-In** and **Fan-Out** of a digital logic gate, and what does **Noise Margin** measure?",
              "answer": "**Fan-In** = number of inputs entering one gate; **Fan-Out** = max downstream gate inputs one output can safely drive; **Noise Margin** = max stray voltage tolerated without misreading `0`/`1`."
            },
            {
              "term": "JK Flip-Flop Race-Around Condition & Master-Slave Fix",
              "tag": "Timing Quirk",
              "meaning": "Inside a simple level-triggered JK latch set to toggle ($J = K = 1$), if the HIGH clock pulse lasts longer than the internal gate propagation delay ($t_{\\text{pulse}} > t_{pd}$), the inverted output feeds back repeatedly and **toggles wildly back and forth** (`0 -> 1 -> 0 -> 1...`) during a single pulse, leaving an unpredictable final bit called the **race-around condition**.",
              "application": "Practical counters and processor registers eliminate race-around by using **edge-triggered** flip-flops (which sample inputs solely during the brief clock transition) or **Master-Slave** flip-flops (two cascaded stages clocked on opposite halves of the clock pulse).",
              "twist": "Race-around happens specifically inside a **level-triggered JK flip-flop** when **$J = K = 1$** and **$t_{\\text{pulse}} > t_{pd}$**—never confuse it with the **SR invalid state ($S = R = 1$)**!",
              "problem": "Under what exact conditions does the **race-around condition** happen in a JK flip-flop, and how do real chips prevent it?",
              "answer": "In a **level-triggered JK flip-flop** with **$J = K = 1$** and **$t_{\\text{pulse}} > t_{pd}$**; fixed using **edge-triggered** or **Master-Slave** flip-flops."
            },
            {
              "term": "Synchronous vs. Asynchronous (Ripple) Counters",
              "tag": "Counters",
              "meaning": "In an **Asynchronous (Ripple) counter**, only the first flip-flop connects to the external clock wire and each stage's output clocks the next stage—as an everyday analogy (not literal mechanics), like falling dominoes tipping one after another. In a **Synchronous counter**, **every** flip-flop shares one common clock wire and updates together on the exact same edge.",
              "application": "Low-power digital watches and simple clock dividers use asynchronous ripple counters for minimal wiring, while high-speed CPU timers and precision frequency counters use synchronous counters so all output bits stay aligned.",
              "twist": "In an $n$-bit **ripple counter**, delays pile up linearly to $n \\cdot t_{pd}$ (limiting maximum speed to $f_{\\max} = 1/(n\\,t_{pd})$) and produce brief false **decoding glitches**; a **synchronous counter** eliminates cumulative ripple delay in exchange for extra steering gates.",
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
