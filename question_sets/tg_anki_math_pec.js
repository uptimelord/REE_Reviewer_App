window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_anki_math_pec",
  "title": "Telegram Anki Bank: Math, Numericals & Data Analysis",
  "shortTitle": "Telegram Anki: Math & Numericals",
  "subject": "Mathematics",
  "weekTag": "Telegram Anki Bank",
  "recommendedMinutes": 100,
  "description": "119 verified, deduplicated Mathematics, Numerical Methods, Analytic Geometry, and Probability & Statistics MCQs curated from Numericals & Stats OS, AnalGeom-ProbStat, and Lindeburg 1001 SEFP (Math).",
  "codes": {},
  "questions": [
    {
      "id": "tgma-001",
      "number": 1,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Regression Analysis",
      "sourceTag": "Anki · Numericals & Stats (#001)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the primary purpose of regression analysis?",
      "choices": [
        "To sort raw observations into rank order",
        "To compute event probabilities from counts",
        "To model or predict one variable from another",
        "To test independence in a two-way contingency table"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **To model or predict one variable from another** (Choice C). **Regression analysis** fits a mathematical model (such as least-squares linear regression $\\hat{y} = a + bx$) to **predict or estimate** a dependent variable from one or more independent variables.",
      "calculatorTip": "Regression = **predict/estimate** $y$ from $x$; Correlation = measure strength of linear association ($r$).",
      "trap": "Chi-square tests check independence between categorical variables (Choice D); regression builds predictive equations!"
    },
    {
      "id": "tgma-002",
      "number": 2,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#002)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the primary purpose of a histogram?",
      "choices": [
        "To display time-series trends across equal periods",
        "To show pairwise correlation between two variables",
        "To compare totals across discrete categories",
        "To display a variable's frequency distribution"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **To display a variable's frequency distribution** (Choice D). A **histogram** groups continuous numerical measurements into contiguous class intervals (bins) whose bar areas/heights display the **frequency distribution** of the dataset.",
      "calculatorTip": "Histogram = touching bars over bins showing **frequency distribution** of continuous data!",
      "trap": "Line graphs show trends over time (Choice A), scatter plots show two-variable relationships (Choice B), and bar charts compare discrete categories (Choice C)."
    },
    {
      "id": "tgma-003",
      "number": 3,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Systems",
      "sourceTag": "Anki · Numericals & Stats (#003)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which of the following methods is specifically designed for solving systems of linear equations using an iterative approach and updates all variables simultaneously using values from the previous iteration?",
      "choices": [
        "Gauss-Seidel",
        "Newton-Raphson",
        "Jacobi",
        "Bisection Method"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Jacobi** (Choice C). The **Jacobi** iterative method computes all new variable values for iteration $(k+1)$ **simultaneously** using ONLY the old values from iteration $(k)$ (unlike Gauss-Seidel, which plugs in each updated value immediately).",
      "calculatorTip": "**Jacobi** = simultaneous update (old iteration only); **Gauss-Seidel** = immediate sequential update!",
      "trap": "Gauss-Seidel (Choice A) uses freshly computed values within the same sweep; Newton-Raphson and Bisection are root-finders."
    },
    {
      "id": "tgma-004",
      "number": 4,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Root-Finding",
      "sourceTag": "Anki · Numericals & Stats (#004)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the key requirement for the bisection method to work in finding a root of a function f(x)?",
      "choices": [
        "The function is continuous and changes sign on $[a, b]$",
        "The function must be differentiable on $[a, b]$",
        "The function must be strictly linear on $[a, b]$",
        "The function must have a local extremum inside $[a, b]$"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **The function is continuous and changes sign on $[a, b]$** (Choice A). By the Intermediate Value Theorem, continuity plus opposite endpoint signs ($f(a)\\cdot f(b) < 0$) guarantees at least one root inside $[a, b]$. A discontinuous function like $1/x$ can change sign across $[-1, 1]$ without ever crossing zero.",
      "calculatorTip": "Bisection condition: continuous + **$f(a)\\,f(b) < 0$** (opposite signs bracket the root!).",
      "trap": "Bisection does NOT need derivatives (Choice B)—that is its main advantage over Newton-Raphson!"
    },
    {
      "id": "tgma-005",
      "number": 5,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Convergence",
      "sourceTag": "Anki · Numericals & Stats (#005)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which condition is **necessary and sufficient** for the Gauss-Seidel iterative method to converge from any initial guess when solving a linear system $A\\mathbf{x} = \\mathbf{b}$?",
      "choices": [
        "The coefficient matrix $A$ is strictly diagonally dominant in every row",
        "The coefficient matrix $A$ is symmetric and positive definite (SPD)",
        "The iteration matrix $T_{\\text{GS}}$ has spectral radius $\\rho(T_{\\text{GS}}) < 1$",
        "The coefficient matrix $A$ is sparse with a nonzero determinant"
      ],
      "answerIndex": 2,
      "solution": "The exact **necessary and sufficient** condition for the Gauss-Seidel iteration $\\mathbf{x}^{(k+1)} = T_{\\text{GS}}\\mathbf{x}^{(k)} + \\mathbf{c}$ (where $T_{\\text{GS}} = -(D + L)^{-1}U$) to converge from any initial guess is that its spectral radius satisfies **$\\rho(T_{\\text{GS}}) < 1$** (Choice C). Both strict diagonal dominance (Choice A) and being symmetric positive definite (Choice B, by the Ostrowski–Reich theorem) are **sufficient guarantees**—either guarantees convergence, yet neither is strictly necessary because a system can fail both and still converge whenever $\\rho(T_{\\text{GS}}) < 1$. Sparsity with $\\det(A) \\ne 0$ (Choice D) does not guarantee $\\rho(T_{\\text{GS}}) < 1$.",
      "calculatorTip": "No calculator needed. Separate sufficient guarantees (strict diagonal dominance or SPD) from the exact necessary-and-sufficient criterion ($\\rho(T_{\\text{GS}}) < 1$).",
      "trap": "Choice A (strict diagonal dominance) and Choice B (symmetric positive definite) are both **sufficient** conditions, NOT necessary requirements—picking either confuses a guarantee with a requirement."
    },
    {
      "id": "tgma-006",
      "number": 6,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#006)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What type of data is best represented using a bar chart?",
      "choices": [
        "Continuous numerical data",
        "Discrete categorical data",
        "Time-series data",
        "Frequency distribution of continuous variables"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Discrete categorical data** (Choice B). A **bar chart** displays separated rectangular bars whose lengths compare counts or magnitudes across **discrete categorical** groups (such as cities, departments, or product types).",
      "calculatorTip": "**Bar chart** = discrete categories (gaps between bars); **Histogram** = continuous intervals (bars touch!).",
      "trap": "Continuous frequency intervals (Choice D) belong in a histogram, and time series (Choice C) belong in a line graph."
    },
    {
      "id": "tgma-007",
      "number": 7,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Systems",
      "sourceTag": "Anki · Numericals & Stats (#007)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "The aim of elimination steps in Gauss elimination method is to reduce the coefficient matrix to",
      "choices": [
        "diagonal",
        "identity",
        "lower triangular",
        "upper triangular"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **upper triangular** (Choice D). Forward elimination in **Gaussian elimination** uses row operations to place zeros below the main diagonal, transforming the coefficient matrix into an **upper triangular** matrix ready for back-substitution.",
      "calculatorTip": "**Gauss elimination** $\\to$ **Upper triangular** + back-substitution; **Gauss-Jordan** $\\to$ Identity matrix (no back-sub needed!).",
      "trap": "Choice B (identity matrix) is the target of **Gauss-Jordan**, NOT plain Gaussian elimination!"
    },
    {
      "id": "tgma-008",
      "number": 8,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Method Classification",
      "sourceTag": "Anki · Numericals & Stats (#008)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which of the following is NOT a root-finding method?",
      "choices": [
        "Bisection",
        "Newton-Raphson",
        "Gauss-Seidel",
        "Secant"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Gauss-Seidel** (Choice C). Bisection, Newton-Raphson, and Secant are all 1D nonlinear **root-finding** methods ($f(x) = 0$), whereas **Gauss-Seidel** solves systems of simultaneous **linear equations** ($A\\mathbf{x} = \\mathbf{b}$).",
      "calculatorTip": "Root-finders: Bisection, False Position, Newton-Raphson, Secant; Linear-system solvers: Gauss, Jacobi, **Gauss-Seidel**!",
      "trap": "Watch the keyword **NOT**—Gauss-Seidel solves linear systems $A\\mathbf{x}=\\mathbf{b}$, not single nonlinear roots."
    },
    {
      "id": "tgma-009",
      "number": 9,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Newton-Raphson",
      "sourceTag": "Anki · Numericals & Stats (#010)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the fundamental requirement for the Newton-Raphson Method to successfully find a root of a function?",
      "choices": [
        "The function must be strictly linear across the search range",
        "Two initial endpoints must produce opposite function signs",
        "The function is differentiable with $f'(x) \\ne 0$ near the root",
        "The starting guess must lie far away from any inflection point"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **The function is differentiable with $f'(x) \\ne 0$ near the root** (Choice C). Newton-Raphson projects tangent lines via $x_{n+1} = x_n - f(x_n)/f'(x_n)$, which requires $f(x)$ to be differentiable with a nonzero derivative near the root so the update stays defined and converges.",
      "calculatorTip": "Newton-Raphson needs: continuous + **differentiable** ($f'(x) \\ne 0$) + reasonably close starting guess!",
      "trap": "A far initial guess (Choice D) actually makes Newton-Raphson **more** likely to diverge!"
    },
    {
      "id": "tgma-010",
      "number": 10,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Systems",
      "sourceTag": "Anki · Numericals & Stats (#011)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In numerical methods, the Jordan method is primarily used for:",
      "choices": [
        "Solving systems of linear equations",
        "Finding roots of nonlinear equations",
        "Approximating definite integrals",
        "Eigenvalue analysis"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Solving systems of linear equations** (Choice A). The **Gauss-Jordan** elimination method reduces an augmented matrix $[A\\mid\\mathbf{b}]$ directly to $[I\\mid\\mathbf{x}]$ to **solve systems of linear equations** (and can simultaneously compute $A^{-1}$ from $[A\\mid I]$).",
      "calculatorTip": "Gauss-Jordan = direct solver for **linear systems** & matrix inverses!",
      "trap": "Approximating definite integrals uses Trapezoidal/Simpson's rules, not Gauss-Jordan."
    },
    {
      "id": "tgma-011",
      "number": 11,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#014)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the primary purpose of a scatter plot in electrical engineering data analysis?",
      "choices": [
        "To display a voltage waveform plotted against elapsed time",
        "To show harmonic amplitudes in the frequency domain",
        "To solve coupled simultaneous linear circuit equations",
        "To reveal the relationship between two paired variables"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **To reveal the relationship between two paired variables** (Choice D). A **scatter plot** pairs two measured variables $(x_i, y_i)$ as individual dots on Cartesian axes to reveal correlation, linearity, or clusters—such as plotting measured circuit current against applied voltage.",
      "calculatorTip": "2-variable paired measurements ($V$ vs. $I$, height vs. weight) = **Scatter plot**!",
      "trap": "Time-domain signals ($V$ vs. $t$) use a line/oscilloscope waveform plot, and frequency spectra use an FFT bar/line plot."
    },
    {
      "id": "tgma-012",
      "number": 12,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Bisection Method",
      "sourceTag": "Anki · Numericals & Stats (#016)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What process does the Bisection Method perform when solving for the root of an equation?",
      "choices": [
        "Halves the interval",
        "Doubles the interval",
        "Iterates the interval randomly",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Halves the interval** (Choice A). At every iteration, the **Bisection method** evaluates the midpoint $c = (a+b)/2$ and discards the half without a sign change, **halving the bracket width** so error drops by exactly $1/2$ each step ($\\text{error} \\le (b-a)/2^n$).",
      "calculatorTip": "Bi-section = literally **cuts the interval in half** every iteration (linear convergence rate $= 0.5$)!",
      "trap": "Ten bisection steps shrink any bracket by $2^{10} = 1{,}024\\times$!"
    },
    {
      "id": "tgma-013",
      "number": 13,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Correlation",
      "sourceTag": "Anki · Numericals & Stats (#019)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In Pearson Correlation, what does a value of -1 indicate?",
      "choices": [
        "Perfect positive linear correlation",
        "No correlation",
        "Perfect negative linear correlation",
        "Random relationship"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Perfect negative linear correlation** (Choice C). A Pearson correlation coefficient of **$r = -1$** means every data point falls exactly on a downward-sloping straight line—a **perfect negative linear correlation**.",
      "calculatorTip": "Pearson $r \\in [-1, +1]$: $+1$ = perfect positive line; $0$ = no linear correlation; **$-1$ = perfect negative line**!",
      "trap": "Never confuse $r = -1$ (perfectly strong **negative** line) with $r = 0$ (no correlation)!"
    },
    {
      "id": "tgma-014",
      "number": 14,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Fourier Analysis",
      "sourceTag": "Anki · Numericals & Stats (#021)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In electrical engineering, what is the main purpose of Fourier Analysis?",
      "choices": [
        "To solve simultaneous linear algebraic equations directly",
        "To represent a waveform as a sum of sine and cosine terms",
        "To find the shortest path across a switching network",
        "To minimize copper losses along high-voltage transmission lines"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **To represent a waveform as a sum of sine and cosine terms** (Choice B). **Fourier analysis** decomposes any periodic waveform (like rectifier voltages or distorted AC currents) into a sum (series) of harmonically related **sine and cosine terms** (plus a DC average).",
      "calculatorTip": "Fourier series = DC offset + sum of **sines and cosines** at $f_0, 2f_0, 3f_0, \\dots$!",
      "trap": "Solving linear systems uses Gauss/LU, and shortest paths use Dijkstra—Fourier expands waveforms in sinusoids."
    },
    {
      "id": "tgma-015",
      "number": 15,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Signal Processing",
      "sourceTag": "Anki · Numericals & Stats (#024)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What does Fourier Analysis primarily transform a signal into?",
      "choices": [
        "Time domain",
        "Laplace domain",
        "Spatial domain",
        "Frequency domain"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Frequency domain** (Choice D). Fourier analysis transforms a signal from the **time domain** ($f(t)$) into the **frequency domain** ($F(\\omega)$), exposing its harmonic amplitude and phase spectrum.",
      "calculatorTip": "Fourier Transform: Time domain $t$ $\\longrightarrow$ **Frequency domain** $f$ (or $\\omega$)! Laplace goes to complex $s$-domain.",
      "trap": "Choice B (Laplace domain) is the target of the **Laplace** transform ($s = \\sigma + j\\omega$), whereas Fourier maps purely to the **frequency domain**."
    },
    {
      "id": "tgma-016",
      "number": 16,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#026)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In a line graph, the x-axis usually represents:",
      "choices": [
        "Frequency",
        "Categories",
        "Time",
        "Percentages"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Time** (Choice C). In a standard **line graph** tracking trends, the horizontal $x$-axis conventionally represents sequential **time** (seconds, months, years), while the vertical $y$-axis shows the changing quantity.",
      "calculatorTip": "Line graph = tracks a quantity over **time** ($x$-axis = time!).",
      "trap": "Categories belong on a bar chart, and percentages of a whole belong on a pie chart."
    },
    {
      "id": "tgma-017",
      "number": 17,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Fourier Series",
      "sourceTag": "Anki · Numericals & Stats (#027)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In Fourier Analysis, a symmetric zero-mean square wave with odd symmetry is represented by:",
      "choices": [
        "An infinite series of odd sine harmonics",
        "A finite sum of even cosine harmonics",
        "A single fundamental sine wave component",
        "Even harmonics combined with a DC offset"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **An infinite series of odd sine harmonics** (Choice A). A symmetric zero-mean **square wave** has odd half-wave symmetry ($f(t + T/2) = -f(t)$), so all even harmonics vanish and its Fourier series consists exclusively of **infinite odd harmonics** ($f_0, 3f_0, 5f_0, \\dots$ with amplitudes $1/n$).",
      "calculatorTip": "Symmetric square wave = **Odd harmonics ONLY** ($1, 3, 5, 7, \\dots$ with amplitude $\\propto 1/n$)!",
      "trap": "Even harmonics (Choice B) cancel out identically whenever a waveform has half-wave symmetry."
    },
    {
      "id": "tgma-018",
      "number": 18,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Fourier Series",
      "sourceTag": "Anki · Numericals & Stats (#028)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Classical Fourier Series analysis is specifically built for decomposing:",
      "choices": [
        "Random signals",
        "Periodic signals",
        "Discrete events",
        "Chemical reactions"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Periodic signals** (Choice B). Classical Fourier series analysis is built specifically for analyzing **periodic signals** (repeating waveforms with fixed fundamental period $T$, such as AC power harmonics and clock pulses).",
      "calculatorTip": "Fourier **Series** $\\to$ **Periodic** signals; Fourier **Transform** $\\to$ aperiodic signals.",
      "trap": "Periodic signals repeat regularly so their energy concentrates cleanly at discrete integer harmonics."
    },
    {
      "id": "tgma-019",
      "number": 19,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Newton-Raphson Formula",
      "sourceTag": "Anki · Numericals & Stats (#031)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the standard iteration formula used in the Newton-Raphson root-finding method?",
      "choices": [
        "$x_{n+1} = x_n + \\frac{f(x_n)}{f'(x_n)}$",
        "$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$",
        "$x_{n+1} = x_n \\cdot \\frac{f(x_n)}{f'(x_n)}$",
        "$x_{n+1} = \\sqrt{f(x_n)}$"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (Choice B). Setting the tangent line $y - f(x_n) = f'(x_n)(x - x_n)$ to zero ($y = 0$) and solving for the next $x$-intercept yields the fundamental Newton-Raphson recursion: $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$.",
      "calculatorTip": "Newton-Raphson: **$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$** (MINUS sign, function on top, derivative on bottom!).",
      "trap": "Choice A uses a PLUS sign, which marches **away** from the root instead of toward it!"
    },
    {
      "id": "tgma-020",
      "number": 20,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Secant Method",
      "sourceTag": "Anki · Numericals & Stats (#032)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "The Secant Method does NOT require:",
      "choices": [
        "Derivative of the function",
        "Two initial approximations",
        "Evaluation of function values",
        "Iterative updates"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Derivative of the function** (Choice A). The **Secant method** replaces the analytical derivative $f'(x_n)$ in Newton-Raphson with a finite-difference secant slope between the last two guesses, so it **does NOT require computing an analytical derivative**.",
      "calculatorTip": "Secant = derivative-free Newton-Raphson (trades $f'(x)$ for **2 starting points**!).",
      "trap": "Secant DOES require two initial approximations (Choice B) and function evaluations (Choice C)—it skips only the **derivative**!"
    },
    {
      "id": "tgma-021",
      "number": 21,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Correlation",
      "sourceTag": "Anki · Numericals & Stats (#035)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What does a Pearson correlation coefficient value of 0 indicate?",
      "choices": [
        "A perfect positive linear relationship between $x$ and $y$",
        "A perfect negative linear relationship between $x$ and $y$",
        "A guaranteed absence of any curved relationship",
        "No linear relationship between the two variables"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **No linear relationship between the two variables** (Choice D). A Pearson correlation coefficient of **$r = 0$** indicates **no linear relationship** between the two variables (note that a curved nonlinear pattern like $y = x^2$ symmetric around 0 can still yield $r = 0$!).",
      "calculatorTip": "$r = 0$ = **zero linear trend** (always check a scatter plot too in case a nonlinear curve exists!).",
      "trap": "Do not confuse $r = 0$ (no **linear** relationship) with proving two variables are completely unrelated nonlinearly—Choice D states this with exact precision!"
    },
    {
      "id": "tgma-022",
      "number": 22,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Convergence",
      "sourceTag": "Anki · Numericals & Stats (#036)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which iterative method typically converges faster, Gauss-Seidel or Jacobi?",
      "choices": [
        "Gauss-Seidel",
        "Jacobi",
        "Both converge equally fast",
        "Neither converges"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Gauss-Seidel** (Choice A). Because **Gauss-Seidel** immediately feeds every newly updated variable into the very next equation during the same sweep, it typically converges roughly **twice as fast** (in half as many iterations) as the Jacobi method.",
      "calculatorTip": "**Gauss-Seidel** uses fresh values right away $\\implies$ faster convergence (and less memory—updates in-place!) than Jacobi.",
      "trap": "Jacobi must wait until the end of the entire sweep before using new values, slowing convergence."
    },
    {
      "id": "tgma-023",
      "number": 23,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Correlation",
      "sourceTag": "Anki · Numericals & Stats (#039)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What does a Pearson correlation coefficient of -0.8 suggest?",
      "choices": [
        "Strong negative linear relationship",
        "Weak negative linear relationship",
        "No correlation",
        "Strong positive linear relationship"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Strong negative linear relationship** (Choice A). Since $|r| = 0.8$ is close to $1.0$ and the sign is negative, $r = -0.8$ indicates a **strong negative linear relationship** (as $x$ rises, $y$ drops reliably along a straight downward trend).",
      "calculatorTip": "Correlation magnitude rule of thumb: $|r| \\ge 0.7$ = Strong, $0.4\\text{–}0.69$ = Moderate, $< 0.3$ = Weak; sign gives direction!",
      "trap": "The minus sign indicates downward **direction**, NOT weakness—$-0.8$ is just as strong as $+0.8$!"
    },
    {
      "id": "tgma-024",
      "number": 24,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#042)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the primary purpose of a pie chart?",
      "choices": [
        "To show relationships over time",
        "To compare parts of a whole",
        "To track changes between variables",
        "To display frequency distributions"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **To compare parts of a whole** (Choice B). A **pie chart** slices a $360^\\circ$ circle proportionally to visually **compare parts (percentages) of a single whole** (summing to $100\\%$).",
      "calculatorTip": "Parts of a whole ($100\\%$ total) = **Pie chart**!",
      "trap": "Time trends need line graphs, and frequency distributions of continuous data need histograms."
    },
    {
      "id": "tgma-025",
      "number": 25,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Convergence Order",
      "sourceTag": "Anki · Numericals & Stats (#046)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Per iteration near a simple root, compared to the Newton-Raphson method, the Secant Method:",
      "choices": [
        "Converges faster (cubic order $p = 3$)",
        "Converges slower (order $\\phi \\approx 1.618$)",
        "Always stalls whenever $f'(x) \\ne 0$",
        "Requires opposite-sign bracket endpoints"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Converges slower (order $\\phi \\approx 1.618$)** (Choice B). Near a simple root, the Secant method converges superlinearly with order equal to the golden ratio $\\phi \\approx 1.618$, which is slower per iteration than Newton-Raphson's quadratic order ($p = 2$), though it avoids evaluating $f'(x)$.",
      "calculatorTip": "Root-finding speed ladder: **Newton-Raphson ($2.0$)** $>$ **Secant ($1.618$)** $>$ **Bisection ($1.0$)**!",
      "trap": "Secant avoids computing $f'(x)$, so its **cost per iteration** is smaller, but its **order of convergence** is slower than Newton-Raphson."
    },
    {
      "id": "tgma-026",
      "number": 26,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#047)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In a bar graph, bars should:",
      "choices": [
        "Overlap partially to conserve space",
        "Touch edge-to-edge with zero spacing",
        "Be separated by gaps",
        "Vary width randomly across bars"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Be separated by gaps** (Choice C). In a **bar graph** of discrete categories, bars are **separated by visible spaces (gaps)** to emphasize that the categories are distinct—unlike a histogram where adjacent bars touch to represent continuous intervals.",
      "calculatorTip": "**Bar graph** = **gaps** between bars (discrete); **Histogram** = **touching** bars (continuous bins)!",
      "trap": "Touching bars (Choice B) is the hallmark of a **histogram**, not a bar graph!"
    },
    {
      "id": "tgma-027",
      "number": 27,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#049)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which graph uses \"bins\" to group data?",
      "choices": [
        "Bar graph",
        "Line graph",
        "Pie chart",
        "Histogram"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Histogram** (Choice D). A **histogram** partitions continuous numerical values into contiguous intervals called **bins** (or classes) and counts how many observations fall into each bin.",
      "calculatorTip": "**Bins** / class intervals = **Histogram**!",
      "trap": "Bar graphs use named discrete categories rather than numerical interval bins."
    },
    {
      "id": "tgma-028",
      "number": 28,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Data Visualization",
      "sourceTag": "Anki · Numericals & Stats (#054)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "When dealing with categorical variables, which graph is inappropriate?",
      "choices": [
        "Bar graph",
        "Pie chart",
        "Line graph",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Line graph** (Choice C). A **line graph** connects points sequentially to imply continuous progression or ordering (such as time), making it **inappropriate** for unordered categorical variables (like hair color or favorite fruit).",
      "calculatorTip": "Never connect unrelated categories with a **line graph**—use a bar chart or pie chart for categorical data!",
      "trap": "Connecting 'Apples' to 'Bananas' to 'Oranges' with a line falsely suggests an intermediate value halfway between Apples and Bananas!"
    },
    {
      "id": "tgma-029",
      "number": 29,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Exploratory Data Analysis",
      "sourceTag": "Anki · Numericals & Stats (#055)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which visual tool is used to show the distribution of a dataset and allows for quick median and quartile observations?",
      "choices": [
        "Box-and-whisker plot",
        "Scatter plot",
        "Line graph",
        "Histogram"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Box-and-whisker plot** (Choice A). A **box-and-whisker plot (boxplot)** visually summarizes a dataset's five-number summary—minimum, first quartile ($Q_1$), **median ($Q_2$)**, third quartile ($Q_3$), and maximum—plus outliers at a single glance.",
      "calculatorTip": "Boxplot 5-number summary: Min, **$Q_1$**, **Median ($Q_2$)**, **$Q_3$**, Max (box length = $\\text{IQR} = Q_3 - Q_1$)!",
      "trap": "Histograms show overall shape/bins, while **boxplots** display exact median, quartiles, and IQR explicitly."
    },
    {
      "id": "tgma-030",
      "number": 30,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Convergence Order",
      "sourceTag": "Anki · Numericals & Stats (#069)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which method has a quadratic rate of convergence under good conditions?",
      "choices": [
        "Secant Method",
        "Bisection Method",
        "Newton-Raphson Method",
        "Gauss-Seidel Method"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Newton-Raphson Method** (Choice C). Near a simple root where $f'(r) \\ne 0$, the **Newton-Raphson method** achieves **quadratic convergence** (order $p = 2$)—roughly **doubling** the number of accurate decimal digits on every single iteration!",
      "calculatorTip": "Quadratic convergence ($e_{n+1} \\propto e_n^2$, digits double each step!) = **Newton-Raphson**!",
      "trap": "Bisection is linear ($p = 1$) and Secant is superlinear ($p \\approx 1.618$); only Newton-Raphson (at simple roots) is quadratic ($p = 2$)."
    },
    {
      "id": "tgma-031",
      "number": 31,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Newton-Raphson Failure",
      "sourceTag": "Anki · Numericals & Stats (#073)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In Newton-Raphson Method, what happens if the derivative is zero at some iteration?",
      "choices": [
        "The convergence rate accelerates",
        "The update divides by zero and fails",
        "The algorithm switches to bisection",
        "The step size doubles automatically"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **The update divides by zero and fails** (Choice B). Because Newton-Raphson divides by $f'(x_n)$ in $x_{n+1} = x_n - f(x_n)/f'(x_n)$, hitting a stationary point where **$f'(x_n) = 0$ causes division by zero** (horizontal tangent never crosses the $x$-axis), so the method stalls or fails immediately.",
      "calculatorTip": "Horizontal tangent ($f'(x) = 0$) $\\implies$ divide by $0$ $\\implies$ **Newton-Raphson fails**!",
      "trap": "Always check that your starting guess isn't sitting right on a local peak or valley where $f'(x) = 0$!"
    },
    {
      "id": "tgma-032",
      "number": 32,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Convergence Order",
      "sourceTag": "Anki · Numericals & Stats (#077)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the convergence rate of the Secant Method?",
      "choices": [
        "Linear",
        "Quadratic",
        "Cubic",
        "Superlinear"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Superlinear** (Choice D). The **Secant method** has a convergence order equal to the golden ratio $\\phi = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$, which lies strictly between linear ($1$) and quadratic ($2$)—called **superlinear** convergence.",
      "calculatorTip": "Convergence names: Bisection = Linear ($1$); **Secant = Superlinear ($1.618$)**; Newton-Raphson = Quadratic ($2$)!",
      "trap": "Do not lump Secant into Quadratic (Choice B)—only Newton-Raphson reaches full order 2!"
    },
    {
      "id": "tgma-033",
      "number": 33,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Root-Finding Reliability",
      "sourceTag": "Anki · Numericals & Stats (#084)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which root-finding method is guaranteed to converge for any continuous function on a sign-changing bracket $[a, b]$?",
      "choices": [
        "Secant Method",
        "Bisection Method",
        "Newton-Raphson Method",
        "None"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Bisection Method** (Choice B). As a bracketing method, **Bisection** is **mathematically guaranteed to converge** for any continuous function whenever the initial endpoints have opposite signs—whereas open methods (Newton-Raphson, Secant) can diverge!",
      "calculatorTip": "Guaranteed convergence (bracketing) = **Bisection** (slow but unstoppable!); Open methods = fast but can diverge!",
      "trap": "Newton-Raphson is faster when close to a root, but only **Bisection** carries a strict convergence guarantee!"
    },
    {
      "id": "tgma-034",
      "number": 34,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Newton-Raphson Geometry",
      "sourceTag": "Anki · Numericals & Stats (#095)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which method uses a tangent line at the current guess to approximate the root?",
      "choices": [
        "Newton-Raphson Method",
        "Secant Method",
        "Bisection Method",
        "Gauss-Seidel Method"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Newton-Raphson Method** (Choice A). Geometrically, **Newton-Raphson** draws the straight **tangent line** to $y = f(x)$ at the current guess $x_n$ and takes its $x$-intercept as the next estimate $x_{n+1}$.",
      "calculatorTip": "Tangent line $\\to$ **Newton-Raphson**; Chord through 2 points $\\to$ **Secant**; Midpoint $\\to$ **Bisection**!",
      "trap": "Secant uses a **secant line** (chord connecting two points), whereas Newton-Raphson uses a **tangent line** at one point."
    },
    {
      "id": "tgma-035",
      "number": 35,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Numerical Integration",
      "sourceTag": "Anki · Numericals & Stats (#098)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Refers to a numerical method used for approximating the integral of a function between two limits, a and b.",
      "choices": [
        "Newton-Raphson",
        "Gauss-Seidel",
        "Bisection",
        "Simpson's Rule"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Simpson's Rule** (Choice D). **Simpson's Rule** approximates a definite integral $\\int_a^b f(x)\\,dx$ by fitting smooth parabolic (quadratic) arcs across pairs of subintervals (requiring an even number of intervals $n$).",
      "calculatorTip": "Numerical integration classics: **Trapezoidal Rule** (straight lines) & **Simpson's 1/3 Rule** (parabolas, even $n$)!",
      "trap": "Newton-Raphson and Bisection find **roots**, and Gauss-Seidel solves **linear equations**—only Simpson's Rule integrates!"
    },
    {
      "id": "tgma-036",
      "number": 36,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Normalization",
      "sourceTag": "Anki · Numericals & Stats (#102)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In relational database design, what is Data Normalization?",
      "choices": [
        "Creating redundant backup copies of every table across separate servers",
        "Structuring tables to reduce redundancy and update anomalies",
        "Encrypting sensitive database columns using cryptographic hash functions",
        "Plotting raw table columns as pie charts and grouped bar graphs"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Structuring tables to reduce redundancy and update anomalies** (Choice B). **Data normalization** structures relational database tables into normal forms (1NF, 2NF, 3NF) to **eliminate redundant duplicated data** and prevent insert, update, and delete anomalies.",
      "calculatorTip": "Normalization goal = **eliminate redundancy & update anomalies** (store each fact in ONE clean place!).",
      "trap": "Making extra duplicate copies (Choice A) is literally the **opposite** of normalization!"
    },
    {
      "id": "tgma-037",
      "number": 37,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Design",
      "sourceTag": "Anki · Numericals & Stats (#103)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "In database design, what is a \"Primary Key\"?",
      "choices": [
        "A field uniquely identifying each table record",
        "A field referencing another table's unique identifier",
        "A secondary backup label generated during export",
        "A graphical diagram showing table column links"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **A field uniquely identifying each table record** (Choice A). A **Primary Key** is a column (or minimal combination of columns) that **uniquely identifies every single row (record)** in a database table and cannot contain `NULL` or duplicate values.",
      "calculatorTip": "**Primary Key** = unique non-null row ID; **Foreign Key** = links to another table's primary key!",
      "trap": "Choice B describes a **Foreign Key**, NOT a Primary Key!"
    },
    {
      "id": "tgma-038",
      "number": 38,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Normal Forms",
      "sourceTag": "Anki · Numericals & Stats (#105)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What does 2NF require in addition to 1NF?",
      "choices": [
        "No repeated columns",
        "Elimination of transitive dependency",
        "No partial dependency on the primary key",
        "Introduction of surrogate keys"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **No partial dependency on the primary key** (Choice C). A table is in **Second Normal Form (2NF)** when it is in 1NF AND has **no partial dependencies**—meaning every non-key attribute depends on the **entire** composite primary key, not just part of it.",
      "calculatorTip": "Normal Form ladder: **1NF** = atomic cells (no repeating groups); **2NF** = no **partial** dependency; **3NF** = no **transitive** dependency!",
      "trap": "Eliminating transitive dependencies (Choice B) is the rule for **3NF**, not 2NF!"
    },
    {
      "id": "tgma-039",
      "number": 39,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Normal Forms",
      "sourceTag": "Anki · Numericals & Stats (#106)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "A table is in 1NF if:",
      "choices": [
        "Every table contains zero foreign-key links to other tables",
        "Every table uses a multi-column composite primary key",
        "No non-key attribute depends partially on a composite key",
        "Every cell holds a single atomic value"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Every cell holds a single atomic value** (Choice D). **First Normal Form (1NF)** requires every cell in a table to hold a single **atomic (indivisible) value**—eliminating multi-valued fields and repeating column groups.",
      "calculatorTip": "**1NF** = **Atomic** (one single value per cell, no lists stuffed in a cell!).",
      "trap": "No partial dependency (Choice C) belongs to 2NF; 1NF is strictly about atomic, single-valued fields."
    },
    {
      "id": "tgma-040",
      "number": 40,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Design",
      "sourceTag": "Anki · Numericals & Stats (#109)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is a Foreign Key?",
      "choices": [
        "A randomly assigned temporary row number for sorting",
        "A duplicate backup column stored in the same table",
        "A cryptographic hash protecting sensitive user records",
        "A column linking to a primary key in another table"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **A column linking to a primary key in another table** (Choice D). A **Foreign Key** is a field in one relational table that references the **Primary Key of another table**, enforcing referential integrity and linking related records across tables.",
      "calculatorTip": "**Foreign Key** = cross-table bridge pointing to another table's Primary Key!",
      "trap": "Do not confuse foreign keys with encryption hashes or random backup IDs."
    },
    {
      "id": "tgma-041",
      "number": 41,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Database Normal Forms",
      "sourceTag": "Anki · Numericals & Stats (#110)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which normal form deals with transitive dependencies?",
      "choices": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **3NF** (Choice C). **Third Normal Form (3NF)** removes **transitive dependencies** (where non-key attribute $A$ determines non-key attribute $B$ via $PK \\to A \\to B$), ensuring non-key columns depend strictly on 'the key, the whole key, and nothing but the key'.",
      "calculatorTip": "**3NF** kills **transitive dependencies** ($PK \\to A \\to B$ split into two tables!).",
      "trap": "Memorize the classic mnemonic: 1NF atomic, 2NF no partial, **3NF no transitive**!"
    },
    {
      "id": "tgma-042",
      "number": 42,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Eigenvalue Methods",
      "sourceTag": "Anki · Numericals & Stats (#122)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is the main purpose of matrix deflation in numerical linear algebra?",
      "choices": [
        "To rescale matrix rows for balanced numerical conditioning",
        "To remove a known eigenvalue so remaining ones can be found",
        "To convert a dense square matrix into diagonal form directly",
        "To approximate the matrix trace without summing diagonal entries"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **To remove a known eigenvalue so remaining ones can be found** (Choice B). After the Power Method finds a matrix's dominant eigenvalue $\\lambda_1$, **matrix deflation** eliminates that known eigenvalue (reducing the matrix order or shifting $\\lambda_1$ to zero) so the method can find the **next eigenvalue** $\\lambda_2$.",
      "calculatorTip": "Power Method finds $\\lambda_1$ $\\to$ **Matrix Deflation** strips $\\lambda_1$ out $\\to$ repeat to find $\\lambda_2, \\lambda_3, \\dots$!",
      "trap": "Deflation does not diagonalize a whole sparse matrix at once—it removes already-found eigenvalues one by one."
    },
    {
      "id": "tgma-043",
      "number": 43,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Statistics",
      "sourceTag": "Anki · Numericals & Stats (#130)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What is Bessel's correction used for in statistics?",
      "choices": [
        "To increase the mean of a sample",
        "To estimate the median more accurately",
        "To normalize a non-Gaussian distribution",
        "To correct bias in the sample variance"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **To correct bias in the sample variance** (Choice D). **Bessel's correction** replaces $n$ with **$(n - 1)$** in the sample variance denominator ($s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$) to **correct the downward bias** that occurs when estimating unknown population variance from a finite sample.",
      "calculatorTip": "Sample variance uses **$(n - 1)$** (Bessel's correction) because sample deviations around $\\bar{x}$ slightly underestimate true spread around $\\mu$!",
      "trap": "It corrects bias in sample **variance** (not the mean or median)."
    },
    {
      "id": "tgma-044",
      "number": 44,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Jacobi Method",
      "sourceTag": "Anki · Numericals & Stats (#133)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "What happens if the Jacobi method is applied to a matrix with zeros along the diagonal?",
      "choices": [
        "It converges smoothly in half as many passes",
        "It fails from division by zero",
        "It automatically reduces to the Gauss-Seidel update",
        "It converges to an approximate least-squares vector"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **It fails from division by zero** (Choice B). Each Jacobi update formula isolates $x_i$ by dividing by its diagonal entry $a_{ii}$: $x_i^{(k+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j\\ne i} a_{ij}x_j^{(k)}\\right)$—so a **zero on the main diagonal causes immediate division by zero**!",
      "calculatorTip": "Zero on diagonal ($a_{ii} = 0$) $\\implies$ **division by zero** (always swap rows to put non-zero/largest pivots on the diagonal first!).",
      "trap": "Even a solvable linear system crashes Jacobi/Gauss-Seidel if you forget to reorder a zero off the diagonal!"
    },
    {
      "id": "tgma-045",
      "number": 45,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Systems",
      "sourceTag": "Anki · Numericals & Stats (#137)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which of the following is the advantage of using the Gauss Jordan method?",
      "choices": [
        "No labour of back substitution",
        "Additional Calculations",
        "More operations involved",
        "Elimination is easier"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **No labour of back substitution** (Choice A). Unlike standard Gaussian elimination (which stops at upper triangular form), **Gauss-Jordan** eliminates both below AND above every pivot to produce the identity matrix—giving the solution vector directly with **no back-substitution required**.",
      "calculatorTip": "Gauss-Jordan advantage = straight to $I\\mathbf{x} = \\mathbf{c}$, **zero back-substitution**! (Tradeoff: ~50% more arithmetic ops than Gauss.)",
      "trap": "Gauss-Jordan actually takes **more** total arithmetic operations than Gauss elimination, so its sole advantage is eliminating back-substitution (and computing $A^{-1}$ directly)."
    },
    {
      "id": "tgma-046",
      "number": 46,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Systems",
      "sourceTag": "Anki · Numericals & Stats (#138)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Which of the methods is a direct method for solving simultaneous algebraic equations?",
      "choices": [
        "Relaxation method",
        "Gauss Seidel method",
        "Jacobi's method",
        "Cramer's rule"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Cramer's rule** (Choice D). **Cramer's Rule** computes exact unknowns directly via ratios of determinants ($x_i = D_i / D$) in a finite fixed number of steps—making it a **direct** method (unlike Relaxation, Gauss-Seidel, and Jacobi, which are all iterative).",
      "calculatorTip": "**Direct** solvers: Gauss, Gauss-Jordan, LU Factorization, **Cramer's Rule**; **Iterative**: Jacobi, Gauss-Seidel, SOR/Relaxation!",
      "trap": "Jacobi, Gauss-Seidel, and Relaxation all refine an initial guess repeatedly—only Cramer's Rule solves directly in one pass."
    },
    {
      "id": "tgma-047",
      "number": 47,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Linear Algebra",
      "sourceTag": "Anki · Numericals & Stats (#143)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "A square matrix that does NOT have an inverse ($\\det(A) = 0$) is classified as a:",
      "choices": [
        "singular matrix",
        "non-singular matrix",
        "linear matrix",
        "unidentified matrix"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **singular matrix** (Choice A). A square matrix with determinant $\\det(A) = 0$ has **no inverse** and is called a **singular matrix** (whereas an invertible matrix with $\\det(A) \\ne 0$ is nonsingular).",
      "calculatorTip": "$\\det(A) = 0 \\iff$ **Singular** (no inverse!); $\\det(A) \\ne 0 \\iff$ Nonsingular (invertible).",
      "trap": "Do not swap singular and nonsingular—'singular' means collapsed/degenerate (non-invertible)!"
    },
    {
      "id": "tgma-048",
      "number": 48,
      "subtopic": "Numerical Methods & Data Analysis",
      "category": "Concept & Terms",
      "twistType": "Cramer's Rule",
      "sourceTag": "Anki · Numericals & Stats (#147)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Numerical Methods & Data Analysis"
      ],
      "prompt": "Cramer's Rule fails to yield a unique solution for a system of linear equations whenever:",
      "choices": [
        "$\\det(A) = 0$",
        "$\\det(A)$ is non-real",
        "$\\det(A) < 0$",
        "$\\det(A) > 0$"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is $\\det(A) = 0$ (Choice A). Because Cramer's Rule computes every unknown as $x_i = \\det(A_i) / \\det(A)$, it **fails whenever the coefficient determinant equals zero** ($\\det(A) = 0$, singular system with either no solution or infinitely many solutions).",
      "calculatorTip": "Cramer's Rule divides by $D = \\det(A) \\implies$ crashes when **$D = 0$**!",
      "trap": "Negative determinants (Choice C) work completely fine in Cramer's Rule—only **zero** causes division by zero!"
    },
    {
      "id": "tgma-049",
      "number": 49,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Inferential Statistics",
      "sourceTag": "Anki · AnalGeom & ProbStat (#001)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Data are gathered and a computation is performed to answer the question: 'As near as we can tell, how much does a typical high-school student spend on lunch?' This estimation procedure is a:",
      "choices": [
        "hypothesis test",
        "sample size",
        "confidence interval",
        "none of the above"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **confidence interval** (Choice C). Estimating an unknown population parameter within an 'as near as we can tell' numerical range (e.g., ₱85 $\\pm$ ₱6 at 95% confidence) is the exact purpose of constructing a **confidence interval**.",
      "calculatorTip": "Range estimate ('about how much?') = **Confidence interval**; Yes/No claim test = Hypothesis test!",
      "trap": "A hypothesis test (Choice A) tests whether to reject a specific null claim, rather than estimating 'how much' as a range."
    },
    {
      "id": "tgma-050",
      "number": 50,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Central Tendency",
      "sourceTag": "Anki · AnalGeom & ProbStat (#002)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "A point in a distribution of scores at which 50% of the scores fall below and 50% fall above.",
      "choices": [
        "Mode",
        "Mean",
        "Median",
        "Range"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Median** (Choice C). The **median** is the middle positional value (50th percentile) of an ordered dataset—exactly $50\\%$ of observations fall below it and $50\\%$ fall above it.",
      "calculatorTip": "50% below / 50% above = **Median** (resistant to extreme outliers, unlike the mean!).",
      "trap": "The mean (Choice B) is the arithmetic balance point and gets pulled far off the 50/50 split in skewed distributions!"
    },
    {
      "id": "tgma-051",
      "number": 51,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Measures of Dispersion",
      "sourceTag": "Anki · AnalGeom & ProbStat (#003)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The most widely used measure of dispersion is the:",
      "choices": [
        "Mean deviation",
        "Average deviation",
        "Quartile deviation",
        "Standard deviation"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Standard deviation** (Choice D). The **standard deviation** ($\\sigma$ or $s$) is the most widely used measure of data spread because it uses every data point, carries the exact same units as the original data, and connects directly to the normal distribution.",
      "calculatorTip": "King of spread measures = **Standard deviation** (square root of variance, same units as data!).",
      "trap": "Range uses only two extreme numbers; standard deviation captures the spread of the entire dataset."
    },
    {
      "id": "tgma-052",
      "number": 52,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Classical Probability",
      "sourceTag": "Anki · AnalGeom & ProbStat (#004)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The number of favorable outcomes divided by the total amount of outcomes is called:",
      "choices": [
        "Permutation",
        "Certainty",
        "Probability",
        "Frequency"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Probability** (Choice C). Classical (Laplace) **probability** of an event with equally likely outcomes is defined as $P(E) = \\frac{\\text{number of favorable outcomes}}{\\text{total number of possible outcomes}}$.",
      "calculatorTip": "$P(E) = \\frac{\\text{favorable}}{\\text{total}} \\in [0, 1]$.",
      "trap": "Permutation counts ordered arrangements (usually $> 1$); the favorable/total ratio is **probability**."
    },
    {
      "id": "tgma-053",
      "number": 53,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Measures of Dispersion",
      "sourceTag": "Anki · AnalGeom & ProbStat (#006)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The highest score in a distribution minus the lowest score is called the:",
      "choices": [
        "Class mark",
        "Median",
        "Range",
        "Standard score"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Range** (Choice C). The **range** of a dataset is simply the difference between the largest (maximum) observation and the smallest (minimum) observation: $\\text{Range} = x_{max} - x_{min}$.",
      "calculatorTip": "**Range** = $\\text{Max} - \\text{Min}$ (simplest dispersion metric, very sensitive to outliers!).",
      "trap": "Class mark (Choice A) is the midpoint of a histogram bin, not max minus min."
    },
    {
      "id": "tgma-054",
      "number": 54,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Cartesian Coordinates",
      "sourceTag": "Anki · AnalGeom & ProbStat (#009)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "It represents the distance of a point from the x-axis.",
      "choices": [
        "Ordinate",
        "Coordinate",
        "Abscissa",
        "Polar distance"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **Ordinate** (Choice A). In the $(x, y)$ plane, the vertical distance of a point from the horizontal **$x$-axis** is its $y$-coordinate, called the **ordinate** (whereas distance from the $y$-axis is the $x$-coordinate, or abscissa).",
      "calculatorTip": "WATCH THE AXIS FLIP: Distance from **$x$-axis** = $y$-value = **Ordinate**; Distance from **$y$-axis** = $x$-value = **Abscissa**!",
      "trap": "Choice C (abscissa) is the #1 coordinate-geometry trap—plot $(3, 5)$ and see that its distance from the $x$-axis is $5$ (the $y$-coordinate = ordinate)!"
    },
    {
      "id": "tgma-055",
      "number": 55,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Computation",
      "twistType": "Mutually Exclusive Events",
      "sourceTag": "Anki · AnalGeom & ProbStat (#010)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "A federal agency is trying to decide which of two waste management projects to investigate as the source of air pollution. In the past, projects of the first type were in violation of air quality standards with probability 0.3 on any given day, while projects of the second type were in violation of air quality standards with probability 0.25 on any given day. It is not possible for both projects to pollute the air in one day. If the first project is violating air quality standards, what is the probability the second project is also violating federal air quality standards?",
      "choices": [
        "0.3",
        "0",
        "0.0075",
        "0.55"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **0** (Choice B). The prompt states explicitly: 'It is **not possible for both** projects to pollute on the same day'—meaning the events are **mutually exclusive** ($P(A \\cap B) = 0$). Therefore, given the first project is violating, the conditional probability that the second is ALSO violating is strictly **$0$**!",
      "calculatorTip": "Mutually exclusive $\\implies P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0}{0.3} = \\mathbf{0}$ (ignore the distractor numbers $0.3$ and $0.25$!).",
      "trap": "Do NOT multiply $0.3 \\times 0.25$ (independence!) or add $0.3 + 0.25 = 0.55$—'cannot both happen' means intersection is ZERO!"
    },
    {
      "id": "tgma-056",
      "number": 56,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Cartesian Coordinates",
      "sourceTag": "Anki · AnalGeom & ProbStat (#011)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "It represents the distance of a point from the y-axis.",
      "choices": [
        "ordinate",
        "abscissa",
        "coordinate",
        "polar distance"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **abscissa** (Choice B). The horizontal distance of a point $(x, y)$ from the vertical **$y$-axis** is its $x$-coordinate, known as the **abscissa**.",
      "calculatorTip": "Distance from **$y$-axis** = $x$-coordinate = **Abscissa** (alphabetical pair: **A**bscissa-$x$, **O**rdinate-$y$!).",
      "trap": "Think of $(x, y)$ in alphabetical order: (**A**bscissa, **O**rdinate)—distance from the $y$-axis is horizontal ($x$)."
    },
    {
      "id": "tgma-057",
      "number": 57,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Sections",
      "sourceTag": "Anki · AnalGeom & ProbStat (#012)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is the definition of a parabola?",
      "choices": [
        "The set of all points equidistant from a fixed point and a fixed line",
        "The set of all points equidistant from a fixed point and a fixed circle",
        "The set of all points equidistant from a fixed line and a fixed circle",
        "The set of all points equidistant from a fixed point and a fixed parabola"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **The set of all points equidistant from a fixed point and a fixed line** (Choice A). By geometric locus definition, a **parabola** is the set of all points in a plane whose distance to a fixed point (the **focus**) equals their perpendicular distance to a fixed straight line (the **directrix**), i.e., eccentricity $e = 1$.",
      "calculatorTip": "Parabola locus: $\\text{dist}(P, \\text{focus}) = \\text{dist}(P, \\text{directrix}) \\implies e = 1$!",
      "trap": "Remember 'fixed point (focus) + fixed line (directrix)'—none of the conic definitions use a 'fixed circle'."
    },
    {
      "id": "tgma-058",
      "number": 58,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Sections",
      "sourceTag": "Anki · AnalGeom & ProbStat (#013)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "A hyperbola consists of:",
      "choices": [
        "One curve",
        "A closed shape",
        "A single point",
        "Two separate curves"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Two separate curves** (Choice D). Because a plane intersecting both nappes of a double cone cuts two opposite sheets, a **hyperbola** always consists of **two separate, open symmetric branches (curves)**.",
      "calculatorTip": "Conic shapes: Circle/Ellipse = 1 closed loop; Parabola = 1 open branch; **Hyperbola = 2 separate open branches**!",
      "trap": "Unlike an ellipse, a hyperbola is unbounded (not closed) and always splits into two mirror-image curves."
    },
    {
      "id": "tgma-059",
      "number": 59,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Sections",
      "sourceTag": "Anki · AnalGeom & ProbStat (#014)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "A circle in analytic geometry is defined as:",
      "choices": [
        "A set of points equidistant from a fixed point",
        "A straight-line equation",
        "A region enclosed by a parabola",
        "A shape with infinite slopes"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **A set of points equidistant from a fixed point** (Choice A). A **circle** is the locus of all points in a plane equidistant (at constant radius $r$) from a single fixed point (the center $(h, k)$): $(x - h)^2 + (y - k)^2 = r^2$.",
      "calculatorTip": "Constant distance $r$ from one center point = **Circle** ($e = 0$)!",
      "trap": "A parabola uses a point AND a line; a circle uses ONLY one fixed center point."
    },
    {
      "id": "tgma-060",
      "number": 60,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Ellipses",
      "sourceTag": "Anki · AnalGeom & ProbStat (#015)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The major axis of an ellipse is:",
      "choices": [
        "The longest axis passing through both foci",
        "The shortest axis passing through the center",
        "A line perpendicular to the minor axis",
        "The same as the directrix"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **The longest axis passing through both foci** (Choice A). The **major axis** of an ellipse (length $2a$) is its longest diameter—running through the center, **both foci**, and both main vertices.",
      "calculatorTip": "**Major axis** ($2a$) = longest axis containing center, **both foci**, and both vertices; Minor axis ($2b$) = shortest perpendicular axis.",
      "trap": "Choice C describes **any** line perpendicular to the minor axis, whereas Choice A uniquely defines the major axis passing through both foci."
    },
    {
      "id": "tgma-061",
      "number": 61,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Analytic Geometry",
      "sourceTag": "Anki · AnalGeom & ProbStat (#016)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What does the slope of a line represent in analytic geometry?",
      "choices": [
        "The angle of the line with the x-axis",
        "The steepness and direction of the line",
        "The distance between two points on the line",
        "The midpoint of the line"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **The steepness and direction of the line** (Choice B). The **slope** ($m = \\Delta y / \\Delta x = \\tan\\theta$) measures both the **steepness** ($|m|$) and the **direction** (rising if $m > 0$, falling if $m < 0$) of a straight line.",
      "calculatorTip": "Slope $m = \\text{rise}/\\text{run}$ = **steepness and direction** (NOT the angle $\\theta$ itself—it's $\\tan\\theta$!).",
      "trap": "Choice A confuses slope $m$ with inclination angle $\\theta$: slope equals $\\tan\\theta$, not $\\theta$!"
    },
    {
      "id": "tgma-062",
      "number": 62,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Parabolas",
      "sourceTag": "Anki · AnalGeom & ProbStat (#017)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "In a parabola, the directrix is:",
      "choices": [
        "A point at the focus",
        "The intersection of the parabola with the x-axis",
        "The center of the parabola",
        "A line perpendicular to the axis of symmetry"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **A line perpendicular to the axis of symmetry** (Choice D). In a parabola, the **directrix** is the fixed straight line sitting on the opposite side of the vertex from the focus, oriented **perpendicular to the axis of symmetry**.",
      "calculatorTip": "Parabola geometry: Focus sits inside the curve on the axis; **Directrix** stands **perpendicular to the axis** behind the vertex!",
      "trap": "The directrix is a **line**, never a point (Choice A), and it never touches the parabola."
    },
    {
      "id": "tgma-063",
      "number": 63,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Ellipses",
      "sourceTag": "Anki · AnalGeom & ProbStat (#018)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The foci of an ellipse determine its:",
      "choices": [
        "Center",
        "Axes length",
        "Shape and eccentricity",
        "Area"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Shape and eccentricity** (Choice C). The spacing of the two **foci** ($2c$) relative to the major axis ($2a$) sets the ellipse's eccentricity $e = c/a \\in [0, 1)$, controlling its overall **shape (elongation) and eccentricity**.",
      "calculatorTip": "Foci close together ($c \\to 0$) $\\implies$ nearly circular; Foci far apart ($c \\to a$) $\\implies$ long & thin ($e \\to 1$)!",
      "trap": "Knowing only the foci tells you the eccentricity/shape tendency; two ellipses with different $a$ can still share the same center."
    },
    {
      "id": "tgma-064",
      "number": 64,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Straight Lines",
      "sourceTag": "Anki · AnalGeom & ProbStat (#019)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The point where a line crosses the y-axis is called the:",
      "choices": [
        "Midpoint",
        "Y-intercept",
        "X-intercept",
        "Slope"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **Y-intercept** (Choice B). Setting $x = 0$ in a line's equation $y = mx + b$ yields the point $(0, b)$ where the line crosses the vertical $y$-axis—called the **$y$-intercept**.",
      "calculatorTip": "Crosses **$y$-axis** ($x = 0$) = **$y$-intercept**; Crosses $x$-axis ($y = 0$) = $x$-intercept!",
      "trap": "Do not swap $x$-intercept and $y$-intercept: remember the intercept is named after the axis it **crosses**."
    },
    {
      "id": "tgma-065",
      "number": 65,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Statistical Sampling",
      "sourceTag": "Anki · AnalGeom & ProbStat (#021)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is a population in statistics?",
      "choices": [
        "A smaller representative subset drawn for statistical testing",
        "The entire group of items under study",
        "A numerical summary computed from collected sample data",
        "A graphical display showing class intervals and frequencies"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **The entire group of items under study** (Choice B). In statistics, the **population** is the **entire complete group** of all individuals, items, or measurements under study—from which a smaller manageable **sample** is drawn.",
      "calculatorTip": "**Population** = ALL members (parameters $\\mu, \\sigma$); **Sample** = selected subset (statistics $\\bar{x}, s$)! ",
      "trap": "Choice A defines a **sample** (subset), NOT the population!"
    },
    {
      "id": "tgma-066",
      "number": 66,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Data Scales",
      "sourceTag": "Anki · AnalGeom & ProbStat (#022)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Which type of data consists of names, labels, or categories?",
      "choices": [
        "Quantitative",
        "Discrete",
        "Nominal",
        "Continuous"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Nominal** (Choice C). **Nominal data** consists purely of unordered names, labels, or categories (like blood types, gender, or brand names) with no inherent numeric ranking.",
      "calculatorTip": "4 Measurement Scales (NOIR): **N**ominal (names/labels), **O**rdinal (ranked), **I**nterval (no true zero, °C), **R**atio (true zero, kg/m)!",
      "trap": "Discrete and continuous (Choices B, D) are both numeric **quantitative** scales, not named categories."
    },
    {
      "id": "tgma-067",
      "number": 67,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Statistical Sampling",
      "sourceTag": "Anki · AnalGeom & ProbStat (#023)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is a sample in statistics?",
      "choices": [
        "The entire complete group of items being studied",
        "A numerical summary metric computed from the whole group",
        "A measure locating the exact center of a distribution",
        "A subset selected from a population"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **A subset selected from a population** (Choice D). A **sample** is a smaller representative subset selected from a larger population so researchers can infer population traits without measuring every single member.",
      "calculatorTip": "Population = whole pot of soup; **Sample** = one well-stirred spoonful!",
      "trap": "Choice A defines the **population** itself."
    },
    {
      "id": "tgma-068",
      "number": 68,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Central Tendency",
      "sourceTag": "Anki · AnalGeom & ProbStat (#024)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is the measure of central tendency that represents the most frequently occurring value in a dataset?",
      "choices": [
        "Mean",
        "Median",
        "Mode",
        "Range"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Mode** (Choice C). The **mode** is the value (or category) that appears **most frequently** in a dataset—the only measure of central tendency usable on purely nominal categorical data!",
      "calculatorTip": "**Mo**de = **Mo**st frequent; **Med**ian = **Mid**dle; Mean = arithmetic average.",
      "trap": "A dataset can have no mode, one mode (unimodal), or multiple modes (bimodal/multimodal)."
    },
    {
      "id": "tgma-069",
      "number": 69,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Measures of Dispersion",
      "sourceTag": "Anki · AnalGeom & ProbStat (#026)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Which of the following best describes the standard deviation?",
      "choices": [
        "A measure of how spread out data values are",
        "The difference between the highest and lowest values",
        "The sum of all data values divided by the number of values",
        "A type of probability distribution"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **A measure of how spread out data values are** (Choice A). **Standard deviation** quantifies how tightly or widely individual data values are **spread out** around the mean—small $\\sigma$ means clustered tightly, large $\\sigma$ means widely scattered.",
      "calculatorTip": "Standard deviation = typical distance of data points from the mean (**spread**)!",
      "trap": "Choice B describes the **range** (max minus min), and Choice C describes the **mean**."
    },
    {
      "id": "tgma-070",
      "number": 70,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Empirical Rule",
      "sourceTag": "Anki · AnalGeom & ProbStat (#027)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "In a normal distribution, what percentage of the data falls within one standard deviation of the mean?",
      "choices": [
        "50%",
        "68%",
        "95%",
        "99%"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **68%** (Choice B). By the **68–95–99.7 Empirical Rule** for any normal (bell-curve) distribution, roughly **$68\\%$** ($68.27\\%$) of observations fall within $\\pm 1\\sigma$ of the mean, $95\\%$ within $\\pm 2\\sigma$, and $99.7\\%$ within $\\pm 3\\sigma$.",
      "calculatorTip": "Normal bell-curve rule: **$1\\sigma \\approx 68\\%$**, **$2\\sigma \\approx 95\\%$**, **$3\\sigma \\approx 99.7\\%$**!",
      "trap": "Don't confuse $1\\sigma$ ($68\\%$) with $2\\sigma$ ($95\\%$, Choice C) or $3\\sigma$ ($99.7\\%$, Choice D)!"
    },
    {
      "id": "tgma-071",
      "number": 71,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Probability Axioms",
      "sourceTag": "Anki · AnalGeom & ProbStat (#028)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What does a probability of 0 mean?",
      "choices": [
        "The event is very likely to occur",
        "The event is impossible",
        "The event has a 50% chance of happening",
        "The event is certain to happen"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **The event is impossible** (Choice B). On the probability scale $[0, 1]$, a probability of **$0$** signifies an **impossible event** (an event with zero chance of occurring), while $1$ signifies certainty.",
      "calculatorTip": "$P = 0$ = **Impossible**; $P = 0.5$ = 50/50; $P = 1$ = Certain!",
      "trap": "Probabilities can never be negative or greater than 1."
    },
    {
      "id": "tgma-072",
      "number": 72,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Discriminant",
      "sourceTag": "Anki · AnalGeom & ProbStat (#030)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The general second-degree equation $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ describes a non-degenerate ellipse (or circle) if:",
      "choices": [
        "$B^2 - 4AC = 0$",
        "$B^2 - 4AC > 0$",
        "$B^2 - 4AC = 1$",
        "$B^2 - 4AC < 0$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $B^2 - 4AC < 0$ (Choice D). For the general second-degree conic equation $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, the discriminant $B^2 - 4AC$ classifies every non-degenerate conic: **$< 0$ = ellipse** (or circle), $= 0$ = parabola, $> 0$ = hyperbola.",
      "calculatorTip": "Conic discriminant $B^2 - 4AC$: **$< 0$ Ellipse**, $= 0$ Parabola, $> 0$ Hyperbola (think alphabetical order: **E-P-H** $\\leftrightarrow$ **$-, 0, +$**!).",
      "trap": "Memorize **E-P-H $\\leftrightarrow$ $<, =, >$** so you never mix up ellipse ($< 0$) and hyperbola ($> 0$)!"
    },
    {
      "id": "tgma-073",
      "number": 73,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Probability Events",
      "sourceTag": "Anki · AnalGeom & ProbStat (#031)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "If two events cannot happen at the same time, they are called:",
      "choices": [
        "Independent events",
        "Dependent events",
        "Mutually exclusive events",
        "Complementary events"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Mutually exclusive events** (Choice C). Two events that **cannot occur simultaneously** ($A \\cap B = \\emptyset$, so $P(A \\cap B) = 0$) are called **mutually exclusive** (disjoint) events—for example, rolling a 2 and rolling a 5 on one die toss.",
      "calculatorTip": "Cannot happen together ($P(A \\cap B) = 0$) = **Mutually exclusive** (disjoint)!",
      "trap": "NEVER confuse **mutually exclusive** ($P(A\\cap B)=0$) with **independent** ($P(A\\cap B)=P(A)P(B)$)—in fact, two non-impossible mutually exclusive events are ALWAYS **dependent**!"
    },
    {
      "id": "tgma-074",
      "number": 74,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Computation",
      "twistType": "Sample Space Probability",
      "sourceTag": "Anki · AnalGeom & ProbStat (#032)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Three randomly chosen senior high school students were administered a drug test. Each student was evaluated as positive on the drug test (P) or negative on the drug test (N). Assume the possible combinations of the three students' drug test evaluation as PPP, PPN, PNP, NPP, PNN, NPN, NNP, NNN. Assuming each possible combination is equally likely, what is the probability that all three students get positive results?",
      "choices": [
        "1/4",
        "1/7",
        "7/8",
        "1/8"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **1/8** (Choice D). Out of the $8$ equally likely outcomes (PPP, PPN, PNP, NPP, PNN, NPN, NNP, NNN), exactly **1** outcome (PPP) has all three students positive, giving $P(\\text{PPP}) = \\mathbf{1/8}$.",
      "calculatorTip": "$1$ favorable outcome out of $2^3 = 8$ total equally likely outcomes $\\implies 1/8$!",
      "trap": "Do not confuse $P(\\text{all positive}) = 1/8$ with the conditional probability $1/7$ when one negative is already known!"
    },
    {
      "id": "tgma-075",
      "number": 75,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Computation",
      "twistType": "Conditional Probability",
      "sourceTag": "Anki · AnalGeom & ProbStat (#033)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Three students take a test with equally likely outcomes: PPP, PPN, PNP, NPP, PNN, NPN, NNP, NNN. Given that at least one student tested negative (N), what is the probability that all three students tested negative (NNN)?",
      "choices": [
        "1/4",
        "1/7",
        "7/8",
        "1/8"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1/7** (Choice B). Knowing at least one student is negative eliminates `PPP`, shrinking the reduced sample space to **7** equally likely outcomes (PPN, PNP, NPP, PNN, NPN, NNP, NNN). Only **1** of those 7 is `NNN`, so $P(\\text{NNN} \\mid \\ge 1\\text{ N}) = \\mathbf{1/7}$.",
      "calculatorTip": "Cross out `PPP` $\\implies 7$ outcomes remain $\\implies P(\\text{NNN}) = \\mathbf{1/7}$!",
      "trap": "Choice D ($1/8$) forgets to shrink the denominator from $8$ to $7$ using the given condition!"
    },
    {
      "id": "tgma-076",
      "number": 76,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Probability Types",
      "sourceTag": "Anki · AnalGeom & ProbStat (#035)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Which type of probability is based on actual observations or experiments?",
      "choices": [
        "Theoretical probability",
        "Conventional probability",
        "Subjective probability",
        "Empirical probability"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Empirical probability** (Choice D). **Empirical (experimental / relative-frequency) probability** estimates $P(E) \\approx \\frac{\\text{observed occurrences}}{\\text{total trials}}$ directly from actual recorded observations or repeated experiments.",
      "calculatorTip": "Actual data/trials = **Empirical**; Symmetry math ($1/6$ for fair die) = **Theoretical**; Personal hunch = **Subjective**!",
      "trap": "Theoretical probability uses ideal mathematical symmetry without running physical trials."
    },
    {
      "id": "tgma-077",
      "number": 77,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conditional Probability",
      "sourceTag": "Anki · AnalGeom & ProbStat (#036)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "The probability of an event occurring, given that another event has already occurred, is called:",
      "choices": [
        "Joint probability",
        "Marginal probability",
        "Conditional probability",
        "Independent probability"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **Conditional probability** (Choice C). The probability that event $A$ occurs **given that** event $B$ has already occurred is denoted $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ and called **conditional probability**.",
      "calculatorTip": "Key trigger words '**given that**' or '**knowing that**' $\\implies$ **Conditional probability** $P(A\\mid B)$!",
      "trap": "Joint probability (Choice A) is $P(A \\cap B)$ (both happening together), not conditioned on $B$ having already happened."
    },
    {
      "id": "tgma-078",
      "number": 78,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Complement Rule",
      "sourceTag": "Anki · AnalGeom & ProbStat (#037)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What does the complement $A'$ of an event $A$ represent?",
      "choices": [
        "The event $A$ occurring twice in two successive trials",
        "All sample-space outcomes in which event $A$ occurs",
        "All outcomes where event $A$ does not occur",
        "The intersection of event $A$ with an independent event"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **All outcomes where event $A$ does not occur** (Choice C). The **complement** of event $A$ (written $A'$ or $A^c$) is the set of all outcomes in the sample space where $A$ does **not** happen, and its probability satisfies $P(A') = 1 - P(A)$.",
      "calculatorTip": "Complement rule: $P(\\text{not } A) = 1 - P(A)$ (lifesaver for 'at least one' problems: $1 - P(\\text{none})$!).",
      "trap": "The complement is the exact logical negation ('not occurring'), not the event occurring twice."
    },
    {
      "id": "tgma-079",
      "number": 79,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Probability Axioms",
      "sourceTag": "Anki · AnalGeom & ProbStat (#039)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "If an event has a probability of 1, what does this mean?",
      "choices": [
        "The event will never occur",
        "The event is unlikely",
        "The event is certain to occur",
        "The event has an equal chance of occurring or not"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **The event is certain to occur** (Choice C). A probability of **$1$** ($100\\%$) means the event covers the entire sample space and is **certain to occur**.",
      "calculatorTip": "$P = 0$ (impossible) $\\longleftrightarrow P = 1$ (**certain**).",
      "trap": "Equal chance (Choice D) corresponds to $P = 0.5$, NOT $P = 1$."
    },
    {
      "id": "tgma-080",
      "number": 80,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Probability Distributions",
      "sourceTag": "Anki · AnalGeom & ProbStat (#040)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is a probability distribution?",
      "choices": [
        "All possible outcomes paired with their probabilities",
        "An iterative numerical routine for solving nonlinear equations",
        "A statistical decision rule for testing a null hypothesis",
        "A graphical technique for comparing categorical bar counts"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **All possible outcomes paired with their probabilities** (Choice A). A **probability distribution** lists every possible value/outcome of a random variable together with its corresponding probability (or probability density), summing or integrating to $1$.",
      "calculatorTip": "Probability distribution = complete map of **outcomes $\\leftrightarrow$ probabilities** (total sum $= 1$)!",
      "trap": "Hypothesis testing and equation solving use distributions, but the distribution itself is the outcome-probability mapping."
    },
    {
      "id": "tgma-081",
      "number": 81,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Cartesian Coordinates",
      "sourceTag": "Anki · AnalGeom & ProbStat (#042)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "In a Cartesian coordinate system, what does the origin represent?",
      "choices": [
        "The intersection of the x- and y-axes",
        "The midpoint of every plotted line segment",
        "The highest maximum point on a graphed curve",
        "A reference point located outside the coordinate plane"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **The intersection of the x- and y-axes** (Choice A). In the 2D Cartesian plane, the **origin** $(0, 0)$ is the exact reference point where the horizontal **$x$-axis** and vertical **$y$-axis** intersect perpendicularly.",
      "calculatorTip": "Origin = **$(0, 0)$**, intersection of $x$- and $y$-axes!",
      "trap": "Every coordinate $(x, y)$ is measured relative to the origin $(0, 0)$."
    },
    {
      "id": "tgma-082",
      "number": 82,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Parallel Lines",
      "sourceTag": "Anki · AnalGeom & ProbStat (#045)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "Two distinct non-vertical lines in the Cartesian plane are parallel if and only if:",
      "choices": [
        "They have the same slope",
        "They have opposite slopes",
        "They intersect at a right angle",
        "They pass through the same point"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **They have the same slope** (Choice A). Two distinct non-vertical lines in the Cartesian plane are **parallel** if and only if they rise at the exact same angle—meaning **they have equal slopes** ($m_1 = m_2$).",
      "calculatorTip": "**Parallel**: $m_1 = m_2$; **Perpendicular**: $m_1 m_2 = -1$ ($m_2 = -1/m_1$)!",
      "trap": "Opposite slopes ($m_2 = -m_1$, Choice B) create mirror-image intersecting lines (an X shape), NOT parallel lines!"
    },
    {
      "id": "tgma-083",
      "number": 83,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Sections",
      "sourceTag": "Anki · AnalGeom & ProbStat (#047)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "What is the general definition of a conic section?",
      "choices": [
        "Any closed polygon having equal side lengths and angles",
        "A curve formed by intersecting a plane and a cone",
        "Any polynomial function representing a straight line segment",
        "A bounded area enclosed between two intersecting parabolas"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **A curve formed by intersecting a plane and a cone** (Choice B). A **conic section** (circle, ellipse, parabola, or hyperbola) is literally any curve formed by slicing a double right circular **cone with a flat plane** at different tilt angles.",
      "calculatorTip": "Plane slicing a cone: Flat = Circle, Tilted = Ellipse, Parallel to edge = Parabola, Steep (cuts both nappes) = Hyperbola!",
      "trap": "Notice the name itself: **conic** (cone) + **section** (slice/cut)!"
    },
    {
      "id": "tgma-084",
      "number": 84,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Perpendicular Lines",
      "sourceTag": "Anki · AnalGeom & ProbStat (#048)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "If two oblique (neither horizontal nor vertical) lines are perpendicular, what is true about their slopes?",
      "choices": [
        "Their slopes are strictly equal ($m_1 = m_2$)",
        "Both lines must pass through the coordinate origin",
        "One slope is zero and the other is undefined",
        "Their slopes are negative reciprocals ($m_1 m_2 = -1$)"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **Their slopes are negative reciprocals ($m_1 m_2 = -1$)** (Choice D). For two non-vertical/non-horizontal lines to meet at a $90^\\circ$ right angle (**perpendicular**), their slopes must be **negative reciprocals** of each other ($m_2 = -1/m_1$, equivalently $m_1 m_2 = -1$).",
      "calculatorTip": "Perpendicular slope flip: **flip the fraction AND flip the sign** ($m_1 m_2 = -1$)!",
      "trap": "Equal slopes (Choice A) give parallel lines; negative reciprocals give perpendicular lines!"
    },
    {
      "id": "tgma-085",
      "number": 85,
      "subtopic": "Analytic Geometry & Prob/Stat",
      "category": "Concept & Terms",
      "twistType": "Conic Sections",
      "sourceTag": "Anki · AnalGeom & ProbStat (#050)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Analytic Geometry & Prob/Stat"
      ],
      "prompt": "In an ellipse, if the two foci coincide, the ellipse becomes:",
      "choices": [
        "A hyperbola",
        "A parabola",
        "A circle",
        "A straight line"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **A circle** (Choice C). In an ellipse, moving the two foci together until they coincide at the center drives focal distance $c \\to 0$, so $b = \\sqrt{a^2 - c^2} = a$ and eccentricity $e = c/a = 0$—turning the ellipse into a perfect **circle**.",
      "calculatorTip": "Ellipse with $c = 0$ ($e = 0$, coinciding foci) = **Circle**!",
      "trap": "A circle is mathematically a special degenerate-eccentricity case of an ellipse with $a = b = r$."
    },
    {
      "id": "tgma-086",
      "number": 86,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Function Symmetry",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#001)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "For a given function satisfying $f(t) = f(-t)$, what type of symmetry does $f(t)$ have?",
      "choices": [
        "odd symmetry",
        "rotational symmetry",
        "quarter-wave symmetry",
        "even symmetry"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **even symmetry** (Choice D). A function satisfying $f(t) = f(-t)$ (mirror-symmetric across the vertical $y$-axis, like $\\cos t$ or $t^2$) possesses **even symmetry** (whereas $f(-t) = -f(t)$ is odd symmetry).",
      "calculatorTip": "**Even**: $f(-t) = +f(t)$ (e.g., $\\cos t$, $t^2$); **Odd**: $f(-t) = -f(t)$ (e.g., $\\sin t$, $t^3$)!",
      "trap": "Check with $t^2$: $(-t)^2 = +t^2$ (even exponent $\\implies$ even symmetry!)."
    },
    {
      "id": "tgma-087",
      "number": 87,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Regular Polygons",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#002)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the measure (in radians) of each interior angle of a regular pentagon?",
      "choices": [
        "$\\pi/5$",
        "$2\\pi/5$",
        "$3\\pi/5$",
        "$\\pi/2$"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is $3\\pi/5$ (Choice C). For a regular $n$-gon, each interior angle is $\\frac{(n - 2)\\pi}{n}$. Plugging $n = 5$ (pentagon) gives $\\frac{(5 - 2)\\pi}{5} = \\mathbf{\\frac{3\\pi}{5}}$ ($108^\\circ$).",
      "calculatorTip": "Interior angle of regular $n$-gon $= \\frac{n - 2}{n}\\pi$: for pentagon ($n=5$) $\\to \\mathbf{3\\pi/5} = 108^\\circ$!",
      "trap": "Choice B ($2\\pi/5 = 72^\\circ$) is the **exterior** (central) angle of a regular pentagon—subtract it from $\\pi$ to get the interior angle $3\\pi/5$!"
    },
    {
      "id": "tgma-088",
      "number": 88,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Logarithms",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#003)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Naperian logarithms have a base closest to which number?",
      "choices": [
        "2.72",
        "3.14",
        "2.17",
        "10"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **2.72** (Choice A). Naperian (natural) logarithms ($\\ln x$) use Euler's constant **$e \\approx 2.71828 \\approx 2.72$** as their base (whereas Briggsian/common logarithms use base 10).",
      "calculatorTip": "**Naperian** = Natural log, base **$e \\approx 2.718 \\approx 2.72$**; **Briggsian** = Common log, base $10$!",
      "trap": "Choice C ($2.17$) transposes the digits `7` and `1` of $2.718$—look carefully before clicking!"
    },
    {
      "id": "tgma-089",
      "number": 89,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Logarithms",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#004)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the natural logarithm of $e^{xy}$?",
      "choices": [
        "$xy$",
        "$2.718xy$",
        "$1/(xy)$",
        "$2.718/(xy)$"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is $xy$ (Choice A). Because $\\ln$ and $e^{(\\cdot)}$ are exact inverse functions, $\\ln(e^{xy}) = xy \\cdot \\ln(e) = xy(1) = \\mathbf{xy}$.",
      "calculatorTip": "$\\ln(e^u) = u$ ALWAYS (inverse cancellation)!",
      "trap": "Never multiply by $e \\approx 2.718$ (Choice B)—$\\ln(e)$ equals $1$, NOT $2.718$!"
    },
    {
      "id": "tgma-090",
      "number": 90,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Trigonometry Quadrants",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#005)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Which is true regarding the signs of the natural functions for angles between 90° and 180°?",
      "choices": [
        "The sine is negative.",
        "The cotangent is positive.",
        "The tangent is positive.",
        "The cosine is negative."
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **The cosine is negative.** (Choice D). Angles between $90^\\circ$ and $180^\\circ$ lie in **Quadrant II** ($x < 0, y > 0$), where sine and cosecant are positive while **cosine, secant, tangent, and cotangent are all negative**—making Choice D ('The cosine is negative') the only true statement.",
      "calculatorTip": "Quadrant signs **ASTC** ('All Students Take Calculus'): Q-I All $+$, **Q-II Sine $+$ only** (so Cosine is $-$!), Q-III Tan $+$, Q-IV Cos $+$!",
      "trap": "Choices A, B, and C each flip a Quadrant II sign—verify with $120^\\circ$: $\\cos 120^\\circ = -0.5 < 0$!"
    },
    {
      "id": "tgma-091",
      "number": 91,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Trigonometric Identities",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#006)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the reciprocal (multiplicative inverse) trigonometric function of the cosecant ($\\csc\\theta$)?",
      "choices": [
        "cosine",
        "sine",
        "tangent",
        "secant"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **sine** (Choice B). The multiplicative inverse (reciprocal) of the cosecant function is the **sine** function: $\\csc\\theta = 1 / \\sin\\theta \\iff \\sin\\theta = 1 / \\csc\\theta$.",
      "calculatorTip": "Reciprocal pairs NEVER start with the same letter: **S**ine $\\leftrightarrow$ **C**osecant; **C**osine $\\leftrightarrow$ **S**ecant; Tan $\\leftrightarrow$ Cot!",
      "trap": "The #1 trig blunder is pairing Cosine with Cosecant—remember **S pairs with C** (Sine $\\leftrightarrow$ Cosecant)!"
    },
    {
      "id": "tgma-092",
      "number": 92,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Pythagorean Identity",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#007)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the sum of the squares of the sine and cosine of an angle?",
      "choices": [
        "0",
        "1",
        "√3",
        "2"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **1** (Choice B). By the fundamental Pythagorean identity on the unit circle ($x^2 + y^2 = 1$), $\\sin^2\\theta + \\cos^2\\theta = \\mathbf{1}$ for EVERY real (and complex) angle $\\theta$.",
      "calculatorTip": "$\\sin^2\\theta + \\cos^2\\theta = \\mathbf{1}$ (check $\\theta = 0$: $0^2 + 1^2 = 1$!).",
      "trap": "Never confuse $\\sin^2\\theta + \\cos^2\\theta = 1$ with $\\cos^2\\theta - \\sin^2\\theta = \\cos 2\\theta$."
    },
    {
      "id": "tgma-093",
      "number": 93,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Linear Equations",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#008)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If $a$ and $a_2$ are real constants, the algebraic equation $y = a + a_2 x$ represents which geometric curve?",
      "choices": [
        "a cosine expansion series",
        "projectile motion",
        "a circle in polar form",
        "a straight line"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **a straight line** (Choice D). In $y = a + a_2 x$, both $y$ and $x$ appear only to the first power with constant intercept $a$ and constant slope $a_2$—the exact slope-intercept equation of a **straight line**.",
      "calculatorTip": "First-degree polynomial $y = c_0 + c_1 x$ = **Straight line** regardless of what letters name the constants!",
      "trap": "Don't let the subscripted coefficient $a_2$ fool you into thinking it's quadratic—$x$ itself is strictly to power 1!"
    },
    {
      "id": "tgma-094",
      "number": 94,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Vector Algebra",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#009)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the name for a vector that represents the sum of two vectors?",
      "choices": [
        "resultant",
        "moment",
        "tensor",
        "scalar"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **resultant** (Choice A). The single vector obtained by adding two or more vectors head-to-tail (or summing their components) is called their **resultant**.",
      "calculatorTip": "Vector sum = **Resultant**; opposite vector that cancels it to zero = Equilibrant!",
      "trap": "Moment (Choice B) is a cross product ($\\mathbf{r} \\times \\mathbf{F}$), not a vector sum."
    },
    {
      "id": "tgma-095",
      "number": 95,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Space Curves",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#010)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What type of curve is generated by a point that moves in uniform circular motion about an axis, while traveling with a constant speed, v, parallel to the axis?",
      "choices": [
        "a cycloid",
        "a helix",
        "an epicycloid",
        "a hypocycloid"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **a helix** (Choice B). Combining uniform circular motion in the $xy$-plane ($R\\cos\\omega t, R\\sin\\omega t$) with constant linear motion parallel to the $z$-axis ($v t$) traces a 3D corkscrew curve called a **helix**.",
      "calculatorTip": "Circle + steady axial drift = **Helix** (think coil spring or screw thread!); Rolling wheel point = Cycloid!",
      "trap": "Cycloids, epicycloids, and hypocycloids are all flat 2D curves traced by rolling circles—only a **helix** climbs along an axis in 3D!"
    },
    {
      "id": "tgma-096",
      "number": 96,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Probability Theory",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#012)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "In probability theory, what is the term that describes the set of all possible outcomes of an experiment?",
      "choices": [
        "a sample space",
        "a fuzzy set",
        "a set of random events",
        "a cumulative distribution"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **a sample space** (Choice A). In probability theory, the **sample space** ($S$ or $\\Omega$) is the complete set of **all possible outcomes** of a random experiment (e.g., $\\{1, 2, 3, 4, 5, 6\\}$ for rolling a fair die).",
      "calculatorTip": "ALL possible outcomes = **Sample space ($S$)**; one subset of outcomes = Event ($E \\subseteq S$)!",
      "trap": "A cumulative distribution (Choice D) is a function $F(x) = P(X \\le x)$, not the set of outcomes."
    },
    {
      "id": "tgma-097",
      "number": 97,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Random Variables",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#014)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If two random variables are independently distributed, what is their relationship?",
      "choices": [
        "They are uncorrelated.",
        "They are mutually exclusive.",
        "They are not identically distributed.",
        "Either (A) or (B) is true."
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **They are uncorrelated.** (Choice A). If two random variables $X$ and $Y$ are statistically **independent**, then $E[XY] = E[X]E[Y]$, so their covariance $\\text{Cov}(X,Y) = 0$ and correlation $\\rho = 0$—meaning they are guaranteed to be **uncorrelated**!",
      "calculatorTip": "**Independent $\\implies$ Uncorrelated** ($\\text{Cov} = 0$)! (Caution: converse is NOT always true for nonlinear relations!)",
      "trap": "Do not confuse independence with mutual exclusivity (Choice B)—independent events CAN happen together ($P(A\\cap B)=P(A)P(B) > 0$)!"
    },
    {
      "id": "tgma-098",
      "number": 98,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Probability Distributions",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#016)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If a discrete random variable $X$ follows a geometric distribution with success probability $p$ and smallest mass point $0$ (counting failures before the first success), what is its expected value $E[X]$?",
      "choices": [
        "$p^{-1}$",
        "$p^{1-p}$",
        "$(1 - p)/p$",
        "$p$"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is $(1 - p)/p$ (Choice C). For a **geometric** random variable counting failures before the first success (smallest mass point $0$, $P(X=k) = (1-p)^k p$), the expected value is $E[X] = \\mathbf{\\frac{1 - p}{p}}$ (whereas if counting total trials starting at $1$, $E[X] = 1/p$).",
      "calculatorTip": "Geometric mean: starts at $1$ (total trials) $\\implies 1/p$; **starts at $0$ (failures before 1st hit)** $\\implies \\frac{1}{p} - 1 = \\mathbf{\\frac{1 - p}{p}}$!",
      "trap": "Choice A ($1/p$) is the #1 trap—read 'smallest mass point 0' carefully! Subtract $1$: $\\frac{1}{p} - 1 = \\frac{1-p}{p}$!"
    },
    {
      "id": "tgma-099",
      "number": 99,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Probability Distributions",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#017)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If a discrete random variable $X$ has a Poisson distribution with parameter $\\lambda$, what is its expected value $E[X]$?",
      "choices": [
        "$\\lambda^{-1}$",
        "$\\lambda$",
        "$\\lambda(1 - \\lambda)$",
        "$\\lambda^2$"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is $\\lambda$ (Choice B). A **Poisson** distribution with rate parameter $\\lambda$ has the remarkable property that BOTH its expected value (mean) and its variance equal **$\\lambda$** ($E[X] = \\text{Var}(X) = \\lambda$).",
      "calculatorTip": "Poisson($\\lambda$): **Mean = $\\lambda$** AND **Variance = $\\lambda$**!",
      "trap": "Choice A ($\\lambda^{-1} = 1/\\lambda$) is the mean of an **exponential** inter-arrival distribution, NOT Poisson!"
    },
    {
      "id": "tgma-100",
      "number": 100,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Probability Distributions",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#018)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If $X$ is a binomial random variable with parameters $n$ (trials) and $p$ (success probability), what is its expected value $E[X]$?",
      "choices": [
        "$np(1 - p)$",
        "$p^{-1}$",
        "$n(1 - p)$",
        "$np$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $np$ (Choice D). In $n$ independent Bernoulli trials each with success probability $p$, the expected number of successes of a **binomial** random variable is simply **$E[X] = np$** (and variance is $np(1-p)$).",
      "calculatorTip": "Binomial($n, p$): **Mean = $np$**; Variance = $np(1-p)$!",
      "trap": "Choice A ($np(1-p)$) is the binomial **variance**, NOT the expected value (mean)!"
    },
    {
      "id": "tgma-101",
      "number": 101,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Differential Equations",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#019)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If the second derivative of the equation of a curve is proportional to the negative of the equation of the same curve, what is that curve?",
      "choices": [
        "a sinusoid",
        "a cycloid",
        "a hyperbola",
        "a square wave"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **a sinusoid** (Choice A). The differential equation $y'' = -k^2 y$ (second derivative proportional to the negative of the function itself) defines simple harmonic motion, whose general solution is $y = A\\cos(kx) + B\\sin(kx)$—a **sinusoid**!",
      "calculatorTip": "$y'' = -k^2 y \\implies$ **Sinusoid** ($\\sin$ and $\\cos$); $y'' = +k^2 y \\implies$ Exponential / Hyperbolic ($\\sinh, \\cosh$)!",
      "trap": "Check $(\\sin x)'' = -\\sin x$ and $(\\cos x)'' = -\\cos x$—both equal the negative of themselves!"
    },
    {
      "id": "tgma-102",
      "number": 102,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Calculus",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#020)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "The integral of a function between certain limits divided by the difference in abscissas between those limits gives the ____ of the function.",
      "choices": [
        "intercept",
        "middle",
        "average",
        "asymptote"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **average** (Choice C). By the Mean Value Theorem for Integrals, dividing the definite integral $\\int_a^b f(x)\\,dx$ by the interval width $(b - a)$ yields the exact **average (mean) value** of $f(x)$ over $[a, b]$.",
      "calculatorTip": "$f_{avg} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$ (Area $\\div$ Width = **Average height**!).",
      "trap": "Picture flattening the area under the curve into a rectangle of width $(b-a)$—its height is the **average** value!"
    },
    {
      "id": "tgma-103",
      "number": 103,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Solid Mensuration",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#022)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "A cubical container that measures 2 m on a side is tightly packed with eight balls and is filled with water. All eight balls are in contact with the walls of the container and the adjacent balls. All of the balls are the same size. What is the volume of water in the container?",
      "choices": [
        "0.38 m³",
        "2.5 m³",
        "4.2 m³",
        "3.8 m³"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **3.8 m³** (Choice D). A $2\\text{ m} \\times 2\\text{ m} \\times 2\\text{ m}$ cube has volume $V_{cube} = 8\\text{ m}^3$. Packing $8$ equal spheres in a $2\\times 2\\times 2$ grid gives each sphere diameter $1\\text{ m}$ ($r = 0.5\\text{ m}$). Total sphere volume $= 8 \\times \\frac{4}{3}\\pi(0.5)^3 = \\frac{4}{3}\\pi \\approx 4.189\\text{ m}^3$, leaving water volume $8 - 4.189 = 3.811\\text{ m}^3 \\approx \\mathbf{3.8\\text{ m}^3}$!",
      "calculatorTip": "Fast insight: spheres fill $\\pi/6 = 52.36\\%$ of ANY tight cubic packing, leaving $1 - \\pi/6 = 47.64\\%$ water: `8 * (1 - pi/6) = 3.81 m³`!",
      "trap": "Choice C ($4.2\\text{ m}^3$) is the volume of the **balls**, NOT the remaining **water**—always subtract from $8\\text{ m}^3$!"
    },
    {
      "id": "tgma-104",
      "number": 104,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Circles",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#025)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the radius of the circle defined by $x^2 + y^2 - 4x + 8y = 7$?",
      "choices": [
        "$4\\sqrt{3}$",
        "$3\\sqrt{3}$",
        "$\\sqrt{3}$",
        "$2\\sqrt{3}$"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is $3\\sqrt{3}$ (Choice B). Complete the square on $x^2 - 4x + y^2 + 8y = 7$: $(x - 2)^2 + (y + 4)^2 = 7 + 4 + 16 = 27$. Taking the square root gives radius $r = \\sqrt{27} = \\sqrt{9 \\times 3} = \\mathbf{3\\sqrt{3}}$.",
      "calculatorTip": "Circle formula $x^2 + y^2 + Dx + Ey + F = 0$: $r = \\sqrt{(D/2)^2 + (E/2)^2 - F} = \\sqrt{(-2)^2 + 4^2 - (-7)} = \\sqrt{27} = 3\\sqrt{3}$!",
      "trap": "Watch the sign on $7$! Moving $7$ to the left gives $F = -7$, so you ADD $4 + 16 + 7 = 27$ (do NOT subtract 7!)."
    },
    {
      "id": "tgma-105",
      "number": 105,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Exponential Decay",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#027)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "A body's temperature declines exponentially according to $T(t) = 50 e^{-0.04t}$ (with $T$ in $^\\circ\\text{C}$ and $t$ in minutes). How long will it take to cool down to $25\\,^\\circ\\text{C}$?",
      "choices": [
        "12.4 min",
        "16.5 min",
        "15.6 min",
        "17.3 min"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **17.3 min** (Choice D). Setting $T(t) = 50e^{-0.04t} = 25$ gives $e^{-0.04t} = 0.5 \\implies -0.04t = \\ln(0.5) = -0.69315 \\implies t = \\frac{0.69315}{0.04} = \\mathbf{17.33\\text{ min}} \\approx 17.3\\text{ min}$.",
      "calculatorTip": "Half-life shortcut: $t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.69315}{0.04} = 17.33\\text{ min}$!",
      "trap": "Notice $25\\,^\\circ\\text{C}$ is exactly half of $50\\,^\\circ\\text{C}$, so you just divide $\\ln 2$ by $0.04$!"
    },
    {
      "id": "tgma-106",
      "number": 106,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Taylor Series",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#028)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "The Maclaurin (Taylor series about $x = 0$) expansion of $\\cos x$ contains which powers of $x$?",
      "choices": [
        "1, 3, 5, 9, ...",
        "0, 2, 4, 6, 8, ...",
        "1, 2, 3, 4, 5, ...",
        "1/2, 3/2, 5/2, 7/2, ..."
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **0, 2, 4, 6, 8, ...** (Choice B). Because $\\cos x$ is an **even function** ($\\cos(-x) = \\cos x$), its Maclaurin/Taylor expansion around $x = 0$ is $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\cdots$, containing ONLY **even powers** ($0, 2, 4, 6, 8, \\dots$).",
      "calculatorTip": "$\\cos x$ (even) $\\to$ **even powers** ($0, 2, 4, 6, \\dots$); $\\sin x$ (odd) $\\to$ odd powers ($1, 3, 5, 7, \\dots$)!",
      "trap": "Remember $1 = x^0$ is the zeroth power—Choice A lists the odd powers belonging to $\\sin x$!"
    },
    {
      "id": "tgma-107",
      "number": 107,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Trigonometry / Surveying",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#029)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "A transit set up 40 m from the base of a vertical chimney reads 32°30' with the crosshairs set on the top of the chimney. With the telescope level, the vertical rod at the base of the chimney is 2.1 m. Approximately how tall is the chimney?",
      "choices": [
        "26 m",
        "15 m",
        "38 m",
        "28 m"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **28 m** (Choice D). Height of chimney above the level line of sight is $40\\tan(32^\\circ 30') = 40\\tan(32.5^\\circ) = 40(0.63707) = 25.48\\text{ m}$. Adding the transit's instrument height ($2.1\\text{ m}$ rod reading at the base) gives total chimney height $= 25.48 + 2.1 = 27.58\\text{ m} \\approx \\mathbf{28\\text{ m}}$.",
      "calculatorTip": "Key `40 * tan(32.5) + 2.1 = 27.58 m ≈ 28 m` (remember $30' = 0.5^\\circ$!).",
      "trap": "Choice A ($26\\text{ m}$) forgets to add the $2.1\\text{ m}$ instrument height above the chimney base!"
    },
    {
      "id": "tgma-108",
      "number": 108,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Clock Problems",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#030)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "At approximately what time between the hours of 12:00 noon and 1:00 p.m. would the angle between the hour hand and the minute hand of a continuously driven clock be exactly 180°?",
      "choices": [
        "12:37 p.m.",
        "12:33 p.m.",
        "12:30 p.m.",
        "12:28 p.m."
      ],
      "answerIndex": 1,
      "solution": "The correct answer is **12:33 p.m.** (Choice B). Starting together at 12:00, the minute hand gains $11/12$ minute-spaces per minute on the hour hand. To separate by $180^\\circ$ ($30$ minute-spaces) takes $t = \\frac{30}{11/12} = \\frac{360}{11} = 32.73\\text{ min} \\approx \\mathbf{12:33\\text{ p.m.}}$",
      "calculatorTip": "Universal clock formula: $M = \\frac{2}{11}(30H \\pm \\theta) = \\frac{2}{11}(0 + 180) = \\frac{360}{11} = 32.73\\text{ min} \\approx 12:33$!",
      "trap": "Choice C ($12:30$) forgets that by 12:30 the hour hand has already moved halfway to 1 (by $15^\\circ$), so the hands are only $165^\\circ$ apart!"
    },
    {
      "id": "tgma-109",
      "number": 109,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Vector Addition",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#033)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the resultant vector $\\mathbf{R}$ of $\\mathbf{F}_1 = 4\\mathbf{i} + 7\\mathbf{j} + 6\\mathbf{k}$, $\\mathbf{F}_2 = 9\\mathbf{i} + 2\\mathbf{j} + 11\\mathbf{k}$, and $\\mathbf{F}_3 = 5\\mathbf{i} - 3\\mathbf{j} - 8\\mathbf{k}$?",
      "choices": [
        "$18\\mathbf{i} + 12\\mathbf{j} + 25\\mathbf{k}$",
        "$21\\mathbf{i}$",
        "$18\\mathbf{i} + 6\\mathbf{j} + 9\\mathbf{k}$",
        "$-18\\mathbf{i} - 6\\mathbf{j} - 9\\mathbf{k}$"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is $18\\mathbf{i} + 6\\mathbf{j} + 9\\mathbf{k}$ (Choice C). Add corresponding $i, j, k$ components directly: $R_x = 4 + 9 + 5 = 18$, $R_y = 7 + 2 - 3 = 6$, $R_z = 6 + 11 - 8 = 9 \\implies \\mathbf{R = 18i + 6j + 9k}$.",
      "calculatorTip": "Sum column-by-column: $(4+9+5)i + (7+2-3)j + (6+11-8)k = 18i + 6j + 9k$!",
      "trap": "Choice A adds absolute values ($7+2+3=12$ and $6+11+8=25$), ignoring the minus signs on $F_3$!"
    },
    {
      "id": "tgma-110",
      "number": 110,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Concept & Terms",
      "twistType": "Bayes' Theorem",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#034)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "If $P(B) > 0$ and events $A$ and $B$ are NOT independent, which expression gives the conditional probability $P(A \\mid B)$?",
      "choices": [
        "$P(A)$",
        "$P(A\\mid B)\\frac{P(B)}{P(A)}$",
        "$P(A)\\,P(B)$",
        "$P(B\\mid A)\\frac{P(A)}{P(B)}$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $P(B\\mid A)\\frac{P(A)}{P(B)}$ (Choice D). Since $P(A \\cap B) = P(A\\mid B)P(B) = P(B\\mid A)P(A)$, solving for $P(A\\mid B)$ immediately yields **Bayes' Theorem**: $P(A\\mid B) = P(B\\mid A)\\frac{P(A)}{P(B)}$.",
      "calculatorTip": "Bayes' check: **$P(A\\mid B) P(B) = P(B\\mid A) P(A)$** $\\implies$ divide both sides by $P(B)$!",
      "trap": "Choice A ($P(A)$) holds ONLY if $A$ and $B$ are independent—note the prompt explicitly says **not independent**!"
    },
    {
      "id": "tgma-111",
      "number": 111,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Series Reliability",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#037)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "The probability that both stages of a two-stage rocket will function correctly is 0.95. The reliability of the first stage is 0.98. What is the reliability of the second stage?",
      "choices": [
        "0.97",
        "0.96",
        "0.95",
        "0.98"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **0.97** (Choice A). For two stages required in series, system reliability is the product $R_{sys} = R_1 \\cdot R_2$. Thus $R_2 = \\frac{R_{sys}}{R_1} = \\frac{0.95}{0.98} = 0.9694 \\approx \\mathbf{0.97}$.",
      "calculatorTip": "Key `0.95 / 0.98 = 0.9694 ≈ 0.97` (every individual series stage MUST be **more** reliable than the combined system!).",
      "trap": "Multiplying $0.95 \\times 0.98 = 0.931$ goes the wrong way—a component in series can NEVER be less reliable than the overall system!"
    },
    {
      "id": "tgma-112",
      "number": 112,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Chain Rule Derivative",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#038)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Differentiate $f(x) = \\sqrt{2x^2 + 4x + 1}$ with respect to $x$.",
      "choices": [
        "$\\frac{4x + 4}{\\sqrt{2x^2 + 4x + 1}}$",
        "$2x + 2$",
        "$\\frac{1}{2}\\sqrt{2x^2 + 4x + 1}$",
        "$\\frac{2x + 2}{\\sqrt{2x^2 + 4x + 1}}$"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is $\\frac{2x + 2}{\\sqrt{2x^2 + 4x + 1}}$ (Choice D). Write $f(x) = (2x^2 + 4x + 1)^{1/2}$. By the chain rule: $f'(x) = \\frac{1}{2}(2x^2 + 4x + 1)^{-1/2}(4x + 4) = \\mathbf{\\frac{2x + 2}{\\sqrt{2x^2 + 4x + 1}}}$.",
      "calculatorTip": "Derivative of $\\sqrt{u}$ is $\\frac{u'}{2\\sqrt{u}}$: here $u' = 4x + 4$, divide by $2$ to get $2x + 2$ on top!",
      "trap": "Choice A forgets to divide $(4x + 4)$ by the $2$ from the $1/2$ exponent!"
    },
    {
      "id": "tgma-113",
      "number": 113,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Tangent Line Equation",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#043)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Determine the equation of the line tangent to the parabola $y = 2x^2 + 1$ at the point $(1, 3)$.",
      "choices": [
        "$y = 2x + 1$",
        "$y = 4x - 1$",
        "$y = 2x - 1$",
        "$y = 4x + 1$"
      ],
      "answerIndex": 1,
      "solution": "The correct answer is $y = 4x - 1$ (Choice B). The slope of $y = 2x^2 + 1$ is $y' = 4x$; at $(1, 3)$, $m = 4(1) = 4$. Point-slope form gives $y - 3 = 4(x - 1) \\implies y = \\mathbf{4x - 1}$.",
      "calculatorTip": "Fast check: $m = 4(1) = 4$ (eliminates A & C), then plug $x = 1$: $4(1) - 1 = 3$ matches $(1, 3)$!",
      "trap": "Choice D ($4x + 1$) has the right slope $4$ but gives $y = 5$ at $x = 1$ instead of $3$—always plug the point back in!"
    },
    {
      "id": "tgma-114",
      "number": 114,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Kinematics Derivative",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#045)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "The position of a moving body as a function of time is $x(t) = 18t + 9t^2$. Find the body's velocity at $t = 2$.",
      "choices": [
        "54",
        "20",
        "24",
        "36"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is **54** (Choice A). Instantaneous velocity is the first time-derivative of position: $v(t) = x'(t) = 18 + 18t$. Evaluating at $t = 2$ gives $v(2) = 18 + 18(2) = \\mathbf{54}$.",
      "calculatorTip": "Differentiate $x(t) = 18t + 9t^2 \\implies v(t) = 18 + 18t \\implies v(2) = 54$!",
      "trap": "Choice D ($36$) only evaluates the $18t$ term and forgets the constant initial velocity $+18$!"
    },
    {
      "id": "tgma-115",
      "number": 115,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Rate of Change",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#047)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "After $t$ hours, the volume of water in a swimming pool is $V(t) = t + \\sqrt{t}$ liters. At what instantaneous rate is water pouring into the pool when $t = 9\\text{ h}$?",
      "choices": [
        "1/6 L/h",
        "1 L/h",
        "1/2 L/h",
        "7/6 L/h"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **7/6 L/h** (Choice D). Pouring rate is the derivative of volume $V(t) = t + t^{1/2}$: $V'(t) = 1 + \\frac{1}{2\\sqrt{t}}$. At $t = 9\\text{ h}$, $V'(9) = 1 + \\frac{1}{2(3)} = 1 + \\frac{1}{6} = \\mathbf{\\frac{7}{6}\\text{ L/h}}$.",
      "calculatorTip": "Key `1 + 1/(2*sqrt(9)) = 1 + 1/6 = 7/6 L/h`!",
      "trap": "Choice A ($1/6$) differentiates only $\\sqrt{t}$ and forgets the derivative of $t$ (which is $+1$)!"
    },
    {
      "id": "tgma-116",
      "number": 116,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Maxima & Minima",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#052)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "What is the maximum value of the function $y = -x^3 + 3x$ on the domain $x \\ge -1$?",
      "choices": [
        "-2",
        "0",
        "-1",
        "2"
      ],
      "answerIndex": 3,
      "solution": "The correct answer is **2** (Choice D). Setting $y' = -3x^2 + 3 = 0$ gives critical points $x = \\pm 1$. At $x = 1$, $y''(1) = -6(1) < 0$ (local maximum) with value $y(1) = -(1)^3 + 3(1) = \\mathbf{2}$ (and endpoint $y(-1) = -2$, while $y \\to -\\infty$ as $x \\to +\\infty$).",
      "calculatorTip": "Solve $y' = 0 \\implies x = 1 \\implies y(1) = -1 + 3 = \\mathbf{2}$ (be sure to return $y$, NOT $x = 1$!).",
      "trap": "Watch whether the question asks for the **maximum value** ($y = 2$) vs. the **location** ($x = 1$)—here $y = 2$!"
    },
    {
      "id": "tgma-117",
      "number": 117,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Differential Equations",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#058)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Determine the general solution of the differential equation $y' + 5y = 0$.",
      "choices": [
        "$y = C e^{-5x}$",
        "$y = 5x + C$",
        "$y = C e^{5x}$",
        "$y = 5x + C$ or $y = C e^{-5x}$"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is $y = C e^{-5x}$ (Choice A). Separating variables in $y' + 5y = 0 \\implies \\frac{dy}{y} = -5\\,dx$, integrating gives $\\ln|y| = -5x + c \\implies y = \\mathbf{C e^{-5x}}$.",
      "calculatorTip": "First-order homogeneous ODE $y' + ky = 0 \\implies y = Ce^{-kx}$ (check sign: $+5y$ gives **$-5x$** in exponent!).",
      "trap": "Choice C ($Ce^{5x}$) flips the sign—differentiating $Ce^{5x}$ gives $y' - 5y = 0$, NOT $y' + 5y = 0$!"
    },
    {
      "id": "tgma-118",
      "number": 118,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Initial Value Problem",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#060)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Given the differential equation $\\frac{dx}{dt} + 4x = 0$ with initial condition $x(0) = 12$, what is the value of $x(2)$?",
      "choices": [
        "$4.03 \\times 10^{-3}$",
        "$3.35$",
        "$6.04$",
        "$3.35 \\times 10^{-4}$"
      ],
      "answerIndex": 0,
      "solution": "The correct answer is $4.03 \\times 10^{-3}$ (Choice A). Solving $\\frac{dx}{dt} + 4x = 0$ with $x(0) = 12$ yields $x(t) = 12 e^{-4t}$. At $t = 2$, $x(2) = 12 e^{-8} = 12(0.00033546) = \\mathbf{4.03 \\times 10^{-3}}$.",
      "calculatorTip": "Key `12 * exp(-4 * 2) = 4.026e-3`!",
      "trap": "Choice D ($3.35 \\times 10^{-4}$) is $e^{-8}$ alone—don't forget to multiply by the initial value $x(0) = 12$!"
    },
    {
      "id": "tgma-119",
      "number": 119,
      "subtopic": "Lindeburg Math Fundamentals",
      "category": "Computation",
      "twistType": "Separable ODE",
      "sourceTag": "Anki · Lindeburg 1001 SEFP (#062)",
      "path": [
        "Mathematics",
        "Telegram Terms & Anki Bank",
        "Lindeburg Math Fundamentals"
      ],
      "prompt": "Determine the constant of integration $C$ in the standard integrated form $\\frac{1}{2}x^2 + y^6 = C$ of the separable differential equation $x\\,dx + 6y^5\\,dy = 0$, given that $y = 2$ when $x = 0$.",
      "choices": [
        "24",
        "16",
        "64",
        "12"
      ],
      "answerIndex": 2,
      "solution": "The correct answer is **64** (Choice C). Integrating $x\\,dx + 6y^5\\,dy = 0$ term by term yields $\\frac{1}{2}x^2 + y^6 = C$. Plugging the initial condition $(x = 0, y = 2)$ gives $C = 0 + 2^6 = \\mathbf{64}$.",
      "calculatorTip": "Integrate: $\\int 6y^5\\,dy = y^6$, then plug $x=0, y=2 \\implies C = 2^6 = \\mathbf{64}$!",
      "trap": "Don't miscalculate $2^6 = 64$ as $2^4 = 16$ or $6 \\times 2 = 12$!"
    }
  ]
});
