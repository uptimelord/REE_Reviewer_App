window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-08-10",
  "subject": "Mathematics",
  "code": "Math 08–10",
  "title": "Differential Equations, Advanced & Discrete Math",
  "subtitle": "Differential equations, method selection, Laplace and Fourier transforms, partial differential equations, special functions, matrices, eigenvalues, logic, sets, and graph theory.",
  "examTag": "Mathematics Reference",
  "readMinutes": 30,
  "practiceHash": "#/Mathematics/Differential%20Equations%2C%20Advanced%20%26%20Discrete%20Math",
  "intro": "Differential Equations represents 15% of Registered Electrical Engineer (REE) Mathematics, backed by Advanced Engineering Mathematics and Discrete Mathematics. Each page opens with a focused check problem and walks step by step through the solving method, selection rules, and board-exam traps.",
  "sections": [
    {
      "id": "de-first-order",
      "heading": "1. Differential Equations Basics & 1st-Order ODE Solvers",
      "lead": "A differential equation (DE) connects an unknown function $y$ to how fast it changes ($y', y'', \\dots$). Solving it means recovering the underlying curve $y(x)$.",
      "blocks": [
        {
          "type": "concept",
          "title": "Order, Degree, Linearity & Eliminating Arbitrary Constants",
          "body": "Before solving any differential equation (DE), classify it in seconds: **Order** counts the highest derivative present, and **Degree** is the exponent on that highest derivative once fractional powers and roots of derivatives are cleared. Whenever a family of curves contains $k$ independent unknown constants ($C_1, \\dots, C_k$), differentiating $k$ times and eliminating those constants builds its order-$k$ differential equation.",
          "formulas": [
            {
              "label": "Order, Degree & Eliminating Arbitrary Constants",
              "eq": "\\begin{aligned} \\text{Order} &= \\text{highest derivative } y^{(n)} \\\\ \\text{Degree} &= \\text{power of } y^{(n)} \\text{ (roots cleared)} \\end{aligned}",
              "vars": [
                [
                  "$y^{(n)}$",
                  "the highest-order derivative anywhere in the equation (for example, $y'' = d^2y/dx^2$ has order $2$)"
                ],
                [
                  "$\\text{Degree}$",
                  "the whole-number exponent on that highest-order derivative after clearing radicals or fractional powers on derivatives"
                ],
                [
                  "$C_1, \\dots, C_k$",
                  "independent arbitrary constants in a family of curves—each essential constant adds $1$ to the differential equation's order"
                ]
              ],
              "steps": [
                "Clear any square roots or fractional powers sitting on derivatives first (for example, square both sides if you see $\\sqrt{1 + (y')^2}$).",
                "Locate the **highest derivative** ($y', y'', y'''$) to read the **Order**, then read ONLY the exponent on that highest derivative for the **Degree**.",
                "To form a differential equation from a curve with $k$ constants, differentiate $k$ times to create $k + 1$ equations and eliminate all $k$ constants."
              ],
              "variations": [
                "**Linear versus nonlinear:** A differential equation is **linear** only if $y$ and every derivative appear strictly to the first power, never multiplied by each other (no $y\\,y'$), and never inside nonlinear functions such as $\\sin y$ or $e^y$.",
                "**Ordinary versus partial:** Ordinary derivatives ($dy/dx$, one independent variable) define an **ordinary differential equation (ODE)**; partial derivatives ($\\partial u/\\partial t$, two or more independent variables) define a **partial differential equation (PDE)**.",
                "**Hidden redundant constants:** $y = C_1 e^{x + C_2} = (C_1 e^{C_2})e^x = C e^x$ actually contains only **1** essential constant, so its differential equation is **1st-order**, not 2nd-order."
              ],
              "example": "In $(y'')^2 + 3(y')^5 - y = 0$, the highest derivative is $y''$, so **Order = 2** and **Degree = 2** (ignoring the $5$ on the lower derivative $y'$). For the one-constant family $y = Ce^{3x}$, differentiating once gives $y' = 3Ce^{3x}$; substituting $Ce^{3x} = y$ eliminates $C$ cleanly to yield $y' - 3y = 0$.",
              "trap": "NEVER pick the largest exponent anywhere in the equation as the degree—look strictly at the exponent sitting on the **highest-order derivative**!",
              "problem": "State the order, degree, and ODE/PDE classification of $(y'')^2 + 3(y')^5 - y = 0$, and form the differential equation of the 1-constant family $y = Ce^{3x}$.",
              "answer": "**Order = 2, Degree = 2** (nonlinear ordinary differential equation, NOT degree 5); family differential equation is **$y' - 3y = 0$**.",
              "walkthrough": "Start by classifying $(y'')^2 + 3(y')^5 - y = 0$. All derivatives are ordinary derivatives with respect to a single independent variable (so it is an **ordinary differential equation (ODE)**), and there are no radicals or fractional powers on any derivative.\nScan for the highest-order derivative: $y''$ is a second derivative, whereas $y'$ is only a first derivative, so **Order = 2**. Next read ONLY the exponent on that highest derivative $y''$: it is squared, so **Degree = 2** (ignore the larger power $5$ on $y'$). Because derivatives are raised to powers higher than $1$, the equation is **nonlinear**.\nNow form the differential equation of $y = Ce^{3x}$. Since there is $1$ arbitrary constant $C$, differentiate once with respect to $x$: $y' = 3Ce^{3x}$. Notice that $Ce^{3x}$ is just the original $y$, so substituting $Ce^{3x} = y$ eliminates $C$ directly: $y' = 3y$, or $y' - 3y = 0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "The 6 Classic First-Order ODE Solvers",
          "body": "Almost every first-order ordinary differential equation (ODE) on the board exam belongs to one of six standard families. Test them from simplest to most involved: **Variable Separable** $\\to$ **Homogeneous ($y = vx$)** or **Linear-Combination ($u = ax + by + c$)** $\\to$ **Exact** $\\to$ **First-Order Linear (Integrating Factor)** $\\to$ **Bernoulli**.",
          "formulas": [
            {
              "label": "1. Variable Separable ODE",
              "eq": "\\int P(x)\\,dx + \\int Q(y)\\,dy = C",
              "vars": [
                [
                  "$P(x)$",
                  "expression involving ONLY the variable $x$"
                ],
                [
                  "$Q(y)$",
                  "expression involving ONLY the variable $y$"
                ],
                [
                  "$C$",
                  "arbitrary constant of integration, pinned down whenever an initial point $(x_0, y_0)$ is given"
                ]
              ],
              "steps": [
                "Use multiplication and division to gather every $x$-factor with $dx$ on one side and every $y$-factor with $dy$ on the other side.",
                "Integrate the $x$-side with respect to $x$ and the $y$-side with respect to $y$, adding one combined constant $C$.",
                "If an initial condition $y(x_0) = y_0$ is given, plug in $x_0$ and $y_0$ immediately to solve for $C$."
              ],
              "variations": [
                "**Logarithm constant cleanup:** When both sides integrate to natural logarithms ($\\ln|y| = \\ln|x| + C_1$), writing the constant as $\\ln|K|$ simplifies the solution cleanly to $y = Kx$.",
                "**Lost equilibrium solutions:** Whenever you divide both sides by a factor like $(y - a)$, check whether the constant line $y = a$ also solves the original equation.",
                "**Factored slope form:** Any equation written as $\\frac{dy}{dx} = f(x)g(y)$ separates immediately into $\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C$."
              ],
              "example": "To solve $\\frac{dy}{dx} = 2xy$ with $y(0) = 3$, divide by $y$ and multiply by $dx$ to get $\\frac{dy}{y} = 2x\\,dx$. Integrating both sides gives $\\ln|y| = x^2 + C_1$, so $y = Ce^{x^2}$. Plugging in $y(0) = 3$ sets $C = 3$, giving $y(x) = 3e^{x^2}$ and $y(1) = 3e \\approx 8.155$.",
              "trap": "Separation works ONLY through multiplication and division—you CANNOT separate a sum like $\\frac{dy}{dx} = x + y$ directly (that one requires either a first-order linear integrating factor or $u = x + y$).",
              "problem": "Solve $\\frac{dy}{dx} = 2xy$ with $y(0) = 3$, and evaluate $y(1)$.",
              "answer": "**$y(x) = 3e^{x^2}$**, **$y(1) = 3e \\approx 8.155$**",
              "walkthrough": "Inspect $\\frac{dy}{dx} = 2xy$: the right-hand side is a pure product of a function of $x$ ($2x$) and a function of $y$ ($y$), so this is a **variable separable** ordinary differential equation (ODE).\nSeparate the variables by dividing both sides by $y$ and multiplying by $dx$: $\\frac{1}{y}\\,dy = 2x\\,dx$.\nIntegrate each side independently: $\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx$, which produces $\\ln|y| = x^2 + C_1$. Exponentiate both sides to solve for $y$: $|y| = e^{x^2 + C_1} = e^{C_1} e^{x^2}$, which we write cleanly as $y(x) = C e^{x^2}$ (absorbing $\\pm e^{C_1}$ into the single constant $C$).\nApply the initial condition $y(0) = 3$: substituting $x = 0$ gives $3 = C e^{0} = C(1)$, so $C = 3$ and $y(x) = 3e^{x^2}$. Finally evaluate at $x = 1$: $y(1) = 3e^{1^2} = 3e \\approx 3(2.7183) \\approx 8.155$."
            },
            {
              "label": "2. Homogeneous First-Order ODE (y = vx)",
              "eq": "\\begin{aligned} y &= vx,\\quad dy = v\\,dx + x\\,dv \\\\ M(tx,ty) &= t^n M(x,y) \\end{aligned}",
              "vars": [
                [
                  "$M(x,y), N(x,y)$",
                  "coefficient functions in $M(x,y)\\,dx + N(x,y)\\,dy = 0$ where every term shares the exact same total degree $n$"
                ],
                [
                  "$v = y/x$",
                  "dimensionless ratio substitution that turns every homogeneous first-order ODE into a separable equation"
                ],
                [
                  "$t^n$",
                  "common scaling factor pulled out when replacing $(x, y)$ with $(tx, ty)$"
                ]
              ],
              "steps": [
                "Confirm homogeneity: either every term in $M$ and $N$ has the exact same total degree in $x$ and $y$, or $dy/dx$ can be written strictly in terms of the ratio $y/x$.",
                "Substitute $y = vx$ and $dy = v\\,dx + x\\,dv$ (equivalently, $y' = v + x\\,dv/dx$).",
                "Cancel the common factor of $x^n$, separate $v$ from $x$, integrate both sides, and replace $v$ with $y/x$ at the end."
              ],
              "variations": [
                "**Swapping to $x = vy$:** Whenever the equation contains $\\ln(x/y)$ or $e^{x/y}$, or when $M$ is much simpler than $N$, use $x = vy$ and $dx = v\\,dy + y\\,dv$ instead.",
                "**Two meanings of 'homogeneous':** For 1st-order differential equations, 'homogeneous' means every term has the **same degree**; for higher-order linear differential equations, it means the **right-hand forcing term equals $0$**.",
                "**Shifted intersecting lines:** Equations containing $(a_1 x + b_1 y + c_1)$ where the two lines intersect can be shifted to the intersection point to eliminate constants and become homogeneous."
              ],
              "example": "To solve $\\frac{dy}{dx} = \\frac{x + y}{x} = 1 + \\frac{y}{x}$ with $y(1) = 2$, substitute $y = vx$ and $y' = v + x\\frac{dv}{dx}$: this gives $v + x\\frac{dv}{dx} = 1 + v$. Canceling $v$ leaves $x\\frac{dv}{dx} = 1$, or $dv = \\frac{dx}{x}$, which integrates to $v = \\ln|x| + C$. Substituting $v = y/x$ gives $y = x(\\ln x + C)$; using $y(1) = 2$ sets $C = 2$, so $y(e) = e(1 + 2) = 3e \\approx 8.155$.",
              "trap": "Never forget the Product Rule when differentiating $y = vx$: $dy = v\\,dx + x\\,dv$ (and $y' = v + x\\,v'$), NOT merely $x\\,dv$!",
              "problem": "Solve $\\frac{dy}{dx} = \\frac{x + y}{x}$ with $y(1) = 2$, and evaluate $y(e)$.",
              "answer": "**$y = x(\\ln x + 2)$**, **$y(e) = 3e \\approx 8.155$**",
              "walkthrough": "Notice that splitting the fraction gives $\\frac{dy}{dx} = \\frac{x}{x} + \\frac{y}{x} = 1 + \\frac{y}{x}$, which depends solely on the ratio $\\frac{y}{x}$ (and every term in $x + y$ and $x$ has degree $1$). This confirms a **homogeneous first-order ordinary differential equation (ODE)**.\nIntroduce the substitution $y = vx$. Differentiating with respect to $x$ by the Product Rule gives $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$. Substitute both into the ODE: $v + x\\frac{dv}{dx} = 1 + v$.\nSubtract $v$ from both sides to simplify cleanly to $x\\frac{dv}{dx} = 1$, which separates immediately into $dv = \\frac{1}{x}\\,dx$. Integrating both sides gives $v = \\ln|x| + C$.\nReplace $v$ with $\\frac{y}{x}$ and multiply by $x$: $y(x) = x(\\ln|x| + C)$. Apply the initial condition $y(1) = 2$: $2 = 1(\\ln 1 + C) = C$, so $y(x) = x(\\ln x + 2)$ for $x > 0$. Evaluating at $x = e$ gives $y(e) = e(\\ln e + 2) = e(1 + 2) = 3e \\approx 8.155$."
            },
            {
              "label": "3. Linear-Combination Substitution (u = ax + by + c)",
              "eq": "\\begin{aligned} \\frac{dy}{dx} &= f(ax + by + c) \\\\ u &= ax + by + c \\implies \\frac{du}{dx} = a + b\\,f(u) \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "helper variable representing the repeated linear block $ax + by + c$"
                ],
                [
                  "$a, b, c$",
                  "constant coefficients inside that linear block"
                ],
                [
                  "$f(u)$",
                  "any function of the combined chunk (such as $u^2$, $\\cos u$, or $(u + 1)/(u - 2)$)"
                ]
              ],
              "steps": [
                "Spot a repeated linear expression $ax + by + c$ (or parallel lines whose $x$ and $y$ coefficients are multiples of each other) and define $u = ax + by + c$.",
                "Differentiate with respect to $x$ to get $\\frac{du}{dx} = a + b\\frac{dy}{dx}$, then replace $\\frac{dy}{dx}$ with $f(u)$.",
                "Separate variables into $\\frac{du}{a + b\\,f(u)} = dx$, integrate both sides, and substitute $u = ax + by + c$ back."
              ],
              "variations": [
                "**Parallel-line fractions:** In $\\frac{dy}{dx} = \\frac{2x + y + 1}{4x + 2y - 3}$, notice $4x + 2y = 2(2x + y)$, so letting $u = 2x + y$ makes the equation immediately separable.",
                "**Special case $u = x + y$ ($a = 1, b = 1$):** Here $\\frac{du}{dx} = 1 + \\frac{dy}{dx}$, turning $\\frac{dy}{dx} = (x + y)^2$ into $\\frac{du}{1 + u^2} = dx$ (instant $\\arctan u$).",
                "**Trigonometric arguments:** Equations like $\\frac{dy}{dx} = \\sin(x + y)$ separate cleanly as soon as you set $u = x + y$."
              ],
              "example": "To solve $\\frac{dy}{dx} = (x + y)^2$ with $y(0) = 0$, set $u = x + y$, so $\\frac{du}{dx} = 1 + \\frac{dy}{dx} = 1 + u^2$. Separating gives $\\frac{du}{1 + u^2} = dx$, which integrates to $\\arctan u = x + C$. Since $u(0) = 0 + 0 = 0$, $C = 0$, giving $x + y = \\tan x$, or $y = \\tan x - x$. At $x = \\pi/4$, $y(\\pi/4) = 1 - \\pi/4 \\approx 0.2146$.",
              "trap": "Always include the $+a$ term from differentiating $ax$ inside $\\frac{du}{dx} = a + b\\frac{dy}{dx}$—dropping that $+a$ breaks the substitution completely!",
              "problem": "Solve $\\frac{dy}{dx} = (x + y)^2$ with $y(0) = 0$, and evaluate $y(\\pi/4)$.",
              "answer": "**$y = \\tan x - x$**, **$y(\\pi/4) = 1 - \\pi/4 \\approx 0.2146$**",
              "walkthrough": "Because $(x + y)^2$ is neither separable nor homogeneous as written—yet $x$ and $y$ appear strictly inside the linear sum $(x + y)$—we use the **linear-combination substitution** $u = x + y$.\nDifferentiate $u = x + y$ with respect to $x$: $\\frac{du}{dx} = 1 + \\frac{dy}{dx}$. Since the differential equation states $\\frac{dy}{dx} = (x + y)^2 = u^2$, substitute that directly to get $\\frac{du}{dx} = 1 + u^2$.\nNow the equation is cleanly separable: divide by $(1 + u^2)$ and multiply by $dx$ to write $\\frac{du}{1 + u^2} = dx$. Integrating both sides yields $\\arctan u = x + C$.\nApply the initial condition $y(0) = 0$: at $x = 0$, $u = 0 + 0 = 0$, so $\\arctan(0) = 0 + C$, giving $C = 0$. Taking the tangent of both sides gives $u = \\tan x$, so $x + y = \\tan x$ and $y(x) = \\tan x - x$. At $x = \\frac{\\pi}{4}$, $y\\!\\left(\\frac{\\pi}{4}\\right) = \\tan\\!\\left(\\frac{\\pi}{4}\\right) - \\frac{\\pi}{4} = 1 - 0.7854 \\approx 0.2146$."
            },
            {
              "label": "4. Exact Differential Equation",
              "eq": "\\begin{aligned} M\\,dx + N\\,dy &= 0 \\\\ \\frac{\\partial M}{\\partial y} &= \\frac{\\partial N}{\\partial x} \\\\ F(x,y) &= \\int M\\,dx + g(y) = C \\end{aligned}",
              "vars": [
                [
                  "$M(x,y), N(x,y)$",
                  "coefficients multiplying $dx$ and $dy$ in standard form $M\\,dx + N\\,dy = 0$ (watch every minus sign)"
                ],
                [
                  "$\\partial M/\\partial y = \\partial N/\\partial x$",
                  "cross-partial exactness test verifying that $M\\,dx + N\\,dy$ is the exact total differential $dF$"
                ],
                [
                  "$F(x,y) = C$",
                  "implicit general solution obtained by setting the potential function $F$ equal to a constant"
                ],
                [
                  "$g(y)$",
                  "unknown pure-$y$ function recovered by matching $\\partial F/\\partial y$ with $N(x, y)$"
                ]
              ],
              "steps": [
                "Rewrite the equation as $M\\,dx + N\\,dy = 0$ and test exactness by comparing $\\frac{\\partial M}{\\partial y}$ against $\\frac{\\partial N}{\\partial x}$.",
                "Integrate $M(x, y)$ with respect to $x$ (treating $y$ as a constant) and add an unknown function $g(y)$: $F(x, y) = \\int M\\,dx + g(y)$.",
                "Differentiate $F$ with respect to $y$, set $\\frac{\\partial F}{\\partial y} = N(x, y)$ to isolate $g'(y)$, integrate to find $g(y)$, and write the final answer $F(x, y) = C$."
              ],
              "variations": [
                "**Fast non-double-counting check:** Integrate $M$ with respect to $x$ and integrate $N$ with respect to $y$, then combine all terms—keeping any shared $xy$-term **only once**.",
                "**Non-exact integrating factor $\\mu(x)$:** If $M_y \\ne N_x$ yet $\\frac{M_y - N_x}{N} = h(x)$ depends solely on $x$, multiplying through by $\\mu(x) = e^{\\int h(x)\\,dx}$ turns the equation exact.",
                "**Non-exact integrating factor $\\mu(y)$:** If $\\frac{N_x - M_y}{M} = k(y)$ depends solely on $y$, multiply through by $\\mu(y) = e^{\\int k(y)\\,dy}$."
              ],
              "example": "For $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$, we have $M = 2xy + 3$ and $N = x^2 - 4y$. Since $\\frac{\\partial M}{\\partial y} = 2x$ matches $\\frac{\\partial N}{\\partial x} = 2x$, the equation is exact. Integrating $M$ in $x$ gives $F(x, y) = x^2 y + 3x + g(y)$. Matching $\\frac{\\partial F}{\\partial y} = x^2 + g'(y) = x^2 - 4y$ gives $g'(y) = -4y$, so $g(y) = -2y^2$ and $x^2 y + 3x - 2y^2 = C$. At $(1, 2)$, $C = (1)^2(2) + 3(1) - 2(2)^2 = 2 + 3 - 8 = -3$.",
              "trap": "When an equation has a minus sign such as $M\\,dx - N_0\\,dy = 0$, absorb that minus sign into $N = -N_0$ BEFORE computing $\\frac{\\partial N}{\\partial x}$!",
              "problem": "Test $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$ for exactness, and find the constant $C$ for the curve passing through $(1, 2)$.",
              "answer": "**Exact** ($M_y = 2x = N_x$); general solution **$x^2 y + 3x - 2y^2 = C$**, with **$C = -3$**.",
              "walkthrough": "Identify $M(x, y) = 2xy + 3$ (multiplying $dx$) and $N(x, y) = x^2 - 4y$ (multiplying $dy$). Test exactness by taking cross-partials: $\\frac{\\partial M}{\\partial y} = 2x$ (treating $x$ as constant) and $\\frac{\\partial N}{\\partial x} = 2x$ (treating $y$ as constant). Because both equal $2x$, the equation is **exact**.\nNext recover the potential function $F(x, y)$ by integrating $M$ with respect to $x$ while holding $y$ constant: $F(x, y) = \\int (2xy + 3)\\,dx + g(y) = x^2 y + 3x + g(y)$.\nDifferentiate this $F$ with respect to $y$ and set it equal to $N$: $\\frac{\\partial F}{\\partial y} = x^2 + g'(y) = x^2 - 4y$. Subtracting $x^2$ from both sides leaves $g'(y) = -4y$, which integrates to $g(y) = -2y^2$. Thus the general implicit solution is $x^2 y + 3x - 2y^2 = C$.\nFinally plug in the given point $(x, y) = (1, 2)$ to evaluate $C$: $(1)^2(2) + 3(1) - 2(2)^2 = 2 + 3 - 8 = -3$."
            },
            {
              "label": "5. First-Order Linear ODE & Integrating Factor",
              "eq": "\\begin{aligned} \\frac{dy}{dx} + P(x)\\,y &= Q(x),\\quad \\mu(x) = e^{\\int P(x)\\,dx} \\\\ y\\,\\mu(x) &= \\int Q(x)\\,\\mu(x)\\,dx + C \\end{aligned}",
              "vars": [
                [
                  "$P(x), Q(x)$",
                  "functions of $x$ alone after the leading coefficient in front of $dy/dx$ is normalized to $1$"
                ],
                [
                  "$\\mu(x)$",
                  "integrating factor (IF)—also called **Euler's multiplier**—defined as $e^{\\int P(x)\\,dx}$"
                ],
                [
                  "$C$",
                  "constant of integration, which MUST also be divided by $\\mu(x)$ when isolating $y$"
                ]
              ],
              "steps": [
                "Divide the entire equation by whatever multiplies $dy/dx$ so it sits in standard linear form $y' + P(x)y = Q(x)$.",
                "Compute the integrating factor (IF) $\\mu(x) = e^{\\int P(x)\\,dx}$ (omit the $+C$ inside this exponent, and simplify expressions like $e^{\\ln x} = x$).",
                "Plug into $y\\,\\mu(x) = \\int Q(x)\\,\\mu(x)\\,dx + C$, evaluate the right-hand integral, and divide every term—including $C$—by $\\mu(x)$."
              ],
              "variations": [
                "**Linear in $x$ instead of $y$:** If the equation looks nonlinear in $y$ yet linear in $x$, flip the derivative to $\\frac{dx}{dy} + P(y)x = Q(y)$ and use integrating factor $\\mu(y) = e^{\\int P(y)\\,dy}$.",
                "**Keep the sign inside $P(x)$:** In $y' - 2y = e^x$, $P(x) = -2$ (not $+2$), so $\\mu(x) = e^{-2x}$.",
                "**Why the integrating factor works:** Multiplying standard form by $\\mu(x)$ automatically turns the left-hand side into a single Product Rule derivative $\\frac{d}{dx}[y\\,\\mu(x)]$."
              ],
              "example": "To solve $y' + \\frac{1}{x}y = 3x$ with $y(1) = 4$, note $P(x) = \\frac{1}{x}$ and $Q(x) = 3x$. The integrating factor is $\\mu(x) = e^{\\int (1/x)\\,dx} = e^{\\ln x} = x$ (for $x > 0$). Then $xy = \\int (3x)(x)\\,dx = \\int 3x^2\\,dx = x^3 + C$, so $y = x^2 + C/x$. Using $y(1) = 4$ gives $4 = 1 + C$, so $C = 3$ and $y(2) = 2^2 + 3/2 = 5.5$.",
              "trap": "Always divide out any factor in front of $y'$ BEFORE reading $P(x)$—and NEVER forget to divide the integration constant **$C$** by $\\mu(x)$ when solving for $y$!",
              "problem": "Solve $y' + \\frac{1}{x}y = 3x$ with $y(1) = 4$ using an integrating factor, and compute $y(2)$.",
              "answer": "**$y = x^2 + 3/x$**, **$y(2) = 5.5$**",
              "walkthrough": "The equation $y' + \\frac{1}{x}y = 3x$ is already in standard **first-order linear** form $y' + P(x)y = Q(x)$ (leading coefficient of $y'$ is $1$), with $P(x) = \\frac{1}{x}$ and $Q(x) = 3x$.\nFirst compute the integrating factor (IF): $\\int P(x)\\,dx = \\int \\frac{1}{x}\\,dx = \\ln x$ (using $x > 0$ since the initial condition is at $x = 1$), so $\\mu(x) = e^{\\ln x} = x$.\nMultiply the equation through by $\\mu(x) = x$, which turns the left side into $\\frac{d}{dx}[xy] = 3x^2$. Integrate both sides with respect to $x$: $xy = \\int 3x^2\\,dx = x^3 + C$.\nDivide every term—including $C$—by $x$ to isolate $y$: $y(x) = x^2 + \\frac{C}{x}$. Now apply $y(1) = 4$: $4 = 1^2 + \\frac{C}{1}$ gives $C = 3$, so $y(x) = x^2 + \\frac{3}{x}$. Evaluating at $x = 2$ yields $y(2) = 2^2 + \\frac{3}{2} = 4 + 1.5 = 5.5$."
            },
            {
              "label": "6. Bernoulli Differential Equation",
              "eq": "\\begin{aligned} y' + P(x)\\,y &= Q(x)\\,y^n \\quad (n \\ne 0, 1) \\\\ v &= y^{1-n} \\\\ v' + (1 - n)P(x)\\,v &= (1 - n)Q(x) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "exponent on $y^n$ on the right-hand side (any real number other than $0$ or $1$)"
                ],
                [
                  "$v = y^{1-n}$",
                  "standard substitution that converts the nonlinear Bernoulli equation into a **1st-order linear** ordinary differential equation"
                ],
                [
                  "$P(x), Q(x)$",
                  "coefficient functions of $x$ alone"
                ]
              ],
              "steps": [
                "Arrange the equation into standard Bernoulli form $y' + P(x)y = Q(x)y^n$ and read off $P(x)$, $Q(x)$, and the exponent $n$.",
                "Define $v = y^{1 - n}$ and write down the transformed first-order linear equation $v' + (1 - n)P(x)v = (1 - n)Q(x)$.",
                "Solve that linear equation for $v(x)$ using its integrating factor, and finally convert back to $y$ through $y^{1 - n} = v$."
              ],
              "variations": [
                "**Special case $n = 0$:** Since $y^0 = 1$, the equation is ALREADY **1st-order linear** (no substitution needed).",
                "**Special case $n = 1$:** Combining $y$-terms gives $y' + [P(x) - Q(x)]y = 0$, which is ALREADY **variable separable** (and linear homogeneous).",
                "**Negative or fractional exponents:** The exact same rule applies—for $y' + y = x\\sqrt{y}$ ($n = 1/2$), set $v = y^{1 - 1/2} = y^{1/2}$."
              ],
              "example": "To solve $y' + y = y^2$ with $y(0) = 1/2$, match $P = 1, Q = 1, n = 2$. Setting $v = y^{1 - 2} = y^{-1}$ gives the linear ODE $v' + (-1)v = -1$, or $v' - v = -1$. Its integrating factor $e^{-x}$ gives $v e^{-x} = \\int -e^{-x}\\,dx = e^{-x} + C$, so $v = 1 + Ce^x$. Since $v(0) = 1/(1/2) = 2$, $C = 1$, giving $y(x) = \\frac{1}{1 + e^x}$ and $y(\\ln 2) = \\frac{1}{1 + 2} = \\frac{1}{3}$.",
              "trap": "Multiply BOTH $P(x)$ AND $Q(x)$ by **$(1 - n)$** (keeping its minus sign whenever $n > 1$)—forgetting the $(1 - n)$ multiplier on $Q(x)$ is the most common Bernoulli mistake.",
              "problem": "Solve the Bernoulli ODE $y' + y = y^2$ with $y(0) = 1/2$, and evaluate $y(\\ln 2)$.",
              "answer": "**$y(x) = \\frac{1}{1 + e^x}$**, **$y(\\ln 2) = 1/3$**",
              "walkthrough": "Compare $y' + y = y^2$ with the Bernoulli template $y' + P(x)y = Q(x)y^n$: here $P(x) = 1$, $Q(x) = 1$, and $n = 2$.\nSet $v = y^{1 - n} = y^{1 - 2} = y^{-1}$ (so $v' = -y^{-2} y'$). Multiply both $P(x)$ and $Q(x)$ by $(1 - n) = -1$ to get the linear ordinary differential equation (ODE) in $v$: $v' - v = -1$.\nSolve $v' - v = -1$ using the integrating factor (IF) $\\mu(x) = e^{\\int (-1)\\,dx} = e^{-x}$. Multiplying through gives $\\frac{d}{dx}[v e^{-x}] = -e^{-x}$. Integrating both sides yields $v e^{-x} = e^{-x} + C$; multiplying by $e^x$ isolates $v(x) = 1 + C e^x$.\nConvert the initial condition $y(0) = \\frac{1}{2}$ into $v$: $v(0) = \\frac{1}{y(0)} = 2$. Plugging $x = 0$ into $v(x)$ gives $2 = 1 + C e^0 = 1 + C$, so $C = 1$ and $v(x) = 1 + e^x$. Inverting back to $y = 1/v$ gives $y(x) = \\frac{1}{1 + e^x}$. Finally, at $x = \\ln 2$, $e^{\\ln 2} = 2$, so $y(\\ln 2) = \\frac{1}{1 + 2} = \\frac{1}{3}$."
            }
          ]
        }
      ]
    },
    {
      "id": "de-apps-higher",
      "heading": "2. Physical Applications & Higher-Order Linear ODEs",
      "lead": "Most differential equation word problems on the board exam come from four practical physical models—cooling, radioactive decay, mixing tanks, and electrical circuits—followed by constant-coefficient second-order equations.",
      "blocks": [
        {
          "type": "concept",
          "title": "Four High-Yield 1st-Order Physical Applications",
          "body": "Notice the shared mathematical pattern across all four models: whenever a quantity changes at a rate proportional to how far it sits from equilibrium, the solution is always an exponential curve $e^{kt}$.",
          "formulas": [
            {
              "label": "Newton's Law of Cooling (Ambient Temperature T_m)",
              "eq": "\\begin{aligned} \\frac{dT}{dt} &= k(T - T_m) \\\\ T(t) &= T_m + (T_0 - T_m)\\,e^{kt} \\end{aligned}",
              "vars": [
                [
                  "$T(t)$",
                  "object's temperature at time $t$"
                ],
                [
                  "$T_m$",
                  "constant surrounding (ambient) room or medium temperature"
                ],
                [
                  "$T_0$",
                  "object's initial temperature at $t = 0$"
                ],
                [
                  "$k$",
                  "cooling or warming rate constant (always negative, $k < 0$, because the temperature gap shrinks toward zero)"
                ]
              ],
              "steps": [
                "Subtract the ambient temperature $T_m$ from every reading so you work strictly with the **excess temperature gap** $\\Delta T = T - T_m$.",
                "Use a second known reading $(t_1, T_1)$ to solve for $k = \\frac{1}{t_1}\\ln\\!\\left(\\frac{T_1 - T_m}{T_0 - T_m}\\right)$ (or use the equal-interval ratio shortcut when time steps are multiples).",
                "Substitute $k$ into $T(t) = T_m + (T_0 - T_m)e^{kt}$, or solve for a target time $t$ with a natural logarithm."
              ],
              "variations": [
                "**Equal-interval ratio shortcut:** Over equal time intervals, the **excess temperature** $(T - T_m)$ multiplies by the exact same fraction every step!",
                "**Warming up (a cold drink in a warm room):** The exact same equation applies—$(T_0 - T_m)$ is simply negative while $k$ stays negative.",
                "**Two-stage room change:** If the object is moved into a second room with ambient temperature $T_{m2}$, restart $t = 0$ using $T_{m2}$ while keeping the same rate constant $k$ if surface and medium conditions stay unchanged."
              ],
              "example": "Coffee at $T_0 = 85^\\circ\\text{C}$ in a $T_m = 25^\\circ\\text{C}$ room cools to $55^\\circ\\text{C}$ in $10\\text{ min}$. The excess temperature drops from $85 - 25 = 60^\\circ\\text{C}$ to $55 - 25 = 30^\\circ\\text{C}$ (cut in half) in $10\\text{ min}$. Over the next $10\\text{ min}$, the excess halves again to $15^\\circ\\text{C}$, giving $T(20) = 25 + 15 = 40^\\circ\\text{C}$.",
              "trap": "Never take ratios of raw temperatures like $55/85$! You MUST subtract the ambient temperature $T_m$ first and take ratios strictly of the temperature gap **$(T - T_m)$**.",
              "problem": "Coffee at $85^\\circ\\text{C}$ in a $25^\\circ\\text{C}$ room cools to $55^\\circ\\text{C}$ in $10\\text{ min}$. Find its temperature after $20\\text{ min}$.",
              "answer": "**$40^\\circ\\text{C}$**",
              "walkthrough": "Newton's Law of Cooling governs the **excess temperature** $\\Delta T(t) = T(t) - T_m$ above the $T_m = 25^\\circ\\text{C}$ room: $\\Delta T(t) = \\Delta T_0\\,e^{kt}$.\nFirst subtract $T_m = 25^\\circ\\text{C}$ from both given temperatures: at $t = 0$, $\\Delta T(0) = 85 - 25 = 60^\\circ\\text{C}$; at $t = 10\\text{ min}$, $\\Delta T(10) = 55 - 25 = 30^\\circ\\text{C}$.\nFind the decay factor over $10\\text{ min}$: $e^{10k} = \\frac{30}{60} = \\frac{1}{2}$ (so the temperature gap cuts in half every $10\\text{ min}$).\nAt $t = 20\\text{ min}$, we have two $10\\text{-min}$ intervals, so $e^{20k} = (e^{10k})^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$. Thus $\\Delta T(20) = 60 \\times \\frac{1}{4} = 15^\\circ\\text{C}$. Adding back the ambient room temperature gives $T(20) = 25 + 15 = 40^\\circ\\text{C}$."
            },
            {
              "label": "Exponential Growth, Radioactive Decay & Half-Life",
              "eq": "\\begin{aligned} N(t) &= N_0\\,e^{kt} \\\\ t_{1/2} &= \\frac{\\ln 2}{|k|} \\approx \\frac{0.6931}{|k|} \\end{aligned}",
              "vars": [
                [
                  "$N(t)$",
                  "remaining mass, isotope count, or population at time $t$"
                ],
                [
                  "$N_0$",
                  "initial quantity at $t = 0$"
                ],
                [
                  "$k$",
                  "continuous growth ($k > 0$) or decay ($k < 0$) rate constant"
                ],
                [
                  "$t_{1/2}$",
                  "half-life: time needed for $50\\%$ of the substance to decay (completely independent of starting mass $N_0$)"
                ]
              ],
              "steps": [
                "Identify whether the quantity is growing ($k > 0$) or decaying ($k < 0$).",
                "Use the direct half-life power form $N(t) = N_0 (1/2)^{t/t_{1/2}}$ whenever $t_{1/2}$ is given, or solve for $k = -\\ln 2 / t_{1/2}$.",
                "Plug in the target time $t$ (or solve $t = \\frac{1}{k}\\ln(N/N_0)$ when asked for time)."
              ],
              "variations": [
                "**Direct half-life power shortcut:** Skip computing $k$ cleanly using $N(t) = N_0\\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$.",
                "**'Percent decayed' wording trap:** If $25\\%$ has **decayed**, then $75\\%$ **remains**—always plug the **remaining** fraction ($0.75$) into $N/N_0$!",
                "**Doubling time ($t_2$):** For exponential population growth, $t_2 = \\frac{\\ln 2}{k}$ and $N(t) = N_0 \\cdot 2^{t / t_2}$."
              ],
              "example": "An $80\\text{ mg}$ isotope sample with half-life $t_{1/2} = 100\\text{ yr}$ undergoes $250 / 100 = 2.5$ half-lives in $250\\text{ yr}$. Using the half-life power formula gives $N(250) = 80(0.5)^{2.5} = \\frac{80}{4\\sqrt{2}} \\approx 14.14\\text{ mg}$.",
              "trap": "Read every word carefully: 'how long until **one-quarter decays**?' means $N = \\mathbf{0.75}\\,N_0$ remains, NOT $0.25\\,N_0$!",
              "problem": "An $80\\text{ mg}$ radioactive sample has half-life $t_{1/2} = 100\\text{ yr}$. How much remains after $250\\text{ yr}$?",
              "answer": "**$14.14\\text{ mg}$** ($80 \\times 0.5^{2.5}$)",
              "walkthrough": "Radioactive decay obeys $N(t) = N_0 e^{kt}$, which rewrites directly in terms of half-life as $N(t) = N_0\\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$ so we avoid intermediate rounding in $k$.\nFirst count how many half-lives fit into $t = 250\\text{ yr}$ when $t_{1/2} = 100\\text{ yr}$: $\\frac{t}{t_{1/2}} = \\frac{250}{100} = 2.5$ half-lives.\nSubstitute $N_0 = 80\\text{ mg}$ and $2.5$ half-lives: $N(250) = 80\\left(\\frac{1}{2}\\right)^{2.5}$. Rewrite $\\left(\\frac{1}{2}\\right)^{2.5} = \\left(\\frac{1}{2}\\right)^2 \\cdot \\left(\\frac{1}{2}\\right)^{1/2} = \\frac{1}{4\\sqrt{2}} \\approx 0.17678$.\nMultiplying by $80\\text{ mg}$ gives $N(250) = \\frac{80}{4\\sqrt{2}} = \\frac{20}{\\sqrt{2}} = 10\\sqrt{2} \\approx 14.14\\text{ mg}$."
            },
            {
              "label": "Mixing Tank Balance (Rate In − Rate Out)",
              "eq": "\\begin{aligned} \\frac{dQ}{dt} &= (\\text{Rate In}) - (\\text{Rate Out}) \\\\ \\frac{dQ}{dt} &= r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{Q}{V(t)} \\end{aligned}",
              "vars": [
                [
                  "$Q(t)$",
                  "total mass of dissolved salt or chemical inside the tank at time $t$ (in kg, g, or lb)"
                ],
                [
                  "$r_{\\text{in}}, r_{\\text{out}}$",
                  "liquid inflow and outflow volume rates (in L/min or gal/min)"
                ],
                [
                  "$c_{\\text{in}}$",
                  "incoming brine concentration (in g/L or lb/gal; equals $0$ when pure water enters)"
                ],
                [
                  "$V(t)$",
                  "current liquid volume in the tank: $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$"
                ]
              ],
              "steps": [
                "Write the liquid volume $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ first (it stays constant at $V_0$ whenever inflow equals outflow).",
                "Set up the first-order linear ODE $\\frac{dQ}{dt} + \\frac{r_{\\text{out}}}{V(t)}Q = r_{\\text{in}} c_{\\text{in}}$ with initial salt mass $Q(0) = Q_0$.",
                "Solve via an integrating factor $\\mu(t)$ (if $r_{\\text{in}} = r_{\\text{out}}$, it is also separable) and plug in $Q(0) = Q_0$."
              ],
              "variations": [
                "**Constant-volume shortcut ($r_{\\text{in}} = r_{\\text{out}} = r$):** $Q(t) = V_0 c_{\\text{in}} + (Q_0 - V_0 c_{\\text{in}})e^{-(r/V_0)t}$ (approaching steady salt mass $V_0 c_{\\text{in}}$).",
                "**Pure water inflow ($c_{\\text{in}} = 0$):** Rate In is $0$, so $\\frac{dQ}{dt} = -\\frac{r_{\\text{out}}}{V(t)}Q$ separates cleanly.",
                "**Unequal flow rates ($r_{\\text{in}} \\ne r_{\\text{out}}$):** Because $V(t)$ varies linearly with $t$, the integrating factor becomes a power function $\\mu(t) = [V(t)]^{r_{\\text{out}}/(r_{\\text{in}} - r_{\\text{out}})}$."
              ],
              "example": "A $100\\text{ L}$ tank starts with pure water ($Q_0 = 0$). Brine at $c_{\\text{in}} = 2\\text{ g/L}$ flows in at $5\\text{ L/min}$ and well-mixed solution leaves at $5\\text{ L/min}$. Because volume stays constant at $100\\text{ L}$, $\\frac{dQ}{dt} = (5)(2) - 5\\frac{Q}{100}$, or $\\frac{dQ}{dt} + 0.05Q = 10$. Solving gives $Q(t) = 200(1 - e^{-0.05t})$, so at $t = 20\\text{ min}$, $Q(20) = 200(1 - e^{-1}) \\approx 126.42\\text{ g}$.",
              "trap": "Always check whether **$r_{\\text{in}} = r_{\\text{out}}$** before setting up the denominator! If inflow and outflow differ, leaving $V$ constant instead of $V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ ruins the entire solution.",
              "problem": "A $100\\text{ L}$ tank starts with pure water. Brine ($2\\text{ g/L}$) enters at $5\\text{ L/min}$ and well-mixed solution leaves at $5\\text{ L/min}$. Find the salt mass after $20\\text{ min}$.",
              "answer": "**$126.42\\text{ g}$** ($200(1 - e^{-1})$)",
              "walkthrough": "Let $Q(t)$ be the salt mass in grams inside the tank at time $t$ (in minutes). Because pure water starts in the tank, $Q(0) = 0$. Since inflow ($5\\text{ L/min}$) equals outflow ($5\\text{ L/min}$), the tank volume stays constant at $V(t) = 100\\text{ L}$.\nWrite the salt balance $\\frac{dQ}{dt} = \\text{Rate In} - \\text{Rate Out}$: Rate In is $(5\\text{ L/min})(2\\text{ g/L}) = 10\\text{ g/min}$, and Rate Out is $(5\\text{ L/min})\\left(\\frac{Q}{100}\\text{ g/L}\\right) = 0.05Q\\text{ g/min}$. Rearranging puts it in standard first-order linear form: $\\frac{dQ}{dt} + 0.05Q = 10$.\nCompute the integrating factor $\\mu(t) = e^{\\int 0.05\\,dt} = e^{0.05t}$. Multiplying through gives $\\frac{d}{dt}[Q e^{0.05t}] = 10e^{0.05t}$. Integrating yields $Q e^{0.05t} = \\frac{10}{0.05}e^{0.05t} + C = 200e^{0.05t} + C$, so $Q(t) = 200 + Ce^{-0.05t}$.\nUsing $Q(0) = 0$ gives $0 = 200 + C$, so $C = -200$ and $Q(t) = 200(1 - e^{-0.05t})$. At $t = 20\\text{ min}$, $0.05(20) = 1$, giving $Q(20) = 200(1 - e^{-1}) \\approx 200(1 - 0.3679) \\approx 126.42\\text{ g}$."
            },
            {
              "label": "First-Order RL & RC Electrical Circuit ODEs",
              "eq": "\\begin{aligned} L\\frac{di}{dt} + Ri &= E,\\quad \\tau_{RL} = \\frac{L}{R} \\\\ R\\frac{dq}{dt} + \\frac{q}{C} &= E,\\quad \\tau_{RC} = RC \\end{aligned}",
              "vars": [
                [
                  "$R, L, C$",
                  "resistance ($\\Omega$), inductance (henrys, H), and capacitance (farads, F)"
                ],
                [
                  "$E$",
                  "applied source voltage (volts, V)"
                ],
                [
                  "$i(t), q(t)$",
                  "circuit current (amps, A) and capacitor charge (coulombs, C, where $v_C = q/C$ and $i = dq/dt$)"
                ],
                [
                  "$\\tau$",
                  "time constant (seconds): the time for a direct-current (DC) transient to complete $63.2\\%$ ($1 - e^{-1}$) of its transition"
                ]
              ],
              "steps": [
                "Write Kirchhoff's Voltage Law (KVL) around the single loop and divide by the leading coefficient ($L$ or $R$) to normalize the derivative.",
                "Identify the circuit's time constant: $\\tau = L/R$ for a resistor-inductor (RL) loop, or $\\tau = RC$ for a resistor-capacitor (RC) loop.",
                "For a constant direct-current (DC) source $E$, use the universal transient formula $x(t) = x(\\infty) + [x(0) - x(\\infty)]e^{-t/\\tau}$."
              ],
              "variations": [
                "**Zero-start direct-current (DC) charging:** RL current rises as $i(t) = (E/R)(1 - e^{-t/\\tau})$; RC capacitor voltage rises as $v_C(t) = E(1 - e^{-t/\\tau})$.",
                "**Source-free discharge ($E = 0$):** Both decay purely exponentially as $x(t) = x(0)e^{-t/\\tau}$.",
                "**Alternating-current (AC) source $E(t) = E_m\\sin\\omega t$:** Solve as a first-order linear ODE to obtain the decaying natural transient plus the steady-state sinusoidal current."
              ],
              "example": "A series RL circuit ($R = 10\\,\\Omega$, $L = 2\\text{ H}$, $i(0) = 0$) switches onto a $50\\text{ V}$ direct-current (DC) supply: the time constant is $\\tau = L/R = 2/10 = 0.2\\text{ s}$, the steady-state current is $I_\\infty = E/R = 50/10 = 5\\text{ A}$, and at $t = 0.2\\text{ s} = 1\\tau$, $i(0.2) = 5(1 - e^{-1}) \\approx 3.161\\text{ A}$.",
              "trap": "Inductor current $i_L$ and capacitor voltage $v_C$ CANNOT jump instantaneously at the moment a switch closes—always carry over $i_L(0^+) = i_L(0^-)$ and $v_C(0^+) = v_C(0^-)$ as your initial condition!",
              "problem": "A series RL circuit ($R = 10\\,\\Omega, L = 2\\text{ H}, i(0) = 0$) switches onto $50\\text{ V}$ DC. Find $\\tau$ and $i(0.2\\text{ s})$.",
              "answer": "**$\\tau = 0.2\\text{ s}$**, **$i(0.2\\text{ s}) = 3.161\\text{ A}$**",
              "walkthrough": "Applying Kirchhoff's Voltage Law (KVL) around the series resistor-inductor (RL) loop gives $L\\frac{di}{dt} + Ri = E$, or $2\\frac{di}{dt} + 10i = 50$. Dividing by $2$ puts it in standard first-order linear form: $\\frac{di}{dt} + 5i = 25$.\nFirst compute the time constant $\\tau = \\frac{L}{R} = \\frac{2\\text{ H}}{10\\,\\Omega} = 0.2\\text{ s}$ (notice the coefficient of $i$ in standard form is literally $1/\\tau = 5\\text{ s}^{-1}$). As $t \\to \\infty$, the inductor acts like a short circuit to direct current (DC), so the steady-state current is $I_\\infty = \\frac{E}{R} = \\frac{50\\text{ V}}{10\\,\\Omega} = 5\\text{ A}$.\nWith zero initial current $i(0) = 0$, the charging formula is $i(t) = I_\\infty(1 - e^{-t/\\tau}) = 5(1 - e^{-t/0.2})$. Substituting $t = 0.2\\text{ s}$ makes the exponent $-0.2/0.2 = -1$, so $i(0.2) = 5(1 - e^{-1}) \\approx 5(1 - 0.36788) \\approx 3.161\\text{ A}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Higher-Order Linear ODEs, Operator D & Series RLC Circuits",
          "body": "For constant-coefficient linear ordinary differential equations such as $a y'' + b y' + c y = f(x)$, replacing $d/dx$ with the algebraic **differential operator $D$** lets you factor the equation like a polynomial. The complete solution always adds two pieces: the **complementary function $y_c$** (natural response when $f(x) = 0$) plus a **particular integral $y_p$** (forced response driven by $f(x)$).",
          "formulas": [
            {
              "label": "Higher-Order Homogeneous ODEs (3 Characteristic Root Cases)",
              "eq": "\\begin{aligned} r_1 \\ne r_2 &: \\; y_c = C_1 e^{r_1 x} + C_2 e^{r_2 x} \\\\ r_1 = r_2 = r &: \\; y_c = (C_1 + C_2 x)\\,e^{rx} \\\\ r = \\alpha \\pm j\\beta &: \\; y_c = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x) \\end{aligned}",
              "vars": [
                [
                  "$r$",
                  "roots of the **characteristic (auxiliary) equation** $ar^2 + br + c = 0$"
                ],
                [
                  "$y_c$",
                  "complementary (homogeneous) solution describing the system's natural unforced behavior"
                ],
                [
                  "$\\alpha, \\beta$",
                  "real part (exponential decay or growth rate) and positive imaginary part (oscillation frequency) of complex conjugate roots"
                ],
                [
                  "$C_1, C_2$",
                  "arbitrary constants solved from two initial or boundary conditions"
                ]
              ],
              "steps": [
                "Replace $y'' \\to r^2$, $y' \\to r$, and $y \\to 1$ to form the characteristic quadratic $ar^2 + br + c = 0$.",
                "Solve for the roots $r_1, r_2$ by factoring or using the quadratic formula.",
                "Select the matching template: distinct real roots give separate exponentials; a repeated root multiplies the second copy by $x$; complex roots $\\alpha \\pm j\\beta$ give $e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$."
              ],
              "variations": [
                "**Purely imaginary roots ($\\alpha = 0$, $r = \\pm j\\beta$):** Since $e^{0} = 1$, the solution reduces to pure undamped oscillation $C_1\\cos\\beta x + C_2\\sin\\beta x$.",
                "**Triple repeated root ($r, r, r$):** Multiply extra copies by higher powers of $x$: $(C_1 + C_2 x + C_3 x^2)e^{rx}$.",
                "**Cauchy–Euler equation (variable coefficients $x^2 y'' + axy' + by = 0$):** Try $y = x^m$, which gives the auxiliary quadratic $m(m - 1) + am + b = 0$."
              ],
              "example": "For $y'' - 5y' + 6y = 0$ with $y(0) = 3$ and $y'(0) = 7$, the characteristic equation $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$ yields $r = 2, 3$, so $y(x) = C_1 e^{2x} + C_2 e^{3x}$. Plugging in $x = 0$ gives $C_1 + C_2 = 3$ and $2C_1 + 3C_2 = 7$, which solves to $C_1 = 2, C_2 = 1$, giving $y(1) = 2e^2 + e^3 \\approx 34.86$.",
              "trap": "When two roots repeat ($r_1 = r_2 = r$), NEVER write $C_1 e^{rx} + C_2 e^{rx}$ (that collapses into a single constant $(C_1 + C_2)e^{rx}$)—you MUST multiply the second term by **$x$**!",
              "problem": "Solve $y'' - 5y' + 6y = 0$ with $y(0) = 3, y'(0) = 7$, and compute $y(1)$.",
              "answer": "**$y(x) = 2e^{2x} + e^{3x}$**, **$y(1) \\approx 34.86$**",
              "walkthrough": "Because $y'' - 5y' + 6y = 0$ is a second-order homogeneous ordinary differential equation (ODE) with constant coefficients, convert derivatives to powers of $r$: $r^2 - 5r + 6 = 0$.\nFactor the characteristic quadratic: $(r - 2)(r - 3) = 0$, which gives two distinct real roots $r_1 = 2$ and $r_2 = 3$. Therefore, the general solution is $y(x) = C_1 e^{2x} + C_2 e^{3x}$, and its derivative is $y'(x) = 2C_1 e^{2x} + 3C_2 e^{3x}$.\nApply both initial conditions at $x = 0$ (where $e^0 = 1$): $y(0) = 3$ gives $C_1 + C_2 = 3$, and $y'(0) = 7$ gives $2C_1 + 3C_2 = 7$. Multiply the first equation by $2$ ($2C_1 + 2C_2 = 6$) and subtract from the second equation to get $C_2 = 1$; substituting back gives $C_1 = 3 - 1 = 2$.\nThus $y(x) = 2e^{2x} + e^{3x}$. Evaluating at $x = 1$ gives $y(1) = 2e^2 + e^3 \\approx 2(7.3891) + 20.0855 \\approx 34.86$."
            },
            {
              "label": "Nonhomogeneous ODEs (y_c + y_p), Differential Operator D & Series RLC Circuit",
              "eq": "\\begin{aligned} y(x) &= y_c(x) + y_p(x),\\quad D = \\frac{d}{dx} \\\\ L\\frac{d^2 q}{dt^2} + R\\frac{dq}{dt} + \\frac{q}{C} &= E(t) \\end{aligned}",
              "diagram": {
                "id": "de-damping-curves",
                "caption": "Second-order transient response curves comparing overdamped (distinct real roots), critically damped (repeated real root), and underdamped (oscillating complex conjugate roots) behavior."
              },
              "vars": [
                [
                  "$y_c(x), y_p(x)$",
                  "complementary (natural unforced) solution plus particular (forced) solution"
                ],
                [
                  "$D = d/dx$",
                  "differential operator shorthand turning $a y'' + b y' + c y = f(x)$ into $(aD^2 + bD + c)y = f(x)$"
                ],
                [
                  "$L, R, C, E(t)$",
                  "series resistor-inductor-capacitor (RLC) circuit parameters governing charge $q(t)$ (differentiate once for current $i(t)$)"
                ]
              ],
              "steps": [
                "First set the right-hand forcing term to $0$ and solve the characteristic equation to get $y_c(x)$.",
                "Pick a trial particular solution $y_p(x)$ matching the family of $f(x)$ (constant $\\to A$, polynomial $\\to$ general polynomial, $e^{kx} \\to Ae^{kx}$, $\\sin/\\cos kx \\to A\\cos kx + B\\sin kx$).",
                "Check whether any piece of your trial $y_p$ already appears inside $y_c$; if it does, multiply the trial by $x$ (or $x^2$) until independent, substitute into the ODE to solve for the coefficients, and add $y = y_c + y_p$."
              ],
              "variations": [
                "**Series RLC damping regimes:** Roots of $Lr^2 + Rr + 1/C = 0$ classify the transient as **Overdamped** ($R > 2\\sqrt{L/C}$, two distinct negative real roots), **Critically damped** ($R = 2\\sqrt{L/C}$, one repeated negative real root), or **Underdamped** ($R < 2\\sqrt{L/C}$, complex conjugate roots that oscillate while decaying).",
                "**Inverse operator shortcut:** For exponential forcing, $y_p = \\frac{1}{P(D)}e^{kx} = \\frac{e^{kx}}{P(k)}$ whenever $P(k) \\ne 0$.",
                "**Variation of parameters:** Works for ANY continuous forcing function $f(x)$ (including $\\sec x$, $\\tan x$, or $\\ln x$) where undetermined coefficients fails."
              ],
              "example": "For $(D^2 + 4)y = 12$, the homogeneous equation $r^2 + 4 = 0$ gives $r = \\pm 2j$, so $y_c = C_1\\cos 2x + C_2\\sin 2x$. Trying a constant $y_p = A$ gives $0 + 4A = 12$, so $A = 3$ and $y = C_1\\cos 2x + C_2\\sin 2x + 3$. For a series RLC circuit with $L = 1\\text{ H}, R = 6\\,\\Omega, C = 0.2\\text{ F}$, the characteristic equation $r^2 + 6r + 5 = (r + 1)(r + 5) = 0$ has two distinct real roots ($-1, -5$), confirming an **overdamped** response.",
              "trap": "Always solve for **$y_c$ BEFORE guessing $y_p$**! Otherwise you will miss resonance duplicates (when the forcing term matches a natural mode in $y_c$) and plug into the ODE only to get an impossible equation like $0 = 5$.",
              "problem": "Solve $(D^2 + 4)y = 12$, and classify the damping of a series RLC circuit with $L = 1\\text{ H}, R = 6\\,\\Omega, C = 0.2\\text{ F}$.",
              "answer": "**$y = C_1\\cos 2x + C_2\\sin 2x + 3$**; RLC is **overdamped** ($r = -1, -5$).",
              "walkthrough": "First solve $(D^2 + 4)y = 12$, which stands for $y'' + 4y = 12$. Start with the homogeneous part $y'' + 4y = 0$: its characteristic equation is $r^2 + 4 = 0$, giving purely imaginary roots $r = \\pm 2j$ ($\\alpha = 0, \\beta = 2$). Thus the complementary solution is $y_c(x) = C_1\\cos 2x + C_2\\sin 2x$.\nNext find a particular solution $y_p$ for the constant forcing term $12$. Try a constant $y_p = A$ (which does not duplicate $\\cos 2x$ or $\\sin 2x$). Since $y_p'' = 0$, substituting into $y'' + 4y = 12$ gives $0 + 4A = 12$, so $A = 3$. Combining $y_c + y_p$ yields $y(x) = C_1\\cos 2x + C_2\\sin 2x + 3$.\nFor the series resistor-inductor-capacitor (RLC) circuit with $L = 1\\text{ H}$, $R = 6\\,\\Omega$, and $C = 0.2\\text{ F}$, compute $1/C = 1/0.2 = 5$. The characteristic equation $Lr^2 + Rr + \\frac{1}{C} = 0$ becomes $r^2 + 6r + 5 = 0$, which factors into $(r + 1)(r + 5) = 0$. Because the discriminant $6^2 - 4(1)(5) = 16 > 0$ gives two distinct negative real roots ($r = -1$ and $r = -5$), the circuit is **overdamped** (it decays smoothly with no oscillation)."
            },
            {
              "label": "Wronskian Linear Independence Test & Abel's Identity",
              "eq": "\\begin{aligned} W(y_1, y_2) &= \\begin{vmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{vmatrix} = y_1 y_2' - y_1' y_2 \\\\ W(x) &= C\\exp\\!\\left(-\\int p(x)\\,dx\\right) \\end{aligned}",
              "vars": [
                [
                  "$y_1, y_2$",
                  "two candidate solutions of a second-order homogeneous linear Ordinary Differential Equation (ODE) $y'' + p(x)y' + q(x)y = 0$"
                ],
                [
                  "$W(y_1, y_2)$",
                  "Wronskian determinant testing whether $y_1$ and $y_2$ are genuinely independent (nonzero) or redundant copies ($0$)"
                ],
                [
                  "$p(x)$",
                  "coefficient multiplying $y'$ once the leading $y''$ coefficient has been normalized to **$1$**"
                ]
              ],
              "steps": [
                "Arrange the two functions across row 1 ($y_1, y_2$) and their first derivatives across row 2 ($y_1', y_2'$), then evaluate the $2 \\times 2$ determinant $y_1 y_2' - y_1' y_2$.",
                "If **$W(x) \\ne 0$** on an interval where the ODE coefficients are continuous, $y_1$ and $y_2$ are **linearly independent** and form a complete fundamental set for $y_c = C_1 y_1 + C_2 y_2$.",
                "For two solutions of $y'' + p(x)y' + q(x)y = 0$, **Abel's identity** says $W$ is either **always zero** or **never zero** on the interval—so checking $W$ at one convenient point (such as $x = 0$) is enough once you know both are solutions!"
              ],
              "variations": [
                "**General $n$-function Wronskian:** For $n$ candidate solutions, build an $n \\times n$ determinant stacking derivatives from order $0$ down to order $n - 1$.",
                "**Role inside Variation of Parameters:** The Wronskian appears right in the denominator of the particular-solution formula $y_p = -y_1\\int \\frac{y_2 f}{W}\\,dx + y_2\\int \\frac{y_1 f}{W}\\,dx$.",
                "**Everyday intuition (analogy, not a proof):** Think of $y_1$ and $y_2$ like two compass directions—if one is just a stretched copy of the other ($5e^{2x}$ vs. $e^{2x}$), they span only a line instead of the full 2D solution plane, and $W = 0$ flags that collapse."
              ],
              "example": "For $y_1 = e^{2x}$ and $y_2 = xe^{2x}$, $W = e^{2x}(e^{2x} + 2xe^{2x}) - (2e^{2x})(xe^{2x}) = e^{4x} \\ne 0$, confirming linear independence (matching Abel's formula for $y'' - 4y' + 4y = 0$ with $p(x) = -4$). Meanwhile $W(e^{2x}, 5e^{2x}) = 10e^{4x} - 10e^{4x} = 0$, flagging linear dependence.",
              "trap": "Always divide through to make the coefficient of **$y''$ equal to $1$** before plugging $p(x)$ into Abel's formula $W = Ce^{-\\int p(x)\\,dx}$! And remember: for arbitrary non-ODE functions, $W \\equiv 0$ does not always imply dependence unless they solve a smooth linear ODE on the interval.",
              "problem": "Compute the Wronskian of (a) $y_1 = e^{2x}$ and $y_2 = xe^{2x}$ (verify against Abel's identity for $y'' - 4y' + 4y = 0$), and (b) $y_1 = e^{2x}$ and $y_3 = 5e^{2x}$.",
              "answer": "(a) **$W = e^{4x} \\ne 0$** (linearly independent); (b) **$W = 0$** (linearly dependent).",
              "walkthrough": "Part (a): Differentiate both functions: $y_1' = 2e^{2x}$, and by the product rule $y_2' = (1)e^{2x} + x(2e^{2x}) = e^{2x}(1 + 2x)$. Plug into $W(y_1, y_2) = y_1 y_2' - y_1' y_2$:\n$W = e^{2x}\\cdot e^{2x}(1 + 2x) - (2e^{2x})(xe^{2x}) = e^{4x}(1 + 2x - 2x) = e^{4x}$.\nSince $e^{4x} > 0$ for every real $x$, $y_1$ and $y_2$ are **linearly independent** everywhere. Cross-check with Abel's identity on $y'' - 4y' + 4y = 0$: here $p(x) = -4$, so $W(x) = Ce^{-\\int(-4)\\,dx} = Ce^{4x}$ (with $C = 1$ here)—exact match!\nPart (b): For $y_1 = e^{2x}$ ($y_1' = 2e^{2x}$) and $y_3 = 5e^{2x}$ ($y_3' = 10e^{2x}$), $W = e^{2x}(10e^{2x}) - (2e^{2x})(5e^{2x}) = 10e^{4x} - 10e^{4x} = 0$. Because $y_3 = 5y_1$ is just a constant multiple of $y_1$, the pair is **linearly dependent**."
            },
            {
              "label": "Cauchy–Euler (Equidimensional) ODE",
              "eq": "\\begin{aligned} x^2 y'' + ax y' + by &= 0 \\quad (x > 0) \\\\ y = x^m &\\implies m(m - 1) + am + b = 0 \\end{aligned}",
              "vars": [
                [
                  "$x^2 y'',\\; xy',\\; y$",
                  "signature matching powers: the exponent of $x$ equals the derivative order on **every** term"
                ],
                [
                  "$a, b$",
                  "constant numerical coefficients after normalizing the coefficient of $x^2 y''$ to $1$"
                ],
                [
                  "$m$",
                  "roots of the indicial quadratic $m^2 + (a - 1)m + b = 0$"
                ]
              ],
              "steps": [
                "Spot the Cauchy–Euler pattern: $x^2$ multiplies $y''$, $x^1$ multiplies $y'$, and $x^0 = 1$ multiplies $y$. Divide through if $x^2 y''$ has a constant multiplier other than $1$.",
                "Substitute the trial $y = x^m$ (so $xy' = m x^m$ and $x^2 y'' = m(m - 1)x^m$) to get the **indicial quadratic** $m(m - 1) + am + b = 0$ (simplified: $m^2 + (a - 1)m + b = 0$).",
                "Write the general solution on $x > 0$ from the roots: **distinct real** $m_1, m_2 \\implies C_1 x^{m_1} + C_2 x^{m_2}$; **repeated real** $m \\implies (C_1 + C_2\\ln x)x^m$; **complex** $\\alpha \\pm j\\beta \\implies x^\\alpha[C_1\\cos(\\beta\\ln x) + C_2\\sin(\\beta\\ln x)]$."
              ],
              "variations": [
                "**Why $\\ln x$ replaces $x$:** Substituting $x = e^t$ (so $t = \\ln x$) converts every Cauchy–Euler ODE into an ordinary constant-coefficient ODE in $t$! That is why $e^{mt} \\to x^m$, $t e^{mt} \\to x^m\\ln x$, and $e^{\\alpha t}\\cos(\\beta t) \\to x^\\alpha\\cos(\\beta\\ln x)$.",
                "**Handling $x < 0$:** Replace $x$ with $|x|$ inside powers and logarithms (for example, $\\ln|x|$) on negative intervals, since $x = 0$ is a singular point.",
                "**Watch the $-1$ shift:** Unlike constant-coefficient ODEs where $y''$ gives $r^2$, $x^2 y''$ differentiates twice and drops the power by 1 each time—producing **$m(m - 1)$**, NOT $m^2$!"
              ],
              "example": "For $x^2 y'' - 2xy' + 2y = 0$, $m(m - 1) - 2m + 2 = m^2 - 3m + 2 = (m - 1)(m - 2) = 0$ gives $y = C_1 x + C_2 x^2$. For $x^2 y'' + 3xy' + y = 0$, $m(m - 1) + 3m + 1 = m^2 + 2m + 1 = (m + 1)^2 = 0$ gives repeated root $m = -1$, so $y = (C_1 + C_2\\ln x)x^{-1}$.",
              "trap": "The #1 exam blunder is writing $m^2 + am + b = 0$ instead of **$m(m - 1) + am + b = 0$**! Always remember the **$-m$** term from differentiating $m x^{m-1}$ a second time, and multiply repeated roots by **$\\ln x$** (NOT by $x$!).",
              "problem": "Solve both Cauchy–Euler equations for $x > 0$: (a) $x^2 y'' - 2xy' + 2y = 0$, and (b) $x^2 y'' + 3xy' + y = 0$.",
              "answer": "(a) **$y = C_1 x + C_2 x^2$**; (b) **$y = (C_1 + C_2\\ln x)x^{-1}$**.",
              "walkthrough": "Part (a): Here $a = -2$ and $b = 2$. Substituting $y = x^m$ into $x^2 y'' + axy' + by = 0$ produces the indicial equation $m(m - 1) + am + b = 0$: $m^2 - m - 2m + 2 = 0 \\implies m^2 - 3m + 2 = 0$. Factor into $(m - 1)(m - 2) = 0$, giving two distinct real roots $m_1 = 1$ and $m_2 = 2$. Thus **$y = C_1 x + C_2 x^2$**.\nPart (b): Here $a = 3$ and $b = 1$. The indicial equation is $m(m - 1) + 3m + 1 = 0 \\implies m^2 - m + 3m + 1 = 0 \\implies m^2 + 2m + 1 = 0$. This factors as $(m + 1)^2 = 0$, a **repeated real root** $m = -1$. In a Cauchy–Euler ODE, the independent second solution multiplies by **$\\ln x$** (not by $x$), giving **$y = (C_1 + C_2\\ln x)x^{-1}$**. (Quick check on $y = x^{-1}\\ln x$: $y' = x^{-2}(1 - \\ln x)$ and $y'' = x^{-3}(-3 + 2\\ln x)$, so $x^2 y'' + 3xy' + y = x^{-1}[(-3 + 2\\ln x) + 3(1 - \\ln x) + \\ln x] = 0$!)"
            }
          ],
          "bullets": [
            "**Initial Value Problem (IVP) vs. Boundary Value Problem (BVP):** An **Initial Value Problem (IVP)** specifies all conditions at ONE single starting point (such as $y(0) = 1$ and $y'(0) = 0$) and has a guaranteed unique solution for smooth linear ODEs. A **Boundary Value Problem (BVP)** pins conditions at TWO different locations (such as $y(0) = 0$ and $y(L) = 0$ at the ends of a vibrating string) and can have **zero, one, or infinitely many** solutions.",
            "**Orthogonal Trajectories:** To find curves intersecting a given family at $90^\\circ$ (such as electric field lines crossing equipotentials), derive the family's differential equation $\\frac{dy}{dx} = f(x, y)$, replace it with the perpendicular negative reciprocal $\\frac{dy}{dx} = -\\frac{1}{f(x, y)}$, and solve."
          ]
        },
        {
          "type": "table",
          "caption": "ODE & PDE Method Selector: Matching Equations & Spotting Failure Cases",
          "headers": [
            "Equation Structure",
            "Best Method",
            "When It Fails / Switch To..."
          ],
          "rows": [
            [
              "$dy/dx = f(x)g(y)$",
              "**Variable Separable**",
              "Fails on unfactored sums like $y' = x + y$; check for lost constant roots whenever dividing by $g(y)$."
            ],
            [
              "$y' + P(x)y = Q(x)$ (1st-order linear)",
              "**Integrating Factor** $\\mu = e^{\\int P\\,dx}$",
              "Must normalize the leading coefficient of $y'$ to $1$ first; if $Q(x)y^n$ appears ($n \\ne 0, 1$), switch to **Bernoulli** ($v = y^{1 - n}$)."
            ],
            [
              "$M\\,dx + N\\,dy = 0$ with $M_y = N_x$",
              "**Exact ODE** ($F(x, y) = C$)",
              "If $M_y \\ne N_x$, test for an integrating factor $\\mu(x)$ or $\\mu(y)$, or check homogeneity ($y = vx$)."
            ],
            [
              "$ay'' + by' + cy = f(x)$ with polynomial, $e^{kx}$, or $\\sin/\\cos$ forcing",
              "**Undetermined Coefficients** ($y_c + y_p$)",
              "Fails on variable coefficients OR forcing like $\\sec x, \\tan x, \\ln x, 1/x$—switch to **Variation of Parameters**."
            ],
            [
              "Linear constant-coefficient IVP with step or impulse switching ($u(t - a), \\delta(t)$)",
              "**Laplace Transform**",
              "Ideal for circuit-switching initial value problems; cannot be applied to nonlinear differential equations."
            ],
            [
              "Equation with $\\partial u/\\partial t$ and $\\partial^2 u/\\partial x^2$ (2+ independent variables)",
              "**Partial Differential Equation (PDE)** ($B^2 - 4AC$ + Separation of Variables)",
              "Never treat partial derivatives as ordinary derivatives—classify as Elliptic ($< 0$), Parabolic ($= 0$), or Hyperbolic ($> 0$)."
            ]
          ],
          "problem": "Select the right method for each equation: (1) $y'' + y = \\sec x$; (2) $y' + 3y = 5y^3$; (3) $\\frac{\\partial u}{\\partial t} = 4\\frac{\\partial^2 u}{\\partial x^2}$. Why does Undetermined Coefficients fail on (1)?",
          "answer": "(1) **Variation of Parameters** (Undetermined Coefficients fails because $\\sec x$ has infinitely many linearly independent derivatives); (2) **Bernoulli** ($v = y^{-2}$); (3) **Parabolic PDE** (1D Heat equation).",
          "walkthrough": "Match each equation by examining its derivative type, linearity, and forcing function.\nIn (1), $y'' + y = \\sec x$ is a constant-coefficient linear ordinary differential equation (ODE), yet the forcing term $\\sec x$ is NOT a polynomial, exponential, sine, or cosine. Undetermined Coefficients works ONLY when repeated differentiation of the forcing term stays inside a finite family of functions; differentiating $\\sec x$ keeps producing new powers of $\\sec x$ and $\\tan x$ forever, so we must switch to **Variation of Parameters**.\nIn (2), $y' + 3y = 5y^3$ matches the **Bernoulli** form $y' + P(x)y = Q(x)y^n$ with $n = 3$, so substituting $v = y^{1 - 3} = y^{-2}$ converts it to a linear ODE.\nIn (3), $\\frac{\\partial u}{\\partial t} = 4\\frac{\\partial^2 u}{\\partial x^2}$ contains partial derivatives in two independent variables ($x$ and $t$), making it a **partial differential equation (PDE)**—specifically the 1D Heat equation, where $A = 4, B = 0, C = 0$ gives $B^2 - 4AC = 0$ (**Parabolic**)."
        }
      ]
    },
    {
      "id": "adv-complex",
      "heading": "3. Complex Numbers, De Moivre & Analytic Functions",
      "lead": "In electrical engineering, complex numbers ($j = \\sqrt{-1}$) represent alternating-current (AC) sine waves and impedances as arrows on a 2D plane—turning phasor arithmetic, roots, and 2D field analysis into clean geometry.",
      "blocks": [
        {
          "type": "concept",
          "title": "Complex Forms, Multiplicative Inverse, De Moivre & Complex Trig",
          "body": "Follow one simple speed rule: use **Rectangular form ($a + jb$)** whenever you **add or subtract**, and switch to **Polar ($r\\angle\\theta$) or Euler ($re^{j\\theta}$) form** whenever you **multiply, divide, raise to powers, or extract roots**.",
          "formulas": [
            {
              "label": "Rectangular, Polar & Euler Forms + Multiplicative Inverse",
              "eq": "\\begin{aligned} z &= a + jb = r e^{j\\theta} \\\\ r &= |z| = \\sqrt{a^2 + b^2},\\; \\theta = \\arg(z) \\\\ z^{-1} &= \\frac{a - jb}{a^2 + b^2} \\end{aligned}",
              "diagram": {
                "id": "de-argand-complex",
                "caption": "The Argand complex plane maps z = a + jb to a vector of length r = sqrt(a^2 + b^2) at angle theta, with its conjugate z* = a - jb mirrored across the real axis."
              },
              "vars": [
                [
                  "$a, b$",
                  "real part $\\text{Re}(z)$ and imaginary part $\\text{Im}(z)$ (with $j^2 = -1$)"
                ],
                [
                  "$r = |z|$",
                  "modulus (straight-line length of the arrow from the origin to $(a, b)$)"
                ],
                [
                  "$\\theta = \\arg(z)$",
                  "argument angle measured counterclockwise from the positive real axis (use radians inside $e^{j\\theta}$)"
                ],
                [
                  "$z^{-1} = 1/z$",
                  "multiplicative inverse, found by multiplying top and bottom by the complex conjugate $\\bar{z} = a - jb$"
                ]
              ],
              "steps": [
                "To convert from rectangular to polar, compute $r = \\sqrt{a^2 + b^2}$ and check which **quadrant** $(a, b)$ sits in BEFORE computing $\\theta = \\tan^{-1}(b/a)$.",
                "To convert from polar to rectangular, compute $a = r\\cos\\theta$ and $b = r\\sin\\theta$.",
                "To divide $w / z$ in rectangular form (or compute $z^{-1} = 1/z$), multiply numerator and denominator by the conjugate $\\bar{z} = a - jb$ so the denominator becomes the real number $a^2 + b^2$."
              ],
              "variations": [
                "**Powers of $j$ (4-step cycle):** $j^1 = j$, $j^2 = -1$, $j^3 = -j$, $j^4 = 1$—divide any huge exponent by $4$ and keep ONLY the remainder.",
                "**Complex natural logarithm:** $\\ln z = \\ln r + j(\\theta + 2\\pi k)$, where the principal value takes $k = 0$ with $-\\pi < \\theta \\le \\pi$ in **radians**.",
                "**Complex exponents ($z^w = e^{w\\ln z}$):** Rewrite $z$ in Euler form and take the principal complex logarithm ($-\\pi < \\theta \\le \\pi$ in radians). For $j^j$, writing $j = e^{j\\pi/2}$ gives the classic principal value $j^j = \\left(e^{j\\pi/2}\\right)^j = e^{j^2 \\pi/2} = e^{-\\pi/2} \\approx 0.2079$—because $j^2 = -1$, $j^j$ is a purely real positive number!",
                "**Polar multiplication and division:** Multiply moduli and add angles; divide moduli and subtract angles."
              ],
              "example": "For $z = 3 + 4j$ (in Quadrant I), the modulus is $r = \\sqrt{3^2 + 4^2} = 5$ and the angle is $\\theta = \\tan^{-1}(4/3) \\approx 53.13^\\circ$ ($0.9273\\text{ rad}$), so $z = 5\\angle 53.13^\\circ = 5e^{j0.9273}$. Its multiplicative inverse is $z^{-1} = \\frac{3 - 4j}{3^2 + 4^2} = \\frac{3 - 4j}{25} = 0.12 - 0.16j$.",
              "trap": "Always check the **quadrant** of $(a, b)$! Your calculator's $\\tan^{-1}(b/a)$ returns angles ONLY in Quadrant I or Quadrant IV, so whenever the real part $a < 0$, you must add $180^\\circ$ (or $\\pi\\text{ rad}$).",
              "problem": "Convert $z = 3 + 4j$ to polar form and find its multiplicative inverse $z^{-1}$.",
              "answer": "**$5\\angle 53.13^\\circ$** ($5e^{j0.9273}$); **$z^{-1} = 0.12 - 0.16j$**",
              "walkthrough": "Identify the real and imaginary components of $z = 3 + 4j$: $a = 3 > 0$ and $b = 4 > 0$, placing $z$ in Quadrant I.\nFirst compute the modulus (length): $r = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$. Next compute the argument angle: because $(3, 4)$ is in Quadrant I, $\\theta = \\tan^{-1}\\!\\left(\\frac{4}{3}\\right) \\approx 53.13^\\circ$ (or $0.9273\\text{ rad}$). Thus polar form is $5\\angle 53.13^\\circ$ (Euler form $5e^{j0.9273}$).\nTo find the multiplicative inverse $z^{-1} = \\frac{1}{3 + 4j}$, multiply both numerator and denominator by the complex conjugate $(3 - 4j)$: the denominator becomes $(3 + 4j)(3 - 4j) = 3^2 - (4j)^2 = 9 - 16(-1) = 9 + 16 = 25$. Splitting the fraction gives $z^{-1} = \\frac{3}{25} - \\frac{4}{25}j = 0.12 - 0.16j$."
            },
            {
              "label": "Triangle Inequality & De Moivre's Theorem (Powers & Roots)",
              "eq": "\\begin{aligned} |z_1 + z_2| &\\le |z_1| + |z_2| \\\\ z^n &= r^n e^{jn\\theta} \\\\ z^{1/n} &= r^{1/n}\\,\\text{cis}\\!\\left(\\frac{\\theta + 2\\pi k}{n}\\right) \\end{aligned}",
              "vars": [
                [
                  "$|z_1 + z_2|$",
                  "magnitude of the vector sum—never longer than adding the two individual lengths end-to-end"
                ],
                [
                  "$z^n$",
                  "$n$-th power of $z$: raise modulus $r$ to the $n$-th power and multiply angle $\\theta$ by $n$"
                ],
                [
                  "$z^{1/n}$",
                  "the **$n$ distinct $n$-th roots** spaced equally around a circle of radius $r^{1/n}$"
                ],
                [
                  "$k$",
                  "integer index $k = 0, 1, 2, \\dots, n - 1$ ($k = 0$ yields the **principal root**)"
                ]
              ],
              "steps": [
                "Convert $z$ into polar form $r\\angle\\theta$ (where $\\text{cis}\\,\\theta$ is shorthand for $\\cos\\theta + j\\sin\\theta$).",
                "For powers $z^n$, raise $r$ to the $n$-th power, multiply the angle by $n$, and reduce $n\\theta$ modulo $360^\\circ$ (or $2\\pi$).",
                "For $n$-th roots, compute the positive real root $r^{1/n}$, find the principal angle $\\theta/n$, and add equal steps of $360^\\circ/n$ for $k = 0, 1, \\dots, n - 1$."
              ],
              "variations": [
                "**Reverse triangle inequality:** $||z_1| - |z_2|| \\le |z_1 - z_2|$ and $|z_1 + z_2| \\ge ||z_1| - |z_2||$.",
                "**Equality condition:** $|z_1 + z_2| = |z_1| + |z_2|$ occurs ONLY when $z_1$ and $z_2$ point in the exact same direction ($\\theta_1 = \\theta_2$).",
                "**Sum of all $n$-th roots:** Because the $n$ roots sit symmetrically around the origin like equally spaced spokes on a wheel (for $n \\ge 2$), their vector sum is ALWAYS **$0$**."
              ],
              "example": "To compute $(1 + j)^6$, convert $1 + j = \\sqrt{2}\\angle 45^\\circ$, then raise to the 6th power: $(\\sqrt{2})^6 \\angle (6 \\times 45^\\circ) = 8\\angle 270^\\circ = 8(\\cos 270^\\circ + j\\sin 270^\\circ) = -8j$. For $z_1 = 3$ and $z_2 = 4j$, the triangle inequality gives $|3 + 4j| = 5 \\le 3 + 4 = 7$.",
              "trap": "Every nonzero complex number has **$n$ distinct $n$-th roots** (two square roots, three cube roots, five fifth roots)—do not stop at $k = 0$ if a problem asks for all roots!",
              "problem": "Compute $(1 + j)^6$ cleanly via De Moivre's Theorem, and state the sum of all $5$ fifth roots of $32$.",
              "answer": "**$-8j$**; sum of all five fifth roots is **$0$**.",
              "walkthrough": "Multiplying $(1 + j)$ by itself six times in rectangular form is slow and error-prone, so convert $z = 1 + j$ to polar form first. Both components are $+1$ (Quadrant I), giving modulus $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ and angle $\\theta = \\tan^{-1}(1/1) = 45^\\circ$.\nApply De Moivre's Theorem $z^n = r^n \\angle (n\\theta)$ with $n = 6$: the new modulus is $(\\sqrt{2})^6 = (2^{1/2})^6 = 2^3 = 8$, and the new angle is $6 \\times 45^\\circ = 270^\\circ$.\nConvert $8\\angle 270^\\circ$ back to rectangular form using $\\cos 270^\\circ = 0$ and $\\sin 270^\\circ = -1$: $8(0 + j(-1)) = -8j$.\nFor the second part, the five fifth roots of $32$ all have length $32^{1/5} = 2$ and sit spaced by $360^\\circ / 5 = 72^\\circ$ around the origin (at $0^\\circ, 72^\\circ, 144^\\circ, 216^\\circ, 288^\\circ$). By symmetry—and because the $z^4$ coefficient of $z^5 - 32 = 0$ is $0$—their sum is identically **$0$**."
            },
            {
              "label": "Complex Trigonometric & Hyperbolic Identities (cos 2z, etc.)",
              "eq": "\\begin{aligned} \\cos z &= \\frac{e^{jz} + e^{-jz}}{2},\\quad \\sin z = \\frac{e^{jz} - e^{-jz}}{2j} \\\\ \\cos 2z &= 2\\cos^2 z - 1 \\\\ \\cos(jy) &= \\cosh y,\\quad \\sin(jy) = j\\sinh y \\end{aligned}",
              "vars": [
                [
                  "$z = x + jy$",
                  "general complex input with real part $x$ and imaginary part $y$"
                ],
                [
                  "$\\cos z, \\sin z$",
                  "complex trigonometric functions—they obey EVERY real trigonometric identity, yet they are **unbounded** in the complex plane"
                ],
                [
                  "$\\cosh y, \\sinh y$",
                  "hyperbolic cosine $(e^y + e^{-y})/2$ and hyperbolic sine $(e^y - e^{-y})/2$"
                ]
              ],
              "steps": [
                "Whenever a question gives $\\cos z = c$ (even if $|c| > 1$) and asks for $\\cos 2z$ or $\\sin^2 z$, apply standard trigonometric identities directly.",
                "To split $\\cos(x + jy)$ or $\\sin(x + jy)$ into real and imaginary parts, expand with angle-sum identities and replace $\\cos(jy) = \\cosh y$ and $\\sin(jy) = j\\sinh y$.",
                "To evaluate $|e^{jz}|$ for $z = x + jy$, expand $jz = -y + jx$, giving $e^{jz} = e^{-y} e^{jx}$, whose magnitude is $e^{-y}$ (because $|e^{jx}| = 1$ for every real $x$)."
              ],
              "variations": [
                "**Purely imaginary arguments:** $\\cos(jy) = \\cosh y$, $\\sin(jy) = j\\sinh y$, and $\\tan(jy) = j\\tanh y$.",
                "**Full complex angle-sum splits:** $\\sin(x + jy) = \\sin x\\cosh y + j\\cos x\\sinh y$, and $\\cos(x + jy) = \\cos x\\cosh y - j\\sin x\\sinh y$.",
                "**Hyperbolic-to-trigonometric flips:** $\\cosh(jy) = \\cos y$ and $\\sinh(jy) = j\\sin y$."
              ],
              "example": "April 2025 board exam classic: given $\\cos z = 2$, the double-angle identity still holds identically in $\\mathbb{C}$, so $\\cos 2z = 2\\cos^2 z - 1 = 2(2^2) - 1 = 8 - 1 = 7$. For verification that $|\\cos z|$ can exceed $1$, $\\cos(j) = \\cosh(1) = \\frac{e + e^{-1}}{2} \\approx 1.5431 > 1$.",
              "trap": "Because real $\\cos x$ stays between $-1$ and $+1$, students often panic at $\\cos z = 2$ and call it 'impossible'—in the complex plane $\\mathbb{C}$, $\\cos z$ is unbounded and attains EVERY complex value!",
              "problem": "If $\\cos z = 2$ (for complex $z$), compute $\\cos 2z$, and explain why $\\cos z = 2$ is valid in $\\mathbb{C}$.",
              "answer": "**$\\cos 2z = 7$**; complex $\\cos z$ is **unbounded** (since $\\cos(jy) = \\cosh y \\ge 1$) yet still obeys all trigonometric identities.",
              "walkthrough": "First verify why $\\cos z = 2$ is completely legal for a complex variable $z = x + jy$: along the imaginary axis ($x = 0$), $\\cos(jy) = \\frac{e^{j(jy)} + e^{-j(jy)}}{2} = \\frac{e^{-y} + e^{y}}{2} = \\cosh y$, which grows smoothly from $1$ toward $+\\infty$. Thus $\\cos z = 2$ has exact complex solutions ($z = \\pm j\\operatorname{arccosh} 2 + 2\\pi k$).\nSecond, because $\\cos z$ and $\\sin z$ are defined everywhere in $\\mathbb{C}$ by Euler's exponential formulas, every standard real trigonometric identity—including the double-angle identity $\\cos 2z = 2\\cos^2 z - 1$—remains identically true for complex $z$.\nSubstitute $\\cos z = 2$ directly without ever needing to find $z$: $\\cos 2z = 2(2)^2 - 1 = 2(4) - 1 = 8 - 1 = 7$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Analytic Functions, Cauchy–Riemann Equations & Harmonic Conjugates",
          "body": "For a complex function $f(z) = u(x, y) + j\\,v(x, y)$ to be differentiable in the complex sense (**analytic**), approaching $z$ horizontally (along $x$) and vertically (along $y$) must yield the exact same complex derivative—which forces the **Cauchy–Riemann (C–R) equations**.",
          "formulas": [
            {
              "label": "Cauchy–Riemann Equations & Harmonic Conjugates",
              "eq": "\\begin{aligned} \\frac{\\partial u}{\\partial x} &= \\frac{\\partial v}{\\partial y} \\\\ \\frac{\\partial u}{\\partial y} &= -\\frac{\\partial v}{\\partial x} \\\\ \\nabla^2 u &= u_{xx} + u_{yy} = 0 \\end{aligned}",
              "vars": [
                [
                  "$u(x, y), v(x, y)$",
                  "real and imaginary component functions of $f(z) = u + jv$"
                ],
                [
                  "$u_x = v_y,\\; u_y = -v_x$",
                  "the two Cauchy–Riemann (C–R) equations required for complex differentiability"
                ],
                [
                  "$\\nabla^2 u = 0$",
                  "2D Laplace equation—both $u$ and $v$ of every analytic function are automatically **harmonic**"
                ]
              ],
              "steps": [
                "Separate $f(z)$ into its real part $u(x, y)$ and imaginary part $v(x, y)$.",
                "Compute all four first partial derivatives ($u_x, u_y, v_x, v_y$) and check BOTH $u_x = v_y$ and $u_y = -v_x$.",
                "To construct the **harmonic conjugate** $v$ from a given $u$, integrate $v_y = u_x$ with respect to $y$ (adding an unknown $h(x)$), then match $v_x = -u_y$ to find $h(x)$."
              ],
              "variations": [
                "**Complex derivative formula:** Whenever Cauchy–Riemann holds, $f'(z) = u_x + j v_x = v_y - j u_y$.",
                "**Orthogonal field maps:** Constant-$u$ contours (equipotential lines) and constant-$v$ contours (electric flux lines) ALWAYS cross at $90^\\circ$.",
                "**Classic non-analytic functions:** Smooth-looking expressions such as $f(z) = \\bar{z} = x - jy$ and $f(z) = |z|^2 = x^2 + y^2$ FAIL Cauchy–Riemann and are NOT analytic."
              ],
              "example": "For $f(z) = z^2 = (x + jy)^2 = (x^2 - y^2) + j(2xy)$, we have $u = x^2 - y^2$ and $v = 2xy$. The four partials are $u_x = 2x$, $v_y = 2x$ (match!), $u_y = -2y$, and $v_x = 2y$ so $-v_x = -2y$ (match!). Also $u_{xx} + u_{yy} = 2 + (-2) = 0$, proving $u$ is harmonic and $v = 2xy$ is its harmonic conjugate.",
              "trap": "Watch the **minus sign** in the second Cauchy–Riemann equation: $u_y = \\mathbf{-}v_x$ (NOT $+v_x$). Missing that minus sign tricks you into calling $f(z) = \\bar{z}$ analytic when it is not!",
              "problem": "Verify whether $f(z) = z^2 = (x^2 - y^2) + j(2xy)$ satisfies the Cauchy–Riemann equations and Laplace's equation.",
              "answer": "**Yes—analytic everywhere** ($u_x = 2x = v_y$, $u_y = -2y = -v_x$, and $\\nabla^2 u = 2 - 2 = 0$).",
              "walkthrough": "Read the real and imaginary parts of $f(z) = z^2 = (x^2 - y^2) + j(2xy)$: $u(x, y) = x^2 - y^2$ and $v(x, y) = 2xy$.\nFirst compute all four first partial derivatives carefully: $u_x = 2x$, $u_y = -2y$, $v_x = 2y$, and $v_y = 2x$.\nNow test both Cauchy–Riemann (C–R) equations: the first equation checks $u_x = v_y$, and indeed $2x = 2x$ everywhere; the second equation checks $u_y = -v_x$, and indeed $-2y = -(2y)$ everywhere. Because all partials are continuous and both equations hold for every $(x, y)$, $f(z) = z^2$ is **entire** (analytic across the whole complex plane).\nFinally verify Laplace's equation $\\nabla^2 u = u_{xx} + u_{yy} = 0$: differentiating once more gives $u_{xx} = 2$ and $u_{yy} = -2$, so $\\nabla^2 u = 2 + (-2) = 0$ (and $\\nabla^2 v = 0 + 0 = 0$). Thus $u$ and $v$ are harmonic conjugates."
            },
            {
              "label": "Cauchy's Integral Theorem & Cauchy's Integral Formula",
              "eq": "\\begin{aligned} \\oint_C f(z)\\,dz &= 0 \\quad (f \\text{ analytic inside \\& on } C) \\\\ \\oint_C \\frac{f(z)}{z - z_0}\\,dz &= 2\\pi j\\,f(z_0) \\\\ \\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz &= \\frac{2\\pi j}{n!}\\,f^{(n)}(z_0) \\end{aligned}",
              "vars": [
                [
                  "$C$",
                  "simple closed contour traversed **counterclockwise** (positive orientation)"
                ],
                [
                  "$f(z)$",
                  "analytic (holomorphic) numerator function with NO singularities anywhere inside or on $C$"
                ],
                [
                  "$z_0, n$",
                  "singular point inside $C$ and derivative order ($n = 0$ gives plain $f(z_0)$; $n = 1$ gives $f'(z_0)$)"
                ]
              ],
              "steps": [
                "First locate every **pole / singularity** where the denominator equals $0$, and check whether each point lies strictly **inside** or **outside** the closed contour $C$.",
                "If NO singularity sits inside $C$, **Cauchy's Integral Theorem** ends the problem in one second: the closed-loop integral equals **$0$**.",
                "If one singularity $z_0$ sits inside $C$ with power $(z - z_0)^{n+1}$, put every remaining analytic factor into the numerator $f(z)$, differentiate $f(z)$ exactly $n$ times, evaluate at $z_0$, and multiply by $\\frac{2\\pi j}{n!}$."
              ],
              "variations": [
                "**Clockwise contour flips the sign:** If a problem explicitly asks for **clockwise** traversal around $C$, multiply the answer by **$-1$**.",
                "**Power-to-order shift:** Notice the denominator exponent is **$n + 1$**, NOT $n$! A squared factor $(z - z_0)^2$ corresponds to $n = 1$ (first derivative, divided by $1! = 1$); a cubed factor $(z - z_0)^3$ corresponds to $n = 2$ (second derivative, divided by $2! = 2$).",
                "**Path independence:** Whenever $f$ is analytic in a simply connected region, the line integral $\\int_A^B f(z)\\,dz$ depends ONLY on endpoints $A$ and $B$, never on the curve between them."
              ],
              "example": "Around the counterclockwise circle $C: |z| = 3$, the point $z_0 = 2$ sits inside ($|2| < 3$), so $\\oint_C \\frac{e^z}{z - 2}\\,dz = 2\\pi j e^2$ and $\\oint_C \\frac{e^z}{(z - 2)^2}\\,dz = \\frac{2\\pi j}{1!}\\left.(e^z)'\\right|_{z=2} = 2\\pi j e^2$. Meanwhile $z_0 = 5$ sits outside ($|5| > 3$), so $\\oint_C \\frac{e^z}{z - 5}\\,dz = 0$.",
              "trap": "Always check **$|z_0|$ against the contour radius** BEFORE plugging into $2\\pi j f(z_0)$! Any pole strictly **outside** $C$ contributes **$0$**, and mixing up $(z - z_0)^2$ with $n = 2$ divides by $2!$ and takes one derivative too many.",
              "problem": "Traverse the circle $C: |z| = 3$ counterclockwise to evaluate: (a) $\\oint_C \\frac{e^z}{z - 2}\\,dz$, (b) $\\oint_C \\frac{e^z}{(z - 2)^2}\\,dz$, and (c) $\\oint_C \\frac{e^z}{z - 5}\\,dz$.",
              "answer": "(a) **$2\\pi j\\,e^2$**; (b) **$2\\pi j\\,e^2$**; (c) **$0$**.",
              "walkthrough": "The contour $C: |z| = 3$ encloses every complex number with magnitude strictly less than $3$, oriented counterclockwise ($+$ sign). In all three integrals, $f(z) = e^z$ is entire (analytic everywhere in the complex plane).\nPart (a): Denominator $z - 2 = 0$ gives $z_0 = 2$. Since $|2| = 2 < 3$, $z_0$ is inside $C$ with power $n + 1 = 1$ ($n = 0$). By Cauchy's Integral Formula, the integral equals $2\\pi j f(2) = $ **$2\\pi j\\,e^2$**.\nPart (b): Denominator $(z - 2)^2$ again puts $z_0 = 2$ inside $C$, now with $n + 1 = 2 \\implies n = 1$. Apply the derivative form $\\frac{2\\pi j}{1!} f'(2)$. Since $\\frac{d}{dz}(e^z) = e^z$, $f'(2) = e^2$, yielding **$2\\pi j\\,e^2$**.\nPart (c): Denominator $z - 5 = 0$ gives $z_0 = 5$. Since $|5| = 5 > 3$, the singularity lies strictly **outside** $C$. Therefore $\\frac{e^z}{z - 5}$ is analytic everywhere inside and on $C$, so Cauchy's Integral Theorem gives **$0$**."
            },
            {
              "label": "Residue Theorem & Pole Residue Formulas",
              "eq": "\\begin{aligned} \\oint_C f(z)\\,dz &= 2\\pi j \\sum_{z_k \\text{ inside } C} \\operatorname{Res}(f, z_k) \\\\ \\text{Simple pole: } \\operatorname{Res}(f, z_0) &= \\lim_{z \\to z_0} (z - z_0) f(z) \\\\ \\text{Order-}m\\text{ pole: } \\operatorname{Res}(f, z_0) &= \\frac{1}{(m - 1)!}\\lim_{z \\to z_0} \\frac{d^{m-1}}{dz^{m-1}}\\left[(z - z_0)^m f(z)\\right] \\end{aligned}",
              "vars": [
                [
                  "$\\operatorname{Res}(f, z_k)$",
                  "residue of $f(z)$ at isolated singularity $z_k$ (the coefficient $b_1$ of $(z - z_k)^{-1}$ in its Laurent series)"
                ],
                [
                  "$z_k \\text{ inside } C$",
                  "ONLY the isolated poles located strictly **inside** the simple closed counterclockwise contour $C$"
                ],
                [
                  "$m$",
                  "order (multiplicity) of the pole at $z_0$ ($m = 1$ for simple pole, $m = 2$ for double pole)"
                ]
              ],
              "steps": [
                "Factor the denominator completely to expose every pole $z_k$, then immediately cross out any pole lying **outside** $C$ (it contributes zero).",
                "For each remaining **inside** pole, multiply $f(z)$ by $(z - z_0)$ (for a simple pole) to cancel the blowing-up factor, and evaluate the limit at $z_0$. (For a double pole $m = 2$, multiply by $(z - z_0)^2$, differentiate once, and take the limit.)",
                "Sum all inside residues and multiply the grand total by **$2\\pi j$** (or $-2\\pi j$ if $C$ runs clockwise)."
              ],
              "variations": [
                "**Fast quotient shortcut ($p/q$ with simple zero $q(z_0) = 0,\\; q'(z_0) \\ne 0$):** Skip factoring entirely by computing $\\operatorname{Res}(p/q, z_0) = \\frac{p(z_0)}{q'(z_0)}$!",
                "**Partial-fractions cross-check:** For rational functions, the residue at a simple pole $z_k$ equals the exact numerator coefficient of $\\frac{A_k}{z - z_k}$ in partial fractions.",
                "**Real improper integrals:** Closing a semicircular contour in the upper half-plane converts tough real integrals $\\int_{-\\infty}^{\\infty} R(x)\\,dx$ into $2\\pi j$ times the sum of upper-half-plane residues ($\\operatorname{Im} z_k > 0$)."
              ],
              "example": "To integrate $\\oint_{|z|=3} \\frac{3z + 1}{(z - 1)(z + 2)}\\,dz$ counterclockwise, both simple poles ($z = 1$ and $z = -2$) sit inside $|z| = 3$. Their residues are $\\operatorname{Res}(f, 1) = \\frac{3(1) + 1}{1 + 2} = \\frac{4}{3}$ and $\\operatorname{Res}(f, -2) = \\frac{3(-2) + 1}{-2 - 1} = \\frac{5}{3}$. Summing gives $\\frac{4}{3} + \\frac{5}{3} = 3$, so the integral equals $2\\pi j(3) = $ **$6\\pi j$**.",
              "trap": "Never include a pole that falls **outside** the contour $C$ in the residue sum, and never forget the **$j$** (imaginary unit) inside **$2\\pi j$**! Also do NOT confuse $z + 2 = 0$ as $+2$—its pole is $z_0 = -2$.",
              "problem": "Evaluate $\\oint_C \\frac{3z + 1}{(z - 1)(z + 2)}\\,dz$ counterclockwise around the circle $C: |z| = 3$ using the Residue Theorem.",
              "answer": "**$6\\pi j$**",
              "walkthrough": "Factor the denominator: $(z - 1)(z + 2) = 0$ exposes two simple poles ($m = 1$) at $z_1 = 1$ and $z_2 = -2$.\nStep 1 (Check which poles lie inside $C: |z| = 3$): $|1| = 1 < 3$ (inside) and $|-2| = 2 < 3$ (inside), so **both** poles contribute to the sum.\nStep 2 (Compute each simple-pole residue): Multiply by $(z - z_k)$ to cancel the zero factor and substitute $z_k$:\n- At $z_1 = 1$: $\\operatorname{Res}(f, 1) = \\lim_{z \\to 1} \\frac{3z + 1}{z + 2} = \\frac{3(1) + 1}{1 + 2} = \\frac{4}{3}$.\n- At $z_2 = -2$: $\\operatorname{Res}(f, -2) = \\lim_{z \\to -2} \\frac{3z + 1}{z - 1} = \\frac{3(-2) + 1}{-2 - 1} = \\frac{-5}{-3} = \\frac{5}{3}$.\nStep 3 (Apply the Residue Theorem): Add the inside residues: $\\frac{4}{3} + \\frac{5}{3} = \\frac{9}{3} = 3$. Multiply by $2\\pi j$: $\\oint_C f(z)\\,dz = 2\\pi j(3) = $ **$6\\pi j$**. (Cross-check via the $p/q'$ shortcut with $q(z) = z^2 + z - 2$, $q'(z) = 2z + 1$: $p(1)/q'(1) = 4/3$ and $p(-2)/q'(-2) = (-5)/(-3) = 5/3$—identical!)"
            }
          ]
        }
      ]
    },
    {
      "id": "adv-transforms",
      "heading": "4. Laplace Transforms, Fourier Series & Fourier Transforms",
      "lead": "Transforms act as mathematical translators: **Laplace** converts differential equations with initial values into plain algebra in $s$, while **Fourier** breaks any signal or square wave into pure sine and cosine frequency components.",
      "blocks": [
        {
          "type": "concept",
          "title": "Laplace Transform, First-Shift Theorem & Derivative Property",
          "body": "Instead of juggling integrating factors and undetermined coefficients, taking the Laplace transform turns time differentiation $d/dt$ into **multiplying by $s$**—letting you solve an RLC circuit or mechanical initial value problem (IVP) using basic algebra and partial fractions.",
          "formulas": [
            {
              "label": "Laplace Transform Definition & First-Shift Theorem",
              "eq": "\\begin{aligned} F(s) &= \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty f(t)\\,e^{-st}\\,dt \\\\ \\mathcal{L}\\{e^{at} f(t)\\} &= F(s - a) \\end{aligned}",
              "vars": [
                [
                  "$f(t)$",
                  "time-domain function defined for $t \\ge 0$"
                ],
                [
                  "$F(s)$",
                  "Laplace-domain transform in the complex frequency variable $s$"
                ],
                [
                  "$e^{at}$",
                  "exponential time multiplier that simply shifts every $s$ to $(s - a)$ in the transform"
                ]
              ],
              "steps": [
                "Use linearity to transform sums term by term directly from the standard Laplace table.",
                "When an exponential $e^{at}$ multiplies $g(t)$, transform $g(t)$ FIRST to obtain $G(s)$, and then replace every $s$ with $(s - a)$.",
                "For **Inverse Laplace** $\\mathcal{L}^{-1}\\{F(s)\\}$, factor or complete the square in the denominator, split by partial fractions, and read the table in reverse."
              ],
              "variations": [
                "**Negative exponent $e^{-at}$:** Replacing $s$ by $s - (-a)$ shifts every $s$ to **$(s + a)$**.",
                "**Time-delay (Second Shift) Theorem:** $\\mathcal{L}\\{f(t - a)\\,u(t - a)\\} = e^{-as}F(s)$, where the delayed signal is identically $0$ for $t < a$.",
                "**Frequency-differentiation rule (multiply by $t$):** $\\mathcal{L}\\{t\\,f(t)\\} = -F'(s)$ (differentiate $F(s)$ with respect to $s$ and negate)."
              ],
              "example": "To find $\\mathcal{L}\\{e^{-3t}\\sin 4t\\}$, first transform the sine wave: $\\mathcal{L}\\{\\sin 4t\\} = \\frac{4}{s^2 + 16}$. Next apply the First-Shift Theorem for $e^{-3t}$ ($a = -3$) by replacing $s$ with $(s + 3)$: $\\frac{4}{(s + 3)^2 + 16} = \\frac{4}{s^2 + 6s + 25}$. At $s = 1$, this equals $\\frac{4}{16 + 16} = \\frac{4}{32} = 0.125$.",
              "trap": "Watch the shift sign! $e^{+at}$ shifts to $(s - a)$, whereas $e^{-at}$ shifts to $(s + a)$—the shift ALWAYS takes the **opposite sign** of the exponent.",
              "problem": "Find the Laplace transform $\\mathcal{L}\\{e^{-3t}\\sin 4t\\}$ and evaluate it at $s = 1$.",
              "answer": "**$\\dfrac{4}{(s + 3)^2 + 16} = \\dfrac{4}{s^2 + 6s + 25}$**; at $s = 1$, equals **$0.125$**.",
              "walkthrough": "Because $e^{-3t}\\sin 4t$ is a standard table function ($\\sin 4t$) multiplied by an exponential ($e^{-3t}$), the **First-Shift Theorem** $\\mathcal{L}\\{e^{at}g(t)\\} = G(s - a)$ gives the transform in two steps without evaluating an improper integral.\nStep 1: Transform the base function $g(t) = \\sin(4t)$ using $\\mathcal{L}\\{\\sin(\\omega t)\\} = \\frac{\\omega}{s^2 + \\omega^2}$ with $\\omega = 4$: $G(s) = \\frac{4}{s^2 + 4^2} = \\frac{4}{s^2 + 16}$.\nStep 2: Apply the shift for $e^{-3t}$ ($a = -3$) by replacing every $s$ in $G(s)$ with $s - (-3) = (s + 3)$: $F(s) = \\frac{4}{(s + 3)^2 + 16}$. Expanding $(s + 3)^2 = s^2 + 6s + 9$ gives the expanded form $\\frac{4}{s^2 + 6s + 25}$.\nFinally evaluate at $s = 1$: $F(1) = \\frac{4}{(1 + 3)^2 + 16} = \\frac{4}{16 + 16} = \\frac{4}{32} = \\frac{1}{8} = 0.125$."
            },
            {
              "label": "Laplace Derivative Property (Solving IVPs Algebraically)",
              "eq": "\\begin{aligned} \\mathcal{L}\\{f'(t)\\} &= sF(s) - f(0) \\\\ \\mathcal{L}\\{f''(t)\\} &= s^2 F(s) - s f(0) - f'(0) \\end{aligned}",
              "vars": [
                [
                  "$F(s)$",
                  "Laplace transform of the unknown solution (often written $Y(s) = \\mathcal{L}\\{y(t)\\}$)"
                ],
                [
                  "$f(0), f'(0)$",
                  "initial value and initial derivative at $t = 0$, built straight into the algebraic equation"
                ],
                [
                  "$s$",
                  "Laplace frequency variable (each time derivative multiplies by an extra factor of $s$)"
                ]
              ],
              "steps": [
                "Take the Laplace transform of every term in the differential equation using the derivative rules, and plug in the given initial values $y(0), y'(0)$ right away.",
                "Factor $Y(s)$ on the left-hand side and solve algebraically for $Y(s)$.",
                "Decompose $Y(s)$ with partial fractions and take the Inverse Laplace Transform—the resulting $y(t)$ already satisfies all initial conditions automatically."
              ],
              "variations": [
                "**Time-integral property:** $\\mathcal{L}\\{\\int_0^t f(\\tau)\\,d\\tau\\} = F(s)/s$ (integrating in time corresponds to dividing by $s$).",
                "**Convolution theorem:** $\\mathcal{L}\\{f * g\\} = F(s)\\,G(s)$—multiplying transforms in $s$ corresponds to convolution in time.",
                "**Initial & Final Value Theorems (FVT):** $f(0^+) = \\lim_{s \\to \\infty} sF(s)$ and $f(\\infty) = \\lim_{s \\to 0} sF(s)$ (the Final Value Theorem is valid ONLY if all poles of $sF(s)$ lie strictly in the left half-plane, $\\text{Re}(s) < 0$!)."
              ],
              "example": "To solve $y' + 2y = 6$ with $y(0) = 1$, transform every term: $[sY(s) - 1] + 2Y(s) = \\frac{6}{s}$. Collecting terms gives $(s + 2)Y(s) = 1 + \\frac{6}{s} = \\frac{s + 6}{s}$, so $Y(s) = \\frac{s + 6}{s(s + 2)} = \\frac{3}{s} - \\frac{2}{s + 2}$. Inverting yields $y(t) = 3 - 2e^{-2t}$, and $y(1) = 3 - 2e^{-2} \\approx 2.7293$.",
              "trap": "Never drop the initial-condition terms $-f(0)$ or $-s f(0) - f'(0)$ unless the problem explicitly states zero initial conditions ('initially at rest')!",
              "problem": "Use the Laplace Transform to solve the initial value problem $y' + 2y = 6$, $y(0) = 1$, and evaluate $y(1)$.",
              "answer": "**$y(t) = 3 - 2e^{-2t}$**, **$y(1) \\approx 2.7293$**",
              "walkthrough": "Take the Laplace transform of every term in $y' + 2y = 6$, using $\\mathcal{L}\\{y'\\} = sY(s) - y(0)$ and $\\mathcal{L}\\{6\\} = \\frac{6}{s}$: substituting $y(0) = 1$ gives $[sY(s) - 1] + 2Y(s) = \\frac{6}{s}$.\nMove $-1$ to the right-hand side and factor out $Y(s)$ on the left: $(s + 2)Y(s) = 1 + \\frac{6}{s} = \\frac{s + 6}{s}$. Dividing by $(s + 2)$ isolates $Y(s) = \\frac{s + 6}{s(s + 2)}$.\nSplit into partial fractions $\\frac{s + 6}{s(s + 2)} = \\frac{A}{s} + \\frac{B}{s + 2}$ using cover-up: at $s = 0$, $A = \\frac{0 + 6}{0 + 2} = 3$; at $s = -2$, $B = \\frac{-2 + 6}{-2} = -2$. Thus $Y(s) = \\frac{3}{s} - \\frac{2}{s + 2}$.\nTake the Inverse Laplace Transform term by term using $\\mathcal{L}^{-1}\\{1/s\\} = 1$ and $\\mathcal{L}^{-1}\\{1/(s + 2)\\} = e^{-2t}$: $y(t) = 3 - 2e^{-2t}$. At $t = 1$, $y(1) = 3 - 2e^{-2} \\approx 3 - 2(0.13534) \\approx 2.7293$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Master Laplace Transform Reference Table (t ≥ 0)",
          "headers": [
            "Time Function $f(t)$",
            "Laplace Transform $F(s)$",
            "Quick Memory Hook"
          ],
          "rows": [
            [
              "$1$ (unit step $u(t)$)",
              "$\\dfrac{1}{s}$",
              "Constant direct-current (DC) level maps to $1/s$"
            ],
            [
              "$t^n$ ($n = 0,1,2,\\dots$)",
              "$\\dfrac{n!}{s^{n+1}}$",
              "Power $n$ maps to factorial $n!$ over $s^{n+1}$"
            ],
            [
              "$e^{at}$",
              "$\\dfrac{1}{s - a}$",
              "Pole sits directly at $s = a$"
            ],
            [
              "$t^n e^{at}$",
              "$\\dfrac{n!}{(s - a)^{n+1}}$",
              "First-Shift Theorem applied to $t^n$"
            ],
            [
              "$\\sin(at)$",
              "$\\dfrac{a}{s^2 + a^2}$",
              "**Sine** puts constant **$a$** on top with **$+$** below"
            ],
            [
              "$\\cos(at)$",
              "$\\dfrac{s}{s^2 + a^2}$",
              "**Cosine** puts **$s$** on top with **$+$** below"
            ],
            [
              "$\\sinh(at)$",
              "$\\dfrac{a}{s^2 - a^2}$",
              "Same numerator as $\\sin$, but **$-$** sign in denominator"
            ],
            [
              "$\\cosh(at)$",
              "$\\dfrac{s}{s^2 - a^2}$",
              "Same numerator as $\\cos$, but **$-$** sign in denominator"
            ],
            [
              "$e^{at}\\sin(bt)$",
              "$\\dfrac{b}{(s - a)^2 + b^2}$",
              "Damped sine wave (shift $s \\to s - a$)"
            ],
            [
              "$e^{at}\\cos(bt)$",
              "$\\dfrac{s - a}{(s - a)^2 + b^2}$",
              "Damped cosine wave (shift BOTH occurrences of $s$)"
            ],
            [
              "$\\delta(t)$ (Dirac impulse)",
              "$1$",
              "Infinitely narrow unit spike transforms to flat $1$"
            ]
          ],
          "problem": "State $\\mathcal{L}\\{\\cos(5t)\\}$, $\\mathcal{L}\\{\\sinh(5t)\\}$, and $\\mathcal{L}\\{t^3\\}$ from memory without integrating.",
          "answer": "**$\\dfrac{s}{s^2 + 25}$**, **$\\dfrac{5}{s^2 - 25}$**, and **$\\dfrac{6}{s^4}$**.",
          "walkthrough": "Match each time function directly to its signature pattern in the Laplace table.\nFirst, $\\cos(at)$ places $s$ in the numerator and $s^2 + a^2$ (with a plus sign) in the denominator; with $a = 5$, $\\mathcal{L}\\{\\cos(5t)\\} = \\frac{s}{s^2 + 5^2} = \\frac{s}{s^2 + 25}$.\nSecond, hyperbolic $\\sinh(at)$ matches sine's constant $a$ in the numerator but switches the denominator to a minus sign ($s^2 - a^2$); with $a = 5$, $\\mathcal{L}\\{\\sinh(5t)\\} = \\frac{5}{s^2 - 25}$.\nThird, power $t^n$ transforms to $\\frac{n!}{s^{n+1}}$; with $n = 3$, $3! = 6$ and $n + 1 = 4$, giving $\\mathcal{L}\\{t^3\\} = \\frac{6}{s^4}$."
        },
        {
          "type": "concept",
          "title": "Fourier Series, Square-Wave Harmonics & Fourier Transform",
          "body": "Any repeating waveform—such as a square wave from a power inverter—can be decomposed into pure sine and cosine harmonics (**Fourier Series**). For a single non-repeating pulse (such as a lightning surge or laser flash), the harmonic spacing shrinks to zero and the sum becomes the continuous **Fourier Transform**.",
          "formulas": [
            {
              "label": "Fourier Series & Square-Wave Fundamental (4V₀/π)",
              "eq": "\\begin{aligned} f(t) &= \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t) \\\\ v_{\\text{sq}}(t) &= \\frac{4V_0}{\\pi}\\left(\\sin\\omega_0 t + \\tfrac{1}{3}\\sin 3\\omega_0 t + \\cdots\\right) \\end{aligned}",
              "vars": [
                [
                  "$a_0 / 2$",
                  "direct-current (DC) average value of the periodic signal over one full period $T$"
                ],
                [
                  "$a_n, b_n$",
                  "cosine and sine harmonic amplitudes: $a_n = \\frac{2}{T}\\int_0^T f(t)\\cos(n\\omega_0 t)\\,dt$ and $b_n = \\frac{2}{T}\\int_0^T f(t)\\sin(n\\omega_0 t)\\,dt$"
                ],
                [
                  "$\\omega_0 = 2\\pi / T$",
                  "fundamental angular frequency (in rad/s)"
                ],
                [
                  "$4V_0 / \\pi$",
                  "exact peak amplitude of the **fundamental** ($n = 1$) sine wave inside a symmetric $\\pm V_0$ square wave ($\\approx 1.273 V_0$)"
                ]
              ],
              "steps": [
                "Check waveform symmetry FIRST to eliminate integrals automatically: **Even** ($f(-t) = f(t)$) kills all $b_n$; **Odd** ($f(-t) = -f(t)$) kills $a_0$ and all $a_n$.",
                "Check **half-wave symmetry** ($f(t + T/2) = -f(t)$, like a symmetric square wave): ALL **even harmonics** ($n = 2, 4, 6, \\dots$) vanish automatically.",
                "Evaluate the remaining harmonic coefficients (remembering that $a_0/2$ is simply the average height over one cycle)."
              ],
              "variations": [
                "**Root-mean-square (RMS) value via Parseval's theorem:** $V_{\\text{rms}} = \\sqrt{V_{\\text{DC}}^2 + \\frac{1}{2}\\sum(a_n^2 + b_n^2)}$; for a square wave's fundamental alone, $V_{1,\\text{rms}} = \\frac{4V_0}{\\pi\\sqrt{2}} = \\frac{2\\sqrt{2}}{\\pi}V_0 \\approx 0.900 V_0$.",
                "**Gibbs phenomenon:** Right next to a sharp vertical jump in a square wave, partial Fourier sums always overshoot by roughly $9\\%$ no matter how many harmonics you add.",
                "**Dirichlet jump midpoint:** Exactly at a vertical discontinuity, the Fourier series converges to the exact midpoint $\\frac{1}{2}[f(t^-) + f(t^+)]$."
              ],
              "example": "A symmetric $\\pm 100\\text{ V}$ inverter square wave has odd harmonics $b_n = \\frac{4V_0}{n\\pi}$ and zero even harmonics: its fundamental peak is $b_1 = \\frac{4(100)}{\\pi} \\approx 127.32\\text{ V}$, its 2nd harmonic is $0\\text{ V}$, and its 3rd harmonic peak is $b_3 = \\frac{4(100)}{3\\pi} \\approx 42.44\\text{ V}$.",
              "trap": "Do NOT drop the factor of **$4$** in $4V_0/\\pi$! The fundamental sine peak of a $\\pm V_0$ square wave is **LARGER** than $V_0$ ($1.273 V_0$) because higher harmonics subtract from its peak to flatten the top.",
              "problem": "For a symmetric $\\pm 100\\text{ V}$ inverter square wave, find the peak amplitude of its **fundamental** ($n=1$), **2nd**, and **3rd** harmonics.",
              "answer": "Fundamental **$127.32\\text{ V}$**, 2nd harmonic **$0\\text{ V}$**, 3rd harmonic **$42.44\\text{ V}$**.",
              "walkthrough": "A symmetric $\\pm V_0$ square wave with $V_0 = 100\\text{ V}$ has half-wave symmetry ($v(t + T/2) = -v(t)$), which guarantees that every **even harmonic** is identically zero—so the **2nd harmonic is $0\\text{ V}$**.\nIts odd sine harmonics follow the Fourier expansion $v_{\\text{sq}}(t) = \\frac{4V_0}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\cdots\\right)$, meaning each odd harmonic peak is $b_n = \\frac{4V_0}{n\\pi}$.\nSubstitute $V_0 = 100\\text{ V}$: for the fundamental ($n = 1$), $b_1 = \\frac{4(100)}{1 \\cdot \\pi} = \\frac{400}{\\pi} \\approx 127.32\\text{ V}$. For the 3rd harmonic ($n = 3$), divide the fundamental peak by $3$: $b_3 = \\frac{400}{3\\pi} \\approx 42.44\\text{ V}$."
            },
            {
              "label": "Fourier Transform & Self-Transform of a Gaussian Pulse",
              "eq": "\\begin{aligned} F(\\omega) &= \\int_{-\\infty}^{\\infty} f(t)\\,e^{-j\\omega t}\\,dt \\\\ \\mathcal{F}\\!\\left\\{e^{-at^2}\\right\\} &= \\sqrt{\\frac{\\pi}{a}}\\,e^{-\\omega^2/(4a)} \\end{aligned}",
              "vars": [
                [
                  "$F(\\omega)$",
                  "continuous frequency spectrum of a non-periodic pulse $f(t)$"
                ],
                [
                  "$\\omega = 2\\pi f$",
                  "angular frequency (in rad/s)"
                ],
                [
                  "$e^{-at^2}$",
                  "bell-shaped **Gaussian pulse** ($a > 0$)—famous because its Fourier transform is ALSO a Gaussian bell curve"
                ]
              ],
              "steps": [
                "Use the Fourier Transform for non-periodic signals defined on $(-\\infty, \\infty)$, and use the Laplace Transform for causal signals starting at $t = 0$ with initial values.",
                "For a Gaussian pulse $e^{-at^2}$ ($a > 0$), read off the parameter $a$ and substitute straight into $\\sqrt{\\frac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$.",
                "Check the time–bandwidth scaling: making $a$ larger squeezes $e^{-at^2}$ **narrower** in time, which shrinks $1/(4a)$ and stretches $e^{-\\omega^2/(4a)}$ **wider** in frequency."
              ],
              "variations": [
                "**Inverse Fourier Transform:** $f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(\\omega)\\,e^{+j\\omega t}\\,d\\omega$ (watch both the $1/(2\\pi)$ factor and the $+j$ exponent!).",
                "**Time-scaling duality:** Compressing a pulse in time by factor $k$ ($f(kt)$) stretches its frequency spectrum by $k$: $\\frac{1}{|k|}F(\\omega/k)$.",
                "**Discrete-time Z-Transform:** For sampled sequences $f[n]$, $F(z) = \\sum_{n=0}^{\\infty} f[n]z^{-n}$ replaces Laplace (with $z = e^{sT}$, and the unit step mapping to $\\frac{z}{z - 1}$)."
              ],
              "example": "For the Gaussian pulse $f(t) = e^{-2t^2}$ ($a = 2$), substituting $a = 2$ gives $F(\\omega) = \\sqrt{\\frac{\\pi}{2}}\\,e^{-\\omega^2/8}$—another Gaussian! Its peak at $\\omega = 0$ is $\\sqrt{\\pi/2} \\approx 1.2533$, and at $\\omega = 2\\sqrt{2}$ it drops to $\\sqrt{\\pi/2}\\,e^{-1} \\approx 0.4611$.",
              "trap": "Never claim that a narrower time pulse produces a narrower frequency spectrum! By the exponent $-\\omega^2/(4a)$, **narrower in time ALWAYS means wider in frequency**.",
              "problem": "Find the Fourier Transform of $f(t) = e^{-2t^2}$, and state what happens to its frequency bandwidth if the time pulse is narrowed.",
              "answer": "**$F(\\omega) = \\sqrt{\\pi/2}\\,e^{-\\omega^2/8}$**; narrowing the time pulse makes the frequency spectrum **wider**.",
              "walkthrough": "Match $f(t) = e^{-2t^2}$ directly to the Gaussian pulse $e^{-at^2}$ by identifying the positive constant $a = 2$.\nSubstitute $a = 2$ into the Gaussian Fourier Transform pair $\\mathcal{F}\\{e^{-at^2}\\} = \\sqrt{\\frac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$: the leading amplitude factor is $\\sqrt{\\frac{\\pi}{2}} \\approx 1.2533$, and the frequency denominator is $4a = 4(2) = 8$, giving $F(\\omega) = \\sqrt{\\frac{\\pi}{2}}\\,e^{-\\omega^2/8}$.\nTo see how bandwidth behaves when the time pulse gets narrower, observe that narrowing $e^{-at^2}$ in time requires **increasing** $a$ (so the curve drops off faster away from $t = 0$). Increasing $a$ makes the fraction $\\frac{1}{4a}$ in $e^{-\\omega^2/(4a)}$ **smaller**, which slows the decay in $\\omega$—stretching the frequency spectrum **wider**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Essential Fourier Transform Reference Table",
          "headers": [
            "Time Signal $f(t)$",
            "Fourier Transform $F(\\omega)$",
            "Engineering Meaning"
          ],
          "rows": [
            [
              "$\\delta(t)$ (impulse at $0$)",
              "$1$",
              "Flat white spectrum containing all frequencies equally"
            ],
            [
              "$1$ (pure direct current)",
              "$2\\pi\\,\\delta(\\omega)$",
              "All signal energy concentrated strictly at $\\omega = 0$"
            ],
            [
              "$\\cos(\\omega_0 t)$",
              "$\\pi[\\delta(\\omega - \\omega_0) + \\delta(\\omega + \\omega_0)]$",
              "Two symmetric frequency spikes at $\\pm\\omega_0$"
            ],
            [
              "$e^{-at}u(t)$ ($a > 0$)",
              "$\\dfrac{1}{a + j\\omega}$",
              "One-sided exponential decay (Laplace transform evaluated at $s = j\\omega$)"
            ],
            [
              "$e^{-a|t|}$ ($a > 0$)",
              "$\\dfrac{2a}{a^2 + \\omega^2}$",
              "Two-sided exponential decay maps to a Lorentzian bell curve"
            ],
            [
              "$e^{-at^2}$ ($a > 0$)",
              "$\\sqrt{\\dfrac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$",
              "**Gaussian transforms into another Gaussian**"
            ]
          ],
          "problem": "Compare the Fourier Transform of an impulse $\\delta(t)$ versus pure DC ($1$) and one-sided decay $e^{-at}u(t)$ ($a > 0$).",
          "answer": "$\\delta(t) \\to \\mathbf{1}$ (flat spectrum), $1 \\to \\mathbf{2\\pi\\,\\delta(\\omega)}$ (spike at DC), $e^{-at}u(t) \\to \\mathbf{1/(a + j\\omega)}$.",
          "walkthrough": "These three transforms highlight time–frequency duality cleanly.\nAn infinitely brief spike $\\delta(t)$ at $t = 0$ transforms via $\\int_{-\\infty}^{\\infty} \\delta(t)e^{-j\\omega t}\\,dt = e^0 = 1$, spreading energy evenly across every frequency. Conversely, a constant direct-current (DC) signal $f(t) = 1$ lasts forever in time and packs all its energy into a single frequency spike $2\\pi\\,\\delta(\\omega)$ at $\\omega = 0$.\nFinally, because $e^{-at}u(t)$ is zero for $t < 0$ and decays to zero for $a > 0$, its Fourier integral $\\int_0^\\infty e^{-(a + j\\omega)t}\\,dt = \\frac{1}{a + j\\omega}$ matches its Laplace transform $\\frac{1}{s + a}$ evaluated directly on the imaginary axis $s = j\\omega$."
        }
      ]
    },
    {
      "id": "adv-pdes-matrices",
      "heading": "5. PDEs, Special Functions & Matrices / Eigenvalues",
      "lead": "When voltage, temperature, or wave displacement varies across both space and time, you get a Partial Differential Equation (PDE). Matrices and eigenvalues organize multi-variable linear systems cleanly.",
      "blocks": [
        {
          "type": "concept",
          "title": "Classic Engineering PDEs, Separation of Variables & Special Functions",
          "body": "Second-order linear partial differential equations (PDEs) $A u_{xx} + B u_{xy} + C u_{yy} + \\dots = 0$ fall into three families according to $B^2 - 4AC$ (mirroring conic sections): **Elliptic ($< 0$)** for steady equilibrium, **Parabolic ($= 0$)** for diffusion, and **Hyperbolic ($> 0$)** for traveling waves. Solving them by **Separation of Variables** ($u = X(x)T(t)$) splits one PDE into ordinary differential equations—which in spherical and cylindrical coordinates produce **Legendre** and **Bessel** equations.",
          "formulas": [
            {
              "label": "1D Heat, 1D Wave, Lossless Coax & 3D Laplace PDEs",
              "eq": "\\begin{aligned} \\text{Heat: } u_t &= \\alpha^2 u_{xx} \\\\ \\text{Wave: } u_{tt} &= c^2 u_{xx} \\\\ \\text{Coax: } \\frac{\\partial^2 v}{\\partial x^2} &= LC\\frac{\\partial^2 v}{\\partial t^2} \\\\ \\text{Laplace: } \\nabla^2 V &= V_{xx} + V_{yy} + V_{zz} = 0 \\end{aligned}",
              "vars": [
                [
                  "$u_t = \\alpha^2 u_{xx}$",
                  "**1D Heat Equation** (**Parabolic**, $B^2 - 4AC = 0$): first time derivative, second space derivative; $\\alpha^2$ is thermal diffusivity"
                ],
                [
                  "$u_{tt} = c^2 u_{xx}$",
                  "**1D Wave Equation** (**Hyperbolic**, $B^2 - 4AC > 0$): second derivatives in BOTH time and space; $c$ is wave speed"
                ],
                [
                  "$L, C$",
                  "coaxial cable inductance (H/m) and capacitance (F/m) per meter; wave speed is $v = 1/\\sqrt{LC}$"
                ],
                [
                  "$\\nabla^2 V = 0$",
                  "**3D Laplace Equation** (**Elliptic**, $B^2 - 4AC < 0$): steady-state voltage or temperature in charge-free space"
                ]
              ],
              "steps": [
                "Read the coefficients $A, B, C$ of the second-order partial derivatives and check the sign of $B^2 - 4AC$ to classify the PDE.",
                "For **Separation of Variables** (such as $u(x, t) = X(x)T(t)$ in the heat equation), divide by $\\alpha^2 X T$ so $\\frac{T'}{\\alpha^2 T} = \\frac{X''}{X} = -\\lambda$ (one separation constant), splitting the PDE into two ODEs.",
                "For a lossless transmission line or coaxial cable, match $v_{xx} = LC\\,v_{tt}$ with $v_{tt} = c^2 v_{xx}$ to read wave speed $v = 1/\\sqrt{LC}$."
              ],
              "variations": [
                "**Poisson's equation (with charge density $\\rho$):** $\\nabla^2 V = -\\rho/\\varepsilon$, reducing to Laplace's equation $\\nabla^2 V = 0$ when $\\rho = 0$.",
                "**Characteristic (surge) impedance of lossless coax:** $Z_0 = \\sqrt{L/C}$ (in ohms).",
                "**3D product separation:** Writing $V(x, y, z) = X(x)Y(y)Z(z)$ splits Laplace's equation into three 1D ODEs whose three separation constants add to $0$."
              ],
              "example": "A lossless coaxial cable with $L = 0.25\\,\\mu\\text{H/m}$ ($0.25 \\times 10^{-6}\\text{ H/m}$) and $C = 100\\text{ pF/m}$ ($100 \\times 10^{-12}\\text{ F/m}$) has product $LC = 2.5 \\times 10^{-17}\\text{ s}^2/\\text{m}^2$, giving wave speed $v = 1/\\sqrt{2.5 \\times 10^{-17}} = 2.0 \\times 10^8\\text{ m/s}$ ($2/3$ the speed of light). Also $V = x^2 + y^2 - 2z^2$ satisfies 3D Laplace since $\\nabla^2 V = 2 + 2 - 4 = 0$.",
              "trap": "Never swap Parabolic and Hyperbolic: **Heat** ($u_t = \\alpha^2 u_{xx}$, only one time derivative) is **Parabolic**, whereas **Wave / Coax** ($u_{tt} = c^2 u_{xx}$, two time derivatives) is **Hyperbolic**!",
              "problem": "Classify the Heat, Wave, and Laplace PDEs (Elliptic / Parabolic / Hyperbolic), and find wave speed $v$ on a lossless coax with $L = 0.25\\,\\mu\\text{H/m}$ and $C = 100\\text{ pF/m}$.",
              "answer": "Heat = **Parabolic**, Wave/Coax = **Hyperbolic**, Laplace = **Elliptic**; **$v = 2.0 \\times 10^8\\text{ m/s}$**.",
              "walkthrough": "Classify each partial differential equation (PDE) using the discriminant $\\Delta = B^2 - 4AC$ on its second-order derivatives:\nFor the **1D Heat equation** ($\\alpha^2 u_{xx} - u_t = 0$), $A = \\alpha^2, B = 0, C = 0$ (no $u_{tt}$ term), giving $\\Delta = 0$ (**Parabolic**). For the **1D Wave or lossless coax equation** ($c^2 u_{xx} - u_{tt} = 0$), $A = c^2, B = 0, C = -1$, giving $\\Delta = 4c^2 > 0$ (**Hyperbolic**). For **2D/3D Laplace's equation** ($V_{xx} + V_{yy} = 0$), $A = 1, B = 0, C = 1$, giving $\\Delta = -4 < 0$ (**Elliptic**).\nNow compute the coaxial cable's wave speed $v = \\frac{1}{\\sqrt{LC}}$ in base SI units: $L = 0.25 \\times 10^{-6}\\text{ H/m}$ and $C = 100 \\times 10^{-12}\\text{ F/m} = 1.0 \\times 10^{-10}\\text{ F/m}$. Multiplying gives $LC = 0.25 \\times 10^{-16} = 2.5 \\times 10^{-17}\\text{ s}^2/\\text{m}^2$. Taking the square root gives $\\sqrt{LC} = 0.5 \\times 10^{-8} = 5.0 \\times 10^{-9}\\text{ s/m}$, and inverting gives $v = \\frac{1}{5.0 \\times 10^{-9}} = 2.0 \\times 10^8\\text{ m/s}$."
            },
            {
              "label": "Legendre ODE (x=0 Ordinary) & Bessel ODE (Real Roots of J_n)",
              "eq": "\\begin{aligned} (1 - x^2)y'' - 2xy' + n(n+1)y &= 0 \\;\\;(\\text{Legendre}) \\\\ x^2 y'' + xy' + (x^2 - n^2)y &= 0 \\;\\;(\\text{Bessel}) \\end{aligned}",
              "vars": [
                [
                  "$(1 - x^2)$",
                  "leading coefficient of Legendre's ODE—nonzero at $x = 0$ (**ordinary point**), zero at $x = \\pm 1$ (**regular singular points**)"
                ],
                [
                  "$P_n(x)$",
                  "Legendre polynomials ($P_0 = 1$, $P_1 = x$, $P_2 = \\frac{1}{2}(3x^2 - 1)$) arising in spherical field and antenna problems"
                ],
                [
                  "$J_n(x)$",
                  "Bessel function of the first kind (order $n$)—behaves like a decaying cosine wave inside cylindrical waveguides"
                ],
                [
                  "$x_{nm}$",
                  "$m$-th positive root of $J_n(x) = 0$ (there are **infinitely many strictly real roots**)"
                ]
              ],
              "steps": [
                "Normalize any second-order ODE by dividing through by the coefficient of $y''$: points where the remaining coefficients stay analytic are **ordinary points**; points where denominators vanish are **singular points**.",
                "For Legendre's equation, dividing by $(1 - x^2)$ gives $y'' - \\frac{2x}{1 - x^2}y' + \\frac{n(n + 1)}{1 - x^2}y = 0$, proving **$x = 0$ is ordinary** and **$x = \\pm 1$ are regular singular points**.",
                "For a circular cylindrical waveguide of radius $a$, plug the matching real root $x_{nm}$ of $J_n(x) = 0$ (such as $x_{01} \\approx 2.4048$ for $J_0$) into the cutoff frequency formula $f_c = \\frac{x_{nm} c}{2\\pi a}$."
              ],
              "variations": [
                "**Coordinate-to-function matching:** Rectangular $\\to$ sines and cosines; **Cylindrical** $\\to$ **Bessel $J_n$**; **Spherical** $\\to$ **Legendre $P_n$**.",
                "**Bessel at $x = 0$:** Unlike Legendre, Bessel's equation divides by $x^2$, making $x = 0$ a **regular singular point** ($J_n(x)$ stays finite at $0$, while $Y_n(x)$ blows up to $-\\infty$).",
                "**Orthogonality of Legendre polynomials:** $\\int_{-1}^{1} P_m(x)P_n(x)\\,dx = 0$ for every $m \\ne n$."
              ],
              "example": "In an air-filled circular waveguide of radius $a = 5\\text{ cm} = 0.05\\text{ m}$ ($c = 3 \\times 10^8\\text{ m/s}$), the first root $x_{01} = 2.4048$ of $J_0(x) = 0$ gives the transverse-magnetic ($\\text{TM}_{01}$) cutoff frequency $f_c = \\frac{(2.4048)(3 \\times 10^8)}{2\\pi(0.05)} \\approx 2.296 \\times 10^9\\text{ Hz} = 2.296\\text{ GHz}$.",
              "trap": "Two major board traps: (1) In Legendre's ODE, **$x = 0$ is an ORDINARY point** (only $x = \\pm 1$ are singular); (2) $J_n(x) = 0$ has **INFINITELY MANY strictly real roots**, never just $n$ roots!",
              "problem": "Classify $x = 0$ and $x = \\pm 1$ in Legendre's ODE, and compute the $\\text{TM}_{01}$ cutoff frequency of an air-filled circular waveguide of radius $a = 5\\text{ cm}$ ($x_{01} = 2.4048$).",
              "answer": "Legendre: **$x = 0$ is ordinary**, **$x = \\pm 1$ are regular singular**; **$f_c \\approx 2.296\\text{ GHz}$**.",
              "walkthrough": "First normalize Legendre's ordinary differential equation $(1 - x^2)y'' - 2xy' + n(n + 1)y = 0$ by dividing every term by $(1 - x^2)$: $y'' - \\frac{2x}{1 - x^2}y' + \\frac{n(n + 1)}{1 - x^2}y = 0$.\nInspect the denominator $(1 - x^2) = (1 - x)(1 + x)$: at $x = 0$, the denominator equals $1 \\ne 0$, so both coefficients are completely smooth there—making **$x = 0$ an ordinary point**. At $x = +1$ and $x = -1$, the denominator vanishes linearly, making **$x = \\pm 1$ regular singular points**.\nFor the air-filled circular waveguide, convert the radius to meters ($a = 5\\text{ cm} = 0.05\\text{ m}$) and use the speed of light $c = 3.0 \\times 10^8\\text{ m/s}$. Substitute into $f_c = \\frac{x_{01} c}{2\\pi a}$: the numerator is $2.4048 \\times 3.0 \\times 10^8 = 7.2144 \\times 10^8\\text{ m/s}$, and the denominator is $2\\pi(0.05) = 0.1\\pi \\approx 0.31416\\text{ m}$. Dividing gives $f_c \\approx 2.296 \\times 10^9\\text{ Hz} = 2.296\\text{ GHz}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Matrices, Determinants, Cramer's Rule & Eigenvalues",
          "body": "A matrix is an organized grid of numbers encoding a linear transformation or circuit system $Ax = b$. Its **determinant** tells you whether $A$ is invertible ($\\det A \\ne 0$), while its **eigenvalues ($\\lambda$)** reveal the intrinsic stretch factors (natural frequencies or stability modes) of the system.",
          "formulas": [
            {
              "label": "Determinants, 2×2 Inverse & Cramer's Rule",
              "eq": "\\begin{aligned} \\det\\begin{bmatrix}a & b \\\\ c & d\\end{bmatrix} &= ad - bc \\\\ A^{-1} &= \\frac{1}{ad - bc}\\begin{bmatrix}d & -b \\\\ -c & a\\end{bmatrix} \\\\ x_i &= \\frac{D_i}{D} \\quad (D = \\det A \\ne 0) \\end{aligned}",
              "vars": [
                [
                  "$D = \\det A$",
                  "determinant of the square coefficient matrix $A$ (if $D = 0$, $A$ is **singular** and has NO inverse)"
                ],
                [
                  "$A^{-1}$",
                  "matrix inverse obeying $A A^{-1} = I$ (for a $2 \\times 2$ matrix: swap the main diagonal, negate the off-diagonal, and divide by $\\det A$)"
                ],
                [
                  "$D_i$",
                  "determinant formed by replacing column $i$ of $A$ with the right-hand constant column $b$"
                ]
              ],
              "steps": [
                "Compute the system determinant $D = \\det A$ first (for a $3 \\times 3$ matrix, expand along the row or column containing the most zeros, or apply Sarrus's diagonal rule).",
                "Check that $D \\ne 0$—if $D = 0$, Cramer's Rule fails because the system has either no solution or infinitely many solutions.",
                "Replace column $i$ with the constant vector $b$ to evaluate $D_i$, then divide $x_i = D_i / D$."
              ],
              "variations": [
                "**Key determinant identities:** $\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, $\\det(A^{-1}) = 1/\\det(A)$, and $\\det(kA) = k^n \\det(A)$ for an $n \\times n$ matrix.",
                "**Row operations:** Swapping any two rows multiplies $\\det A$ by $-1$; two identical or proportional rows force $\\det A = 0$.",
                "**Symmetric versus skew-symmetric:** Symmetric satisfies $A^T = A$; skew-symmetric satisfies $A^T = -A$, which forces every main-diagonal entry to equal **$0$**."
              ],
              "example": "To solve $2x + y = 7$ and $x - 3y = -7$ via Cramer's Rule, compute $D = 2(-3) - 1(1) = -7$, $D_x = 7(-3) - 1(-7) = -14$, and $D_y = 2(-7) - 7(1) = -21$. Dividing gives $x = (-14)/(-7) = 2$ and $y = (-21)/(-7) = 3$.",
              "trap": "NEVER assume $\\det(A + B) = \\det(A) + \\det(B)$—determinants are NOT additive! Also remember that scaling an $n \\times n$ matrix by $k$ scales its determinant by **$k^n$** (once per row), NOT just $k$.",
              "problem": "Solve $2x + y = 7$ and $x - 3y = -7$ using Cramer's Rule, and state when Cramer's Rule fails.",
              "answer": "**$x = 2,\\; y = 3$**; fails whenever **$\\det A = 0$** (singular matrix).",
              "walkthrough": "Write the coefficient matrix $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix}$ and the right-hand constant column $b = \\begin{bmatrix} 7 \\\\ -7 \\end{bmatrix}$.\nFirst compute the system determinant $D = \\det A$: $D = (2)(-3) - (1)(1) = -6 - 1 = -7$. Because $D = -7 \\ne 0$, the matrix is nonsingular and Cramer's Rule guarantees one unique solution.\nNext form $D_x$ by replacing the first column (the $x$-coefficients) with $b$: $D_x = \\det\\begin{bmatrix} 7 & 1 \\\\ -7 & -3 \\end{bmatrix} = (7)(-3) - (1)(-7) = -21 + 7 = -14$.\nForm $D_y$ by replacing the second column (the $y$-coefficients) with $b$: $D_y = \\det\\begin{bmatrix} 2 & 7 \\\\ 1 & -7 \\end{bmatrix} = (2)(-7) - (7)(1) = -14 - 7 = -21$.\nDivide by $D = -7$: $x = \\frac{-14}{-7} = 2$ and $y = \\frac{-21}{-7} = 3$. Cramer's Rule fails whenever $D = \\det A = 0$ (singular coefficient matrix), since division by zero cannot isolate a unique solution."
            },
            {
              "label": "Eigenvalues, Characteristic Equation & Trace/Det Shortcuts",
              "eq": "\\begin{aligned} \\det(A - \\lambda I) &= 0 \\\\ \\sum \\lambda_i &= \\text{tr}(A),\\quad \\prod \\lambda_i = \\det(A) \\end{aligned}",
              "vars": [
                [
                  "$\\lambda$",
                  "eigenvalue: a scalar stretch factor satisfying $A\\mathbf{v} = \\lambda\\mathbf{v}$ for some nonzero eigenvector $\\mathbf{v}$"
                ],
                [
                  "$I$",
                  "identity matrix ($1$s on the main diagonal, $0$s everywhere else)"
                ],
                [
                  "$\\text{tr}(A)$",
                  "trace of $A$: the simple sum of the main diagonal entries ($a_{11} + a_{22} + \\dots + a_{nn}$)"
                ]
              ],
              "steps": [
                "Subtract $\\lambda$ from every main-diagonal entry of $A$ to build $(A - \\lambda I)$.",
                "Set $\\det(A - \\lambda I) = 0$ and solve the resulting characteristic polynomial for all eigenvalues $\\lambda_i$.",
                "Run a 2-second check on every answer: verify that your eigenvalues **add up to $\\text{tr}(A)$** and **multiply to $\\det(A)$**."
              ],
              "variations": [
                "**$2 \\times 2$ trace–determinant shortcut:** Jump straight to the characteristic equation $\\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A) = 0$ without expanding $\\det(A - \\lambda I)$ by hand.",
                "**Triangular and diagonal matrices:** The eigenvalues are simply the numbers sitting along the **main diagonal**.",
                "**Finding the second eigenvalue of a $2 \\times 2$ matrix:** Once you know $\\lambda_1$, immediately compute $\\lambda_2 = \\text{tr}(A) - \\lambda_1$.",
                "**Finding or checking an eigenvector:** For a known eigenvalue $\\lambda$, solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero vector $\\mathbf{v}$. On multiple-choice questions, simply multiply $A\\mathbf{v}$ and verify it equals $\\lambda\\mathbf{v}$—remembering that any nonzero scalar multiple of $\\mathbf{v}$ is also an eigenvector for the same $\\lambda$."
              ],
              "example": "For $A = \\begin{bmatrix} 5 & 2 \\\\ 2 & 2 \\end{bmatrix}$, the trace is $\\text{tr}(A) = 5 + 2 = 7$ and the determinant is $\\det(A) = (5)(2) - (2)(2) = 6$. The characteristic equation $\\lambda^2 - 7\\lambda + 6 = 0$ factors into $(\\lambda - 6)(\\lambda - 1) = 0$, giving eigenvalues $\\lambda = 6$ and $\\lambda = 1$.",
              "trap": "In the $2 \\times 2$ characteristic equation $\\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A) = 0$, do NOT drop the **MINUS** sign in front of the trace!",
              "problem": "Find both eigenvalues of $A = \\begin{bmatrix}5 & 2 \\\\ 2 & 2\\end{bmatrix}$ using the trace–determinant shortcut.",
              "answer": "**$\\lambda = 6$ and $\\lambda = 1$**",
              "walkthrough": "For any $2 \\times 2$ matrix $A$, the characteristic equation $\\det(A - \\lambda I) = 0$ always simplifies to $\\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A) = 0$.\nStep 1: Compute the trace by summing the main diagonal entries: $\\text{tr}(A) = 5 + 2 = 7$.\nStep 2: Compute the determinant: $\\det(A) = (5)(2) - (2)(2) = 10 - 4 = 6$.\nStep 3: Substitute both values into the shortcut (remembering the minus sign in front of the trace): $\\lambda^2 - 7\\lambda + 6 = 0$. Factoring gives $(\\lambda - 6)(\\lambda - 1) = 0$, so the two eigenvalues are $\\lambda_1 = 6$ and $\\lambda_2 = 1$. (Quick verification: $6 + 1 = 7 = \\text{tr}(A)$ and $6 \\times 1 = 6 = \\det(A)$.)"
            },
            {
              "label": "Matrix Product Conformity & 3×3 Adjugate (Classical Adjoint) Inverse",
              "eq": "\\begin{aligned} A_{m \\times n}\\,B_{n \\times p} &= C_{m \\times p} \\quad (\\text{inner dimensions } n \\text{ match}) \\\\ A^{-1} &= \\frac{1}{\\det A}\\,\\operatorname{adj}(A) = \\frac{1}{\\det A}\\,C_{\\text{cof}}^T \\end{aligned}",
              "vars": [
                [
                  "$m \\times n,\\; n \\times p$",
                  "row-by-column dimensions of $A$ and $B$: the inner numbers ($n$ and $n$) must match, leaving outer result size $m \\times p$"
                ],
                [
                  "$C_{\\text{cof}}$",
                  "cofactor matrix whose $(i, j)$ entry is $(-1)^{i+j} M_{ij}$ (checkerboard sign times $2 \\times 2$ minor determinant deleting row $i$ and column $j$)"
                ],
                [
                  "$\\operatorname{adj}(A) = C_{\\text{cof}}^T$",
                  "**adjugate** (classical adjoint) matrix formed by **transposing** (swapping rows and columns of) the cofactor matrix"
                ]
              ],
              "steps": [
                "Before multiplying $AB$, write sizes side by side as $(m \\times n)(n \\times p)$: if the two inner numbers match, the product exists with outer size $(m \\times p)$; in general **$AB \\ne BA$**.",
                "To invert a $3 \\times 3$ matrix by hand, compute $\\det A$ first: if $\\det A = 0$, stop immediately (the matrix is **singular** and has no inverse).",
                "Build all nine signed cofactors using the checkerboard signs $\\begin{bmatrix}+ & - & + \\\\ - & + & - \\\\ + & - & +\\end{bmatrix}$, **transpose** the cofactor matrix into $\\operatorname{adj}(A)$, and divide every entry by $\\det A$. Always check one row-times-column dot product of $A\\,A^{-1}$ against the identity matrix $I$!"
              ],
              "variations": [
                "**Link to the $2 \\times 2$ inverse shortcut:** Applying $\\frac{1}{\\det A} C_{\\text{cof}}^T$ to $\\begin{bmatrix}a & b \\\\ c & d\\end{bmatrix}$ gives $\\frac{1}{ad - bc}\\begin{bmatrix}d & -b \\\\ -c & a\\end{bmatrix}$—the exact rule you already know!",
                "**Adjugate identity:** For every square $n \\times n$ matrix (even singular ones), $A\\,\\operatorname{adj}(A) = \\operatorname{adj}(A)\\,A = (\\det A)\\,I$.",
                "**Order reversal on inverses and transposes:** $(AB)^{-1} = B^{-1}A^{-1}$ and $(AB)^T = B^T A^T$ (like putting on socks then shoes, and removing shoes first—an **analogy**, not a proof)."
              ],
              "example": "For $A_{2 \\times 3} B_{3 \\times 4}$, inner dimensions match ($3 = 3$) giving size $2 \\times 4$, while $B_{3 \\times 4} A_{2 \\times 3}$ is undefined ($4 \\ne 2$). For $A = \\begin{bmatrix}1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0\\end{bmatrix}$, $\\det A = 1$, cofactors transpose to $\\operatorname{adj}(A) = \\begin{bmatrix}-24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1\\end{bmatrix} = A^{-1}$.",
              "trap": "The #1 $3 \\times 3$ inverse mistake is forgetting to **transpose** the cofactor matrix (leaving row 1 column 2 swapped with row 2 column 1)! Also never swap the checkerboard signs on entries $(1, 2), (2, 1), (2, 3), (3, 2)$—all four carry minus signs.",
              "problem": "Check whether $A_{2\\times 3}B_{3\\times 4}$ and $B_{3\\times 4}A_{2\\times 3}$ are defined, and find $A^{-1}$ for $A = \\begin{bmatrix}1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0\\end{bmatrix}$ using the adjugate formula.",
              "answer": "$AB$ is **$2 \\times 4$**; $BA$ is **undefined**; $A^{-1} = \\begin{bmatrix}-24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1\\end{bmatrix}$.",
              "walkthrough": "Part 1 (Conformity): Writing $A_{2 \\times 3} B_{3 \\times 4}$, the inner dimensions are both **$3$**, so $AB$ is defined with outer size **$2 \\times 4$**. Reversing to $B_{3 \\times 4} A_{2 \\times 3}$ puts inner dimensions $4$ and $2$ side by side ($4 \\ne 2$), so $BA$ is **undefined**.\nPart 2 ($3 \\times 3$ adjugate inverse): First expand $\\det A$ along row 1:\n$\\det A = 1(1\\cdot 0 - 4\\cdot 6) - 2(0\\cdot 0 - 4\\cdot 5) + 3(0\\cdot 6 - 1\\cdot 5) = -24 + 40 - 15 = 1$. Since $\\det A = 1 \\ne 0$, $A^{-1}$ exists and equals $\\operatorname{adj}(A)$ directly.\nCompute each row of the cofactor matrix $C_{\\text{cof}}$ using checkerboard signs $(+, -, + / -, +, - / +, -, +)$:\n- Row 1: $+(-24) = -24$, $-(-20) = 20$, $+(-5) = -5$.\n- Row 2: $-(0 - 18) = 18$, $+(0 - 15) = -15$, $-(6 - 10) = 4$.\n- Row 3: $+(8 - 3) = 5$, $-(4 - 0) = -4$, $+(1 - 0) = 1$.\nSo $C_{\\text{cof}} = \\begin{bmatrix}-24 & 20 & -5 \\\\ 18 & -15 & 4 \\\\ 5 & -4 & 1\\end{bmatrix}$. **Transpose** rows into columns to get $\\operatorname{adj}(A) = C_{\\text{cof}}^T$, then divide by $\\det A = 1$: **$A^{-1} = \\begin{bmatrix}-24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1\\end{bmatrix}$**. (Verify row 1 times col 1: $1(-24) + 2(20) + 3(-5) = -24 + 40 - 15 = 1$, and row 1 times col 2: $18 - 30 + 12 = 0$!)"
            },
            {
              "label": "Matrix Rank, Rouché–Capelli Consistency & Rank–Nullity Theorem",
              "eq": "\\begin{aligned} \\operatorname{rank}(A) + \\operatorname{nullity}(A) &= n \\\\ \\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) &\\implies \\text{consistent} \\end{aligned}",
              "vars": [
                [
                  "$\\operatorname{rank}(A)$",
                  "number of nonzero rows (equivalently, pivot columns) left after reducing $A$ to row-echelon form"
                ],
                [
                  "$\\operatorname{nullity}(A)$",
                  "dimension of the null space ($A\\mathbf{x} = \\mathbf{0}$), equal to the count of **free variables**"
                ],
                [
                  "$n,\\; [A \\mid \\mathbf{b}]$",
                  "total number of **columns** (unknown variables) of $A$, and the augmented matrix gluing right-hand vector $\\mathbf{b}$ onto $A$"
                ]
              ],
              "steps": [
                "Use elementary row operations (swap rows, scale a row, add a multiple of one row to another) to reduce the augmented matrix $[A \\mid \\mathbf{b}]$ to row-echelon (staircase) form.",
                "Count pivots in the left block for $\\operatorname{rank}(A)$ and pivots in the whole augmented matrix for $\\operatorname{rank}([A \\mid \\mathbf{b}])$, then apply **Rouché–Capelli**: if $\\operatorname{rank}(A) < \\operatorname{rank}([A \\mid \\mathbf{b}])$ (a row like $[0\\; 0\\; 0 \\mid 5]$), there is **NO solution**; if equal and equal to $n$, there is a **unique solution**; if equal and strictly less than $n$, there are **infinitely many solutions**.",
                "Subtract from column count $n$ to find free variables using **Rank–Nullity**: $\\operatorname{nullity}(A) = n - \\operatorname{rank}(A)$."
              ],
              "variations": [
                "**Square invertible link:** For an $n \\times n$ matrix, $\\operatorname{rank}(A) = n \\iff \\operatorname{nullity}(A) = 0 \\iff \\det A \\ne 0$ (meaning $A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b}$).",
                "**Row rank equals column rank:** Whether you count independent rows or independent columns, you always get the exact same integer $\\operatorname{rank}(A)$.",
                "**Homogeneous systems ($A\\mathbf{x} = \\mathbf{0}$):** Always consistent (trivial solution $\\mathbf{x} = \\mathbf{0}$ always works); nontrivial solutions exist if and only if $\\operatorname{rank}(A) < n$."
              ],
              "example": "Row-reducing $[A \\mid \\mathbf{b}]$ for $A = \\begin{bmatrix}1 & 2 & 1 \\\\ 2 & 4 & 2 \\\\ 1 & 3 & 2\\end{bmatrix},\\; \\mathbf{b} = \\begin{bmatrix}4 \\\\ 8 \\\\ 6\\end{bmatrix}$ yields $\\begin{bmatrix}1 & 2 & 1 & 4 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0\\end{bmatrix}$. Two pivots give $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 2 < n = 3$, so $\\operatorname{nullity}(A) = 1$ and the system has **infinitely many solutions** $(t,\\; 2 - t,\\; t)$.",
              "trap": "In Rank–Nullity, $n$ is always the number of **COLUMNS** (unknowns) of $A$, NOT the number of rows! And never compute matrix rank by eyeballing raw rows before row-reducing—a dependent row can hide as a sum of two other rows.",
              "problem": "For $A = \\begin{bmatrix}1 & 2 & 1 \\\\ 2 & 4 & 2 \\\\ 1 & 3 & 2\\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix}4 \\\\ 8 \\\\ 6\\end{bmatrix}$, row-reduce $[A \\mid \\mathbf{b}]$ to determine $\\operatorname{rank}(A)$, $\\operatorname{rank}([A \\mid \\mathbf{b}])$, $\\operatorname{nullity}(A)$, and classify the solution set.",
              "answer": "$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = $ **$2$**, $\\operatorname{nullity}(A) = $ **$1$**; **infinitely many solutions** ($x = t,\\; y = 2 - t,\\; z = t$).",
              "walkthrough": "Form the augmented matrix $[A \\mid \\mathbf{b}] = \\begin{bmatrix}1 & 2 & 1 & 4 \\\\ 2 & 4 & 2 & 8 \\\\ 1 & 3 & 2 & 6\\end{bmatrix}$ (here there are $n = 3$ unknown columns: $x, y, z$).\nStep 1 (Row-reduce to echelon form): Replace $R_2 \\leftarrow R_2 - 2R_1$, giving $[0\\; 0\\; 0 \\mid 0]$. Replace $R_3 \\leftarrow R_3 - R_1$, giving $[0\\; 1\\; 1 \\mid 2]$. Swap $R_2$ and $R_3$ so the staircase sits cleanly: $\\begin{bmatrix}1 & 2 & 1 & 4 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0\\end{bmatrix}$.\nStep 2 (Count pivots and apply Rouché–Capelli): Rows 1 and 2 have pivots in columns 1 and 2, while row 3 is all zeros. So $\\operatorname{rank}(A) = 2$ and $\\operatorname{rank}([A \\mid \\mathbf{b}]) = 2$. Because both ranks match, the system is **consistent**.\nStep 3 (Rank–Nullity and solution family): With $n = 3$ unknowns, $\\operatorname{nullity}(A) = 3 - 2 = 1$ (one free variable, $z = t$). Since $\\operatorname{rank}(A) = 2 < 3$, there are **infinitely many solutions**. Back-substituting gives $y + t = 2 \\implies y = 2 - t$, and $x + 2(2 - t) + t = 4 \\implies x = t$ (check at $t = 5$: $5 + 2(-3) + 5 = 4$, $10 + 4(-3) + 10 = 8$, $5 + 3(-3) + 10 = 6$—exact!)."
            },
            {
              "label": "Cayley–Hamilton Theorem (P(A) = 0)",
              "eq": "\\begin{aligned} P(\\lambda) &= \\det(A - \\lambda I) = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_0 \\\\ P(A) &= A^n + c_{n-1}A^{n-1} + \\dots + c_0 I = \\mathbf{0} \\end{aligned}",
              "vars": [
                [
                  "$P(\\lambda)$",
                  "characteristic polynomial of square $n \\times n$ matrix $A$"
                ],
                [
                  "$c_0 I$",
                  "constant term $c_0$ multiplied by the **$n \\times n$ identity matrix $I$** (never leave it as a plain scalar number!)"
                ],
                [
                  "$\\mathbf{0}$",
                  "the $n \\times n$ zero matrix obtained when $A$ is plugged back into its own characteristic equation"
                ]
              ],
              "steps": [
                "Find the characteristic polynomial $P(\\lambda)$ of square matrix $A$ (for a $2 \\times 2$ matrix, jump straight to $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$).",
                "Replace every $\\lambda^k$ with the matrix power $A^k$, and replace the standalone constant $c_0$ with **$c_0 I$**.",
                "Rearrange $P(A) = \\mathbf{0}$ to express high powers ($A^2, A^3, \\dots$) or the inverse ($A^{-1}$, by multiplying the whole equation by $A^{-1}$ whenever $c_0 \\ne 0$) as tiny linear combinations of lower powers of $A$ and $I$."
              ],
              "variations": [
                "**Fast $2 \\times 2$ inverse via Cayley–Hamilton:** From $A^2 - \\operatorname{tr}(A)A + (\\det A)I = \\mathbf{0}$, multiply by $A^{-1}$ to get $A^{-1} = \\frac{1}{\\det A}(\\operatorname{tr}(A)I - A)$—instant check without cofactors!",
                "**Reducing gigantic matrix powers (e.g., $A^{10}$):** Repeatedly replace every $A^2$ with $\\operatorname{tr}(A)A - (\\det A)I$ (or divide $\\lambda^{10}$ by $P(\\lambda)$ and plug $A$ into the degree-$1$ remainder $r_1 A + r_0 I$!).",
                "**Why it never works for rectangular matrices:** Only **square** matrices have characteristic polynomials and matching powers $A^k$."
              ],
              "example": "For $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 3\\end{bmatrix}$, $\\operatorname{tr}(A) = 5$ and $\\det A = 5$, so $P(\\lambda) = \\lambda^2 - 5\\lambda + 5$. By Cayley–Hamilton, $A^2 - 5A + 5I = \\mathbf{0}$, giving $A^2 = 5A - 5I = \\begin{bmatrix}5 & 5 \\\\ 5 & 10\\end{bmatrix}$ and $A^{-1} = I - \\frac{1}{5}A = \\begin{bmatrix}0.6 & -0.2 \\\\ -0.2 & 0.4\\end{bmatrix}$.",
              "trap": "Always attach the identity matrix **$I$** to the constant term ($c_0 I$, NOT scalar $c_0$!), and never fall into the circular trap of 'proving' Cayley–Hamilton by plugging $\\lambda = A$ into $\\det(A - \\lambda I) = 0$ (determinants take scalar entries, not matrix substitutions!).",
              "problem": "For $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 3\\end{bmatrix}$, use the Cayley–Hamilton Theorem to compute both $A^2$ and $A^{-1}$ without multiplying $A$ by itself or computing cofactors.",
              "answer": "$A^2 = \\begin{bmatrix}5 & 5 \\\\ 5 & 10\\end{bmatrix}$ and $A^{-1} = \\begin{bmatrix}0.6 & -0.2 \\\\ -0.2 & 0.4\\end{bmatrix}$.",
              "walkthrough": "Step 1 (Characteristic polynomial): Compute trace $\\operatorname{tr}(A) = 2 + 3 = 5$ and determinant $\\det A = (2)(3) - (1)(1) = 5$. Thus $P(\\lambda) = \\lambda^2 - 5\\lambda + 5 = 0$.\nStep 2 (Apply Cayley–Hamilton): Replace $\\lambda$ with $A$ and multiply the constant $5$ by the $2 \\times 2$ identity matrix $I$: $A^2 - 5A + 5I = \\mathbf{0}$.\nStep 3 (Compute $A^2$): Rearrange to $A^2 = 5A - 5I = 5\\begin{bmatrix}2 & 1 \\\\ 1 & 3\\end{bmatrix} - 5\\begin{bmatrix}1 & 0 \\\\ 0 & 1\\end{bmatrix} = \\begin{bmatrix}10 - 5 & 5 \\\\ 5 & 15 - 5\\end{bmatrix} = \\begin{bmatrix}5 & 5 \\\\ 5 & 10\\end{bmatrix}$. (Verify directly: row 1 times col 1 is $2^2 + 1^2 = 5$; row 2 times col 2 is $1^2 + 3^2 = 10$!)\nStep 4 (Compute $A^{-1}$): Since $\\det A = 5 \\ne 0$, multiply $A^2 - 5A + 5I = \\mathbf{0}$ by $A^{-1}$: $A - 5I + 5A^{-1} = \\mathbf{0} \\implies A^{-1} = \\frac{1}{5}(5I - A) = I - \\frac{1}{5}A = \\begin{bmatrix}1 - 0.4 & -0.2 \\\\ -0.2 & 1 - 0.6\\end{bmatrix} = \\begin{bmatrix}0.6 & -0.2 \\\\ -0.2 & 0.4\\end{bmatrix}$. (Check: $A\\,A^{-1} = \\begin{bmatrix}1.2 - 0.2 & -0.4 + 0.4 \\\\ 0.6 - 0.6 & -0.2 + 1.2\\end{bmatrix} = I$!)"
            }
          ]
        },
        {
          "type": "table",
          "caption": "Special Square Matrices: Symmetric, Skew-Symmetric, Orthogonal, Hermitian & Unitary",
          "headers": [
            "Matrix Type",
            "Defining Equation",
            "Key Exam Property"
          ],
          "rows": [
            [
              "**Symmetric** (real)",
              "$A^T = A$",
              "Real matrix equal to its **matrix transpose** (swapping rows and columns); mirrors across the main diagonal and always has real eigenvalues."
            ],
            [
              "**Skew-Symmetric** (real)",
              "$A^T = -A$",
              "Real matrix equal to the negative of its matrix transpose; every main-diagonal entry MUST equal **$0$**."
            ],
            [
              "**Orthogonal** (real)",
              "$Q^T = Q^{-1}$ (equivalently $Q^T Q = I$)",
              "Real square matrix with orthonormal columns and rows; inverse equals the transpose (no division needed), and $\\det Q = \\pm 1$."
            ],
            [
              "**Hermitian** (complex)",
              "$A^H = A$, where $A^H = (\\bar{A})^T$",
              "Complex analogue of symmetric using the **conjugate transpose** (complex conjugate, then transpose); every main-diagonal entry is purely real and all eigenvalues are real."
            ],
            [
              "**Unitary** (complex)",
              "$U^H = U^{-1}$ (equivalently $U^H U = I$)",
              "Complex analogue of orthogonal using the conjugate transpose; preserves complex vector length and satisfies $|\\det U| = 1$."
            ]
          ],
          "problem": "Match each $2 \\times 2$ matrix to its primary classification (**Symmetric**, **Skew-Symmetric**, **Orthogonal**, or **Hermitian**): $M_1 = \\begin{bmatrix} 3 & -2 \\\\ -2 & 7 \\end{bmatrix}$, $M_2 = \\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix}$, $M_3 = \\begin{bmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{bmatrix}$, and $M_4 = \\begin{bmatrix} 5 & 1 - 3j \\\\ 1 + 3j & 2 \\end{bmatrix}$.",
          "answer": "$M_1$ = **Symmetric**, $M_2$ = **Skew-Symmetric**, $M_3$ = **Orthogonal**, $M_4$ = **Hermitian** (not symmetric).",
          "walkthrough": "Test each matrix directly against its defining equation:\nFor $M_1 = \\begin{bmatrix} 3 & -2 \\\\ -2 & 7 \\end{bmatrix}$, swapping rows and columns gives $M_1^T = \\begin{bmatrix} 3 & -2 \\\\ -2 & 7 \\end{bmatrix} = M_1$, so $M_1$ is **Symmetric** (real; note every real symmetric matrix is also trivially Hermitian over complex numbers).\nFor $M_2 = \\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix}$, taking the transpose flips the signs off the diagonal: $M_2^T = \\begin{bmatrix} 0 & -4 \\\\ 4 & 0 \\end{bmatrix} = -M_2$, and every main-diagonal entry is $0$, confirming $M_2$ is **Skew-Symmetric**.\nFor $M_3 = \\begin{bmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{bmatrix}$, it is neither symmetric ($-0.8 \\ne 0.8$) nor skew-symmetric (nonzero diagonal). Instead compute $M_3^T M_3 = \\begin{bmatrix} 0.6 & 0.8 \\\\ -0.8 & 0.6 \\end{bmatrix}\\begin{bmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{bmatrix} = \\begin{bmatrix} 0.36 + 0.64 & -0.48 + 0.48 \\\\ -0.48 + 0.48 & 0.64 + 0.36 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$ (and $\\det M_3 = 0.36 + 0.64 = +1$), so $M_3$ is **Orthogonal** (so $M_3^{-1} = M_3^T$ with zero division!).\nFor $M_4 = \\begin{bmatrix} 5 & 1 - 3j \\\\ 1 + 3j & 2 \\end{bmatrix}$, the plain transpose $M_4^T$ swaps $1 - 3j$ and $1 + 3j$, so $M_4$ is NOT symmetric. However, taking the conjugate transpose swaps them back AND flips the sign of $j$: $M_4^H = (\\bar{M_4})^T = \\begin{bmatrix} 5 & 1 - 3j \\\\ 1 + 3j & 2 \\end{bmatrix} = M_4$, with purely real diagonal entries $5$ and $2$, confirming $M_4$ is **Hermitian**."
        }
      ]
    },
    {
      "id": "discrete-math",
      "heading": "6. Discrete Mathematics: Logic, Sets, Relations, Pigeonhole, Graphs & Recurrences",
      "lead": "Discrete Mathematics studies countable, distinct objects—True/False logic statements, finite sets, network graphs, and step-by-step recurrences—forming the foundation of digital protection relays and computer algorithms.",
      "blocks": [
        {
          "type": "concept",
          "title": "Propositional Logic, Implications & De Morgan's Laws",
          "body": "A **proposition** is a clear declarative statement that is either **True (T)** or **False (F)**, never both. Compound statements combine propositions using NOT ($\\neg$), AND ($\\land$), OR ($\\lor$), Exclusive OR ($\\oplus$), Implication ($p \\to q$), and Biconditional ($p \\leftrightarrow q$). A **Tautology** is True in every truth-table row (like $p \\lor \\neg p$); a **Contradiction** is False in every row (like $p \\land \\neg p$).",
          "formulas": [
            {
              "label": "Implication, Contrapositive & De Morgan's Laws",
              "eq": "\\begin{aligned} (p \\to q) &\\equiv (\\neg p \\lor q) \\equiv (\\neg q \\to \\neg p) \\\\ \\neg(p \\land q) &\\equiv \\neg p \\lor \\neg q \\\\ \\neg(p \\lor q) &\\equiv \\neg p \\land \\neg q \\end{aligned}",
              "vars": [
                [
                  "$p \\to q$",
                  "implication ('if $p$, then $q$')—False **ONLY** when $p$ is True and $q$ is False"
                ],
                [
                  "$\\neg q \\to \\neg p$",
                  "**Contrapositive** (swap AND negate both parts)—ALWAYS 100% logically equivalent to $p \\to q$"
                ],
                [
                  "$q \\to p,\\; \\neg p \\to \\neg q$",
                  "**Converse** (swap only) and **Inverse** (negate only)—equivalent to each other, NOT to $p \\to q$"
                ],
                [
                  "$\\neg, \\land, \\lor$",
                  "logical NOT, AND, and inclusive OR operators"
                ]
              ],
              "steps": [
                "To evaluate an implication $p \\to q$, think of it as a promise (an analogy for intuition): the promise is broken (False) ONLY when the condition $p$ is True and the promised outcome $q$ is False. Whenever $p$ is False, $p \\to q$ is automatically True.",
                "To remove an implication arrow, rewrite $p \\to q$ as $\\neg p \\lor q$; to negate it, apply De Morgan's Law to get $\\neg(p \\to q) \\equiv p \\land \\neg q$.",
                "Apply De Morgan's Laws by distributing $\\neg$ inside the parentheses and flipping $\\land$ to $\\lor$ (or $\\lor$ to $\\land$)."
              ],
              "variations": [
                "**Truth-table row count:** A statement with $n$ distinct Boolean variables has exactly **$2^n$** truth-table rows.",
                "**Biconditional ($p \\leftrightarrow q$) versus Exclusive OR ($p \\oplus q$):** Biconditional is True when $p$ and $q$ match (both True or both False); Exclusive OR is the exact opposite (True when they differ).",
                "**Negating quantifiers:** $\\neg(\\forall x\\,P(x))$ is logically equivalent to $\\exists x\\,\\neg P(x)$, and $\\neg(\\exists x\\,P(x))$ is logically equivalent to $\\forall x\\,\\neg P(x)$."
              ],
              "example": "Take the implication $p \\to q$: 'If the breaker trips ($p$), power shuts off ($q$).' Its logically identical **contrapositive** ($\\neg q \\to \\neg p$) is: 'If power did NOT shut off, then the breaker did NOT trip.' Its exact **negation** ($p \\land \\neg q$) is: 'The breaker tripped AND power stayed on.'",
              "trap": "Never confuse the **Converse** ($q \\to p$) or **Inverse** ($\\neg p \\to \\neg q$) with the **Contrapositive** ($\\neg q \\to \\neg p$)—ONLY the contrapositive keeps the exact same truth table as $p \\to q$!",
              "problem": "Write the logically equivalent **contrapositive** and exact **negation** of 'If the breaker trips ($p$), power shuts off ($q$).'",
              "answer": "Contrapositive: **$\\neg q \\to \\neg p$** ('If power did not shut off, the breaker did not trip'); Negation: **$p \\land \\neg q$** ('The breaker tripped AND power stayed on').",
              "walkthrough": "Let $p$ stand for 'the breaker trips' and $q$ stand for 'power shuts off', so the original statement is the implication $p \\to q$.\nTo form the **contrapositive**, both swap the order of $p$ and $q$ AND negate each part, producing $\\neg q \\to \\neg p$: 'If power did not shut off, then the breaker did not trip.' You can check every truth-table row to verify that $\\neg q \\to \\neg p$ is False only when $\\neg q$ is True ($q$ is False) and $\\neg p$ is False ($p$ is True)—the exact same single False row as $p \\to q$.\nTo form the **negation** $\\neg(p \\to q)$, first rewrite $p \\to q$ without the arrow as $\\neg p \\lor q$, then apply De Morgan's Law: $\\neg(\\neg p \\lor q) \\equiv \\neg(\\neg p) \\land \\neg q \\equiv p \\land \\neg q$. In plain English, that states the exact one scenario where the rule failed: 'The breaker tripped AND power stayed on.'"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Set Theory, Power Sets & Pigeonhole Principle",
          "body": "A **set** is an unordered collection of distinct elements (order and repeats do not change the set: $\\{1, 2, 2\\} = \\{2, 1\\}$). The **Power Set $\\mathcal{P}(A)$** gathers every possible subset of $A$, while the **Inclusion–Exclusion Principle** prevents double-counting when groups overlap.",
          "formulas": [
            {
              "label": "Power Set Size (2ⁿ) & Inclusion–Exclusion Principle",
              "eq": "\\begin{aligned} |\\mathcal{P}(A)| &= 2^{|A|},\\quad \\text{proper subsets} = 2^{|A|} - 1 \\\\ |A \\cup B| &= |A| + |B| - |A \\cap B| \\end{aligned}",
              "vars": [
                [
                  "$|A|$",
                  "cardinality (number of distinct elements in set $A$)"
                ],
                [
                  "$|\\mathcal{P}(A)|$",
                  "total number of subsets of $A$, including both the empty set $\\emptyset$ and $A$ itself"
                ],
                [
                  "$|A \\cup B|, |A \\cap B|$",
                  "count in $A$ OR $B$ (union) and count in BOTH $A$ AND $B$ (intersection)"
                ]
              ],
              "steps": [
                "Count the distinct elements $n = |A|$ (ignoring duplicates). Because each element has 2 independent choices (included or excluded), there are $2^n$ total subsets.",
                "Subtract $1$ (to remove the full set $A$ itself) whenever asked for **proper subsets**, or subtract $2$ for **non-empty proper subsets**.",
                "For overlapping sets, add the individual set sizes and subtract their shared overlap $|A \\cap B|$ (for three sets, subtract all pairwise overlaps and add back the triple overlap $|A \\cap B \\cap C|$)."
              ],
              "variations": [
                "**Three-set Inclusion–Exclusion:** $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$.",
                "**Cartesian product size:** $|A \\times B| = |A| \\cdot |B|$, counting all ordered pairs $(a, b)$.",
                "**Empty set power set:** The empty set $\\emptyset$ is a subset of every set, and $|\\mathcal{P}(\\emptyset)| = 2^0 = 1$ because $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$."
              ],
              "example": "A 4-element set $A = \\{a, b, c, d\\}$ has $2^4 = 16$ total subsets and $2^4 - 1 = 15$ proper subsets. Among $50$ students where $30$ study differential equations, $25$ study discrete math, and $10$ study both, the union size is $30 + 25 - 10 = 45$, leaving $50 - 45 = 5$ students studying neither.",
              "trap": "Read carefully whether a question asks for **subsets** ($2^n$) or **proper subsets** ($2^n - 1$)—dropping the `− 1` costs an easy point!",
              "problem": "How many **proper subsets** does a 4-element set have? Also, in a group of $50$ students where $30$ study DE, $25$ study Discrete Math, and $10$ study both, how many study neither?",
              "answer": "**$15$ proper subsets** ($2^4 - 1$); **$5$ study neither**.",
              "walkthrough": "For the 4-element set ($n = 4$), each element can either be placed inside a subset or left out, creating $2^4 = 16$ total subsets (including both $\\emptyset$ and the full set itself). A **proper** subset excludes the full set itself, leaving $2^4 - 1 = 16 - 1 = 15$ proper subsets.\nFor the overlapping student groups, let $D$ be those studying differential equations ($|D| = 30$) and $M$ be those studying discrete mathematics ($|M| = 25$), with overlap $|D \\cap M| = 10$. Adding $30 + 25 = 55$ counts the $10$ students in both groups twice.\nApply Inclusion–Exclusion to subtract that double-count once: $|D \\cup M| = 30 + 25 - 10 = 45$ students studying at least one of the two subjects. Subtracting from the $50$ total students leaves $50 - 45 = 5$ students studying neither."
            },
            {
              "label": "Generalized Pigeonhole Principle",
              "eq": "\\begin{aligned} \\text{Max box} &\\ge \\left\\lceil \\frac{N}{k} \\right\\rceil \\\\ N_{\\min} &= k(m - 1) + 1 \\end{aligned}",
              "vars": [
                [
                  "$N$",
                  "total number of items ('pigeons') being placed or drawn"
                ],
                [
                  "$k$",
                  "number of categories or containers ('pigeonholes')"
                ],
                [
                  "$m$",
                  "guaranteed minimum count of items landing in at least one shared category"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling function: ALWAYS round any fractional value **UP** to the next whole integer"
                ]
              ],
              "steps": [
                "Clearly separate the **categories ($k$)** (such as 12 months, 4 resistor values, or 4 servers) from the **items ($N$)** being assigned or drawn.",
                "When $N$ and $k$ are given, divide $N/k$ and round **up** ($\\lceil N/k \\rceil$) to find the guaranteed minimum count in the busiest box.",
                "When asked for the **minimum draws $N_{\\min}$** to guarantee $m$ matching items, build the worst-case tie with $(m - 1)$ items in each of the $k$ categories, then add $1$: $N_{\\min} = k(m - 1) + 1$."
              ],
              "variations": [
                "**Basic Pigeonhole Principle ($m = 2$):** With $k$ categories, $k + 1$ items guarantee at least one duplicate (for example, $13$ people guarantee at least $2$ born in the same calendar month).",
                "**Limited stock in a blind drawer:** If one color has fewer than $(m - 1)$ items available, you can draw at most all of that short color in the worst case before adding $+1$.",
                "**Modular remainders:** Among any $n + 1$ integers, at least two share the exact same remainder when divided by $n$, which means their difference is divisible by $n$."
              ],
              "example": "A bin holds resistors of $k = 4$ values. To guarantee $m = 3$ identical resistors blindly, the worst case draws $2$ of each value ($4 \\times 2 = 8$) without reaching $3$, so the $9$-th draw forces a match: $N_{\\min} = 4(3 - 1) + 1 = 9$. Assigning $N = 25$ jobs to $k = 4$ servers forces at least one server to receive $\\lceil 25/4 \\rceil = \\lceil 6.25 \\rceil = 7$ jobs.",
              "trap": "Never use ordinary rounding or floor for $\\lceil N/k \\rceil$! Even $6.01$ MUST round **UP** to $7$, because you cannot put $6.01$ discrete jobs on a server.",
              "problem": "A parts bin holds resistors of $4$ different values. What is the minimum blind draw to guarantee **$3$ identical resistors**? And assigning $25$ jobs to $4$ servers guarantees at least one gets how many?",
              "answer": "**$9$ resistors** ($4(3 - 1) + 1$); at least **$7$ jobs** ($\\lceil 25/4 \\rceil$).",
              "walkthrough": "For the resistor bin, there are $k = 4$ distinct value categories and we want to guarantee at least $m = 3$ matching resistors no matter how unlucky our draws are. Construct the worst-case scenario that delays a 3-of-a-kind match as long as possible: we could draw $m - 1 = 2$ resistors of every single value, totaling $4 \\times 2 = 8$ resistors with no value appearing $3$ times yet.\nOn the very next draw ($8 + 1 = 9$), whatever value comes out MUST join one of the four pairs and create a group of $3$. Thus $N_{\\min} = k(m - 1) + 1 = 4(3 - 1) + 1 = 9$ resistors.\nFor the server load problem, $N = 25$ jobs are distributed across $k = 4$ servers. Dividing evenly gives $\\frac{25}{4} = 6.25$ jobs per server. Because every job is indivisible, if every server took at most $6$ jobs they could handle only $4 \\times 6 = 24$ jobs—so the 25th job forces at least one server to handle $\\lceil 6.25 \\rceil = 7$ jobs."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Quick Reference: Relations (Equivalence vs. Partial Order) & Functions",
          "headers": [
            "Property / Type",
            "Exact Mathematical Rule",
            "Plain-English Check & Key Result"
          ],
          "rows": [
            [
              "**Reflexive**",
              "$(a, a) \\in R$ for every $a \\in A$",
              "Every element relates to **itself** (every node has a self-loop)."
            ],
            [
              "**Symmetric**",
              "$(a, b) \\in R \\implies (b, a) \\in R$",
              "Every one-way arrow has a matching **return arrow**."
            ],
            [
              "**Antisymmetric**",
              "$(a, b) \\in R \\text{ and } (b, a) \\in R \\implies a = b$",
              "NO two **distinct** elements have two-way arrows (not the same as 'not symmetric')."
            ],
            [
              "**Transitive**",
              "$(a, b) \\in R \\text{ and } (b, c) \\in R \\implies (a, c) \\in R$",
              "Every two-step path $a \\to b \\to c$ also has the direct shortcut $a \\to c$."
            ],
            [
              "**Equivalence Relation**",
              "Reflexive + **Symmetric** + Transitive",
              "Partitions set $A$ cleanly into non-overlapping **equivalence classes** (like $=$ or $\\bmod n$)."
            ],
            [
              "**Partial Order**",
              "Reflexive + **Antisymmetric** + Transitive",
              "Establishes a hierarchy or ranking (like $\\le$ or subset $\\subseteq$)."
            ],
            [
              "**Injective (1-to-1)**",
              "$f(a) = f(b) \\implies a = b$",
              "No two distinct inputs map to the same output (passes horizontal line test; $|A| \\le |B|$)."
            ],
            [
              "**Surjective (Onto)**",
              "$\\text{Range}(f) = B$ (full codomain)",
              "Every target element in codomain $B$ is hit at least once ($|A| \\ge |B|$)."
            ],
            [
              "**Bijective**",
              "BOTH Injective AND Surjective",
              "Exact one-to-one pairing ($|A| = |B|$)—ONLY bijections have an **inverse function $f^{-1}$**."
            ]
          ],
          "problem": "What single property separates an **Equivalence Relation** from a **Partial Order**, and which function property is required for an inverse $f^{-1}$ to exist?",
          "answer": "Equivalence requires **Symmetric**, while Partial Order requires **Antisymmetric** (both need Reflexive + Transitive); only a **Bijection** (both 1-to-1 and onto) has an inverse $f^{-1}$.",
          "walkthrough": "Both an Equivalence Relation and a Partial Order share two foundational properties: **Reflexive** (every item relates to itself) and **Transitive** (relations chain across steps).\nThe single difference is the middle property: an **Equivalence Relation** requires **Symmetry** so equal items group together interchangeably into disjoint buckets (such as integers with the same remainder modulo $n$), whereas a **Partial Order** requires **Antisymmetry** so two distinct items cannot both outrank each other (such as $\\le$ or $\\subseteq$).\nFor a function $f: A \\to B$ to have a well-defined inverse $f^{-1}: B \\to A$, every target in $B$ must come from at least one input (**Surjective**) and from at most one input (**Injective**)—meaning $f$ must be a **Bijection**."
        },
        {
          "type": "concept",
          "title": "Graph Theory & Linear Recurrence Relations",
          "body": "A **graph** $G = (V, E)$ models interconnected networks such as electrical substations ($V$ = vertices or nodes) linked by transmission lines ($E$ = edges). A **recurrence relation** computes each term $a_n$ of a sequence from earlier terms—the exact discrete-time counterpart of a constant-coefficient differential equation.",
          "diagram": {
            "id": "disc-venn-graph",
            "caption": "Comparing set overlap counting via a Venn diagram (Inclusion-Exclusion) alongside a connected planar graph obeying Handshaking (sum deg = 2E) and Euler's formula (V - E + F = 2)."
          },
          "formulas": [
            {
              "label": "Graph Theory: Handshaking Lemma, Euler Planar Formula & Trees",
              "eq": "\\begin{aligned} \\sum_{v} \\deg(v) &= 2E,\\quad E_{\\text{tree}} = V - 1 \\\\ V - E + F &= 2 \\quad (\\text{connected planar graph}) \\end{aligned}",
              "vars": [
                [
                  "$V, E, F$",
                  "counts of vertices (nodes), edges (links), and faces (regions, **including the infinite outer face**)"
                ],
                [
                  "$\\deg(v)$",
                  "degree of vertex $v$: count of edge ends touching $v$ (a self-loop contributes $2$)"
                ],
                [
                  "$E_{\\text{tree}}$",
                  "exact number of edges in any **tree** (a connected graph containing zero cycles)"
                ]
              ],
              "steps": [
                "For degree-to-edge problems, sum all vertex degrees and divide by $2$ to get $E$ (and confirm the sum is even—an odd total is impossible!).",
                "For any connected **planar** graph (drawn flat with zero crossing edges), plug any two of $V, E, F$ into $V - E + F = 2$ to find the third.",
                "For a **tree** on $V$ vertices (such as a radial distribution network with no closed loops), immediately use $E = V - 1$."
              ],
              "variations": [
                "**Complete graph $K_n$:** Every vertex connects to all $n - 1$ others, so $\\deg(v) = n - 1$ and $E = \\frac{n(n - 1)}{2}$.",
                "**Planar edge ceiling (simple connected graph, $V \\ge 3$):** $E \\le 3V - 6$ (which immediately proves $K_5$, with $V = 5$ and $E = 10 > 9$, is **non-planar**).",
                "**Euler Circuit versus Hamiltonian Cycle:** An **Euler** circuit walks every **EDGE** once (exists in a connected graph if and only if **every vertex has even degree**; an Euler path exists if and only if there are **0 or 2 odd-degree vertices**). A **Hamiltonian** cycle visits every **VERTEX** once."
              ],
              "example": "A connected planar graph with $V = 6$ vertices each of degree $3$ has degree sum $6 \\times 3 = 18 = 2E$, so $E = 9$ edges. Euler's formula $6 - 9 + F = 2$ gives $F = 5$ faces (4 enclosed regions plus the 1 unbounded outer region). A radial tree connecting $12$ substations has exactly $E = 12 - 1 = 11$ feeders.",
              "trap": "In Euler's planar formula $V - E + F = 2$, **$F$ ALWAYS includes the infinite outside region** as 1 face! And never mix up **Euler** (every edge) with **Hamilton** (every vertex).",
              "problem": "A connected planar graph has $6$ vertices each of degree $3$. Find its edge count $E$ and face count $F$, plus the edge count of a $12$-substation radial tree.",
              "answer": "**$E = 9$ edges**, **$F = 5$ faces** (including outer face); radial tree has **$11$ feeders** ($V - 1$).",
              "walkthrough": "First apply the **Handshaking Lemma** $\\sum \\deg(v) = 2E$ (every edge has two endpoints, so summing all vertex degrees counts every edge twice). With $V = 6$ vertices each of degree $3$, the sum of degrees is $6 \\times 3 = 18$, so $2E = 18$ and $E = \\frac{18}{2} = 9$ edges.\nNext, because the graph is connected and planar, apply **Euler's planar formula** $V - E + F = 2$. Substituting $V = 6$ and $E = 9$ gives $6 - 9 + F = 2$, or $-3 + F = 2$, so $F = 5$ faces (consisting of $4$ interior faces plus $1$ unbounded exterior face).\nFinally, a radial distribution system with no loops is a **tree** on $V = 12$ nodes. Every tree on $V$ vertices has exactly $E = V - 1$ edges, giving $12 - 1 = 11$ feeders."
            },
            {
              "label": "Linear Homogeneous Recurrence Relations",
              "eq": "\\begin{aligned} r^2 - c_1 r - c_2 &= 0 \\\\ a_n &= A r_1^n + B r_2^n \\;\\; (r_1 \\ne r_2) \\end{aligned}",
              "vars": [
                [
                  "$a_n$",
                  "$n$-th term of a sequence satisfying $a_n = c_1 a_{n - 1} + c_2 a_{n - 2}$"
                ],
                [
                  "$r_1, r_2$",
                  "roots of the characteristic polynomial $r^2 - c_1 r - c_2 = 0$"
                ],
                [
                  "$A, B$",
                  "constants determined from the two starting terms $a_0$ and $a_1$"
                ]
              ],
              "steps": [
                "Move all terms to the left side ($a_n - c_1 a_{n - 1} - c_2 a_{n - 2} = 0$) and swap $a_n \\to r^2$, $a_{n - 1} \\to r$, and $a_{n - 2} \\to 1$.",
                "Solve $r^2 - c_1 r - c_2 = 0$: distinct roots give $a_n = A r_1^n + B r_2^n$; a repeated root $r$ gives $a_n = (A + Bn)r^n$.",
                "Plug in $n = 0$ ($a_0$) and $n = 1$ ($a_1$) to solve the $2 \\times 2$ linear system for $A$ and $B$, then verify $a_2$ against the original recurrence!"
              ],
              "variations": [
                "**Repeated root ($r_1 = r_2 = r$):** Just like repeated roots in ODEs, multiply the second term by $n$: $a_n = (A + Bn)r^n$.",
                "**First-order nonhomogeneous ($a_n = c\\,a_{n - 1} + d$):** Combine homogeneous plus particular parts (for example, Tower of Hanoi $a_n = 2a_{n - 1} + 1$ with $a_1 = 1$ solves to $a_n = 2^n - 1$).",
                "**Direct ODE parallel:** Characteristic roots of linear recurrences work identically to constant-coefficient ODEs, simply swapping $e^{rx} \\leftrightarrow r^n$ and $x \\leftrightarrow n$."
              ],
              "example": "To solve $a_n = 5a_{n - 1} - 6a_{n - 2}$ with $a_0 = 2$ and $a_1 = 5$, move terms left to get $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$, so $a_n = A(2^n) + B(3^n)$. Matching $A + B = 2$ and $2A + 3B = 5$ gives $A = 1, B = 1$, so $a_n = 2^n + 3^n$ (check: $a_2 = 2^2 + 3^2 = 13$, matching $5(5) - 6(2) = 13$).",
              "trap": "Always move $c_1 a_{n - 1} + c_2 a_{n - 2}$ to the **left** before forming $r^2 - c_1 r - c_2 = 0$—forgetting to flip their signs reverses the signs of the roots!",
              "problem": "Solve the recurrence $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 2, a_1 = 5$, and verify $a_2$.",
              "answer": "**$a_n = 2^n + 3^n$** ($a_2 = 13$)",
              "walkthrough": "First move every term of $a_n = 5a_{n - 1} - 6a_{n - 2}$ to the left-hand side so the right side is $0$: $a_n - 5a_{n - 1} + 6a_{n - 2} = 0$.\nReplace $a_n \\to r^2$, $a_{n - 1} \\to r$, and $a_{n - 2} \\to 1$ to build the characteristic quadratic $r^2 - 5r + 6 = 0$. Factoring gives $(r - 2)(r - 3) = 0$, yielding two distinct roots $r_1 = 2$ and $r_2 = 3$. Thus the general closed-form solution is $a_n = A(2^n) + B(3^n)$.\nApply the two initial conditions: at $n = 0$, $a_0 = 2$ gives $A(1) + B(1) = 2$; at $n = 1$, $a_1 = 5$ gives $2A + 3B = 5$. Multiply the first equation by $2$ ($2A + 2B = 4$) and subtract from the second equation to obtain $B = 1$, and then $A = 2 - 1 = 1$.\nTherefore $a_n = 2^n + 3^n$. Verify $a_2$ two ways: from the closed form, $a_2 = 2^2 + 3^2 = 4 + 9 = 13$; from the recurrence directly, $a_2 = 5a_1 - 6a_0 = 5(5) - 6(2) = 25 - 12 = 13$—an exact match!"
            },
            {
              "label": "Eulerian vs. Hamiltonian Paths/Circuits & Spanning Trees",
              "eq": "\\begin{aligned} \\text{Eulerian circuit:} &\\; \\text{connected, } 0 \\text{ odd-degree vertices} \\\\ \\text{Eulerian path only:} &\\; \\text{connected, exactly } 2 \\text{ odd-degree vertices} \\\\ \\text{Spanning tree:} &\\; E_{\\text{tree}} = V - 1, \\quad T(K_n) = n^{n-2} \\end{aligned}",
              "vars": [
                [
                  "$\\deg(v)$",
                  "vertex degree (count of edge endpoints touching vertex $v$); $\\sum \\deg(v) = 2E$ by the Handshaking Lemma"
                ],
                [
                  "$V,\\; E_{\\text{tree}}$",
                  "number of vertices and edges in a spanning tree (a minimal connected, cycle-free subgraph reaching every vertex)"
                ],
                [
                  "$T(K_n)$",
                  "**Cayley's formula** counting all distinct labeled spanning trees inside the complete graph $K_n$ ($n \\ge 2$)"
                ]
              ],
              "steps": [
                "Separate the two classic walk families immediately: **Eulerian** = traverse every **EDGE** exactly once (solved fast by counting odd-degree vertices!); **Hamiltonian** = visit every **VERTEX** exactly once (no universal degree-parity shortcut exists—you must inspect structure or cycles).",
                "For a connected graph, count vertices with **odd degree**: **$0$ odd** means an **Eulerian circuit** exists (starts and ends at the same vertex); **exact $2$ odd** means an **Eulerian path** exists (must start at one odd vertex and end at the other); **$4$ or more odd** means neither exists.",
                "To build a **spanning tree** on $V$ connected vertices, strip away redundant cycle edges until **exactly $V - 1$ edges** remain with every vertex still reachable. For labeled complete graphs $K_n$, use Cayley's count $n^{n-2}$."
              ],
              "variations": [
                "**Why odd degrees come in pairs:** Because $\\sum \\deg(v) = 2E$ is always even, a graph can NEVER have $1$ or $3$ odd-degree vertices—only $0, 2, 4, \\dots$.",
                "**Every tree property:** A graph on $V$ vertices is a tree whenever any two of these three hold: (1) connected, (2) acyclic (no cycles), (3) exactly $V - 1$ edges.",
                "**Everyday intuition (analogy, not a proof):** Imagine a postal worker walking every street (**Eulerian**: every edge) versus a delivery driver stopping at every house once (**Hamiltonian**: every vertex); a **spanning tree** is the cheapest electrical backbone hooking up every substation with zero closed loops."
              ],
              "example": "A connected simple graph with degree sequence $(2, 2, 2, 3, 3)$ has $V = 5$, edges $E = 12/2 = 6$, **exactly $2$ odd-degree vertices** (so it has an **Eulerian path only**, no circuit), **$5 - 1 = 4$ edges** in any spanning tree, and $K_5$ has $5^{5-2} = $ **$125$** labeled spanning trees.",
              "trap": "Never swap **Eulerian** (every **edge**!) with **Hamiltonian** (every **vertex**!), and never assume an all-even-degree graph must have a Hamiltonian cycle—degree parity tests **Eulerian** walks ONLY, never Hamiltonian walks.",
              "problem": "A connected simple graph has $5$ vertices with degree sequence $(2, 2, 2, 3, 3)$. Find (a) its total edge count $E$, (b) whether it contains an Eulerian circuit or only an Eulerian path, (c) how many edges any spanning tree of it must have, and (d) how many labeled spanning trees exist in the complete graph $K_5$.",
              "answer": "(a) **$6$ edges**; (b) **Eulerian path only** (no circuit); (c) **$4$ edges**; (d) **$125$** labeled spanning trees.",
              "walkthrough": "Part (a) (Edge count via Handshaking Lemma): Sum the five vertex degrees: $2 + 2 + 2 + 3 + 3 = 12$. Because every edge has two endpoints and is counted twice, divide by $2$: $E = \\frac{12}{2} = $ **$6$ edges**.\nPart (b) (Eulerian test): Count vertices of odd degree in $(2, 2, 2, 3, 3)$: there are **exactly $2$ odd-degree vertices** (the two vertices of degree $3$) and $3$ even-degree vertices. Since the graph is connected and has $2$ (not $0$) odd vertices, it has **no Eulerian circuit**, but it **does have an Eulerian path** starting at one degree-$3$ vertex and ending at the other.\nPart (c) (Spanning tree): A spanning tree connects all $V = 5$ vertices with zero cycles, which always uses exactly $V - 1 = 5 - 1 = $ **$4$ edges** (meaning you drop $6 - 4 = 2$ cycle-closing edges).\nPart (d) (Cayley's formula on $K_5$): With $n = 5$ labeled vertices, $T(K_5) = n^{n - 2} = 5^{5 - 2} = 5^3 = $ **$125$** distinct labeled spanning trees."
            },
            {
              "label": "Modular Congruence Arithmetic (a ≡ b mod m)",
              "eq": "\\begin{aligned} a &\\equiv b \\pmod{m} \\iff m \\mid (a - b) \\\\ a^p &\\equiv a \\pmod{p}, \\quad a^{p - 1} \\equiv 1 \\pmod{p} \\;\\; (p \\text{ prime},\\; p \\nmid a) \\\\ ca &\\equiv cb \\pmod{m} \\implies a \\equiv b \\pmod{\\!m / \\gcd(c, m)} \\end{aligned}",
              "vars": [
                [
                  "$a \\equiv b \\pmod m$",
                  "$a$ and $b$ leave the exact same remainder when divided by positive integer modulus $m$ (equivalently $a - b$ is an exact multiple of $m$)"
                ],
                [
                  "$p$",
                  "prime modulus in **Fermat's Little Theorem** ($a^{p-1} \\equiv 1 \\pmod p$ whenever $p$ does not divide $a$)"
                ],
                [
                  "$\\gcd(c, m)$",
                  "Greatest Common Divisor (GCD) of cancelled factor $c$ and modulus $m$—you MUST divide the modulus by this GCD when cancelling!"
                ]
              ],
              "steps": [
                "Reduce big integers modulo $m$ **before** adding, subtracting, or multiplying: congruence preserves $+$, $-$, $\\times$, and positive integer powers (so $3^{20} \\bmod 7$ reduces inside the exponent cycle instead of computing $3^{20}$!).",
                "For huge exponents modulo a **prime $p$** with $\\gcd(a, p) = 1$, divide the exponent by **$p - 1$** using Fermat's Little Theorem ($a^{p-1} \\equiv 1 \\pmod p$) and keep only the remainder exponent.",
                "To cancel a common multiplier $c$ in $ca \\equiv cb \\pmod m$, **divide the modulus $m$ by $\\gcd(c, m)$**! Only when $\\gcd(c, m) = 1$ does the modulus stay unchanged."
              ],
              "variations": [
                "**Clock arithmetic intuition (analogy, not a proof):** Standard 12-hour wall clocks perform modulo-$12$ arithmetic—adding $5$ hours to $10$ o'clock lands on $3$ o'clock because $10 + 5 = 15 \\equiv 3 \\pmod{12}$.",
                "**Composite modulus exponent shortcut (Euler's theorem):** When $m$ is NOT prime and $\\gcd(a, m) = 1$, replace $p - 1$ with Euler's totient $\\varphi(m)$ (count of integers in $1\\dots m$ coprime to $m$), giving $a^{\\varphi(m)} \\equiv 1 \\pmod m$.",
                "**When linear congruence $cx \\equiv b \\pmod m$ has solutions:** Solutions exist **if and only if** $d = \\gcd(c, m)$ divides $b$—and when it does, there are **exactly $d$** distinct solutions modulo $m$ spaced by $m/d$."
              ],
              "example": "To find $3^{20} \\bmod 7$, Fermat gives $3^6 \\equiv 1 \\pmod 7$, so $3^{20} = (3^6)^3 \\cdot 3^2 \\equiv 1^3 \\cdot 9 \\equiv 2 \\pmod 7$. Solving $4x \\equiv 6 \\pmod{10}$: since $\\gcd(4, 10) = 2$ divides $6$, divide everything **including the modulus** by $2$ to get $2x \\equiv 3 \\pmod 5 \\implies x \\equiv 4 \\pmod 5$, yielding **two** solutions mod $10$: **$4$ and $9$**.",
              "trap": "NEVER cancel a factor from both sides of a congruence without checking $\\gcd(c, m)$! Dividing $4x \\equiv 6 \\pmod{10}$ by $2$ while keeping modulus $10$ gives only $x \\equiv 4$ and silently **drops the second valid answer $x \\equiv 9$** ($4 \\times 9 = 36 \\equiv 6 \\pmod{10}$).",
              "problem": "(a) Find the remainder when $3^{20}$ is divided by $7$. (b) Find ALL incongruent solutions $x \\in \\{0, 1, \\dots, 9\\}$ to $4x \\equiv 6 \\pmod{10}$.",
              "answer": "(a) Remainder **$2$**; (b) **$x \\equiv 4$ and $x \\equiv 9 \\pmod{10}$**.",
              "walkthrough": "Part (a) (Modular exponentiation): Because $m = 7$ is prime and $7$ does not divide $3$, **Fermat's Little Theorem** guarantees $3^{7 - 1} = 3^6 \\equiv 1 \\pmod 7$. Divide the exponent $20$ by $6$: $20 = 6(3) + 2$. Rewrite $3^{20}$ modulo $7$: $3^{20} = (3^6)^3 \\cdot 3^2 \\equiv (1)^3 \\cdot 9 = 9 \\equiv 2 \\pmod 7$. So dividing $3^{20}$ by $7$ leaves remainder **$2$**.\nPart (b) (Solving a linear congruence safely): Consider $4x \\equiv 6 \\pmod{10}$. First check $d = \\gcd(4, 10) = 2$. Because $2$ divides $6$, there are **exactly $2$** distinct solutions modulo $10$. Divide **both sides AND the modulus** by $d = 2$: $2x \\equiv 3 \\pmod 5$. Since $3 \\equiv 8 \\pmod 5$, rewrite as $2x \\equiv 8 \\pmod 5$. Now $\\gcd(2, 5) = 1$, so dividing by $2$ keeps modulus $5$: $x \\equiv 4 \\pmod 5$. Lift back to modulo $10$ by adding multiples of $m/d = 5$: **$x \\equiv 4$** and **$x \\equiv 9 \\pmod{10}$**. (Check: $4(4) = 16 \\equiv 6$ and $4(9) = 36 \\equiv 6 \\pmod{10}$!)"
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Professional Regulation Commission (PRC) board exams frequently test hidden mathematical properties, special-function traps, and conceptual contrasts across Differential Equations, Advanced Engineering Mathematics, and Discrete Mathematics. Master all 17 deep cuts below.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "17 High-Yield DE, Advanced Math & Discrete Math Deep Cuts",
          "items": [
            {
              "term": "Cauchy–Riemann Equations & Harmonic Conjugates",
              "tag": "Complex Analysis",
              "meaning": "A complex function $f(z) = u(x, y) + jv(x, y)$ is **analytic** (complex-differentiable throughout a neighborhood) only when its first partials obey **$u_x = v_y$** and **$u_y = -v_x$**. Differentiating one more time proves automatically that BOTH $u$ and $v$ obey Laplace's equation ($\\nabla^2 u = 0$, $\\nabla^2 v = 0$), making them **harmonic conjugates**.",
              "application": "In 2D high-voltage insulator and cable-sheath design, engineers use analytic functions (**conformal mapping**) because constant-$u$ contours (equipotential voltage lines) automatically cross constant-$v$ contours (electric flux lines) at exact $90^\\circ$ angles.",
              "twist": "Watch two classic exam traps: (1) the minus sign in **$u_y = -v_x$**; (2) simple real-smooth functions like $f(z) = \\bar{z} = x - jy$ or $|z|^2 = x^2 + y^2$ are **NOT analytic** anywhere because they fail Cauchy–Riemann!",
              "problem": "Why is $f(z) = \\bar{z} = x - jy$ **not analytic** anywhere, even though $u = x$ and $v = -y$ are smooth everywhere?",
              "answer": "Because $u_x = 1$ while $v_y = -1$ ($u_x \\ne v_y$), violating the first **Cauchy–Riemann equation**."
            },
            {
              "term": "Fourier Transform of a Gaussian Pulse Is Another Gaussian!",
              "tag": "Fourier Deep Cut",
              "meaning": "The bell-shaped **Gaussian pulse** $f(t) = e^{-at^2}$ ($a > 0$) is famous in signal theory because its Fourier Transform is **another Gaussian bell curve**: $\\mathcal{F}\\{e^{-at^2}\\} = \\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$—with no sharp cutoffs or ringing ripples in either domain.",
              "application": "Fiber-optic telecom lasers, radar pulses, and magnetic resonance imaging (MRI) radio-frequency (RF) excitations use Gaussian pulses because they achieve the minimum **time–bandwidth product**, packing maximum data rate into minimum channel bandwidth.",
              "twist": "Remember the inverse-width tradeoff inside $e^{-\\omega^2/(4a)}$: squeezing a Gaussian pulse **narrower in time** (larger $a$) stretches its Fourier Gaussian **wider in frequency**—no signal can be arbitrarily narrow in both time and frequency at once.",
              "problem": "What makes the Gaussian pulse $e^{-at^2}$ unique under the Fourier Transform, and how does shrinking its time width affect its frequency width?",
              "answer": "Its Fourier Transform is **another Gaussian** $\\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$; shrinking its time width (larger $a$) makes its frequency spectrum **wider**."
            },
            {
              "term": "Square-Wave Fundamental Amplitude ($4V_0/\\pi$) & Odd Harmonics Only",
              "tag": "Fourier Series",
              "meaning": "Decomposing a symmetric $\\pm V_0$ square wave into pure sine waves yields $v(t) = \\frac{4V_0}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\cdots\\right)$. Its fundamental sine wave reaches peak amplitude **$4V_0/\\pi \\approx 1.273 V_0$**—more than $27\\%$ taller than the square wave itself—and **every even harmonic ($2, 4, 6, \\dots$) is identically zero**.",
              "application": "In single-phase H-bridge power inverters and variable-frequency drive (VFD) motor controllers, switching $\\pm V_{\\text{dc}}$ produces a square wave whose fundamental root-mean-square (RMS) value is $\\frac{2\\sqrt{2}}{\\pi}V_{\\text{dc}} \\approx 0.900 V_{\\text{dc}}$; output filters target the 3rd, 5th, and 7th harmonics because half-wave symmetry already removes all even harmonics.",
              "twist": "Whenever a periodic signal obeys **half-wave symmetry** ($f(t + T/2) = -f(t)$), ALL even harmonics vanish automatically! And right at a vertical jump, the Fourier series converges to the **midpoint** with roughly $9\\%$ **Gibbs overshoot** beside the edge.",
              "problem": "Why does a symmetric $\\pm V_0$ square wave contain **zero even harmonics**, and why is its fundamental peak ($1.273 V_0$) taller than $V_0$?",
              "answer": "**Half-wave symmetry** ($f(t + T/2) = -f(t)$) cancels every even harmonic; the fundamental rises to $4V_0/\\pi \\approx 1.273 V_0$ so subtracting the 3rd, 5th, ... harmonics flattens the top of the square wave."
            },
            {
              "term": "Legendre's ODE: x = 0 Is an Ordinary Point, x = ±1 Are Regular Singular",
              "tag": "Special Functions",
              "meaning": "Divide Legendre's equation $(1 - x^2)y'' - 2xy' + n(n + 1)y = 0$ by $(1 - x^2)$: the coefficient denominators vanish ONLY at **$x = +1$ and $x = -1$** (**regular singular points**). Right at **$x = 0$**, $1 - 0^2 = 1 \\ne 0$, so **$x = 0$ is a completely smooth ORDINARY point** where power series converge on $|x| < 1$.",
              "application": "When solving Laplace's equation $\\nabla^2 V = 0$ in **spherical coordinates** (such as electric fields around a charged sphere or dipole antenna radiation patterns), $x = \\cos\\theta$, so $x = \\pm 1$ correspond to the north and south poles ($\\theta = 0, \\pi$)—forcing physical bounded solutions to become **Legendre polynomials $P_n(\\cos\\theta)$**.",
              "twist": "Do not blur Legendre's equation with Bessel's equation (where $x = 0$ IS singular!). Keep them separated: **Legendre $\\to x = 0$ is ORDINARY**, $x = \\pm 1$ are regular singular.",
              "problem": "Compare the nature of the point $x = 0$ in **Legendre's ODE** versus **Bessel's ODE**.",
              "answer": "In **Legendre's ODE**, $x = 0$ is an **ordinary point** (only $x = \\pm 1$ are regular singular); in **Bessel's ODE**, $x = 0$ is a **regular singular point**."
            },
            {
              "term": "Bessel Function $J_n(x) = 0$: Infinitely Many Strictly Real Roots",
              "tag": "Waveguides & EM",
              "meaning": "Solving Bessel's ordinary differential equation $x^2 y'' + xy' + (x^2 - n^2)y = 0$ produces the Bessel function of the first kind, $J_n(x)$—which behaves like a gently decaying cosine wave (like circular ripples spreading on a drumhead, as an intuitive analogy). Because it oscillates across zero forever, **$J_n(x) = 0$ has infinitely many strictly real roots** for every integer order $n \\ge 0$, and no complex roots.",
              "application": "Inside circular **cylindrical waveguides** and coaxial resonators, the zero-field conducting wall at radius $r = a$ requires $J_n(k_c a) = 0$. Each positive real root $x_{nm}$ (starting at $x_{01} \\approx 2.4048$ for $J_0$) fixes a discrete $\\text{TM}_{nm}$ cutoff frequency $f_{c,nm} = \\frac{x_{nm}}{2\\pi a\\sqrt{\\mu\\varepsilon}}$.",
              "twist": "Never treat $J_n(x)$ like a degree-$n$ polynomial with only $n$ roots! $J_n(x)$ is an infinite-series transcendental function with **infinitely many positive real roots**, generating an infinite ladder of cylindrical waveguide modes.",
              "problem": "How many roots does $J_n(x) = 0$ have, and are they real or complex?",
              "answer": "**Infinitely many strictly real roots** (never just $n$ roots—$J_n$ is an oscillating transcendental function)."
            },
            {
              "term": "Lossless Coaxial Cable & PDE Classification (Elliptic / Parabolic / Hyperbolic)",
              "tag": "PDEs & Lines",
              "meaning": "Applying Kirchhoff's Voltage Law (KVL) and Kirchhoff's Current Law (KCL) to a lossless transmission line or coaxial cable (inductance $L$ and capacitance $C$ per meter, $R = G = 0$) yields the **1D Wave (Telegrapher's) PDE**: **$\\frac{\\partial^2 v}{\\partial x^2} = LC\\frac{\\partial^2 v}{\\partial t^2}$**, a **Hyperbolic** partial differential equation ($B^2 - 4AC > 0$) whose voltage surges travel at speed $v = 1/\\sqrt{LC}$.",
              "application": "High-voltage (HV) lightning surge analysis on overhead lines and radio-frequency (RF) coaxial cables rely on this PDE: wave speed $v = 1/\\sqrt{LC}$ predicts reflection arrival times, and surge impedance $Z_0 = \\sqrt{L/C}$ sets the termination resistance that eliminates reflections.",
              "twist": "Lock in the big-three PDE classification rules: **Laplace ($\\nabla^2 V = 0$) = Elliptic** ($< 0$, steady fields); **1D Heat ($u_t = \\alpha^2 u_{xx}$) = Parabolic** ($= 0$, diffusion); **1D Wave / Coax ($u_{tt} = c^2 u_{xx}$) = Hyperbolic** ($> 0$, traveling waves).",
              "problem": "Write the PDE for voltage on a lossless coax cable ($L, C$ per meter), state its PDE class, and give its wave speed.",
              "answer": "**$v_{xx} = LC\\,v_{tt}$**, **Hyperbolic** ($B^2 - 4AC > 0$), wave speed **$v = 1/\\sqrt{LC}$**."
            },
            {
              "term": "Initial Value Problem (IVP) vs. Boundary Value Problem (BVP)",
              "tag": "DE Theory",
              "meaning": "An **Initial Value Problem (IVP)** specifies $y$ and its derivatives ($y(0), y'(0)$) all at **one single starting point** $x_0$—much like launching a rocket from a known initial height and velocity. A **Boundary Value Problem (BVP)** pins values at **two or more separate positions** (like $y(0) = 0$ and $y(L) = 0$ at both ends of a beam or guitar string).",
              "application": "Switching transients in RLC circuits are **initial value problems** (fixed $i(0)$ and $v_C(0)$ yield one unique waveform), whereas standing-wave cavity resonators and structural column buckling are **boundary value problems** (only discrete resonant eigenvalues survive).",
              "twist": "Smooth linear initial value problems ALWAYS have **exactly one unique solution**, whereas a linear boundary value problem can have **zero, one, or infinitely many solutions** (eigenfunctions).",
              "problem": "How do an **IVP** and a **BVP** differ in where conditions are specified and in whether a unique solution is guaranteed?",
              "answer": "An **Initial Value Problem (IVP)** specifies all conditions at **one starting point** (guaranteed unique solution for smooth linear ODEs); a **Boundary Value Problem (BVP)** specifies conditions at **two or more locations** and can have zero, one, or infinitely many solutions."
            },
            {
              "term": "Bernoulli Special Cases (n = 0, n = 1) & Euler's Multiplier",
              "tag": "1st-Order ODEs",
              "meaning": "In Bernoulli's equation $y' + P(x)y = Q(x)y^n$, the substitution $v = y^{1 - n}$ is needed ONLY when $n \\ne 0, 1$. When **$n = 0$**, $y^0 = 1$ leaves an equation that is already **1st-order linear**; when **$n = 1$**, $y' + [P(x) - Q(x)]y = 0$ is immediately **variable separable** (and linear homogeneous). Meanwhile, the first-order linear integrating factor $\\mu(x) = e^{\\int P\\,dx}$ is formally called **Euler's multiplier**.",
              "application": "Population growth with carrying capacity (the **Logistic Equation** $\\frac{dP}{dt} = kP - mP^2$) is a Bernoulli ODE with $n = 2$: setting $v = P^{-1}$ linearizes it cleanly to produce the classic S-shaped growth curve.",
              "twist": "If a question asks what $y' + P(x)y = R(x)y^\\alpha$ becomes when $\\alpha = 1$, answer **variable separable** (and linear)—do not try plugging $\\alpha = 1$ into $v = y^{1 - \\alpha} = y^0 = 1$!",
              "problem": "In Bernoulli's ODE $y' + P(x)y = Q(x)y^n$, what happens when $n = 0$ versus $n = 1$—and what is Euler's multiplier?",
              "answer": "$n = 0$ is already **1st-order linear**; $n = 1$ is immediately **variable separable**; **Euler's multiplier** is the linear integrating factor $\\mu(x) = e^{\\int P\\,dx}$."
            },
            {
              "term": "Complex Trig Unboundedness ($\\cos z = 2 \\implies \\cos 2z = 7$) & $|e^{jz}|$",
              "tag": "Apr 2025 Board",
              "meaning": "Along the real line, $-1 \\le \\cos x \\le 1$ forever. Once $z = x + jy$ enters the complex plane, $\\cos(jy) = \\cosh y = (e^y + e^{-y})/2$ grows without bound toward $+\\infty$, so **$\\cos z$ and $\\sin z$ are unbounded**—yet every real trigonometric identity ($\\cos^2 z + \\sin^2 z = 1$, $\\cos 2z = 2\\cos^2 z - 1$) STILL holds identically.",
              "application": "In lossy transmission lines and evanescent waveguide modes below cutoff, complex propagation constants $\\gamma = \\alpha + j\\beta$ turn trigonometric functions into real hyperbolic attenuations ($\\cosh\\alpha x$ and $\\sinh\\alpha x$).",
              "twist": "Both facts appeared on the **April 2025 Registered Electrical Engineer (REE) Mathematics Board Exam**: (1) if $\\cos z = 2$, plug straight into $\\cos 2z = 2(2)^2 - 1 = \\mathbf{7}$; (2) for $|e^{jz}|$, expand $jz = -y + jx$, giving $|e^{jz}| = |e^{-y} e^{jx}| = \\mathbf{e^{-y}}$ because $|e^{jx}| = 1$ for every real $x$.",
              "problem": "For complex $z = x + jy$, what is $|e^{jz}|$—and why does the real part $x$ disappear from the magnitude?",
              "answer": "**$|e^{jz}| = e^{-y}$** because $e^{jz} = e^{-y}e^{jx}$ and $|e^{jx}| = 1$ for every real $x$."
            },
            {
              "term": "Determinant Additivity Trap ($\\det(A+B) \\ne \\det A + \\det B$) & $\\det(kA) = k^n\\det A$",
              "tag": "Matrices",
              "meaning": "Determinants preserve **multiplication** ($\\det(AB) = \\det A \\cdot \\det B$), **transposition** ($\\det(A^T) = \\det A$), and **inversion** ($\\det(A^{-1}) = 1/\\det A$), yet they are **NOT additive**: in general, **$\\det(A + B) \\ne \\det A + \\det B$**. Also, scaling every entry of an $n \\times n$ matrix by $k$ multiplies its determinant by **$k^n$** (one factor of $k$ per row).",
              "application": "In 3-phase power-system impedance matrices ($3 \\times 3$), scaling all impedances by a transformer factor $k$ scales the network determinant by $k^3$, not $k$.",
              "twist": "To verify quickly that determinants are not additive, test $A = I_2$ and $B = I_2$: $\\det(A + B) = \\det(2I_2) = 4$, whereas $\\det(A) + \\det(B) = 1 + 1 = 2$.",
              "problem": "For $3 \\times 3$ matrices $A$ and $B$, is $\\det(A + B) = \\det A + \\det B$ generally true—and what is $\\det(2A)$?",
              "answer": "**False** in general (determinants are NOT additive); **$\\det(2A) = 2^3 \\det A = 8\\det A$** (scales by $k^n$, once per row)."
            },
            {
              "term": "Laplace Convolution Theorem & Final Value Theorem Stability Guard",
              "tag": "Laplace & Control",
              "meaning": "Multiplying two Laplace transforms $F(s)G(s)$ does **NOT** invert back to the pointwise product $f(t)g(t)$—it inverts to the **convolution integral** $(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$. Meanwhile, the **Final Value Theorem (FVT)** states $f(\\infty) = \\lim_{s \\to 0} sF(s)$, letting you read steady-state values without inverting $F(s)$.",
              "application": "Control engineers compute any linear system's response via $Y(s) = H(s)X(s)$ (replacing time-domain convolution with plain multiplication) and check steady-state tracking error using $\\lim_{s \\to 0} sE(s)$.",
              "twist": "Critical stability guard on the Final Value Theorem: it is valid **ONLY** when all poles of $sF(s)$ lie strictly inside the **left half-plane** ($\\text{Re}(s) < 0$). Applying it blindly to $\\sin t$ ($F(s) = 1/(s^2 + 1)$, poles at $\\pm j$) outputs a bogus $0$ even though $\\sin t$ oscillates forever and has no steady limit!",
              "problem": "Why does applying the Final Value Theorem ($\\lim_{s\\to 0} sF(s) = 0$) to $F(s) = \\frac{1}{s^2 + 1}$ ($\\sin t$) give a bogus answer?",
              "answer": "Because $sF(s)$ has poles on the imaginary axis ($s = \\pm j$), violating the Final Value Theorem requirement that **all poles lie strictly in the left half-plane** ($\\text{Re}(s) < 0$)."
            },
            {
              "term": "Contrapositive vs. Converse vs. Inverse (and Vacuous Truth)",
              "tag": "Discrete Logic",
              "meaning": "Given an implication $p \\to q$ ('if $p$, then $q$'): its **Contrapositive** ($\\neg q \\to \\neg p$) is ALWAYS logically identical to $p \\to q$; its **Converse** ($q \\to p$) and **Inverse** ($\\neg p \\to \\neg q$) are equivalent to **each other**, NOT to $p \\to q$. Whenever the hypothesis $p$ is False, $p \\to q$ is **vacuously True** regardless of $q$.",
              "application": "In programmable logic controller (PLC) relay-interlock verification and formal software proofs, proving 'if the breaker stayed closed, no fault occurred' ($\\neg q \\to \\neg p$) mathematically proves 'if a fault occurs, the breaker trips' ($p \\to q$).",
              "twist": "Classic logic trap: the negation of $p \\to q$ is **NOT** $p \\to \\neg q$! The negation of 'if $p$ then $q$' is **$p \\land \\neg q$** ('$p$ happened AND $q$ failed to happen'—the single row where the implication is False).",
              "problem": "Which form ($q \\to p$, $\\neg p \\to \\neg q$, or $\\neg q \\to \\neg p$) is ALWAYS logically equivalent to $p \\to q$, and what is the truth value of $p \\to q$ whenever $p$ is False?",
              "answer": "Only the **contrapositive ($\\neg q \\to \\neg p$)** is equivalent to $p \\to q$; whenever $p$ is False, $p \\to q$ is **vacuously True**."
            },
            {
              "term": "Equivalence Relation vs. Partial Order (Antisymmetric ≠ Not Symmetric!)",
              "tag": "Relations",
              "meaning": "An **Equivalence Relation** is Reflexive + **Symmetric** + Transitive (grouping equivalent items into disjoint classes). A **Partial Order** is Reflexive + **Antisymmetric** + Transitive (ranking items with $\\le$ or $\\subseteq$). Crucially, **antisymmetric does NOT mean 'not symmetric'**—antisymmetry only forbids two-way arrows between **distinct** elements ($a \\ne b$).",
              "application": "Task scheduling in power-plant maintenance using Program Evaluation and Review Technique / Critical Path Method (PERT/CPM) dependency graphs forms a **partial order** (if Task A precedes B and B precedes A, distinct tasks would deadlock), while grouping buses on the same voltage level forms an **equivalence relation**.",
              "twist": "Surprising counterexample: the pure equality relation $R = \\{(1, 1), (2, 2), (3, 3)\\}$ has no off-diagonal pairs at all, so it is **BOTH symmetric AND antisymmetric** at the same time! Meanwhile $\\{(1, 2), (2, 1), (2, 3)\\}$ is **NEITHER** symmetric NOR antisymmetric.",
              "problem": "Can a relation be **both** symmetric AND antisymmetric at the same time? Give a concrete example.",
              "answer": "**Yes!** Pure equality $R = \\{(1, 1), (2, 2), (3, 3)\\}$ has no off-diagonal pairs, so it satisfies both symmetry and antisymmetry simultaneously."
            },
            {
              "term": "Euler Circuit (Every Edge) vs. Hamiltonian Cycle (Every Vertex) & Handshaking Parity",
              "tag": "Graph Theory",
              "meaning": "An **Euler circuit** traverses every **EDGE** exactly once and returns to its starting vertex—guaranteed to exist in a connected graph **if and only if every vertex has EVEN degree** (an Euler path allows exactly $2$ odd-degree endpoints). A **Hamiltonian cycle** visits every **VERTEX** exactly once—and has NO simple degree-counting formula.",
              "application": "A line-patrol drone inspecting every **span of wire** needs an **Euler path or circuit** (checked in milliseconds by counting vertex degrees); a repair truck visiting every **substation node** once needs a **Hamiltonian cycle** (the Traveling Salesperson Problem).",
              "twist": "By the **Handshaking Lemma** ($\\sum \\deg(v) = 2E$, always an even integer), NO graph can have an **odd number of odd-degree vertices**—for example, a graph with five degree-3 vertices is mathematically impossible because $5 \\times 3 = 15$ is odd!",
              "problem": "Can a simple graph have five vertices all of degree $3$, and what vertex-degree rule guarantees an **Euler circuit**?",
              "answer": "**No**—the sum of degrees would be $5(3) = 15$ (odd), violating $\\sum \\deg(v) = 2E$. A connected graph has an **Euler circuit** if and only if **every vertex has even degree**."
            },
            {
              "term": "Wronskian Linear Independence & Abel's Formula",
              "tag": "Higher-Order DEs",
              "meaning": "The **Wronskian** of two functions $y_1, y_2$ is the $2 \\times 2$ determinant $W(y_1, y_2) = y_1 y_2' - y_2 y_1'$. For any two solutions of $y'' + p(x)y' + q(x)y = 0$, **Abel's formula** states $W(x) = W(x_0)e^{-\\int_{x_0}^x p(t)\\,dt}$—proving $W$ is either identically $0$ everywhere (linearly dependent) or never $0$ anywhere (linearly independent).",
              "application": "Confirms that $y_1$ and $y_2$ form a valid basis for the 2nd-order homogeneous solution $y_c = C_1 y_1 + C_2 y_2$, and supplies the denominator used in Variation of Parameters.",
              "twist": "Watch the order of the two functions: $W(\\sin x, \\cos x) = (\\sin x)(-\\sin x) - (\\cos x)(\\cos x) = -1$, whereas $W(\\cos x, \\sin x) = +1$. Notice also that Abel's formula depends ONLY on $p(x)$, never on $q(x)$.",
              "problem": "Compute $W(\\sin x, \\cos x)$ and find $W(x)$ for $y'' + 4y' + 7y = 0$ if $W(0) = 5$.",
              "answer": "**$W(\\sin x, \\cos x) = -1$**; by Abel's formula, **$W(x) = 5e^{-4x}$**."
            },
            {
              "term": "Gamma Function ($\\Gamma(n) = (n-1)!$) & Half-Integer Values",
              "tag": "Special Functions",
              "meaning": "Defined by $\\Gamma(x) = \\int_0^\\infty t^{x - 1} e^{-t}\\,dt$ ($x > 0$), the Gamma function obeys the step-down recurrence $\\Gamma(x + 1) = x\\,\\Gamma(x)$. For positive integers, **$\\Gamma(n) = (n - 1)!$**; for half-integers, step down to the anchor value $\\Gamma(1/2) = \\sqrt{\\pi}$.",
              "application": "Used in Laplace transforms of fractional powers ($\\mathcal{L}\\{t^p\\} = \\Gamma(p + 1)/s^{p + 1}$), continuous probability distributions (Chi-square and Gamma), and improper integrals.",
              "twist": "Classic off-by-one trap: $\\Gamma(7)$ equals **$6!$**, NOT $7!$! Thus $\\frac{\\Gamma(7)}{3\\,\\Gamma(4)} = \\frac{6!}{3 \\cdot 3!} = \\frac{720}{18} = 40$, and $\\Gamma(5/2) = \\frac{3}{2} \\cdot \\frac{1}{2}\\,\\Gamma(1/2) = \\frac{3\\sqrt{\\pi}}{4}$.",
              "problem": "Evaluate $\\dfrac{\\Gamma(7)}{3\\,\\Gamma(4)}$ and $\\Gamma\\!\\left(\\dfrac{5}{2}\\right)$.",
              "answer": "**$40$** ($\\frac{6!}{3 \\cdot 3!}$) and **$\\dfrac{3\\sqrt{\\pi}}{4}$** ($\\frac{3}{2} \\cdot \\frac{1}{2}\\sqrt{\\pi}$)."
            },
            {
              "term": "Orthogonal Unit Vector via Cross Product",
              "tag": "3D Vectors",
              "meaning": "Given any two non-parallel 3D vectors $\\mathbf{u}$ and $\\mathbf{v}$, their cross product $\\mathbf{u} \\times \\mathbf{v}$ points perpendicular to BOTH $\\mathbf{u}$ and $\\mathbf{v}$. Dividing that cross product by its own length $|\\mathbf{u} \\times \\mathbf{v}|$ creates a **unit vector** orthogonal to both.",
              "application": "Produces surface normal vectors in 3D computer-aided design (CAD) and electromagnetics, and determines magnetic force and torque directions ($\\mathbf{F} = q\\mathbf{v} \\times \\mathbf{B}$).",
              "twist": "Factor out common scalar multiples BEFORE taking the cross product: $9\\mathbf{i} + 9\\mathbf{j}$ and $9\\mathbf{i} + 9\\mathbf{k}$ simplify to $(1, 1, 0) \\times (1, 0, 1) = (1, -1, -1)$, which divides by $\\sqrt{3}$—then double-check with dot products $\\mathbf{n} \\cdot \\mathbf{u} = 0$ and $\\mathbf{n} \\cdot \\mathbf{v} = 0$.",
              "problem": "Find a unit vector orthogonal to both $9\\mathbf{i} + 9\\mathbf{j}$ and $9\\mathbf{i} + 9\\mathbf{k}$.",
              "answer": "**$\\dfrac{\\mathbf{i} - \\mathbf{j} - \\mathbf{k}}{\\sqrt{3}}$** (or its negative); both dot products equal $0$ and magnitude equals $1$."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
