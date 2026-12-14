window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-08-10",
  "subject": "Mathematics",
  "code": "Math 08–10",
  "title": "Differential Equations, Advanced & Discrete Math",
  "subtitle": "Differential equations, method selection, Laplace and Fourier transforms, PDEs, special functions, matrices, eigenvalues, logic, sets, and graph theory.",
  "examTag": "Mathematics Reference",
  "readMinutes": 30,
  "practiceHash": "#/Mathematics/Differential%20Equations%2C%20Advanced%20%26%20Discrete%20Math",
  "intro": "Differential Equations represents 15% of REE Mathematics, backed by Advanced Engineering Math and Discrete Math. Each page opens with a focused check problem and reveals the solving recipe, method-selection rules, and board-exam traps.",
  "sections": [
    {
      "id": "de-first-order",
      "heading": "1. Differential Equations Basics & 1st-Order ODE Solvers",
      "lead": "A differential equation (DE) is simply an equation that links a quantity $y$ to how fast it is changing ($y', y'', \\dots$). Solving it means recovering the original curve $y(x)$.",
      "blocks": [
        {
          "type": "concept",
          "title": "Order, Degree, Linearity & Eliminating Arbitrary Constants",
          "body": "Before solving any DE, classify it in 5 seconds: **Order** counts the highest derivative present; **Degree** is the exponent on that highest derivative after removing fractional powers or roots. Whenever a family of curves has $k$ unknown constants ($C_1, \\dots, C_k$), differentiating $k$ times and eliminating those constants builds its order-$k$ DE.",
          "formulas": [
            {
              "label": "Order, Degree & Eliminating Arbitrary Constants",
              "eq": "\\begin{aligned} \\text{Order} &= \\text{highest derivative } y^{(n)} \\\\ \\text{Degree} &= \\text{power of } y^{(n)} \\text{ (roots cleared)} \\end{aligned}",
              "vars": [
                [
                  "$y^{(n)}$",
                  "the highest-order derivative appearing anywhere in the equation (e.g., $y'' = d^2y/dx^2$ has order `2`)"
                ],
                [
                  "$\\text{Degree}$",
                  "whole-number exponent on that highest derivative once radicals/fractions of derivatives are cleared"
                ],
                [
                  "$C_1, \\dots, C_k$",
                  "arbitrary constants in a family of curves—each constant adds `1` to the DE's order"
                ]
              ],
              "steps": [
                "Clear any radicals or fractional powers on derivatives (for example, square both sides if you see $\\sqrt{1 + (y')^2}$).",
                "Scan for the **highest derivative** ($y', y'', y'''$) to read the **Order**, then read ONLY the exponent on that highest derivative for the **Degree**.",
                "To build a DE from a curve with $k$ constants, differentiate $k$ times to get $k + 1$ equations and eliminate all $k$ constants."
              ],
              "variations": [
                "**Linear vs. Nonlinear:** A DE is **linear** only if $y$ and every derivative appear to the 1st power, never multiplied together (like $y\\,y'$), and never trapped inside $\\sin y$ or $e^y$.",
                "**ODE vs. PDE:** Ordinary derivatives ($dy/dx$, one input) make an **ODE**; partial derivatives ($\\partial u/\\partial t$, multiple inputs) make a **PDE**.",
                "**Hidden redundant constants:** $y = C_1 e^{x + C_2} = (C_1 e^{C_2})e^x = C e^x$ actually has only **1** essential constant, so its DE is **1st-order**!"
              ],
              "example": "In $(y'')^2 + 3(y')^5 - y = 0$, the highest derivative is $y''$, so **Order = 2** and **Degree = 2** (NOT 5!). For the 1-constant family $y = Ce^{3x}$, differentiating once gives $y' = 3Ce^{3x} = 3y \\implies y' - 3y = 0$.",
              "trap": "NEVER pick the biggest exponent in the whole equation as the degree—look ONLY at the exponent on the **highest-order derivative**!",
              "problem": "State the order, degree, and ODE/PDE classification of $(y'')^2 + 3(y')^5 - y = 0$, and form the DE of the 1-constant family $y = Ce^{3x}$.",
              "answer": "**Order = 2, Degree = 2** (nonlinear ODE, NOT degree 5!); family DE is **$y' - 3y = 0$**.",
              "walkthrough": "Highest derivative is $y''$ (order 2), and its exponent is $2$ (ignore the $5$ on $y'$). Differentiating $y = Ce^{3x}$ once gives $y' = 3Ce^{3x} = 3y$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "The 6 Classic First-Order ODE Solvers",
          "body": "Almost every 1st-order ODE on the REE board exam belongs to one of six families. Always test them in order from easiest to trickiest: **Separable** $\\to$ **Homogeneous ($y=vx$)** or **Linear-Combo ($u = ax+by+c$)** $\\to$ **Exact** $\\to$ **Linear (Integrating Factor)** $\\to$ **Bernoulli**.",
          "formulas": [
            {
              "label": "1. Variable Separable ODE",
              "eq": "\\int P(x)\\,dx + \\int Q(y)\\,dy = C",
              "vars": [
                [
                  "$P(x)$",
                  "expression containing ONLY the variable $x$"
                ],
                [
                  "$Q(y)$",
                  "expression containing ONLY the variable $y$"
                ],
                [
                  "$C$",
                  "arbitrary constant of integration (found from an initial point $(x_0, y_0)$)"
                ]
              ],
              "steps": [
                "Move every $x$ term alongside $dx$ and every $y$ term alongside $dy$ by multiplying or dividing.",
                "Integrate the $x$-side with respect to $x$ and the $y$-side with respect to $y$, adding one single constant $C$.",
                "If an initial condition $y(x_0) = y_0$ is given, plug it in right away to pin down $C$."
              ],
              "variations": [
                "**Logarithm cleanup:** When both integrals give natural logs ($\\ln|y| = \\ln|x| + C$), write the constant as $\\ln|K|$ so the answer simplifies cleanly to $y = Kx$.",
                "**Lost constant solutions:** Dividing by $(y - a)$ can hide the constant equilibrium line $y = a$; always check if $y = a$ satisfies the original ODE.",
                "**Direct slope form:** $dy/dx = f(x)g(y) \\implies \\int dy/g(y) = \\int f(x)\\,dx + C$."
              ],
              "example": "Solve $dy/dx = 2xy$ with $y(0) = 3$: separate to $dy/y = 2x\\,dx \\implies \\ln|y| = x^2 + C_1 \\implies y = Ce^{x^2}$. Using $y(0)=3$ gives $C=3$, so $y(1) = 3e^{1} \\approx 8.155$.",
              "trap": "You can ONLY separate by multiplying/dividing—you CANNOT separate a sum like $dy/dx = x + y$ directly (that one is Linear or $u = x + y$!).",
              "problem": "Solve $\\frac{dy}{dx} = 2xy$ with $y(0) = 3$, and evaluate $y(1)$.",
              "answer": "**$y(x) = 3e^{x^2}$**, **$y(1) = 3e \\approx 8.155$**",
              "walkthrough": "Separate $dy/y = 2x\\,dx \\implies \\ln|y| = x^2 + C_1 \\implies y = Ce^{x^2}$. Plugging $y(0) = 3$ sets $C = 3$."
            },
            {
              "label": "2. Homogeneous First-Order ODE (y = vx)",
              "eq": "\\begin{aligned} y &= vx,\\quad dy = v\\,dx + x\\,dv \\\\ M(tx,ty) &= t^n M(x,y) \\end{aligned}",
              "vars": [
                [
                  "$M(x,y), N(x,y)$",
                  "coefficients in $M(x,y)\\,dx + N(x,y)\\,dy = 0$ where every term has the same total degree $n$"
                ],
                [
                  "$v = y/x$",
                  "dimensionless ratio variable that collapses every term into a separable equation"
                ],
                [
                  "$t^n$",
                  "common scaling factor pulled out when replacing $(x, y)$ with $(tx, ty)$"
                ]
              ],
              "steps": [
                "Check that every term in $M$ and $N$ has the exact same total degree (or that $dy/dx$ depends only on the ratio $y/x$).",
                "Substitute $y = vx$ and $dy = v\\,dx + x\\,dv$ (or use $x = vy$ if $M$ is simpler than $N$).",
                "Cancel the common power $x^n$, separate $v$ and $x$, integrate, and replace $v$ with $y/x$ at the end."
              ],
              "variations": [
                "**Swapping to $x = vy$:** If the equation has $\\ln(x/y)$ or $e^{x/y}$, use $x = vy$ and $dx = v\\,dy + y\\,dv$ instead.",
                "**Two meanings of 'homogeneous':** In 1st-order DEs it means **same degree in $x$ and $y$**; in higher-order linear DEs it means **right-hand side equals `0`**!",
                "**Shifted lines:** Equations with $(a_1x + b_1y + c_1)$ where lines intersect can be shifted to the intersection point to become homogeneous."
              ],
              "example": "Solve $dy/dx = (x + y)/x$ with $y(1) = 2$: let $y = vx \\implies v + x\\,dv/dx = 1 + v \\implies dv = dx/x \\implies v = \\ln x + C$. Thus $y = x(\\ln x + 2)$, and $y(e) = e(1 + 2) = 3e \\approx 8.155$.",
              "trap": "Never forget the product rule when substituting $dy$: it is $v\\,dx + x\\,dv$, NOT just $x\\,dv$!",
              "problem": "Solve $\\frac{dy}{dx} = \\frac{x + y}{x}$ with $y(1) = 2$, and evaluate $y(e)$.",
              "answer": "**$y = x(\\ln x + 2)$**, **$y(e) = 3e \\approx 8.155$**",
              "walkthrough": "Substitute $y = vx, y' = v + xv'$: $v + xv' = 1 + v \\implies dv = dx/x \\implies v = \\ln x + C$. From $y(1) = 2$, $C = 2$, so $y(e) = e(1 + 2) = 3e$."
            },
            {
              "label": "3. Linear-Combination Substitution (u = ax + by + c)",
              "eq": "\\begin{aligned} \\frac{dy}{dx} &= f(ax + by + c) \\\\ u &= ax + by + c \\implies \\frac{du}{dx} = a + b\\,f(u) \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "new helper variable standing for the repeated linear chunk $ax + by + c$"
                ],
                [
                  "$a, b, c$",
                  "constant coefficients inside the linear combination"
                ],
                [
                  "$f(u)$",
                  "any function of that combined chunk (like $u^2$, $\\cos u$, or $(u+1)/(u-2)$)"
                ]
              ],
              "steps": [
                "Spot a repeated linear expression $ax + by + c$ (or parallel lines in a fraction) and define $u = ax + by + c$.",
                "Differentiate to get $du/dx = a + b(dy/dx)$, then replace $dy/dx$ with $f(u)$.",
                "Separate $du / [a + b\\,f(u)] = dx$, integrate both sides, and substitute $u = ax + by + c$ back."
              ],
              "variations": [
                "**Parallel-line fractions:** In $dy/dx = \\frac{2x + y + 1}{4x + 2y - 3}$, notice $4x + 2y = 2(2x + y)$, so set $u = 2x + y$!",
                "**Special case $b = 1, a = 1$:** $u = x + y$ gives $du/dx = 1 + dy/dx$, turning $dy/dx = (x+y)^2$ into instant $\\arctan u$.",
                "**Trigonometric forms:** $dy/dx = \\sin(x + y)$ becomes separable immediately via $u = x + y$."
              ],
              "example": "Solve $dy/dx = (x + y)^2$ with $y(0) = 0$: let $u = x + y \\implies du/dx = 1 + u^2 \\implies \\arctan u = x + C$. With $u(0)=0$, $C=0$, so $y = \\tan x - x$. At $x = \\pi/4$, $y = 1 - \\pi/4 \\approx 0.2146$.",
              "trap": "Remember the `+ a` term in $du/dx = a + b(dy/dx)$—dropping the derivative of $ax$ breaks the separation!",
              "problem": "Solve $\\frac{dy}{dx} = (x + y)^2$ with $y(0) = 0$, and evaluate $y(\\pi/4)$.",
              "answer": "**$y = \\tan x - x$**, **$y(\\pi/4) = 1 - \\pi/4 \\approx 0.2146$**",
              "walkthrough": "Set $u = x + y \\implies du/dx = 1 + u^2 \\implies \\arctan u = x + C$. With $u(0) = 0$, $C = 0$, so $x + y = \\tan x \\implies y = \\tan x - x$."
            },
            {
              "label": "4. Exact Differential Equation",
              "eq": "\\begin{aligned} M\\,dx + N\\,dy &= 0 \\\\ \\frac{\\partial M}{\\partial y} &= \\frac{\\partial N}{\\partial x} \\\\ F(x,y) &= \\int M\\,dx + g(y) = C \\end{aligned}",
              "vars": [
                [
                  "$M(x,y), N(x,y)$",
                  "coefficients multiplying $dx$ and $dy$ (watch minus signs!)"
                ],
                [
                  "$\\partial M/\\partial y = \\partial N/\\partial x$",
                  "cross-partial test confirming the left side is the exact total differential $dF$"
                ],
                [
                  "$F(x,y) = C$",
                  "implicit general solution (potential function set equal to a constant)"
                ],
                [
                  "$g(y)$",
                  "unknown $y$-only piece caught by comparing $\\partial F/\\partial y$ with $N(x,y)$"
                ]
              ],
              "steps": [
                "Write the ODE as $M\\,dx + N\\,dy = 0$ and check exactness: does $\\partial M/\\partial y$ equal $\\partial N/\\partial x$?",
                "Integrate $M$ with respect to $x$ (treating $y$ as a constant) and add an unknown function $g(y)$: $F = \\int M\\,dx + g(y)$.",
                "Differentiate $F$ with respect to $y$, set equal to $N$ to solve for $g'(y)$, integrate to get $g(y)$, and write $F(x,y) = C$."
              ],
              "variations": [
                "**Quick shortcut (no double-counting):** Integrate $M$ w.r.t. $x$ and $N$ w.r.t. $y$, then combine all terms—keeping any shared $xy$-terms **only once**!",
                "**Non-exact integrating factor $\\mu(x)$:** If $(M_y - N_x)/N = h(x)$ depends ONLY on $x$, multiply through by $\\mu(x) = e^{\\int h(x)\\,dx}$ to make it exact!",
                "**Non-exact integrating factor $\\mu(y)$:** If $(N_x - M_y)/M = k(y)$ depends ONLY on $y$, use $\\mu(y) = e^{\\int k(y)\\,dy}$."
              ],
              "example": "Solve $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$: $\\partial M/\\partial y = 2x = \\partial N/\\partial x$ (exact!). Integrate $M$ in $x$: $F = x^2 y + 3x + g(y)$. Matching $F_y = x^2 + g'(y) = x^2 - 4y$ gives $g(y) = -2y^2$, so $x^2 y + 3x - 2y^2 = C$. Through $(1,2)$, $C = 2 + 3 - 8 = -3$.",
              "trap": "When writing $M\\,dx - N_0\\,dy = 0$, include the **minus sign** inside $N = -N_0$ before testing $\\partial N/\\partial x$!",
              "problem": "Test $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$ for exactness, and find the constant $C$ for the curve passing through $(1, 2)$.",
              "answer": "**Exact** ($M_y = 2x = N_x$); general solution **$x^2 y + 3x - 2y^2 = C$**, with **$C = -3$**.",
              "walkthrough": "$F = \\int (2xy + 3)\\,dx + g(y) = x^2 y + 3x + g(y)$. Matching $F_y = x^2 + g'(y) = x^2 - 4y$ gives $g(y) = -2y^2$. At $(1, 2)$, $2 + 3 - 8 = -3$."
            },
            {
              "label": "5. First-Order Linear ODE & Integrating Factor",
              "eq": "\\begin{aligned} \\frac{dy}{dx} + P(x)\\,y &= Q(x),\\quad \\mu(x) = e^{\\int P(x)\\,dx} \\\\ y\\,\\mu(x) &= \\int Q(x)\\,\\mu(x)\\,dx + C \\end{aligned}",
              "vars": [
                [
                  "$P(x), Q(x)$",
                  "functions of $x$ alone once the coefficient in front of $dy/dx$ is normalized to `1`"
                ],
                [
                  "$\\mu(x)$",
                  "integrating factor (also called **Euler's multiplier**), equal to $e^{\\int P(x)\\,dx}$"
                ],
                [
                  "$C$",
                  "constant of integration (stays INSIDE when you divide by $\\mu(x)$!)"
                ]
              ],
              "steps": [
                "Divide the entire equation by whatever multiplies $dy/dx$ so it matches standard form $y' + P(x)y = Q(x)$.",
                "Compute the integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$ (omit the $+C$ here; simplify $e^{\\ln x} = x$).",
                "Plug into $y\\,\\mu(x) = \\int Q(x)\\,\\mu(x)\\,dx + C$, integrate the right side, and divide everything (including $C$) by $\\mu(x)$."
              ],
              "variations": [
                "**Linear in $x$ instead of $y$:** If the ODE looks messy for $dy/dx$, flip it to $dx/dy + P(y)x = Q(y)$ with $\\mu(y) = e^{\\int P(y)\\,dy}$!",
                "**Sign inside $P(x)$:** In $y' - 2y = e^x$, $P(x) = -2$ (keep the minus!), so $\\mu(x) = e^{-2x}$.",
                "**Checking your answer:** Multiplying standard form by $\\mu(x)$ ALWAYS collapses the left side into $\\frac{d}{dx}[y\\,\\mu(x)]$."
              ],
              "example": "Solve $y' + (1/x)y = 3x$ with $y(1) = 4$: $\\mu(x) = e^{\\int (1/x)\\,dx} = x$. Then $xy = \\int 3x^2\\,dx = x^3 + C \\implies y = x^2 + C/x$. Since $y(1) = 4$, $C = 3$, giving $y(2) = 4 + 3/2 = 5.5$.",
              "trap": "Always divide out the leading coefficient in front of $dy/dx$ FIRST—and NEVER forget to divide the constant **$C$** by $\\mu(x)$ at the end!",
              "problem": "Solve $y' + \\frac{1}{x}y = 3x$ with $y(1) = 4$ using an integrating factor, and compute $y(2)$.",
              "answer": "**$y = x^2 + 3/x$**, **$y(2) = 5.5$**",
              "walkthrough": "Integrating factor $\\mu(x) = e^{\\int (1/x)\\,dx} = x$. Then $xy = \\int 3x^2\\,dx = x^3 + C \\implies y = x^2 + C/x$. From $y(1)=4$, $C = 3$, giving $y(2) = 4 + 1.5 = 5.5$."
            },
            {
              "label": "6. Bernoulli Differential Equation",
              "eq": "\\begin{aligned} y' + P(x)\\,y &= Q(x)\\,y^n \\quad (n \\ne 0, 1) \\\\ v &= y^{1-n} \\\\ v' + (1 - n)P(x)\\,v &= (1 - n)Q(x) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "exponent on $y^n$ on the right side (any real number except `0` or `1`)"
                ],
                [
                  "$v = y^{1-n}$",
                  "magic substitution that turns the nonlinear Bernoulli equation into a plain **1st-order linear** ODE"
                ],
                [
                  "$P(x), Q(x)$",
                  "coefficient functions of $x$ alone"
                ]
              ],
              "steps": [
                "Put the equation into standard Bernoulli form $y' + P(x)y = Q(x)y^n$ and read off the exponent $n$.",
                "Set $v = y^{1-n}$ and immediately write the transformed linear ODE $v' + (1-n)P(x)v = (1-n)Q(x)$.",
                "Solve that linear ODE for $v(x)$ using its integrating factor, then convert back to $y$ via $y^{1-n} = v$."
              ],
              "variations": [
                "**Special case $n = 0$:** $y^0 = 1$, so the equation is ALREADY **1st-order linear**.",
                "**Special case $n = 1$:** $y' + (P - Q)y = 0$, so the equation is ALREADY **variable separable** (and linear homogeneous)!",
                "**Negative or fractional $n$:** Works identically—for $y' + y = x\\sqrt{y}$ ($n = 1/2$), set $v = y^{1/2}$."
              ],
              "example": "Solve $y' + y = y^2$ ($n = 2$) with $y(0) = 1/2$: set $v = y^{-1}$ so $v' - v = -1$. Linear IF $e^{-x}$ gives $v = 1 + Ce^x$. Since $v(0) = 2$, $C = 1 \\implies y(x) = 1/(1 + e^x)$, so $y(\\ln 2) = 1/3$.",
              "trap": "Multiply BOTH $P(x)$ AND $Q(x)$ by **$(1 - n)$** (including its minus sign when $n > 1$!)—forgetting $(1 - n)$ on $Q(x)$ is the top error.",
              "problem": "Solve the Bernoulli ODE $y' + y = y^2$ with $y(0) = 1/2$, and evaluate $y(\\ln 2)$.",
              "answer": "**$y(x) = \\frac{1}{1 + e^x}$**, **$y(\\ln 2) = 1/3$**",
              "walkthrough": "With $n = 2$, set $v = y^{1-2} = y^{-1}$, giving linear ODE $v' - v = -1 \\implies v = 1 + Ce^x$. Since $v(0) = 2$, $C = 1$, so $y = 1/(1 + e^x)$ and $y(\\ln 2) = 1/3$."
            }
          ]
        }
      ]
    },
    {
      "id": "de-apps-higher",
      "heading": "2. Physical Applications & Higher-Order Linear ODEs",
      "lead": "Almost every DE word problem on the REE board exam comes from four everyday physical models—cooling, decay, mixing tanks, and electrical circuits—followed by constant-coefficient 2nd-order ODEs.",
      "blocks": [
        {
          "type": "concept",
          "title": "Four High-Yield 1st-Order Physical Applications",
          "body": "Notice the shared theme: when a quantity changes at a rate proportional to how far it sits from equilibrium, the solution is ALWAYS an exponential curve $e^{kt}$.",
          "formulas": [
            {
              "label": "Newton's Law of Cooling (Ambient Temp T_m)",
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
                  "object's starting temperature at $t = 0$"
                ],
                [
                  "$k$",
                  "cooling/warming rate constant ($k < 0$ because the temperature gap shrinks toward zero)"
                ]
              ],
              "steps": [
                "Subtract the ambient temperature $T_m$ from every reading to work strictly with the **temperature gap** $\\Delta T = T - T_m$.",
                "Use two known time-temperature readings to solve for $k = \\frac{1}{t_1}\\ln\\!\\left(\\frac{T_1 - T_m}{T_0 - T_m}\\right)$.",
                "Plug $k$ into $T(t) = T_m + (T_0 - T_m)e^{kt}$ (or solve for target time $t$ using $\\ln$)."
              ],
              "variations": [
                "**Equal-interval ratio shortcut:** In equal time steps, the **excess temperature** $(T - T_m)$ multiplies by the exact same fraction every time!",
                "**Warming up (cold drink in warm room):** Exact same formula—$(T_0 - T_m)$ is simply negative and $k$ stays negative.",
                "**Two-stage room change:** If the object moves into a new room with ambient $T_{m2}$, restart $t = 0$ with the new $T_m$ (keeping the same $k$ if medium properties don't change)."
              ],
              "example": "Coffee at $T_0 = 85^\\circ\\text{C}$ in a $T_m = 25^\\circ\\text{C}$ room cools to $55^\\circ\\text{C}$ in $10\\text{ min}$. Excess temp drops from $60^\\circ\\text{C}$ to $30^\\circ\\text{C}$ (halves!) in $10\\text{ min}$, so after $20\\text{ min}$ excess halves again to $15^\\circ\\text{C} \\implies T(20) = 25 + 15 = 40^\\circ\\text{C}$.",
              "trap": "Never take ratios of raw temperatures like $55/85$—you MUST subtract ambient $T_m$ first and take ratios of **$(T - T_m)$**!",
              "problem": "Coffee at $85^\\circ\\text{C}$ in a $25^\\circ\\text{C}$ room cools to $55^\\circ\\text{C}$ in $10\\text{ min}$. Find its temperature after $20\\text{ min}$.",
              "answer": "**$40^\\circ\\text{C}$**",
              "walkthrough": "Work strictly with excess temperature $T - T_m$: it drops from $60^\\circ\\text{C}$ to $30^\\circ\\text{C}$ (halves) in $10\\text{ min}$. After another $10\\text{ min}$ it halves to $15^\\circ\\text{C}$, so $T(20) = 25 + 15 = 40^\\circ\\text{C}$."
            },
            {
              "label": "Exponential Growth, Radioactive Decay & Half-Life",
              "eq": "\\begin{aligned} N(t) &= N_0\\,e^{kt} \\\\ t_{1/2} &= \\frac{\\ln 2}{|k|} \\approx \\frac{0.6931}{|k|} \\end{aligned}",
              "vars": [
                [
                  "$N(t)$",
                  "remaining mass, isotope atoms, or population at time $t$"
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
                  "half-life: time needed for `50%` of the substance to decay (independent of $N_0$!)"
                ]
              ],
              "steps": [
                "Check whether the quantity is growing ($k > 0$) or decaying ($k < 0$).",
                "Find $k$ from the half-life ($k = -\\ln 2 / t_{1/2}$) or from a known data point ($k = \\frac{1}{t_1}\\ln(N_1/N_0)$).",
                "Evaluate $N(t) = N_0 e^{kt}$ or solve $t = \\frac{1}{k}\\ln(N/N_0)$."
              ],
              "variations": [
                "**Direct half-life power form:** Skip finding $k$ cleanly with $N(t) = N_0 (1/2)^{t / t_{1/2}}$!",
                "**'Percent decayed' wording:** If `25%` **decays**, then `75%` **remains**—always plug the **remaining** fraction ($0.75$) into $N/N_0$!",
                "**Doubling time ($t_2$):** For population growth, $t_2 = \\ln 2 / k$ and $N(t) = N_0 \\cdot 2^{t/t_2}$."
              ],
              "example": "An isotope has half-life $t_{1/2} = 100\\text{ yr}$ ($|k| = \\ln 2/100 \\approx 0.006931/\\text{yr}$). Starting from $N_0 = 80\\text{ mg}$, after $250\\text{ yr}$ ($2.5$ half-lives): $N = 80(0.5)^{2.5} \\approx 14.14\\text{ mg}$.",
              "trap": "Read carefully: 'how long until **one-quarter decays**?' means $N = \\mathbf{0.75} N_0$ remains, NOT $0.25 N_0$!",
              "problem": "An $80\\text{ mg}$ radioactive sample has half-life $t_{1/2} = 100\\text{ yr}$. How much remains after $250\\text{ yr}$?",
              "answer": "**$14.14\\text{ mg}$** ($80 \\times 0.5^{2.5}$)",
              "walkthrough": "$250\\text{ yr} = 2.5$ half-lives, so $N(250) = 80(1/2)^{2.5} = 80/(4\\sqrt{2}) \\approx 14.14\\text{ mg}$."
            },
            {
              "label": "Mixing Tank Balance (Rate In − Rate Out)",
              "eq": "\\begin{aligned} \\frac{dQ}{dt} &= (\\text{Rate In}) - (\\text{Rate Out}) \\\\ \\frac{dQ}{dt} &= r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{Q}{V(t)} \\end{aligned}",
              "vars": [
                [
                  "$Q(t)$",
                  "total mass of dissolved salt/chemical inside the tank at time $t$ (kg, g, or lb)"
                ],
                [
                  "$r_{\\text{in}}, r_{\\text{out}}$",
                  "liquid inflow and outflow volume rates (L/min or gal/min)"
                ],
                [
                  "$c_{\\text{in}}$",
                  "incoming brine concentration (g/L or lb/gal; `0` if pure water enters)"
                ],
                [
                  "$V(t)$",
                  "current liquid volume in the tank: $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$"
                ]
              ],
              "steps": [
                "Write liquid volume $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ (it stays constant $V_0$ whenever $r_{\\text{in}} = r_{\\text{out}}$).",
                "Build the 1st-order linear ODE $dQ/dt + [r_{\\text{out}}/V(t)]Q = r_{\\text{in}}c_{\\text{in}}$ with initial amount $Q(0) = Q_0$.",
                "Solve via integrating factor $\\mu(t)$ (note: if $r_{\\text{in}} = r_{\\text{out}}$, it is also separable!) and apply $Q(0) = Q_0$."
              ],
              "variations": [
                "**Constant-volume shortcut ($r_{\\text{in}} = r_{\\text{out}} = r$):** $Q(t) = V_0 c_{\\text{in}} + (Q_0 - V_0 c_{\\text{in}})e^{-(r/V_0)t}$!",
                "**Pure water inflow ($c_{\\text{in}} = 0$):** Rate In $= 0$, so $dQ/dt = -r_{\\text{out}}Q/V(t)$ separates cleanly.",
                "**Unequal flow rates ($r_{\\text{in}} \\ne r_{\\text{out}}$):** $V(t)$ changes with $t$, giving an integrating factor $\\mu(t) = [V(t)]^{r_{\\text{out}}/(r_{\\text{in}} - r_{\\text{out}})}$."
              ],
              "example": "A $100\\text{ L}$ tank starts with pure water ($Q_0 = 0$). Brine at $c_{\\text{in}} = 2\\text{ g/L}$ flows in at $5\\text{ L/min}$ and well-stirred mix flows out at $5\\text{ L/min}$: $dQ/dt + 0.05Q = 10 \\implies Q(t) = 200(1 - e^{-0.05t})$. At $t = 20\\text{ min}$, $Q(20) = 200(1 - e^{-1}) \\approx 126.42\\text{ g}$.",
              "trap": "Always check whether **$r_{\\text{in}} = r_{\\text{out}}$**! If inflow and outflow differ, leaving $V$ constant instead of $V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ ruins the solution.",
              "problem": "A $100\\text{ L}$ tank starts with pure water. Brine ($2\\text{ g/L}$) enters at $5\\text{ L/min}$ and well-mixed solution leaves at $5\\text{ L/min}$. Find the salt mass after $20\\text{ min}$.",
              "answer": "**$126.42\\text{ g}$** ($200(1 - e^{-1})$)",
              "walkthrough": "Constant volume gives $dQ/dt + 0.05Q = 10$ with $Q(0) = 0 \\implies Q(t) = 200(1 - e^{-0.05t})$. At $t = 20$, $Q(20) = 200(1 - e^{-1}) = 126.42\\text{ g}$."
            },
            {
              "label": "First-Order RL & RC Electrical Circuit ODEs",
              "eq": "\\begin{aligned} L\\frac{di}{dt} + Ri &= E,\\quad \\tau_{RL} = \\frac{L}{R} \\\\ R\\frac{dq}{dt} + \\frac{q}{C} &= E,\\quad \\tau_{RC} = RC \\end{aligned}",
              "vars": [
                [
                  "$R, L, C$",
                  "resistance ($\\Omega$), inductance (H), and capacitance (F)"
                ],
                [
                  "$E$",
                  "applied source voltage (V)"
                ],
                [
                  "$i(t), q(t)$",
                  "circuit current (A) and capacitor charge (C, where $v_C = q/C$ and $i = dq/dt$)"
                ],
                [
                  "$\\tau$",
                  "time constant (s): time for a DC transient to cover `63.2%` ($1 - e^{-1}$) of its journey"
                ]
              ],
              "steps": [
                "Write KVL around the loop and normalize the highest derivative to coefficient `1`.",
                "Identify the time constant: $\\tau = L/R$ (RL) or $\\tau = RC$ (RC).",
                "For a constant DC source $E$, use the universal transient shortcut $x(t) = x(\\infty) + [x(0) - x(\\infty)]e^{-t/\\tau}$!"
              ],
              "variations": [
                "**Zero-start DC charging:** RL current rises as $i(t) = (E/R)(1 - e^{-t/\\tau})$; RC voltage rises as $v_C(t) = E(1 - e^{-t/\\tau})$.",
                "**Source-free discharge ($E = 0$):** Both decay purely as $x(t) = x(0)e^{-t/\\tau}$.",
                "**AC source $E(t) = E_m\\sin\\omega t$:** Solve as a 1st-order linear ODE to get decaying transient + steady-state sinusoidal current."
              ],
              "example": "A series RL circuit ($R = 10\\,\\Omega$, $L = 2\\text{ H}$, $i(0) = 0$) switches onto $E = 50\\text{ V}$ DC: $\\tau = L/R = 0.2\\text{ s}$, steady current $I_\\infty = 50/10 = 5\\text{ A}$, so $i(0.2\\text{ s}) = 5(1 - e^{-1}) \\approx 3.161\\text{ A}$.",
              "trap": "Inductor current $i_L$ and capacitor voltage $v_C$ CANNOT jump instantaneously—use $i_L(0^+) = i_L(0^-)$ and $v_C(0^+) = v_C(0^-)$ for your initial condition!",
              "problem": "A series RL circuit ($R = 10\\,\\Omega, L = 2\\text{ H}, i(0) = 0$) switches onto $50\\text{ V}$ DC. Find $\\tau$ and $i(0.2\\text{ s})$.",
              "answer": "**$\\tau = 0.2\\text{ s}$**, **$i(0.2\\text{ s}) = 3.161\\text{ A}$**",
              "walkthrough": "$\\tau = L/R = 2/10 = 0.2\\text{ s}$ and $I_\\infty = 50/10 = 5\\text{ A}$. At $t = \\tau$, $i(\\tau) = 5(1 - e^{-1}) = 3.161\\text{ A}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Higher-Order Linear ODEs, Operator D & Series RLC Circuits",
          "body": "For constant-coefficient linear ODEs like $a y'' + b y' + c y = f(x)$, replace $d/dx$ with the algebraic **differential operator $D$** so you can factor the equation like an ordinary quadratic! The full answer always has two parts: the **complementary function $y_c$** (natural response when $f(x)=0$) plus a **particular integral $y_p$** (forced response driven by $f(x)$).",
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
                  "complementary (homogeneous) solution describing the system's natural unforced motion"
                ],
                [
                  "$\\alpha, \\beta$",
                  "real part (decay/growth rate) and positive imaginary part (oscillation frequency) of complex roots"
                ],
                [
                  "$C_1, C_2$",
                  "arbitrary constants determined by 2 initial or boundary conditions"
                ]
              ],
              "steps": [
                "Swap $y'' \\to r^2$, $y' \\to r$, and $y \\to 1$ to build the characteristic equation $ar^2 + br + c = 0$.",
                "Find the roots $r$ by factoring or the quadratic formula.",
                "Pick the matching template: distinct real $\\to$ separate exponentials; repeated root $\\to$ multiply extra copies by $x, x^2, \\dots$; complex $\\alpha \\pm j\\beta \\to e^{\\alpha x}(\\cos\\beta x, \\sin\\beta x)$."
              ],
              "variations": [
                "**Purely imaginary roots ($\\alpha = 0$, $r = \\pm j\\beta$):** $e^0 = 1$, leaving pure undamped oscillation $C_1\\cos\\beta x + C_2\\sin\\beta x$.",
                "**Triple repeated root ($r, r, r$):** Multiply by increasing powers of $x$: $(C_1 + C_2 x + C_3 x^2)e^{rx}$.",
                "**Cauchy–Euler (variable coefficients $x^2 y'' + axy' + by = 0$):** Try $y = x^m$, giving auxiliary equation $m(m - 1) + am + b = 0$!"
              ],
              "example": "Solve $y'' - 5y' + 6y = 0$ with $y(0) = 3, y'(0) = 7$: $(r-2)(r-3) = 0 \\implies y = C_1 e^{2x} + C_2 e^{3x}$. Plugging $x=0$ gives $C_1 + C_2 = 3$ and $2C_1 + 3C_2 = 7 \\implies C_1 = 2, C_2 = 1$, so $y(1) = 2e^2 + e^3 \\approx 34.86$.",
              "trap": "When roots repeat ($r_1 = r_2 = r$), NEVER write $C_1 e^{rx} + C_2 e^{rx}$ (that collapses to one constant!)—you MUST multiply the second term by **$x$**!",
              "problem": "Solve $y'' - 5y' + 6y = 0$ with $y(0) = 3, y'(0) = 7$, and compute $y(1)$.",
              "answer": "**$y(x) = 2e^{2x} + e^{3x}$**, **$y(1) \\approx 34.86$**",
              "walkthrough": "Characteristic equation $(r - 2)(r - 3) = 0$ gives $y = C_1 e^{2x} + C_2 e^{3x}$. Solving $C_1 + C_2 = 3$ and $2C_1 + 3C_2 = 7$ yields $C_1 = 2, C_2 = 1$."
            },
            {
              "label": "Nonhomogeneous ODEs (y_c + y_p), Operator D & Series RLC ODE",
              "eq": "\\begin{aligned} y(x) &= y_c(x) + y_p(x),\\quad D = \\frac{d}{dx} \\\\ L\\frac{d^2 q}{dt^2} + R\\frac{dq}{dt} + \\frac{q}{C} &= E(t) \\end{aligned}",
              "vars": [
                [
                  "$y_c(x), y_p(x)$",
                  "complementary (natural) solution + particular (forced) solution"
                ],
                [
                  "$D = d/dx$",
                  "differential operator shorthand: $(D^2 + bD + c)y = f(x)$"
                ],
                [
                  "$L, R, C, E(t)$",
                  "series RLC circuit parameters governing charge $q(t)$ (or differentiate once for current $i(t)$)"
                ]
              ],
              "steps": [
                "First set the right side to `0` and solve the characteristic equation to get $y_c(x)$.",
                "Pick a trial $y_p(x)$ matching the shape of $f(x)$ (polynomial $\\to$ polynomial; $e^{kx} \\to A e^{kx}$; $\\sin/\\cos kx \\to A\\cos kx + B\\sin kx$).",
                "If your trial $y_p$ duplicates a term already in $y_c$, multiply the trial by $x$ (or $x^2$) until distinct, solve for coefficients, and form $y = y_c + y_p$."
              ],
              "variations": [
                "**RLC damping regimes:** Characteristic roots of $Lr^2 + Rr + 1/C = 0$ are **Overdamped** ($R > 2\\sqrt{L/C}$, distinct real), **Critically damped** ($R = 2\\sqrt{L/C}$, repeated real), or **Underdamped** ($R < 2\\sqrt{L/C}$, complex oscillating).",
                "**Inverse operator shortcut:** $y_p = \\frac{1}{P(D)} e^{kx} = \\frac{e^{kx}}{P(k)}$ whenever $P(k) \\ne 0$!",
                "**Variation of parameters:** Works for ANY forcing function $f(x)$ (even $\\sec x$ or $\\ln x$) where undetermined coefficients fails."
              ],
              "example": "For $(D^2 + 4)y = 12$: $y_c = C_1\\cos 2x + C_2\\sin 2x$, and constant trial $y_p = A$ gives $4A = 12 \\implies y_p = 3$, so $y = C_1\\cos 2x + C_2\\sin 2x + 3$. A series RLC with $L=1\\text{ H}, R=6\\,\\Omega, C=0.2\\text{ F}$ has $r^2 + 6r + 5 = 0 \\implies r = -1, -5$ (**overdamped**).",
              "trap": "Always find **$y_c$ BEFORE guessing $y_p$**—otherwise you will miss resonance duplicates (when the forcing frequency matches a natural root) and get `0 = nonzero`!",
              "problem": "Solve $(D^2 + 4)y = 12$, and classify the damping of a series RLC circuit with $L = 1\\text{ H}, R = 6\\,\\Omega, C = 0.2\\text{ F}$.",
              "answer": "**$y = C_1\\cos 2x + C_2\\sin 2x + 3$**; RLC is **overdamped** ($r = -1, -5$).",
              "walkthrough": "Homogeneous roots $r = \\pm 2j$ give $y_c$; constant trial $y_p = A$ gives $4A = 12 \\implies y_p = 3$. RLC characteristic $r^2 + 6r + 5 = 0$ has two distinct real roots $\\implies$ overdamped."
            }
          ],
          "bullets": [
            "**Initial Value Problem (IVP) vs. Boundary Value Problem (BVP):** An **IVP** specifies all conditions at ONE single starting point (e.g., $y(0) = 1, y'(0) = 0$) and has a guaranteed unique solution for standard linear ODEs. A **BVP** pins conditions at TWO different endpoints (e.g., $y(0) = 0, y(L) = 0$ on a vibrating string) and can have **zero, one, or infinitely many** solutions!",
            "**Orthogonal Trajectories:** To find curves crossing a given family at $90^\\circ$ (like electric field lines crossing equipotentials), find the family's DE $dy/dx = f(x,y)$, flip to the negative reciprocal $dy/dx = -1/f(x,y)$, and solve!"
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
              "Fails on sums like $y' = x + y$; watch for lost constant roots when dividing by $g(y)$."
            ],
            [
              "$y' + P(x)y = Q(x)$ (1st-order linear)",
              "**Integrating Factor** $\\mu = e^{\\int P\\,dx}$",
              "Must normalize leading coeff. of $y'$ to `1` first; if $Q(x)y^n$ ($n \\ne 0, 1$), switch to **Bernoulli** ($v = y^{1-n}$)."
            ],
            [
              "$M\\,dx + N\\,dy = 0$ with $M_y = N_x$",
              "**Exact ODE** ($F(x,y) = C$)",
              "If $M_y \\ne N_x$, check for an integrating factor $\\mu(x)$ or $\\mu(y)$, or test homogeneity $y = vx$."
            ],
            [
              "$ay'' + by' + cy = f(x)$ with poly / $e^{kx}$ / $\\sin, \\cos$ forcing",
              "**Undetermined Coefficients** ($y_c + y_p$)",
              "Fails on non-constant coefficients OR forcing like $\\sec x, \\tan x, \\ln x, 1/x$ $\\to$ switch to **Variation of Parameters**!"
            ],
            [
              "Linear constant-coeff. IVP with step/impulse switching ($u(t-a), \\delta(t)$)",
              "**Laplace Transform**",
              "Unbeatable for circuit switching IVPs; not suitable for nonlinear ODEs."
            ],
            [
              "Equation has $\\partial u/\\partial t$ and $\\partial^2 u/\\partial x^2$ (2+ independent vars)",
              "**PDE** (classify via $B^2 - 4AC$ + Separation of Variables)",
              "Never treat partial derivatives as ordinary derivatives—check Elliptic ($<0$), Parabolic ($=0$), or Hyperbolic ($>0$)."
            ]
          ],
          "problem": "Select the right method for each equation: (1) $y'' + y = \\sec x$; (2) $y' + 3y = 5y^3$; (3) $\\frac{\\partial u}{\\partial t} = 4\\frac{\\partial^2 u}{\\partial x^2}$. Why does Undetermined Coefficients fail on (1)?",
          "answer": "(1) **Variation of Parameters** (Undetermined Coefficients fails because $\\sec x$ has infinitely many linearly independent derivatives); (2) **Bernoulli** ($v = y^{-2}$); (3) **Parabolic PDE** (1D Heat equation).",
          "walkthrough": "Undetermined Coefficients only works for forcing functions whose derivatives stay inside a finite family (polynomials, exponentials, sines/cosines). Equation (2) matches $y' + P(x)y = Q(x)y^n$ with $n = 3$, and (3) has two independent variables ($x, t$) with $B^2 - 4AC = 0$."
        }
      ]
    },
    {
      "id": "adv-complex",
      "heading": "3. Complex Numbers, De Moivre & Analytic Functions",
      "lead": "In electrical engineering, complex numbers ($j = \\sqrt{-1}$) turn AC sine waves and impedances into simple arrows on a 2D plane—making phasor math, roots, and 2D field analysis effortless.",
      "blocks": [
        {
          "type": "concept",
          "title": "Complex Forms, Multiplicative Inverse, De Moivre & Complex Trig",
          "body": "Rule of thumb for speed: use **Rectangular ($a + jb$)** to **add or subtract**, and switch to **Polar ($r\\angle\\theta$) / Euler ($re^{j\\theta}$)** to **multiply, divide, raise to powers, or extract roots**.",
          "formulas": [
            {
              "label": "Rectangular, Polar & Euler Forms + Multiplicative Inverse",
              "eq": "\\begin{aligned} z &= a + jb = r e^{j\\theta} \\\\ r &= |z| = \\sqrt{a^2 + b^2},\\; \\theta = \\arg(z) \\\\ z^{-1} &= \\frac{a - jb}{a^2 + b^2} \\end{aligned}",
              "vars": [
                [
                  "$a, b$",
                  "real part $\\text{Re}(z)$ and imaginary part $\\text{Im}(z)$ (with $j^2 = -1$)"
                ],
                [
                  "$r = |z|$",
                  "modulus (length of the arrow from the origin to $(a, b)$)"
                ],
                [
                  "$\\theta = \\arg(z)$",
                  "angle measured counterclockwise from the $+x$-axis (use radians in $e^{j\\theta}$!)"
                ],
                [
                  "$z^{-1} = 1/z$",
                  "multiplicative inverse (found by multiplying top and bottom by conjugate $\\bar{z} = a - jb$)"
                ]
              ],
              "steps": [
                "Convert rectangular to polar: $r = \\sqrt{a^2 + b^2}$ and check the **quadrant** of $(a, b)$ before computing $\\theta = \\tan^{-1}(b/a)$.",
                "Convert polar to rectangular: $a = r\\cos\\theta$ and $b = r\\sin\\theta$.",
                "To divide $w / z$ in rectangular form (or find $1/z$), multiply numerator and denominator by the conjugate $\\bar{z} = a - jb$ so the bottom becomes real $a^2 + b^2$."
              ],
              "variations": [
                "**Powers of $j$ (4-step cycle):** $j^1 = j$, $j^2 = -1$, $j^3 = -j$, $j^4 = 1$—divide any huge exponent by `4` and keep ONLY the remainder!",
                "**Complex logarithm:** $\\ln z = \\ln r + j(\\theta + 2\\pi k)$ (principal value takes $k = 0$ with $-\\pi < \\theta \\le \\pi$, in **radians**!).",
                "**Polar multiply/divide:** Multiply magnitudes & add angles; divide magnitudes & subtract angles."
              ],
              "example": "For $z = 3 + 4j$: modulus $r = \\sqrt{3^2 + 4^2} = 5$, angle $\\theta = \\tan^{-1}(4/3) \\approx 53.13^\\circ$ ($0.9273\\text{ rad}$), so $z = 5\\angle 53.13^\\circ = 5e^{j0.9273}$. Its inverse is $z^{-1} = (3 - 4j)/25 = 0.12 - 0.16j$.",
              "trap": "Always check the **quadrant** of $(a, b)$—your calculator's `tan⁻¹(b/a)` returns angles ONLY in Q1/Q4, so add $180^\\circ$ whenever $a < 0$!",
              "problem": "Convert $z = 3 + 4j$ to polar form and find its multiplicative inverse $z^{-1}$.",
              "answer": "**$5\\angle 53.13^\\circ$** ($5e^{j0.9273}$); **$z^{-1} = 0.12 - 0.16j$**",
              "walkthrough": "$r = \\sqrt{3^2 + 4^2} = 5$, $\\theta = \\tan^{-1}(4/3) = 53.13^\\circ$. Multiply $1/(3+4j)$ by conjugate $(3-4j)/(3-4j)$ to get $(3 - 4j)/25 = 0.12 - 0.16j$."
            },
            {
              "label": "Triangle Inequality & De Moivre's Theorem (Powers & Roots)",
              "eq": "\\begin{aligned} |z_1 + z_2| &\\le |z_1| + |z_2| \\\\ z^n &= r^n e^{jn\\theta} \\\\ z^{1/n} &= r^{1/n}\\,\\text{cis}\\!\\left(\\frac{\\theta + 2\\pi k}{n}\\right) \\end{aligned}",
              "vars": [
                [
                  "$|z_1 + z_2|$",
                  "length of the vector sum—never longer than walking along $z_1$ and $z_2$ end-to-end"
                ],
                [
                  "$z^n$",
                  "$n$-th power: raise modulus $r$ to $n$ and multiply angle $\\theta$ by $n$"
                ],
                [
                  "$z^{1/n}$",
                  "the **$n$ distinct $n$-th roots** spaced evenly around a circle of radius $r^{1/n}$"
                ],
                [
                  "$k$",
                  "integer counter $k = 0, 1, 2, \\dots, n - 1$ ($k = 0$ gives the **principal root**)"
                ]
              ],
              "steps": [
                "Rewrite $z$ in polar form $r\\angle\\theta$ (where $\\text{cis}\\,\\theta$ means $\\cos\\theta + j\\sin\\theta$).",
                "For powers $z^n$, compute $r^n\\angle(n\\theta)$ and reduce $n\\theta$ modulo $360^\\circ$ (or $2\\pi$).",
                "For $n$-th roots, take the positive real root $r^{1/n}$ and step the angle from $\\theta/n$ in equal jumps of $360^\\circ/n$ for $k = 0, 1, \\dots, n-1$."
              ],
              "variations": [
                "**Reverse triangle inequality:** $||z_1| - |z_2|| \\le |z_1 - z_2|$ (and $|z_1 + z_2| \\ge ||z_1| - |z_2||$).",
                "**Equal magnitude check:** $|z_1 + z_2| = |z_1| + |z_2|$ ONLY when $z_1$ and $z_2$ point in the exact same direction ($\\theta_1 = \\theta_2$).",
                "**Sum of all $n$-th roots:** Because the $n$ roots sit symmetrically like spokes on a wheel ($n \\ge 2$), they ALWAYS sum to **`0`**!"
              ],
              "example": "Compute $(1 + j)^6$: convert $1 + j = \\sqrt{2}\\angle 45^\\circ$, then $(1+j)^6 = (\\sqrt{2})^6\\angle(6\\times 45^\\circ) = 8\\angle 270^\\circ = -8j$. For $z_1 = 3$ and $z_2 = 4j$, triangle inequality holds: $|3 + 4j| = 5 \\le 3 + 4 = 7$.",
              "trap": "Every nonzero complex number has **$n$ distinct $n$-th roots** (two square roots, three cube roots, etc.)—don't stop at $k = 0$ if the problem asks for ALL roots!",
              "problem": "Compute $(1 + j)^6$ cleanly via De Moivre's Theorem, and state the sum of all $5$ fifth roots of $32$.",
              "answer": "**$-8j$**; sum of all five fifth roots is **$0$**.",
              "walkthrough": "Convert $1 + j = \\sqrt{2}\\angle 45^\\circ$, then $(\\sqrt{2})^6 \\angle (6 \\times 45^\\circ) = 8\\angle 270^\\circ = -8j$. Symmetric $n$-th roots ($n \\ge 2$) always sum to $0$."
            },
            {
              "label": "Complex Trigonometric & Hyperbolic Identities (cos 2z, etc.)",
              "eq": "\\begin{aligned} \\cos z &= \\frac{e^{jz} + e^{-jz}}{2},\\quad \\sin z = \\frac{e^{jz} - e^{-jz}}{2j} \\\\ \\cos 2z &= 2\\cos^2 z - 1 \\\\ \\cos(jy) &= \\cosh y,\\quad \\sin(jy) = j\\sinh y \\end{aligned}",
              "vars": [
                [
                  "$z = x + jy$",
                  "general complex input (real part $x$, imaginary part $y$)"
                ],
                [
                  "$\\cos z, \\sin z$",
                  "complex trig functions—they obey ALL ordinary real trig identities, yet are **unbounded**!"
                ],
                [
                  "$\\cosh y, \\sinh y$",
                  "hyperbolic cosine $(e^y + e^{-y})/2$ and hyperbolic sine $(e^y - e^{-y})/2$"
                ]
              ],
              "steps": [
                "Whenever a board question gives $\\cos z = c$ (even if $|c| > 1$!) and asks for $\\cos 2z$ or $\\sin^2 z$, apply standard trig identities directly!",
                "To split $\\cos(x + jy)$ or $\\sin(x + jy)$ into real + imaginary parts, expand with angle-sum rules and swap $\\cos(jy) = \\cosh y$ and $\\sin(jy) = j\\sinh y$.",
                "To find $|e^{jz}|$ for $z = x + jy$, expand $jz = -y + jx$, so $|e^{jz}| = e^{-y}$ (since $|e^{jx}| = 1$!)."
              ],
              "variations": [
                "**Purely imaginary sine:** $\\sin(jy) = j\\sinh y$ and $\\tan(jy) = j\\tanh y$.",
                "**Angle-sum split:** $\\sin(x + jy) = \\sin x\\cosh y + j\\cos x\\sinh y$; $\\cos(x + jy) = \\cos x\\cosh y - j\\sin x\\sinh y$.",
                "**Hyperbolic-to-trig flip:** $\\cosh(jy) = \\cos y$ and $\\sinh(jy) = j\\sin y$."
              ],
              "example": "April 2025 board classic: if $\\cos z = 2$, find $\\cos 2z$. Just use $\\cos 2z = 2\\cos^2 z - 1 = 2(2^2) - 1 = 7$! Also $\\cos(j\\cdot 1) = \\cosh 1 = (e + e^{-1})/2 \\approx 1.5431 > 1$.",
              "trap": "Real $\\cos x$ cannot exceed `1`, so students panic when they see $\\cos z = 2$ and call it 'impossible'—in the complex plane, $\\cos z$ takes EVERY complex value!",
              "problem": "If $\\cos z = 2$ (for complex $z$), compute $\\cos 2z$, and explain why $\\cos z = 2$ is valid in $\\mathbb{C}$.",
              "answer": "**$\\cos 2z = 7$**; complex $\\cos z$ is **unbounded** (since $\\cos(jy) = \\cosh y \\ge 1$) yet still obeys all trig identities.",
              "walkthrough": "Apply $\\cos 2z = 2\\cos^2 z - 1 = 2(2^2) - 1 = 7$ directly."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Analytic Functions, Cauchy–Riemann Equations & Harmonic Conjugates",
          "body": "For a complex function $f(z) = u(x,y) + j\\,v(x,y)$ to be smooth and differentiable in the complex sense (**analytic**), approaching $z$ horizontally ($x$) and vertically ($y$) must give the exact same derivative—forcing the **Cauchy–Riemann equations**!",
          "formulas": [
            {
              "label": "Cauchy–Riemann Equations & Harmonic Conjugates",
              "eq": "\\begin{aligned} \\frac{\\partial u}{\\partial x} &= \\frac{\\partial v}{\\partial y} \\\\ \\frac{\\partial u}{\\partial y} &= -\\frac{\\partial v}{\\partial x} \\\\ \\nabla^2 u &= u_{xx} + u_{yy} = 0 \\end{aligned}",
              "vars": [
                [
                  "$u(x,y), v(x,y)$",
                  "real and imaginary component functions of $f(z) = u + jv$"
                ],
                [
                  "$u_x = v_y,\\; u_y = -v_x$",
                  "the two Cauchy–Riemann (C–R) equations required for complex differentiability"
                ],
                [
                  "$\\nabla^2 u = 0$",
                  "2D Laplace equation—every analytic $u$ and $v$ is automatically **harmonic**!"
                ]
              ],
              "steps": [
                "Split $f(z)$ into real part $u(x,y)$ and imaginary part $v(x,y)$.",
                "Compute the four first partials $u_x, u_y, v_x, v_y$ and check BOTH $u_x = v_y$ and $u_y = -v_x$.",
                "To find the **harmonic conjugate** $v$ from a given $u$: integrate $v_y = u_x$ w.r.t. $y$ (adding $h(x)$), then match $v_x = -u_y$ to find $h(x)$."
              ],
              "variations": [
                "**Complex derivative shortcut:** Once C–R holds, $f'(z) = u_x + j v_x = v_y - j u_y$.",
                "**Orthogonal field lines:** Level curves $u = C_1$ (equipotentials) and $v = C_2$ (electric flux lines) ALWAYS cross at exact $90^\\circ$ angles!",
                "**Non-analytic traps:** Simple-looking functions like $f(z) = \\bar{z} = x - jy$ or $|z|^2 = x^2 + y^2$ FAIL Cauchy–Riemann!"
              ],
              "example": "Test $f(z) = z^2 = (x^2 - y^2) + j(2xy)$: $u_x = 2x = v_y$ and $u_y = -2y = -v_x$ (C–R holds everywhere $\\implies$ entire analytic!). Also $\\nabla^2 u = 2 + (-2) = 0$, confirming $u$ is harmonic and $v = 2xy$ is its harmonic conjugate.",
              "trap": "Watch the **minus sign** in the second C–R equation: $u_y = \\mathbf{-}v_x$ (NOT $+v_x$!). Swapping the sign makes $f(z) = \\bar{z}$ look falsely analytic.",
              "problem": "Verify whether $f(z) = z^2 = (x^2 - y^2) + j(2xy)$ satisfies the Cauchy–Riemann equations and Laplace's equation.",
              "answer": "**Yes—analytic everywhere** ($u_x = 2x = v_y$, $u_y = -2y = -v_x$, and $\\nabla^2 u = 2 - 2 = 0$).",
              "walkthrough": "Check both C–R equations carefully (watching the minus sign in $u_y = -v_x$). Both hold for all $(x, y)$, so $v = 2xy$ is the harmonic conjugate of $u = x^2 - y^2$."
            }
          ]
        }
      ]
    },
    {
      "id": "adv-transforms",
      "heading": "4. Laplace Transforms, Fourier Series & Fourier Transforms",
      "lead": "Transforms are mathematical translators: **Laplace** turns differential equations with initial values into plain algebra in $s$; **Fourier** breaks any signal or square wave into pure sine/cosine frequency ingredients.",
      "blocks": [
        {
          "type": "concept",
          "title": "Laplace Transform, First-Shift Theorem & Derivative Property",
          "body": "Instead of wrestling with integrating factors and undetermined coefficients, taking the Laplace transform turns $d/dt$ into **multiplying by $s$**—letting you solve an RLC or mechanical IVP with basic algebra and partial fractions!",
          "formulas": [
            {
              "label": "Laplace Transform Definition & First-Shift Theorem",
              "eq": "\\begin{aligned} F(s) &= \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty f(t)\\,e^{-st}\\,dt \\\\ \\mathcal{L}\\{e^{at} f(t)\\} &= F(s - a) \\end{aligned}",
              "vars": [
                [
                  "$f(t)$",
                  "time-domain signal defined for $t \\ge 0$"
                ],
                [
                  "$F(s)$",
                  "frequency/Laplace-domain function of complex variable $s$"
                ],
                [
                  "$e^{at}$",
                  "exponential multiplier in time that simply shifts $s \\to (s - a)$ in the $s$-domain"
                ]
              ],
              "steps": [
                "Check if $f(t)$ is a sum of table functions (Laplace is linear: transform term by term).",
                "If an exponential $e^{at}$ multiplies $g(t)$, transform $g(t)$ FIRST to get $G(s)$, then replace every $s$ with $(s - a)$.",
                "For **Inverse Laplace** $\\mathcal{L}^{-1}\\{F(s)\\}$, factor the denominator, split by partial fractions (or complete the square $(s-a)^2 + b^2$), and read the table backwards."
              ],
              "variations": [
                "**Negative exponent $e^{-at}$:** Shifting $s \\to s - (-a)$ means replacing every $s$ with **$(s + a)$**!",
                "**Time-delay (Second Shift) Theorem:** $\\mathcal{L}\\{f(t - a)\\,u(t - a)\\} = e^{-as}F(s)$—and for $t < a$, the delayed function is identically **`0`**!",
                "**Multiply by $t$ rule:** $\\mathcal{L}\\{t\\,f(t)\\} = -F'(s)$ (differentiate in $s$ and flip the sign)."
              ],
              "example": "Find $\\mathcal{L}\\{e^{-3t}\\sin 4t\\}$: start with $\\mathcal{L}\\{\\sin 4t\\} = \\frac{4}{s^2 + 16}$, then replace $s$ with $(s + 3)$ to get $\\frac{4}{(s+3)^2 + 16} = \\frac{4}{s^2 + 6s + 25}$. At $s = 1$, this equals $4/32 = 0.125$.",
              "trap": "Watch the shift sign! $e^{\\mathbf{+a}t}$ shifts to $(s \\mathbf{- a})$, while $e^{\\mathbf{-a}t}$ shifts to $(s \\mathbf{+ a})$—always the **opposite sign**!",
              "problem": "Find the Laplace transform $\\mathcal{L}\\{e^{-3t}\\sin 4t\\}$ and evaluate it at $s = 1$.",
              "answer": "**$\\dfrac{4}{(s + 3)^2 + 16} = \\dfrac{4}{s^2 + 6s + 25}$**; at $s = 1$, equals **$0.125$**.",
              "walkthrough": "Start with $\\mathcal{L}\\{\\sin 4t\\} = \\frac{4}{s^2 + 16}$, then apply First-Shift for $e^{-3t}$ by replacing $s$ with $(s + 3)$."
            },
            {
              "label": "Laplace Derivative Property (Solving IVPs Algebraically)",
              "eq": "\\begin{aligned} \\mathcal{L}\\{f'(t)\\} &= sF(s) - f(0) \\\\ \\mathcal{L}\\{f''(t)\\} &= s^2 F(s) - s f(0) - f'(0) \\end{aligned}",
              "vars": [
                [
                  "$F(s)$",
                  "Laplace transform of the unknown solution $y(t)$ (often written $Y(s)$)"
                ],
                [
                  "$f(0), f'(0)$",
                  "initial value and initial slope at $t = 0$ (baked straight into the algebra!)"
                ],
                [
                  "$s$",
                  "Laplace frequency variable (each derivative multiplies by another power of $s$)"
                ]
              ],
              "steps": [
                "Take $\\mathcal{L}\\{\\cdot\\}$ of every term in the ODE using the derivative rules and plug in given $y(0), y'(0)$ immediately.",
                "Collect all $Y(s)$ terms on the left and solve algebraically for $Y(s)$.",
                "Expand $Y(s)$ with partial fractions and read $\\mathcal{L}^{-1}\\{Y(s)\\}$ from the table—your final $y(t)$ already satisfies the initial conditions!"
              ],
              "variations": [
                "**Integral property:** $\\mathcal{L}\\{\\int_0^t f(\\tau)\\,d\\tau\\} = F(s)/s$ (integrating in time = dividing by $s$).",
                "**Convolution theorem:** $\\mathcal{L}\\{f * g\\} = F(s)\\,G(s)$—multiplying two transforms corresponds to convolution in time.",
                "**Initial & Final Value Theorems:** $f(0^+) = \\lim_{s\\to\\infty} sF(s)$ and $f(\\infty) = \\lim_{s\\to 0} sF(s)$ (valid only if all poles of $sF(s)$ have negative real parts!)."
              ],
              "example": "Solve $y' + 2y = 6$, $y(0) = 1$: $(sY - 1) + 2Y = \\frac{6}{s} \\implies Y(s) = \\frac{s+6}{s(s+2)} = \\frac{3}{s} - \\frac{2}{s+2} \\implies y(t) = 3 - 2e^{-2t}$. Check: $y(1) = 3 - 2e^{-2} \\approx 2.7293$.",
              "trap": "Never drop the $-f(0)$ and $-s f(0) - f'(0)$ terms unless the problem explicitly states zero initial conditions ('initially at rest')!",
              "problem": "Use the Laplace Transform to solve the IVP $y' + 2y = 6$, $y(0) = 1$, and evaluate $y(1)$.",
              "answer": "**$y(t) = 3 - 2e^{-2t}$**, **$y(1) \\approx 2.7293$**",
              "walkthrough": "Transform: $(sY - 1) + 2Y = 6/s \\implies Y(s) = \\frac{s + 6}{s(s + 2)} = \\frac{3}{s} - \\frac{2}{s + 2}$. Invert to $y(t) = 3 - 2e^{-2t}$."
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
              "Constant DC level $\\to 1/s$"
            ],
            [
              "$t^n$ ($n = 0,1,2,\\dots$)",
              "$\\dfrac{n!}{s^{n+1}}$",
              "Power $n$ $\\to$ factorial $n!$ over $s^{n+1}$"
            ],
            [
              "$e^{at}$",
              "$\\dfrac{1}{s - a}$",
              "Pole sits right at $s = a$"
            ],
            [
              "$t^n e^{at}$",
              "$\\dfrac{n!}{(s - a)^{n+1}}$",
              "First-shift applied to $t^n$"
            ],
            [
              "$\\sin(at)$",
              "$\\dfrac{a}{s^2 + a^2}$",
              "**Sin** puts constant **$a$** on top; **$+$** below"
            ],
            [
              "$\\cos(at)$",
              "$\\dfrac{s}{s^2 + a^2}$",
              "**Cos** puts **$s$** on top; **$+$** below"
            ],
            [
              "$\\sinh(at)$",
              "$\\dfrac{a}{s^2 - a^2}$",
              "Same as $\\sin$, but **$-$** sign in denominator"
            ],
            [
              "$\\cosh(at)$",
              "$\\dfrac{s}{s^2 - a^2}$",
              "Same as $\\cos$, but **$-$** sign in denominator"
            ],
            [
              "$e^{at}\\sin(bt)$",
              "$\\dfrac{b}{(s - a)^2 + b^2}$",
              "Damped sine wave (shift $s \\to s - a$)"
            ],
            [
              "$e^{at}\\cos(bt)$",
              "$\\dfrac{s - a}{(s - a)^2 + b^2}$",
              "Damped cosine wave (shift BOTH $s$'s!)"
            ],
            [
              "$\\delta(t)$ (Dirac impulse)",
              "$1$",
              "Infinitely brief spike $\\to$ flat `1` everywhere"
            ]
          ],
          "problem": "State $\\mathcal{L}\\{\\cos(5t)\\}$, $\\mathcal{L}\\{\\sinh(5t)\\}$, and $\\mathcal{L}\\{t^3\\}$ from memory without integrating.",
          "answer": "**$\\dfrac{s}{s^2 + 25}$**, **$\\dfrac{5}{s^2 - 25}$**, and **$\\dfrac{6}{s^4}$**.",
          "walkthrough": "Cos puts $s$ on top with $+$ below; hyperbolic $\\sinh$ puts constant $a$ on top with $-$ below; $t^n \\to n!/s^{n+1}$ gives $3!/s^4 = 6/s^4$."
        },
        {
          "type": "concept",
          "title": "Fourier Series, Square-Wave Harmonics & Fourier Transform",
          "body": "Any repeating waveform (like a square wave from a power inverter) is a recipe of pure sine and cosine harmonics (**Fourier Series**). For a one-time non-repeating pulse (like a lightning surge or laser flash), the spacing between harmonics shrinks to zero and the sum becomes the continuous **Fourier Transform**.",
          "formulas": [
            {
              "label": "Fourier Series & Square-Wave Fundamental (4V₀/π)",
              "eq": "\\begin{aligned} f(t) &= \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t) \\\\ v_{\\text{sq}}(t) &= \\frac{4V_0}{\\pi}\\left(\\sin\\omega_0 t + \\tfrac{1}{3}\\sin 3\\omega_0 t + \\cdots\\right) \\end{aligned}",
              "vars": [
                [
                  "$a_0 / 2$",
                  "DC average value of the periodic signal over one full period $T$"
                ],
                [
                  "$a_n, b_n$",
                  "cosine and sine harmonic amplitudes: $a_n = \\frac{2}{T}\\int_0^T f(t)\\cos(n\\omega_0 t)\\,dt$ and $b_n = \\frac{2}{T}\\int_0^T f(t)\\sin(n\\omega_0 t)\\,dt$"
                ],
                [
                  "$\\omega_0 = 2\\pi / T$",
                  "fundamental angular frequency (rad/s)"
                ],
                [
                  "$4V_0 / \\pi$",
                  "exact peak amplitude of the **fundamental** ($n=1$) sine wave inside a $\\pm V_0$ square wave ($\\approx 1.273 V_0$!)"
                ]
              ],
              "steps": [
                "Check symmetry FIRST to kill half the integrals: **Even** ($f(-t)=f(t)$) $\\to$ all $b_n = 0$; **Odd** ($f(-t)=-f(t)$) $\\to$ $a_0 = 0$ and all $a_n = 0$.",
                "Check **half-wave symmetry** ($f(t + T/2) = -f(t)$, like a square wave): ALL **even harmonics** ($n = 2, 4, 6, \\dots$) vanish automatically!",
                "Read or integrate the remaining harmonics ($a_0/2$ is simply the visual average area over one period)."
              ],
              "variations": [
                "**RMS value (Parseval's theorem):** $V_{\\text{rms}} = \\sqrt{V_{\\text{DC}}^2 + \\frac{1}{2}\\sum(a_n^2 + b_n^2)}$ (square-wave fundamental RMS $= \\frac{4V_0}{\\pi\\sqrt{2}} = \\frac{2\\sqrt{2}}{\\pi}V_0 \\approx 0.900 V_0$).",
                "**Gibbs phenomenon:** Near a sharp vertical jump in a square wave, partial Fourier sums ALWAYS overshoot by roughly `9%` no matter how many terms you add!",
                "**Dirichlet jump value:** At a jump discontinuity, the Fourier series converges to the exact **midpoint** $\\frac{1}{2}[f(t^-) + f(t^+)]$."
              ],
              "example": "A symmetric $\\pm 100\\text{ V}$ inverter square wave has fundamental peak $b_1 = 4(100)/\\pi \\approx 127.32\\text{ V}$, zero 2nd harmonic, and 3rd harmonic peak $b_3 = 4(100)/(3\\pi) \\approx 42.44\\text{ V}$.",
              "trap": "Do NOT miss the factor of **`4`** in $4V_0/\\pi$—the fundamental peak of a $\\pm V_0$ square wave is **LARGER** than $V_0$ ($1.273 V_0$) so it can build flat corners!",
              "problem": "For a symmetric $\\pm 100\\text{ V}$ inverter square wave, find the peak amplitude of its **fundamental** ($n=1$), **2nd**, and **3rd** harmonics.",
              "answer": "Fundamental **$127.32\\text{ V}$**, 2nd harmonic **$0\\text{ V}$**, 3rd harmonic **$42.44\\text{ V}$**.",
              "walkthrough": "Half-wave symmetry kills all even harmonics ($b_2 = 0$). Odd peaks follow $b_n = 4V_0/(n\\pi)$: $b_1 = 400/\\pi = 127.32\\text{ V}$ and $b_3 = 400/(3\\pi) = 42.44\\text{ V}$."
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
                  "angular frequency (rad/s)"
                ],
                [
                  "$e^{-at^2}$",
                  "bell-shaped **Gaussian pulse** ($a > 0$)—the unique pulse whose Fourier transform is ALSO a Gaussian!"
                ]
              ],
              "steps": [
                "Check whether the signal is non-periodic on $(-\\infty, \\infty)$ (Fourier Transform) or starts at $t = 0$ with initial values (Laplace Transform).",
                "For a Gaussian $e^{-at^2}$, read $a > 0$ and write $\\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$ immediately.",
                "Notice the inverse width scaling: larger $a$ makes the time pulse **narrower**, which makes $1/(4a)$ smaller and the frequency spectrum **wider**!"
              ],
              "variations": [
                "**Inverse Fourier Transform:** $f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(\\omega)\\,e^{+j\\omega t}\\,d\\omega$ (watch the $1/(2\\pi)$ and $+j$!).",
                "**Time-scaling duality:** Compressing time by $k$ ($f(kt)$) stretches frequency by $k$: $\\frac{1}{|k|}F(\\omega/k)$.",
                "**Discrete-time cousin (Z-Transform):** For sampled sequences $f[n]$, $F(z) = \\sum_{n=0}^{\\infty} f[n]z^{-n}$ replaces Laplace ($z = e^{sT}$, unit step $\\to z/(z-1)$)."
              ],
              "example": "For the Gaussian pulse $f(t) = e^{-2t^2}$ ($a = 2$), its Fourier transform is $F(\\omega) = \\sqrt{\\pi/2}\\,e^{-\\omega^2/8}$—another Gaussian! Peak height at $\\omega = 0$ is $\\sqrt{\\pi/2} \\approx 1.2533$; at $\\omega = 2\\sqrt{2}$ it drops to $\\sqrt{\\pi/2}\\,e^{-1} \\approx 0.4611$.",
              "trap": "Never claim a narrow Gaussian pulse stays narrow in frequency—by the time–bandwidth scaling $e^{-\\omega^2/(4a)}$, **narrower in time ALWAYS means wider in frequency**!",
              "problem": "Find the Fourier Transform of $f(t) = e^{-2t^2}$, and state what happens to its frequency bandwidth if the time pulse is narrowed.",
              "answer": "**$F(\\omega) = \\sqrt{\\pi/2}\\,e^{-\\omega^2/8}$**; narrowing the time pulse makes the frequency spectrum **wider**.",
              "walkthrough": "Plug $a = 2$ into $\\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$. Increasing $a$ narrows $e^{-at^2}$ in time while widening $e^{-\\omega^2/(4a)}$ in frequency."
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
              "Flat white spectrum across ALL frequencies"
            ],
            [
              "$1$ (pure DC)",
              "$2\\pi\\,\\delta(\\omega)$",
              "All energy packed strictly at $\\omega = 0$"
            ],
            [
              "$\\cos(\\omega_0 t)$",
              "$\\pi[\\delta(\\omega - \\omega_0) + \\delta(\\omega + \\omega_0)]$",
              "Two twin spikes at $\\pm\\omega_0$"
            ],
            [
              "$e^{-at}u(t)$ ($a > 0$)",
              "$\\dfrac{1}{a + j\\omega}$",
              "One-sided decay (Laplace evaluated at $s = j\\omega$)"
            ],
            [
              "$e^{-a|t|}$ ($a > 0$)",
              "$\\dfrac{2a}{a^2 + \\omega^2}$",
              "Two-sided exponential $\\to$ Lorentzian bell"
            ],
            [
              "$e^{-at^2}$ ($a > 0$)",
              "$\\sqrt{\\dfrac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$",
              "**Gaussian transforms into another Gaussian!**"
            ]
          ],
          "problem": "Compare the Fourier Transform of an impulse $\\delta(t)$ versus pure DC ($1$) and one-sided decay $e^{-at}u(t)$ ($a > 0$).",
          "answer": "$\\delta(t) \\to \\mathbf{1}$ (flat spectrum), $1 \\to \\mathbf{2\\pi\\,\\delta(\\omega)}$ (spike at DC), $e^{-at}u(t) \\to \\mathbf{1/(a + j\\omega)}$.",
          "walkthrough": "Time-frequency duality: a razor-thin spike in time spreads evenly across all frequencies, whereas a flat DC level in time concentrates into a single impulse at $\\omega = 0$."
        }
      ]
    },
    {
      "id": "adv-pdes-matrices",
      "heading": "5. PDEs, Special Functions & Matrices / Eigenvalues",
      "lead": "When a voltage, temperature, or wave varies across BOTH space and time, you get a Partial Differential Equation (PDE). Matrices and eigenvalues organize multi-variable linear systems cleanly.",
      "blocks": [
        {
          "type": "concept",
          "title": "Classic Engineering PDEs, Separation of Variables & Special Functions",
          "body": "Second-order linear PDEs $A u_{xx} + B u_{xy} + C u_{yy} + \\dots = 0$ split cleanly into three families using the discriminant $B^2 - 4AC$ (just like conic sections!): **Elliptic ($< 0$)** for steady equilibrium, **Parabolic ($= 0$)** for heat diffusion, and **Hyperbolic ($> 0$)** for traveling waves. Solving them by **Separation of Variables** ($u = X(x)T(t)$) turns one PDE into ordinary DEs—which in spherical or cylindrical coordinates give **Legendre** and **Bessel** equations!",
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
                  "coaxial cable inductance (H/m) and capacitance (F/m) per unit length; wave speed $v = 1/\\sqrt{LC}$"
                ],
                [
                  "$\\nabla^2 V = 0$",
                  "**3D Laplace Equation** (**Elliptic**, $B^2 - 4AC < 0$): steady-state voltage or temperature in charge-free space"
                ]
              ],
              "steps": [
                "Classify any 2nd-order PDE by reading $A, B, C$ on the 2nd-derivative terms and checking the sign of $B^2 - 4AC$.",
                "For **Separation of Variables** (e.g., 1D heat $u = X(x)T(t)$), divide by $\\alpha^2 X T$ so $T'/(\\alpha^2 T) = X''/X = -\\lambda$ (one constant!), splitting into two ODEs.",
                "For a lossless transmission line or coaxial cable, match $v_{xx} = LC\\,v_{tt}$ with $v_{tt} = c^2 v_{xx}$ to read wave speed $c = 1/\\sqrt{LC}$."
              ],
              "variations": [
                "**Poisson's equation (with charge $\\rho$):** $\\nabla^2 V = -\\rho/\\varepsilon$ (becomes Laplace $\\nabla^2 V = 0$ when $\\rho = 0$).",
                "**Characteristic (surge) impedance of lossless coax:** $Z_0 = \\sqrt{L/C}$ (in Ohms).",
                "**Product separation in 3D:** $V(x,y,z) = X(x)Y(y)Z(z)$ splits Laplace's equation into three 1D ODEs whose separation constants sum to `0`."
              ],
              "example": "A lossless coaxial cable has $L = 0.25\\,\\mu\\text{H/m}$ and $C = 100\\text{ pF/m}$: its wave speed is $v = 1/\\sqrt{(0.25\\times 10^{-6})(100\\times 10^{-12})} = 2.0\\times 10^8\\text{ m/s}$ ($2/3$ the speed of light!). Also $V = x^2 + y^2 - 2z^2$ solves 3D Laplace since $\\nabla^2 V = 2 + 2 - 4 = 0$.",
              "trap": "Do NOT swap Parabolic and Hyperbolic: **Heat** ($u_t = \\alpha^2 u_{xx}$, one time derivative) is **Parabolic**; **Wave / Coax** ($u_{tt} = c^2 u_{xx}$, two time derivatives) is **Hyperbolic**!",
              "problem": "Classify the Heat, Wave, and Laplace PDEs (Elliptic / Parabolic / Hyperbolic), and find wave speed $v$ on a lossless coax with $L = 0.25\\,\\mu\\text{H/m}$ and $C = 100\\text{ pF/m}$.",
              "answer": "Heat = **Parabolic**, Wave/Coax = **Hyperbolic**, Laplace = **Elliptic**; **$v = 2.0 \\times 10^8\\text{ m/s}$**.",
              "walkthrough": "Check $B^2 - 4AC$ ($<0$ Elliptic, $=0$ Parabolic, $>0$ Hyperbolic). Coax wave speed $v = 1/\\sqrt{LC} = 1/\\sqrt{2.5 \\times 10^{-17}} = 2.0 \\times 10^8\\text{ m/s}$."
            },
            {
              "label": "Legendre ODE (x=0 Ordinary) & Bessel ODE (Real Roots of J_n)",
              "eq": "\\begin{aligned} (1 - x^2)y'' - 2xy' + n(n+1)y &= 0 \\;\\;(\\text{Legendre}) \\\\ x^2 y'' + xy' + (x^2 - n^2)y &= 0 \\;\\;(\\text{Bessel}) \\end{aligned}",
              "vars": [
                [
                  "$(1 - x^2)$",
                  "leading coefficient of Legendre's ODE—nonzero at $x = 0$ (**ordinary point**!), zero at $x = \\pm 1$ (**regular singular points**!)"
                ],
                [
                  "$P_n(x)$",
                  "Legendre polynomials ($P_0=1, P_1=x, P_2=\\frac{1}{2}(3x^2-1)$) used in spherical fields/antennas"
                ],
                [
                  "$J_n(x)$",
                  "Bessel function of the first kind (order $n$)—behaves like a decaying cosine wave in cylindrical waveguides"
                ],
                [
                  "$x_{nm}$",
                  "$m$-th positive root of $J_n(x) = 0$ (**infinitely many strictly real roots!**)"
                ]
              ],
              "steps": [
                "Divide any 2nd-order ODE by the coefficient of $y''$: points where the remaining coefficients stay smooth are **ordinary points**; points where they blow up are **singular points**.",
                "For Legendre's ODE, rewrite as $y'' - \\frac{2x}{1-x^2}y' + \\frac{n(n+1)}{1-x^2}y = 0$: **$x = 0$ is ordinary**, while **$x = \\pm 1$ are regular singular points**.",
                "For Bessel's ODE in a circular waveguide of radius $a$, use the real zeros $x_{nm}$ of $J_n(x) = 0$ (starting with $x_{01} \\approx 2.4048$ for $J_0$) to get cutoff frequency $f_c = x_{nm} c / (2\\pi a)$."
              ],
              "variations": [
                "**Coordinate-to-function match:** Rectangular $\\to$ sines/cosines; **Cylindrical** $\\to$ **Bessel $J_n$**; **Spherical** $\\to$ **Legendre $P_n$**!",
                "**Bessel $x = 0$ point:** In Bessel's ODE, $x = 0$ is a **regular singular point** ($J_n(x)$ stays finite there, while $Y_n(x)$ blows up to $-\\infty$).",
                "**Orthogonality:** Legendre polynomials are orthogonal on $[-1, 1]$: $\\int_{-1}^{1} P_m(x)P_n(x)\\,dx = 0$ for $m \\ne n$."
              ],
              "example": "In an air-filled circular waveguide of radius $a = 5\\text{ cm}$ ($0.05\\text{ m}$), the first root of $J_0(x) = 0$ ($x_{01} \\approx 2.4048$) sets the $\\text{TM}_{01}$ cutoff frequency $f_c = (2.4048)(3\\times 10^8)/(2\\pi \\times 0.05) \\approx 2.296\\text{ GHz}$.",
              "trap": "Two giant board traps: (1) In Legendre's ODE, **$x = 0$ is an ORDINARY point** (NOT singular—only $x = \\pm 1$ are singular!); (2) $J_n(x) = 0$ has **INFINITELY MANY strictly real roots** (NOT just $n$ roots!).",
              "problem": "Classify $x = 0$ and $x = \\pm 1$ in Legendre's ODE, and compute the $\\text{TM}_{01}$ cutoff frequency of an air-filled circular waveguide of radius $a = 5\\text{ cm}$ ($x_{01} = 2.4048$).",
              "answer": "Legendre: **$x = 0$ is ordinary**, **$x = \\pm 1$ are regular singular**; **$f_c \\approx 2.296\\text{ GHz}$**.",
              "walkthrough": "Dividing by $(1 - x^2)$ stays smooth at $x = 0$ and blows up only at $x = \\pm 1$. Waveguide cutoff: $f_c = \\frac{2.4048(3\\times 10^8)}{2\\pi(0.05)} = 2.296\\text{ GHz}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Matrices, Determinants, Cramer's Rule & Eigenvalues",
          "body": "A matrix is a tidy grid of numbers representing a linear transformation or circuit system $Ax = b$. Its **determinant** tells you whether $A$ is invertible ($\\det A \\ne 0$); its **eigenvalues ($\\lambda$)** reveal the pure stretching factors (natural frequencies or stability modes) of the system!",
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
                  "matrix inverse satisfying $A A^{-1} = I$ (for $2\\times 2$: swap main diagonal, negate off-diagonal, divide by $\\det A$)"
                ],
                [
                  "$D_i$",
                  "determinant formed by replacing column $i$ of $A$ with the right-hand constant column $b$"
                ]
              ],
              "steps": [
                "Compute $D = \\det A$ first (for $3\\times 3$, expand along the row/column with the most zeros or use Sarrus's diagonal rule).",
                "Confirm $D \\ne 0$ (if $D = 0$, the system has either no solution or infinitely many solutions—Cramer's Rule cannot give a unique answer).",
                "Replace column $i$ with $b$ to compute $D_i$, then divide $x_i = D_i / D$."
              ],
              "variations": [
                "**Determinant rules:** $\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, $\\det(A^{-1}) = 1/\\det(A)$, and $\\det(kA) = k^n \\det(A)$ for an $n\\times n$ matrix!",
                "**Row-swap sign flip:** Swapping any two rows multiplies $\\det A$ by `−1`; two identical/proportional rows make $\\det A = 0$.",
                "**Symmetric vs. Skew-Symmetric:** Symmetric obeys $A^T = A$; Skew-Symmetric obeys $A^T = -A$ (which forces all main diagonal entries to be **`0`**!)."
              ],
              "example": "Solve $2x + y = 7$ and $x - 3y = -7$ by Cramer's Rule: $D = 2(-3) - 1(1) = -7$, $D_x = 7(-3) - 1(-7) = -14$, $D_y = 2(-7) - 7(1) = -21 \\implies x = (-14)/(-7) = 2$ and $y = (-21)/(-7) = 3$.",
              "trap": "NEVER assume $\\det(A + B) = \\det(A) + \\det(B)$—that is FALSE in general! And for scaling, remember $\\det(kA) = \\mathbf{k^n}\\det(A)$ (NOT $k\\det(A)$)!",
              "problem": "Solve $2x + y = 7$ and $x - 3y = -7$ using Cramer's Rule, and state when Cramer's Rule fails.",
              "answer": "**$x = 2,\\; y = 3$**; fails whenever **$\\det A = 0$** (singular matrix).",
              "walkthrough": "$D = 2(-3) - 1(1) = -7$, $D_x = 7(-3) - 1(-7) = -14$, $D_y = 2(-7) - 7(1) = -21 \\implies x = 2, y = 3$."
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
                  "identity matrix (`1`s on the main diagonal, `0`s everywhere else)"
                ],
                [
                  "$\\text{tr}(A)$",
                  "trace of $A$: simple sum of the main diagonal entries ($a_{11} + a_{22} + \\dots + a_{nn}$)"
                ]
              ],
              "steps": [
                "Subtract $\\lambda$ from every entry on the main diagonal of $A$ to form $(A - \\lambda I)$.",
                "Set $\\det(A - \\lambda I) = 0$ and solve the resulting polynomial for all eigenvalues $\\lambda_i$.",
                "Instant 2-second check: verify that your eigenvalues **add up to $\\text{tr}(A)$** and **multiply to $\\det(A)$**!"
              ],
              "variations": [
                "**2×2 instant characteristic equation:** Skip algebra and write $\\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A) = 0$ straight away!",
                "**Triangular / diagonal matrices:** The eigenvalues are literally just the numbers sitting on the **main diagonal**!",
                "**Given one eigenvalue of a 2×2 matrix:** Immediately grab the second eigenvalue via $\\lambda_2 = \\text{tr}(A) - \\lambda_1$!"
              ],
              "example": "For $A = \\begin{bmatrix}5 & 2 \\\\ 2 & 2\\end{bmatrix}$: $\\text{tr}(A) = 5 + 2 = 7$ and $\\det(A) = 10 - 4 = 6$, so $\\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0 \\implies \\lambda = 6, 1$.",
              "trap": "On a 2×2 characteristic equation $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$, watch the **MINUS** sign in front of the trace!",
              "problem": "Find both eigenvalues of $A = \\begin{bmatrix}5 & 2 \\\\ 2 & 2\\end{bmatrix}$ using the trace–determinant shortcut.",
              "answer": "**$\\lambda = 6$ and $\\lambda = 1$**",
              "walkthrough": "$\\text{tr}(A) = 7$ and $\\det(A) = 10 - 4 = 6$, giving $\\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0$."
            }
          ]
        }
      ]
    },
    {
      "id": "discrete-math",
      "heading": "6. Discrete Mathematics: Logic, Sets, Relations, Pigeonhole, Graphs & Recurrences",
      "lead": "Discrete Math studies distinct, countable objects—True/False logic statements, finite sets, network graphs, and step-by-step sequences—forming the exact backbone of digital relays and computer algorithms.",
      "blocks": [
        {
          "type": "concept",
          "title": "Propositional Logic, Implications & De Morgan's Laws",
          "body": "A **proposition** is a clear statement that is either **True (T)** or **False (F)** (never both). Compound statements combine propositions using NOT ($\\neg$), AND ($\\land$), OR ($\\lor$), XOR ($\\oplus$), Implication ($p \\to q$), and Biconditional ($p \\leftrightarrow q$). A **Tautology** is ALWAYS True in every truth-table row (like $p \\lor \\neg p$); a **Contradiction** is ALWAYS False (like $p \\land \\neg p$).",
          "formulas": [
            {
              "label": "Implication, Contrapositive & De Morgan's Laws",
              "eq": "\\begin{aligned} (p \\to q) &\\equiv (\\neg p \\lor q) \\equiv (\\neg q \\to \\neg p) \\\\ \\neg(p \\land q) &\\equiv \\neg p \\lor \\neg q \\\\ \\neg(p \\lor q) &\\equiv \\neg p \\land \\neg q \\end{aligned}",
              "vars": [
                [
                  "$p \\to q$",
                  "implication ('if $p$, then $q$')—False **ONLY** when $p$ is True and $q$ is False!"
                ],
                [
                  "$\\neg q \\to \\neg p$",
                  "**Contrapositive** (flip AND negate both)—ALWAYS 100% logically equivalent to $p \\to q$"
                ],
                [
                  "$q \\to p,\\; \\neg p \\to \\neg q$",
                  "**Converse** (flip only) and **Inverse** (negate only)—equivalent to each other, NOT to $p \\to q$!"
                ],
                [
                  "$\\neg, \\land, \\lor$",
                  "logical NOT, AND, and inclusive OR"
                ]
              ],
              "steps": [
                "To test an implication $p \\to q$, remember the 'broken promise' rule: it is **False ONLY when $p = T$ and $q = F$** (if $p = F$, it is automatically True!).",
                "To rewrite $p \\to q$ without arrows, use $\\neg p \\lor q$; to negate it, $\\neg(p \\to q) \\equiv p \\land \\neg q$.",
                "Apply De Morgan by pushing $\\neg$ inside parentheses and flipping $\\land \\leftrightarrow \\lor$."
              ],
              "variations": [
                "**Truth-table size:** $n$ distinct variables need exactly **$2^n$ rows**.",
                "**Biconditional ($p \\leftrightarrow q$):** True whenever $p$ and $q$ have the **same** truth value (both T or both F); **XOR ($p \\oplus q$)** is the exact opposite (True when they differ).",
                "**Negating quantifiers:** $\\neg(\\forall x\\, P(x)) \\equiv \\exists x\\, \\neg P(x)$ and $\\neg(\\exists x\\, P(x)) \\equiv \\forall x\\, \\neg P(x)$."
              ],
              "example": "Statement ($p \\to q$): 'If the breaker trips ($p$), power shuts off ($q$).' Its logically identical **contrapositive** ($\\neg q \\to \\neg p$) is: 'If power did NOT shut off, the breaker did NOT trip.' By De Morgan, $\\neg(p \\land q)$ ('not both fault AND overheat') equals $\\neg p \\lor \\neg q$ ('no fault OR no overheat').",
              "trap": "Never confuse the **Converse** ($q \\to p$) or **Inverse** ($\\neg p \\to \\neg q$) with the **Contrapositive** ($\\neg q \\to \\neg p$)—ONLY the contrapositive keeps the same truth table as $p \\to q$!",
              "problem": "Write the logically equivalent **contrapositive** and exact **negation** of 'If the breaker trips ($p$), power shuts off ($q$).'",
              "answer": "Contrapositive: **$\\neg q \\to \\neg p$** ('If power did not shut off, the breaker did not trip'); Negation: **$p \\land \\neg q$** ('The breaker tripped AND power stayed on').",
              "walkthrough": "Only the contrapositive shares the truth table of $p \\to q$ (converse and inverse do not). An implication is false solely when $p$ is true and $q$ is false."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Set Theory, Power Sets & Pigeonhole Principle",
          "body": "A **set** is an unordered collection of distinct elements (order and duplicates don't matter: $\\{1, 2, 2\\} = \\{2, 1\\}$). The **Power Set $\\mathcal{P}(A)$** collects every possible subset of $A$, while **Inclusion–Exclusion** avoids double-counting overlapping groups.",
          "formulas": [
            {
              "label": "Power Set Size (2ⁿ) & Inclusion–Exclusion Principle",
              "eq": "\\begin{aligned} |\\mathcal{P}(A)| &= 2^{|A|},\\quad \\text{proper subsets} = 2^{|A|} - 1 \\\\ |A \\cup B| &= |A| + |B| - |A \\cap B| \\end{aligned}",
              "vars": [
                [
                  "$|A|$",
                  "cardinality (count of distinct elements inside set $A$)"
                ],
                [
                  "$|\\mathcal{P}(A)|$",
                  "total number of subsets of $A$ (including the empty set $\\emptyset$ and $A$ itself)"
                ],
                [
                  "$|A \\cup B|, |A \\cap B|$",
                  "count in $A$ OR $B$ (union) and count in BOTH $A$ AND $B$ (intersection)"
                ]
              ],
              "steps": [
                "Count distinct elements $n = |A|$ (ignore duplicates!): every element has 2 choices (in or out), giving $2^n$ subsets.",
                "Subtract `1` (excluding $A$ itself) if asked for **proper subsets** ($A \\subset B$); subtract `2` for **non-empty proper subsets**.",
                "For overlapping groups, add individual group sizes, subtract pairwise overlaps, and (for 3 sets) add back the triple overlap $|A \\cap B \\cap C|$."
              ],
              "variations": [
                "**Three-set Inclusion–Exclusion:** $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$.",
                "**Cartesian product:** $|A \\times B| = |A| \\cdot |B|$ (count of all ordered pairs $(a, b)$).",
                "**Empty set quirk:** $\\emptyset$ is a subset of EVERY set (including itself), and $|\\mathcal{P}(\\emptyset)| = 2^0 = 1$ (since $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$)."
              ],
              "example": "A 4-element set $A = \\{a,b,c,d\\}$ has $2^4 = 16$ total subsets and $2^4 - 1 = 15$ proper subsets. In a class of $50$ reviewees, if $30$ study DE, $25$ study Discrete Math, and $10$ study both, then $|D \\cup M| = 30 + 25 - 10 = 45$ (leaving $50 - 45 = 5$ studying neither).",
              "trap": "Read carefully whether a problem asks for **subsets** ($2^n$) or **proper subsets** ($2^n - 1$)—forgetting the `− 1` costs an easy point!",
              "problem": "How many **proper subsets** does a 4-element set have? Also, in a group of $50$ students where $30$ study DE, $25$ study Discrete Math, and $10$ study both, how many study neither?",
              "answer": "**$15$ proper subsets** ($2^4 - 1$); **$5$ study neither**.",
              "walkthrough": "Total subsets $= 2^4 = 16$; exclude the set itself for $15$ proper subsets. $|D \\cup M| = 30 + 25 - 10 = 45$, leaving $50 - 45 = 5$."
            },
            {
              "label": "Generalized Pigeonhole Principle",
              "eq": "\\begin{aligned} \\text{Max box} &\\ge \\left\\lceil \\frac{N}{k} \\right\\rceil \\\\ N_{\\min} &= k(m - 1) + 1 \\end{aligned}",
              "vars": [
                [
                  "$N$",
                  "number of items ('pigeons') being placed or drawn"
                ],
                [
                  "$k$",
                  "number of categories/containers ('pigeonholes')"
                ],
                [
                  "$m$",
                  "guaranteed minimum items landing in at least one shared category"
                ],
                [
                  "$\\lceil \\cdot \\rceil$",
                  "ceiling function: ALWAYS round any fraction **up** to the next integer"
                ]
              ],
              "steps": [
                "Identify what are the **categories ($k$)** (e.g., months = `12`, colors = `4`) and what are the **items ($N$)**.",
                "If given $N$ and $k$, divide $N/k$ and round **up** ($\\lceil N/k \\rceil$) to find the guaranteed minimum count in at least one box.",
                "If asked for the **minimum draws $N_{\\min}$** to guarantee $m$ items of the same type, imagine the worst-case tie of $(m - 1)$ in every single category, then add `+ 1`: $N_{\\min} = k(m - 1) + 1$."
              ],
              "variations": [
                "**Simple Pigeonhole ($m = 2$):** With $k$ categories, $k + 1$ items guarantee at least one duplicate (e.g., `13` people guarantee `2` born in the same month!).",
                "**Worst-case blind drawer with fixed stock:** If some colors have fewer than $(m-1)$ items available, exhaust those short bins completely before adding `+ 1`.",
                "**Modular remainders:** Among any $n + 1$ integers, at least two have the same remainder when divided by $n$ (so their difference is divisible by $n$!)."
              ],
              "example": "A parts bin mixes resistors of $k = 4$ values. To guarantee at least $m = 3$ identical resistors blindly, you must draw $N_{\\min} = 4(3 - 1) + 1 = 9$ resistors. Assigning $N = 25$ jobs across $k = 4$ servers forces at least one server to handle $\\lceil 25/4 \\rceil = 7$ jobs.",
              "trap": "Never use floor or regular rounding for $\\lceil N/k \\rceil$—even `6.01` MUST round **UP** to `7`!",
              "problem": "A parts bin holds resistors of $4$ different values. What is the minimum blind draw to guarantee **$3$ identical resistors**? And assigning $25$ jobs to $4$ servers guarantees at least one gets how many?",
              "answer": "**$9$ resistors** ($4(3 - 1) + 1$); at least **$7$ jobs** ($\\lceil 25/4 \\rceil$).",
              "walkthrough": "Worst case before guaranteeing 3 of one type is 2 of each of the 4 values ($8$ draws); the 9th forces a 3rd match. For jobs, $\\lceil 25/4 \\rceil = \\lceil 6.25 \\rceil = 7$."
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
              "$(a,a) \\in R$ for every $a \\in A$",
              "Every element points to **itself** (all self-loops present)."
            ],
            [
              "**Symmetric**",
              "$(a,b) \\in R \\implies (b,a) \\in R$",
              "Every one-way arrow has a matching **return arrow**."
            ],
            [
              "**Antisymmetric**",
              "$(a,b) \\in R \\text{ and } (b,a) \\in R \\implies a = b$",
              "NO two **distinct** elements have two-way arrows (note: NOT the same as 'not symmetric'!)."
            ],
            [
              "**Transitive**",
              "$(a,b) \\in R \\text{ and } (b,c) \\in R \\implies (a,c) \\in R$",
              "Every 2-step chain $a \\to b \\to c$ has a direct shortcut $a \\to c$."
            ],
            [
              "**Equivalence Relation**",
              "Reflexive + **Symmetric** + Transitive",
              "Splits set $A$ cleanly into non-overlapping **equivalence classes** (like `=`, or `mod n`)."
            ],
            [
              "**Partial Order**",
              "Reflexive + **Antisymmetric** + Transitive",
              "Ranks items with hierarchy/order (like $\\le$ or subset $\\subseteq$)."
            ],
            [
              "**Injective (1-to-1)**",
              "$f(a) = f(b) \\implies a = b$",
              "No two inputs share the same output (passes horizontal line test; $|A| \\le |B|$)."
            ],
            [
              "**Surjective (Onto)**",
              "$\\text{Range}(f) = B$ (codomain)",
              "Every target in codomain $B$ gets hit at least once ($|A| \\ge |B|$)."
            ],
            [
              "**Bijective**",
              "BOTH Injective AND Surjective",
              "Exact 1-to-1 pairing ($|A| = |B|$)—ONLY bijections have an **inverse $f^{-1}$**!"
            ]
          ],
          "problem": "What single property separates an **Equivalence Relation** from a **Partial Order**, and which function property is required for an inverse $f^{-1}$ to exist?",
          "answer": "Equivalence requires **Symmetric**, while Partial Order requires **Antisymmetric** (both need Reflexive + Transitive); only a **Bijection** (both 1-to-1 and onto) has an inverse $f^{-1}$.",
          "walkthrough": "Equivalence groups equal items cleanly (e.g., `mod n`), while partial order ranks hierarchy without two-way arrows between distinct items (e.g., $\\le$ or $\\subseteq$)."
        },
        {
          "type": "concept",
          "title": "Graph Theory & Linear Recurrence Relations",
          "body": "A **graph** $G = (V, E)$ models networks like power buses ($V$ = vertices/nodes) linked by transmission lines ($E$ = edges). A **recurrence relation** defines each term $a_n$ of a sequence from earlier terms—just like discrete-time differential equations!",
          "formulas": [
            {
              "label": "Graph Theory: Handshaking Lemma, Euler Planar Formula & Trees",
              "eq": "\\begin{aligned} \\sum_{v} \\deg(v) &= 2E,\\quad E_{\\text{tree}} = V - 1 \\\\ V - E + F &= 2 \\quad (\\text{connected planar graph}) \\end{aligned}",
              "vars": [
                [
                  "$V, E, F$",
                  "number of vertices (nodes), edges (links), and faces (regions, **including the infinite outer face!**)"
                ],
                [
                  "$\\deg(v)$",
                  "degree of vertex $v$ (count of edge ends touching $v$; a self-loop counts `2`)"
                ],
                [
                  "$E_{\\text{tree}}$",
                  "exact number of edges in any **tree** (connected graph with zero cycles)"
                ]
              ],
              "steps": [
                "For degree/edge problems, sum all vertex degrees and divide by `2` to get $E$ (and confirm the sum is even!).",
                "For a connected **planar** graph (drawn flat with zero crossing edges), plug any two of $V, E, F$ into $V - E + F = 2$.",
                "For a **tree** on $V$ nodes (like a radial distribution feeder with no loops), immediately use $E = V - 1$."
              ],
              "variations": [
                "**Complete graph $K_n$:** Every node connects to all others, so $\\deg(v) = n - 1$ and $E = n(n - 1)/2$.",
                "**Planar edge limit (simple graph, $V \\ge 3$):** $E \\le 3V - 6$ (proves $K_5$ with $V=5, E=10 > 9$ is **non-planar**!).",
                "**Euler Circuit vs. Hamiltonian Cycle:** **Euler** walks every **EDGE** once (Circuit iff **all degrees even**; Path iff **0 or 2 odd vertices**); **Hamiltonian** visits every **VERTEX** once!"
              ],
              "example": "A graph has $V = 6$ nodes each of degree $3$: by Handshaking, $2E = 6(3) = 18 \\implies E = 9$ edges. Drawn planar without crossings, Euler's formula gives $F = 2 - 6 + 9 = 5$ faces (4 inside + 1 outer). A radial tree linking $12$ substations has exactly $E = 12 - 1 = 11$ feeders.",
              "trap": "In Euler's planar formula $V - E + F = 2$, **$F$ ALWAYS counts the unbounded outside region** as 1 face! And NEVER confuse Euler (every **edge**) with Hamilton (every **vertex**)!",
              "problem": "A connected planar graph has $6$ vertices each of degree $3$. Find its edge count $E$ and face count $F$, plus the edge count of a $12$-substation radial tree.",
              "answer": "**$E = 9$ edges**, **$F = 5$ faces** (including outer face); radial tree has **$11$ feeders** ($V - 1$).",
              "walkthrough": "Handshaking: $2E = 6(3) = 18 \\implies E = 9$. Euler planar: $F = 2 - V + E = 2 - 6 + 9 = 5$. Any tree has $E = V - 1 = 11$."
            },
            {
              "label": "Linear Homogeneous Recurrence Relations",
              "eq": "\\begin{aligned} r^2 - c_1 r - c_2 &= 0 \\\\ a_n &= A r_1^n + B r_2^n \\;\\; (r_1 \\ne r_2) \\end{aligned}",
              "vars": [
                [
                  "$a_n$",
                  "$n$-th term of a sequence obeying $a_n = c_1 a_{n-1} + c_2 a_{n-2}$"
                ],
                [
                  "$r_1, r_2$",
                  "roots of the characteristic polynomial $r^2 - c_1 r - c_2 = 0$"
                ],
                [
                  "$A, B$",
                  "constants found from the two starting terms $a_0$ and $a_1$"
                ]
              ],
              "steps": [
                "Move all terms of $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ to one side and swap $a_n \\to r^2$, $a_{n-1} \\to r$, $a_{n-2} \\to 1$.",
                "Solve $r^2 - c_1 r - c_2 = 0$: distinct roots give $a_n = A r_1^n + B r_2^n$; a repeated root $r$ gives $a_n = (A + Bn)r^n$.",
                "Plug in $n = 0$ ($a_0$) and $n = 1$ ($a_1$) to solve the 2×2 system for $A$ and $B$, then verify $a_2$ directly!"
              ],
              "variations": [
                "**Repeated root ($r_1 = r_2 = r$):** Just like ODEs, multiply the second term by $n$: $a_n = (A + Bn)r^n$!",
                "**First-order nonhomogeneous ($a_n = c a_{n-1} + d$):** Unroll or solve $a_n = a_n^{(h)} + a_n^{(p)}$ (Tower of Hanoi $a_n = 2a_{n-1} + 1, a_1=1 \\implies a_n = 2^n - 1$).",
                "**Direct ODE parallel:** Characteristic roots of recurrences work identically to higher-order constant-coefficient ODEs, swapping $e^{rx} \\leftrightarrow r^n$ and $x \\leftrightarrow n$!"
              ],
              "example": "Solve $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 2, a_1 = 5$: $r^2 - 5r + 6 = (r-2)(r-3) = 0 \\implies a_n = A(2^n) + B(3^n)$. From $A+B=2$ and $2A+3B=5$, $A = 1, B = 1 \\implies a_n = 2^n + 3^n$ (check: $a_2 = 13$, $a_3 = 35$).",
              "trap": "Always move $c_1 a_{n-1} + c_2 a_{n-2}$ to the **left** before forming $r^2 - c_1 r - c_2 = 0$—forgetting to flip their signs reverses the signs of the roots!",
              "problem": "Solve the recurrence $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 2, a_1 = 5$, and verify $a_2$.",
              "answer": "**$a_n = 2^n + 3^n$** ($a_2 = 13$)",
              "walkthrough": "Characteristic $r^2 - 5r + 6 = (r - 2)(r - 3) = 0 \\implies a_n = A(2^n) + B(3^n)$. Matching $A + B = 2$ and $2A + 3B = 5$ gives $A = B = 1$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "PRC board exams love testing hidden mathematical properties, special-function traps, and conceptual contrasts across DE, Advanced Engineering Math, and Discrete Math. Master all 14 deep cuts below.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 High-Yield DE, Advanced Math & Discrete Math Deep Cuts",
          "items": [
            {
              "term": "Cauchy–Riemann Equations & Harmonic Conjugates",
              "tag": "Complex Analysis",
              "meaning": "A complex function $f(z) = u(x,y) + jv(x,y)$ is **analytic** (differentiable everywhere in a neighborhood) only when its partials obey **$u_x = v_y$** and **$u_y = -v_x$**. Taking one more derivative proves automatically that BOTH $u$ and $v$ obey Laplace's equation ($\\nabla^2 u = 0$, $\\nabla^2 v = 0$)—making them **harmonic conjugates**.",
              "application": "In 2D high-voltage insulator and cable-sheath design, engineers use analytic functions (**conformal mapping**) because lines of constant $u$ (equipotential voltage contours) automatically cross lines of constant $v$ (electric flux lines) at exact $90^\\circ$ angles!",
              "twist": "Watch two classic exam traps: (1) the minus sign in **$u_y = -v_x$**; (2) simple real-smooth functions like $f(z) = \\bar{z} = x - jy$ or $|z|^2 = x^2 + y^2$ are **NOT analytic** anywhere because they fail Cauchy–Riemann!",
              "problem": "Why is $f(z) = \\bar{z} = x - jy$ **not analytic** anywhere, even though $u = x$ and $v = -y$ are smooth everywhere?",
              "answer": "Because $u_x = 1$ while $v_y = -1$ ($u_x \\ne v_y$), violating the first **Cauchy–Riemann equation**."
            },
            {
              "term": "Fourier Transform of a Gaussian Pulse Is Another Gaussian!",
              "tag": "Fourier Deep Cut",
              "meaning": "The bell-shaped **Gaussian pulse** $f(t) = e^{-at^2}$ ($a > 0$) is famous in signal theory because its Fourier Transform is **another Gaussian bell curve**: $\\mathcal{F}\\{e^{-at^2}\\} = \\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$. No ringing ripples, no sharp frequency cutoffs—just a clean Gaussian in both domains!",
              "application": "Fiber-optic telecom lasers, radar pulses, and MRI radio-frequency excitations use Gaussian-shaped pulses because they achieve the absolute minimum **time–bandwidth product** (Heisenberg uncertainty limit), packing maximum speed into minimum channel bandwidth.",
              "twist": "Remember the inverse-width tradeoff inside $e^{-\\omega^2/(4a)}$: squeezing a Gaussian pulse **narrower in time** (larger $a$) stretches its Fourier Gaussian **wider in frequency**—you can NEVER make a signal infinitely narrow in both time and frequency at once!",
              "problem": "What makes the Gaussian pulse $e^{-at^2}$ unique under the Fourier Transform, and how does shrinking its time width affect its frequency width?",
              "answer": "Its Fourier Transform is **another Gaussian** $\\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$; shrinking time width (larger $a$) makes its frequency spectrum **wider**."
            },
            {
              "term": "Square-Wave Fundamental Amplitude ($4V_0/\\pi$) & Odd Harmonics Only",
              "tag": "Fourier Series",
              "meaning": "Breaking a symmetric $\\pm V_0$ square wave into pure sine waves yields $v(t) = \\frac{4V_0}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\cdots\\right)$. Its fundamental sine wave has peak amplitude **$4V_0/\\pi \\approx 1.273 V_0$**—over `27%` taller than the square wave itself—and **every even harmonic ($2, 4, 6, \\dots$) is strictly zero**!",
              "application": "In single-phase H-bridge power inverters and VFD motor drives, switching $\\pm V_{\\text{dc}}$ produces a square wave whose fundamental RMS is $\\frac{2\\sqrt{2}}{\\pi}V_{\\text{dc}} \\approx 0.900 V_{\\text{dc}}$; filters focus on removing the 3rd, 5th, and 7th harmonics because half-wave symmetry already kills all even harmonics.",
              "twist": "Board-exam favorite: if a periodic signal has **half-wave symmetry** ($f(t + T/2) = -f(t)$), ALL even harmonics vanish automatically! And at any vertical jump, the Fourier series converges to the **midpoint** (with ~`9%` **Gibbs overshoot** near the corner).",
              "problem": "Why does a symmetric $\\pm V_0$ square wave contain **zero even harmonics**, and why is its fundamental peak ($1.273 V_0$) taller than $V_0$?",
              "answer": "**Half-wave symmetry** ($f(t + T/2) = -f(t)$) cancels every even harmonic; the fundamental overshoots to $4V_0/\\pi \\approx 1.273 V_0$ so subtracting the 3rd, 5th, ... harmonics flattens the top."
            },
            {
              "term": "Legendre's ODE: x = 0 Is an Ordinary Point, x = ±1 Are Regular Singular",
              "tag": "Special Functions",
              "meaning": "Divide Legendre's equation $(1 - x^2)y'' - 2xy' + n(n+1)y = 0$ by $(1 - x^2)$: the coefficient denominators vanish ONLY at **$x = +1$ and $x = -1$** (**regular singular points**). Right at **$x = 0$**, $1 - 0^2 = 1 \\ne 0$, so **$x = 0$ is a completely smooth ORDINARY point** where ordinary power series converge on $|x| < 1$!",
              "application": "When solving Laplace's equation $\\nabla^2 V = 0$ in **spherical coordinates** (like electric fields around a charged metal sphere or radiation patterns of dipole antennas), $x = \\cos\\theta$, so $x = \\pm 1$ are the north and south poles ($\\theta = 0, \\pi$)—forcing the physical solution to collapse to finite **Legendre polynomials $P_n(\\cos\\theta)$**.",
              "twist": "High-yield DE/Adv Math trap: students blur Legendre with Bessel (where $x = 0$ IS singular!) and wrongly call $x = 0$ singular for Legendre. Lock it in: **Legendre $\\to x = 0$ is ORDINARY**, $x = \\pm 1$ are regular singular!",
              "problem": "Compare the nature of the point $x = 0$ in **Legendre's ODE** versus **Bessel's ODE**.",
              "answer": "In **Legendre's ODE**, $x = 0$ is an **ordinary point** (only $x = \\pm 1$ are regular singular); in **Bessel's ODE**, $x = 0$ is a **regular singular point**."
            },
            {
              "term": "Bessel Function $J_n(x) = 0$: Infinitely Many Strictly Real Roots",
              "tag": "Waveguides & EM",
              "meaning": "Solving Bessel's ODE $x^2 y'' + xy' + (x^2 - n^2)y = 0$ gives the Bessel function of the first kind, $J_n(x)$—picture it as a gently fading cosine wave spreading outward like circular ripples on a drumhead. Because it oscillates across zero forever, **$J_n(x) = 0$ has infinitely many strictly real roots** for every integer order $n \\ge 0$ (and zero complex roots)!",
              "application": "Inside circular **cylindrical waveguides** and coaxial resonators, the zero-field boundary at wall radius $r = a$ requires $J_n(k_c a) = 0$. Every positive real root $x_{nm}$ (starting with $x_{01} \\approx 2.4048$ for $J_0$) defines a discrete $\\text{TM}_{nm}$ cutoff frequency $f_{c,nm} = \\frac{x_{nm}}{2\\pi a\\sqrt{\\mu\\varepsilon}}$.",
              "twist": "Never treat $J_n(x)$ like a degree-$n$ polynomial that has only $n$ roots! $J_n(x)$ is an infinite-series transcendental function with **infinitely many positive real roots**, creating an infinite ladder of cylindrical waveguide modes.",
              "problem": "How many roots does $J_n(x) = 0$ have, and are they real or complex?",
              "answer": "**Infinitely many strictly real roots** (never just $n$ roots—$J_n$ is an oscillating transcendental function!)."
            },
            {
              "term": "Lossless Coaxial Cable & PDE Classification (Elliptic / Parabolic / Hyperbolic)",
              "tag": "PDEs & Lines",
              "meaning": "Applying KVL and KCL to a lossless transmission line or coaxial cable (inductance $L$ and capacitance $C$ per meter, $R = G = 0$) yields the **1D Wave (Telegrapher's) PDE**: **$\\frac{\\partial^2 v}{\\partial x^2} = LC\\frac{\\partial^2 v}{\\partial t^2}$**, a **Hyperbolic** PDE ($B^2 - 4AC > 0$) whose voltage surges travel at speed $v = 1/\\sqrt{LC}$.",
              "application": "Power-system surge analysis (lightning traveling waves on HV lines) and RF coaxial cables use this exact PDE: wave speed $v = 1/\\sqrt{LC}$ predicts reflection arrival times, while surge impedance $Z_0 = \\sqrt{L/C}$ dictates how to terminate a line with zero reflections.",
              "twist": "Memorize the big-three PDE classification lock: **Laplace ($\\nabla^2 V = 0$) = Elliptic** ($<0$, steady fields); **1D Heat ($u_t = \\alpha^2 u_{xx}$) = Parabolic** ($=0$, diffusion); **1D Wave / Coax ($u_{tt} = c^2 u_{xx}$) = Hyperbolic** ($>0$, traveling waves).",
              "problem": "Write the PDE for voltage on a lossless coax cable ($L, C$ per meter), state its PDE class, and give its wave speed.",
              "answer": "**$v_{xx} = LC\\,v_{tt}$**, **Hyperbolic** ($B^2 - 4AC > 0$), wave speed **$v = 1/\\sqrt{LC}$**."
            },
            {
              "term": "Initial Value Problem (IVP) vs. Boundary Value Problem (BVP)",
              "tag": "DE Theory",
              "meaning": "An **Initial Value Problem (IVP)** specifies $y$ and its derivatives ($y(0), y'(0)$) all at **one single starting point** $x_0$—like launching a rocket from a known position and velocity. A **Boundary Value Problem (BVP)** pins values at **two or more separate locations** (like $y(0) = 0$ and $y(L) = 0$ at the two ends of a bridge beam or guitar string).",
              "application": "Switching transients in RLC circuits are **IVPs** (fixed $i(0), v_C(0)$ at switch closure $\\implies$ one unique trajectory), whereas standing-wave cavity resonators and structural column buckling are **BVPs** (only discrete resonant eigenvalues survive!).",
              "twist": "Standard linear IVPs with smooth coefficients ALWAYS have **exactly one unique solution**, whereas a linear BVP can have **no solution, one unique solution, or infinitely many solutions** (eigenfunctions)!",
              "problem": "How do an **IVP** and a **BVP** differ in where conditions are specified and in whether a unique solution is guaranteed?",
              "answer": "An **IVP** specifies all conditions at **one starting point** (guaranteed unique solution for smooth linear ODEs); a **BVP** specifies conditions at **two or more locations** and can have zero, one, or infinitely many solutions."
            },
            {
              "term": "Bernoulli Special Cases (n = 0, n = 1) & Euler's Multiplier",
              "tag": "1st-Order ODEs",
              "meaning": "In Bernoulli's equation $y' + P(x)y = Q(x)y^n$, the substitution $v = y^{1-n}$ is needed ONLY when $n \\ne 0, 1$. Why? When **$n = 0$**, $y^0 = 1$ makes it already **1st-order linear**; when **$n = 1$**, $y' + [P(x) - Q(x)]y = 0$ makes it immediately **variable separable** (and linear homogeneous)! Meanwhile, the linear integrating factor $\\mu(x) = e^{\\int P\\,dx}$ is formally called **Euler's multiplier**.",
              "application": "Population saturation (**Logistic Equation** $dP/dt = kP - mP^2$) is literally a Bernoulli equation with $n = 2$! Substituting $v = P^{-1}$ linearizes it in two lines to produce the classic S-shaped epidemic/population curve.",
              "twist": "Directly asked in Excel DE 1 handouts: 'In $y' + P(x)y = R(x)y^\\alpha$, if $\\alpha = 1$, the equation is **separable** (and linear)!'—don't try dividing by $y^1$ with $v = y^{1-1} = y^0 = 1$!",
              "problem": "In Bernoulli's ODE $y' + P(x)y = Q(x)y^n$, what happens when $n = 0$ versus $n = 1$—and what is Euler's multiplier?",
              "answer": "$n = 0$ is already **1st-order linear**; $n = 1$ is immediately **variable separable**; **Euler's multiplier** is the linear integrating factor $\\mu(x) = e^{\\int P\\,dx}$."
            },
            {
              "term": "Complex Trig Unboundedness ($\\cos z = 2 \\implies \\cos 2z = 7$) & $|e^{jz}|$",
              "tag": "Apr 2025 Board",
              "meaning": "On the real number line, $-1 \\le \\cos x \\le 1$ forever. Once $z = x + jy$ enters the complex plane, $\\cos(jy) = \\cosh y = (e^y + e^{-y})/2$ shoots smoothly to $+\\infty$, so **$\\cos z$ and $\\sin z$ are unbounded**—yet every real trig identity ($\\cos^2 z + \\sin^2 z = 1$, $\\cos 2z = 2\\cos^2 z - 1$) STILL holds identically!",
              "application": "In lossy transmission lines and evanescent waveguide cutoff modes, complex propagation angles $\\gamma = \\alpha + j\\beta$ turn trig functions into real hyperbolic attenuations ($\\cosh\\alpha x, \\sinh\\alpha x$).",
              "twist": "Both tested on the **April 2025 REE Math Board Exam**: (1) If $\\cos z = 2$, plug straight into $\\cos 2z = 2(2)^2 - 1 = \\mathbf{7}$; (2) For $|e^{jz}|$, plug $z = x + jy \\implies jz = -y + jx$, so $|e^{jz}| = \\mathbf{e^{-y}}$ (the real part $x$ has modulus $|e^{jx}| = 1$!).",
              "problem": "For complex $z = x + jy$, what is $|e^{jz}|$—and why does the real part $x$ disappear from the magnitude?",
              "answer": "**$|e^{jz}| = e^{-y}$** because $e^{jz} = e^{-y}e^{jx}$ and $|e^{jx}| = 1$ for every real $x$."
            },
            {
              "term": "Determinant Additivity Trap ($\\det(A+B) \\ne \\det A + \\det B$) & $\\det(kA) = k^n\\det A$",
              "tag": "Matrices",
              "meaning": "Determinants behave nicely under **multiplication** ($\\det(AB) = \\det A \\cdot \\det B$), **transposition** ($\\det(A^T) = \\det A$), and **inversion** ($\\det(A^{-1}) = 1/\\det A$)—but they are **NOT additive**: in general, **$\\det(A + B) \\ne \\det A + \\det B$**! Also, multiplying every entry of an $n \\times n$ matrix by $k$ multiplies its determinant by **$k^n$** (once per row!).",
              "application": "In 3-phase power-system impedance matrices ($3\\times 3$), scaling all impedances by a transformer turns-ratio factor $k$ scales the network determinant by $k^3$, not $k$.",
              "twist": "Direct Excel Advanced Math 1 question: given $[C] = [A] + [B]$, the ONLY always-valid general statement is **$\\det[C] \\ne \\det[A] + \\det[B]$**! Test with $A = I_2, B = I_2$: $\\det(2I_2) = 4 \\ne 1 + 1 = 2$.",
              "problem": "For $3 \\times 3$ matrices $A$ and $B$, is $\\det(A + B) = \\det A + \\det B$ generally true—and what is $\\det(2A)$?",
              "answer": "**False** in general ($\\det$ is NOT additive); **$\\det(2A) = 2^3 \\det A = 8\\det A$** (scales by $k^n$, once per row)."
            },
            {
              "term": "Laplace Convolution Theorem & Final Value Theorem Stability Guard",
              "tag": "Laplace & Control",
              "meaning": "Multiplying two Laplace transforms $F(s)G(s)$ does **NOT** transform back to $f(t)g(t)$—it transforms back to the **convolution integral** $(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$! Meanwhile, the **Final Value Theorem** says $f(\\infty) = \\lim_{s\\to 0} sF(s)$—letting you read steady-state voltage/current without inverting $F(s)$.",
              "application": "Control engineers compute any linear system's output by multiplying transfer function times input: $Y(s) = H(s)X(s)$ (turning messy time-domain convolution into one multiplication) and check steady-state tracking error instantly via $\\lim_{s\\to 0} s E(s)$.",
              "twist": "Trap on the Final Value Theorem: it is VALID **ONLY** if all poles of $sF(s)$ lie strictly in the **left half-plane** ($\\text{Re}(s) < 0$)! Applying it to $\\sin t$ ($F(s) = 1/(s^2+1)$, poles at $\\pm j$) gives a fake answer `0` even though $\\sin t$ oscillates forever and has no limit!",
              "problem": "Why does applying the Final Value Theorem ($\\lim_{s\\to 0} sF(s) = 0$) to $F(s) = \\frac{1}{s^2 + 1}$ ($\\sin t$) give a bogus answer?",
              "answer": "Because $sF(s)$ has poles on the imaginary axis ($s = \\pm j$), violating the FVT requirement that **all poles lie strictly in the left half-plane** ($\\text{Re}(s) < 0$)."
            },
            {
              "term": "Contrapositive vs. Converse vs. Inverse (and Vacuous Truth)",
              "tag": "Discrete Logic",
              "meaning": "Given an implication $p \\to q$ ('if $p$, then $q$'): its **Contrapositive** ($\\neg q \\to \\neg p$) is ALWAYS logically identical to $p \\to q$; its **Converse** ($q \\to p$) and **Inverse** ($\\neg p \\to \\neg q$) are equivalent to **each other**, NOT to $p \\to q$! Also, whenever the hypothesis $p$ is False, $p \\to q$ is **vacuously True** regardless of $q$.",
              "application": "In PLC relay-interlock verification and formal software proofs, proving 'if the breaker stayed closed, no fault occurred' ($\\neg q \\to \\neg p$) mathematically proves 'if a fault occurs, the breaker trips' ($p \\to q$).",
              "twist": "Classic exam trap: negating $p \\to q$ is **NOT** $p \\to \\neg q$! The negation of 'if $p$ then $q$' is **$p \\land \\neg q$** ('$p$ happened AND $q$ failed to happen'—the single row where the promise was broken!).",
              "problem": "Which form ($q \\to p$, $\\neg p \\to \\neg q$, or $\\neg q \\to \\neg p$) is ALWAYS logically equivalent to $p \\to q$, and what is the truth value of $p \\to q$ whenever $p$ is False?",
              "answer": "Only the **contrapositive ($\\neg q \\to \\neg p$)** is equivalent to $p \\to q$; whenever $p$ is False, $p \\to q$ is **vacuously True**."
            },
            {
              "term": "Equivalence Relation vs. Partial Order (Antisymmetric ≠ Not Symmetric!)",
              "tag": "Relations",
              "meaning": "An **Equivalence Relation** is Reflexive + **Symmetric** + Transitive (groups equal items into neat buckets). A **Partial Order** is Reflexive + **Antisymmetric** + Transitive (ranks items with $\\le$ or $\\subseteq$). Crucially, **antisymmetric does NOT mean 'not symmetric'**—antisymmetry only bans two-way arrows between **different** elements ($a \\ne b$).",
              "application": "Task scheduling in power-plant maintenance (**PERT/CPM** dependency graphs) forms a **partial order** (if Task A precedes B and B precedes A, they can't be distinct tasks without a deadlock!), while grouping buses on the same voltage level forms an **equivalence relation**.",
              "twist": "Mind-bender from Excel Discrete Math 03 notes: the pure equality relation $R = \\{(1,1), (2,2), (3,3)\\}$ is **BOTH symmetric AND antisymmetric** at the same time! Meanwhile $\\{(1,2), (2,1), (2,3)\\}$ is **NEITHER** symmetric NOR antisymmetric!",
              "problem": "Can a relation be **both** symmetric AND antisymmetric at the same time? Give a concrete example.",
              "answer": "**Yes!** Pure equality $R = \\{(1,1), (2,2), (3,3)\\}$ has no off-diagonal pairs, so it satisfies both symmetry and antisymmetry simultaneously."
            },
            {
              "term": "Euler Circuit (Every Edge) vs. Hamiltonian Cycle (Every Vertex) & Handshaking Parity",
              "tag": "Graph Theory",
              "meaning": "An **Euler circuit** traverses every **EDGE** exactly once and returns home—guaranteed to exist in a connected graph **if and only if every vertex has EVEN degree** (an Euler path allows exactly `2` odd-degree endpoints). A **Hamiltonian cycle** visits every **VERTEX** exactly once—and has NO simple degree formula (finding one is NP-complete!).",
              "application": "A line-patrol drone inspecting every **span of wire** needs an **Euler path/circuit** (solved in milliseconds by checking vertex degrees); a repair truck visiting every **substation node** once needs a **Hamiltonian cycle** (Traveling Salesperson Problem).",
              "twist": "By the **Handshaking Lemma** ($\\sum \\deg(v) = 2E$, always even!), it is mathematically **IMPOSSIBLE** for any graph to have an **odd number of odd-degree vertices** (for instance, a graph with five degree-3 nodes cannot exist: $5 \\times 3 = 15$ is odd!).",
              "problem": "Can a simple graph have five vertices all of degree $3$, and what vertex-degree rule guarantees an **Euler circuit**?",
              "answer": "**No**—sum of degrees would be $5(3) = 15$ (odd!), violating $\\sum\\deg(v) = 2E$. A connected graph has an **Euler circuit** iff **every vertex has even degree**."
            },
            {
              "term": "Wronskian Linear Independence & Abel's Formula",
              "tag": "Higher-Order DEs",
              "meaning": "The **Wronskian** of two functions $y_1, y_2$ is the determinant $W(y_1, y_2) = y_1 y_2' - y_2 y_1'$. For solutions of $y'' + p(x)y' + q(x)y = 0$, **Abel's formula** states $W(x) = W(x_0)e^{-\\int_{x_0}^x p(t)\\,dt}$—so $W$ is either identically $0$ everywhere (linearly dependent) or never $0$ anywhere (linearly independent).",
              "application": "Guarantees that $y_1$ and $y_2$ form a complete basis for the 2nd-order homogeneous solution $y_c = C_1 y_1 + C_2 y_2$ and serves as the denominator in Variation of Parameters.",
              "twist": "Watch argument order: $W(\\sin x, \\cos x) = (\\sin x)(-\\sin x) - (\\cos x)(\\cos x) = -1$, whereas $W(\\cos x, \\sin x) = +1$! And Abel's formula depends ONLY on $p(x)$, never $q(x)$.",
              "problem": "Compute $W(\\sin x, \\cos x)$ and find $W(x)$ for $y'' + 4y' + 7y = 0$ if $W(0) = 5$.",
              "answer": "**$W(\\sin x, \\cos x) = -1$**; by Abel's formula, **$W(x) = 5e^{-4x}$**."
            },
            {
              "term": "Gamma Function ($\\Gamma(n) = (n-1)!$) & Half-Integer Values",
              "tag": "Special Functions",
              "meaning": "Defined by $\\Gamma(x) = \\int_0^\\infty t^{x-1} e^{-t}\\,dt$ ($x > 0$), the Gamma function obeys the recurrence $\\Gamma(x + 1) = x\\,\\Gamma(x)$. For positive integers, **$\\Gamma(n) = (n - 1)!$**; for half-integers, start from $\\Gamma(1/2) = \\sqrt{\\pi}$.",
              "application": "Used in Laplace transforms of fractional powers ($\\mathcal{L}\\{t^p\\} = \\Gamma(p+1)/s^{p+1}$), probability distributions (Chi-square, Gamma), and improper integrals.",
              "twist": "Classic index-shift trap: $\\Gamma(7)$ is **$6!$**, NOT $7!$! Thus $\\frac{\\Gamma(7)}{3\\,\\Gamma(4)} = \\frac{6!}{3 \\cdot 3!} = \\frac{720}{18} = 40$ (April 2026 REELE sample lead).",
              "problem": "Evaluate $\\dfrac{\\Gamma(7)}{3\\,\\Gamma(4)}$ and $\\Gamma\\!\\left(\\dfrac{5}{2}\\right)$.",
              "answer": "**$40$** ($\\frac{6!}{3\\cdot 3!}$) and **$\\dfrac{3\\sqrt{\\pi}}{4}$** ($\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi}$)."
            },
            {
              "term": "Orthogonal Unit Vector via Cross Product",
              "tag": "3D Vectors",
              "meaning": "Given two non-parallel 3D vectors $\\mathbf{u}$ and $\\mathbf{v}$, their cross product $\\mathbf{u} \\times \\mathbf{v}$ is automatically perpendicular to both $\\mathbf{u}$ and $\\mathbf{v}$. Dividing by its magnitude $|\\mathbf{u} \\times \\mathbf{v}|$ produces a **unit vector** orthogonal to both.",
              "application": "Finds surface normals in 3D CAD/electromagnetics and torque/magnetic-force directions ($\\mathbf{F} = q\\mathbf{v} \\times \\mathbf{B}$).",
              "twist": "Factor out common scalar multiples BEFORE crossing (e.g., $9\\mathbf{i}+9\\mathbf{j}$ and $9\\mathbf{i}+9\\mathbf{k}$ $\\to$ $(1,1,0)\\times(1,0,1) = (1,-1,-1)$), then divide by $\\sqrt{3}$—and ALWAYS verify with dot products $\\mathbf{n}\\cdot\\mathbf{u} = 0$ and $\\mathbf{n}\\cdot\\mathbf{v} = 0$!",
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
