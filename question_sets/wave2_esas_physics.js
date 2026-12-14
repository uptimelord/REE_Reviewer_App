window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_esas_physics",
  "title": "Wave 2 ESAS: Physics 1 & Physics 2 Mastery",
  "shortTitle": "Wave 2: ESAS Physics",
  "subject": "ESAS",
  "prcTopic": "B. Physics",
  "recommendedMinutes": 200,
  "description": "162 original, Python-verified ESAS Physics questions (122 Concept/Twist, 40 Computation) covering Physics 1 and Physics 2: dimensional reasoning & unit consistency, kinematics & projectiles, Newton's laws & friction, work-energy-momentum, rotational inertia & angular momentum, gravitation & SHM, electrostatics & heat transfer, waves & acoustics (standing waves, Doppler, dB intensity, beats), and optics (mirrors, thin lenses, Snell's law, TIR, interference, diffraction, polarization).",
  "questions": [
    {
      "id": "w2ph-001",
      "number": 1,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Base Dimension Identification",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In SI base dimensions $[M, L, T, I]$, what are the dimensions of **dynamic viscosity** $\\mu$, defined by shear stress $\\tau = \\mu \\frac{dv}{dy}$?",
      "choices": [
        "$[M L T^{-2}]$",
        "$[M L^{-1} T^{-1}]$",
        "$[M L^2 T^{-1}]$",
        "$[M L^{-1} T^{-2}]$"
      ],
      "answerIndex": 1,
      "solution": "Shear stress $\\tau = F/A$ has dimensions $[M L T^{-2}]/[L^2] = [M L^{-1} T^{-2}]$. The velocity gradient $dv/dy$ has dimensions $(L T^{-1})/L = [T^{-1}]$. Therefore $[\\mu] = [\\tau]/[T^{-1}] = [M L^{-1} T^{-1}]$, matching $\\text{Pa}\\cdot\\text{s} = \\text{kg}/(\\text{m}\\cdot\\text{s})$.",
      "calculatorTip": "Remember $\\text{Pa}\\cdot\\text{s}$: $\\text{Pa} = \\text{kg}/(\\text{m}\\cdot\\text{s}^2)$, multiply by $\\text{s}$ to get $\\text{kg}/(\\text{m}\\cdot\\text{s})$.",
      "trap": "Choice D is pressure/stress ($\\text{Pa}$); Choice C is angular momentum ($\\text{kg}\\cdot\\text{m}^2/\\text{s}$); Choice A is force ($\\text{N}$)."
    },
    {
      "id": "w2ph-002",
      "number": 2,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Transcendental Argument Rule",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A damped oscillator's position is modeled by $x(t) = A e^{-\\gamma t}\\cos(\\omega t + \\phi)$. Which condition MUST hold for the argument $-\\gamma t$ and $\\omega t + \\phi$ to be physically valid?",
      "choices": [
        "Only $\\gamma$ must have units of length while $\\omega$ has units of radians.",
        "Both $\\gamma t$ and $\\omega t$ must carry units of meters to match $x(t)$.",
        "The product $\\gamma \\omega$ must carry units of $\\text{m/s}^2$.",
        "Both $\\gamma t$ and $\\omega t + \\phi$ must be dimensionless."
      ],
      "answerIndex": 3,
      "solution": "Transcendental functions ($e^u$, $\\cos u$, $\\ln u$) are infinite power series $1 + u + u^2/2! + \\dots$, which can only add terms if $u$ is pure (dimensionless). Thus $[\\gamma] = [T^{-1}]$ and $[\\omega] = [T^{-1}]$, while $[A] = [L]$.",
      "calculatorTip": "Check the exponent or trig argument first: any unit left inside $e^{(\\cdot)}$ or $\\sin(\\cdot)$ immediately disqualifies an equation.",
      "trap": "Choice A assigns length to $\\gamma$ which makes $e^{-\\gamma t}$ invalid; Choice C invents a false coupling; Choice B confuses the amplitude $A$ (meters) with the dimensionless phase."
    },
    {
      "id": "w2ph-003",
      "number": 3,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Unknown Constant Dimensions",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In the van der Waals equation $\\left(P + \\frac{a}{V_m^2}\\right)(V_m - b) = RT$, where $P$ is pressure and $V_m$ is molar volume ($\\text{m}^3/\\text{mol}$), what are the SI units of the constant **$a$**?",
      "choices": [
        "$\\text{J}\\cdot\\text{mol}/\\text{m}^3$",
        "$\\text{Pa}\\cdot\\text{m}^6/\\text{mol}^2$",
        "$\\text{N}\\cdot\\text{m}^2/\\text{mol}$",
        "$\\text{Pa}\\cdot\\text{m}^3/\\text{mol}$"
      ],
      "answerIndex": 1,
      "solution": "By dimensional homogeneity, you can only add quantities with identical units: $[a / V_m^2] = [P]$. Thus $[a] = [P][V_m]^2 = \\text{Pa}\\cdot(\\text{m}^3/\\text{mol})^2 = \\text{Pa}\\cdot\\text{m}^6/\\text{mol}^2$.",
      "calculatorTip": "In sums like $(P + a/V_m^2)$, set the added term's units equal to $P$ directly.",
      "trap": "Choice D forgets to square $V_m$; Choice A inverts the mole power; Choice C mixes $\\text{N}$ instead of $\\text{Pa}$ and drops a power of $\\text{m}^3/\\text{mol}$."
    },
    {
      "id": "w2ph-004",
      "number": 4,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "MCQ Formula Elimination",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Which candidate expression for the period $T$ of a physical pendulum of mass $m$, moment of inertia $I$, and center-of-mass distance $d$ from the pivot is **dimensionally consistent**?",
      "choices": [
        "$2\\pi\\sqrt{\\dfrac{m g d}{I}}$",
        "$2\\pi\\sqrt{\\dfrac{I}{m g d}}$",
        "$2\\pi\\sqrt{\\dfrac{I g}{m d}}$",
        "$2\\pi\\dfrac{I}{m g d}$"
      ],
      "answerIndex": 1,
      "solution": "Check $[I/(mgd)]$: $[I] = M L^2$, $[mgd] = M (L T^{-2}) L = M L^2 T^{-2}$. Their ratio is $T^2$, and its square root has dimension $[T]$ (seconds), matching period $T$.",
      "calculatorTip": "Test the units of the radicand: a period $T = 2\\pi\\sqrt{\\cdot}$ ALWAYS needs the inside of the square root to simplify to $\\text{s}^2$.",
      "trap": "Choice A gives $[T^{-1}]$ (frequency); Choice C gives $[L T^{-1}]$ (speed); Choice D omits the square root and gives $[T^2]$."
    },
    {
      "id": "w2ph-005",
      "number": 5,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Electrical Time Constant Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Which combination of electrical quantities has the base dimension of **time** $[T]$ (seconds)?",
      "choices": [
        "$L / C$ and $1 / (R C)$",
        "$R / C$ and $L R$",
        "$\\sqrt{L C}$ and $R^2 C$",
        "$R C$ and $L / R$"
      ],
      "answerIndex": 3,
      "solution": "Resistance $R = V/I$ and capacitance $C = Q/V = I t / V$, so $RC = (V/I)(It/V) = t$ (seconds). Inductance $L = V / (dI/dt) = V t / I$, so $L/R = (Vt/I)/(V/I) = t$ (seconds).",
      "calculatorTip": "Both $RC$ and $L/R$ are the classic circuit time constants $\\tau$ in seconds; $\\sqrt{LC} = 1/\\omega_0$ is also in seconds, while $R^2C$ is not.",
      "trap": "Choice B gives $\\Omega/\\text{F}$ and $\\text{H}\\cdot\\Omega$, neither of which is seconds; Choice C includes $R^2 C$ which has extra $\\Omega$; Choice A gives $\\Omega^2$ and $\\text{s}^{-1}$."
    },
    {
      "id": "w2ph-006",
      "number": 6,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Planck Constant & Photon Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Planck's constant $h$ appears in $E = h f$, where $E$ is energy and $f$ is frequency. What are the base dimensions $[M, L, T]$ of $h$?",
      "choices": [
        "$[M L^2 T^{-2}]$",
        "$[M L^2 T^{-1}]$",
        "$[M L T^{-1}]$",
        "$[M L^2 T^{-3}]$"
      ],
      "answerIndex": 1,
      "solution": "Since $[E] = [M L^2 T^{-2}]$ and $[f] = [T^{-1}]$, we have $[h] = [E]/[f] = [M L^2 T^{-2}] / [T^{-1}] = [M L^2 T^{-1}]$ ($\\text{J}\\cdot\\text{s}$), the same dimensions as angular momentum.",
      "calculatorTip": "$h = E/f$ means $\\text{J}\\cdot\\text{s}$, which has one less negative power of $T$ than Joules.",
      "trap": "Choice A is energy ($\\text{J}$); Choice D is power ($\\text{J/s}$); Choice C is linear momentum ($\\text{kg}\\cdot\\text{m/s}$)."
    },
    {
      "id": "w2ph-007",
      "number": 7,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Gravitational Constant G Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "From Newton's law of universal gravitation $F = G\\frac{m_1 m_2}{r^2}$, what are the SI base dimensions $[M, L, T]$ of the gravitational constant $G$?",
      "choices": [
        "$[M^{-1} L^3 T^{-2}]$",
        "$[M L^3 T^{-2}]$",
        "$[M^{-1} L^2 T^{-2}]$",
        "$[M^{-2} L^3 T^{-2}]$"
      ],
      "answerIndex": 0,
      "solution": "Rearranging gives $G = \\frac{F r^2}{m_1 m_2}$. Substituting $[F] = M L T^{-2}$, $[r^2] = L^2$, and $[m_1 m_2] = M^2$ yields $[G] = \\frac{M L T^{-2} \\cdot L^2}{M^2} = [M^{-1} L^3 T^{-2}]$.",
      "calculatorTip": "Solve $G = F r^2 / m^2 \\to (\\text{N}\\cdot\\text{m}^2)/\\text{kg}^2$, then expand $\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$.",
      "trap": "Choice B puts $M$ in the numerator instead of denominator; Choice C forgets to square $r$; Choice D divides by $M^2$ without canceling the $M$ from $F$."
    },
    {
      "id": "w2ph-008",
      "number": 8,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Stefan-Boltzmann Constant Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Thermal radiation power is $P = \\epsilon \\sigma A T^4$, where $\\epsilon$ is dimensionless emissivity, $A$ is area, and $T$ is absolute temperature ($\\Theta$). What are the SI units of $\\sigma$?",
      "choices": [
        "$\\text{W}/(\\text{m}^2\\cdot\\text{K}^4)$",
        "$\\text{J}/(\\text{m}^2\\cdot\\text{K}^4)$",
        "$\\text{W}/(\\text{m}\\cdot\\text{K}^4)$",
        "$\\text{W}\\cdot\\text{m}^2/\\text{K}^4$"
      ],
      "answerIndex": 0,
      "solution": "Solving for $\\sigma = \\frac{P}{\\epsilon A T^4}$ with $P$ in Watts ($\\text{W}$), $A$ in $\\text{m}^2$, $T^4$ in $\\text{K}^4$, and $\\epsilon$ dimensionless gives $\\text{W}/(\\text{m}^2\\cdot\\text{K}^4)$.",
      "calculatorTip": "Power $P$ is in Watts (not Joules!), divided by area $\\text{m}^2$ and $T^4$ ($\\text{K}^4$).",
      "trap": "Choice B uses energy ($\\text{J}$) instead of power ($\\text{W}$); Choice C uses length $\\text{m}$ instead of area $\\text{m}^2$; Choice D puts $\\text{m}^2$ in the numerator."
    },
    {
      "id": "w2ph-009",
      "number": 9,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Torque vs Energy Distinction",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Torque ($\\tau = r F \\sin\\theta$) and work ($W = F d \\cos\\theta$) share the same base dimensions $[M L^2 T^{-2}]$. Why are they NOT interchangeable in engineering formulas?",
      "choices": [
        "Torque is only defined in English units ($\\text{lb}\\cdot\\text{ft}$) whereas work is strictly SI ($\\text{J}$).",
        "Torque is a rotational vector (pseudo-vector) measured in $\\text{N}\\cdot\\text{m}$, whereas work is a scalar measured in $\\text{J}$.",
        "Torque includes a dimensionless $\\sin\\theta$ factor that changes its base dimensions to $[M L^2 T^{-2} \\text{rad}]$.",
        "Work has dimensions $[M L^2 T^{-3}]$ while torque has dimensions $[M L^2 T^{-2}]$."
      ],
      "answerIndex": 1,
      "solution": "Both $\\tau = \\mathbf{r}\\times\\mathbf{F}$ and $W = \\mathbf{F}\\cdot\\mathbf{d}$ simplify to $[M L^2 T^{-2}]$, yet $\\tau$ is a cross-product moment (vector, $\\text{N}\\cdot\\text{m}$ or $\\text{J/rad}$) while $W$ is a dot-product scalar energy ($\\text{J}$). Knowing they share dimensions prevents blindly equating them.",
      "calculatorTip": "Write torque in $\\text{N}\\cdot\\text{m}$ and energy/work in $\\text{J}$ so you never accidentally add or equate them.",
      "trap": "Choice C treats radians as a base dimension; Choice D assigns power's dimensions $[M L^2 T^{-3}]$ to work; Choice A makes a false claim about unit systems."
    },
    {
      "id": "w2ph-010",
      "number": 10,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Limitation of Dimensional Analysis",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Suppose dimensional analysis yields $T \\propto \\sqrt{L/g}$ for a simple pendulum. Which feature of the exact formula $T = 2\\pi\\sqrt{L/g}$ CANNOT be determined by dimensional analysis alone?",
      "choices": [
        "The exponent $-1/2$ on gravitational acceleration $g$.",
        "The exponent $+1/2$ on the length $L$.",
        "The independence of period $T$ from bob mass $m$.",
        "The dimensionless numerical prefactor $2\\pi$."
      ],
      "answerIndex": 3,
      "solution": "Dimensional analysis matches powers of $[M, L, T]$, so it uniquely determines the exponents on $L$ ($+1/2$), $g$ ($-1/2$), and $m$ ($0$), but it is completely blind to pure dimensionless constants like $2\\pi$ or $1/2$.",
      "calculatorTip": "Always remember: dimensional analysis finds exponents on physical variables, never pure numbers like $\\pi$, $2$, or $1/2$.",
      "trap": "Choice B, Choice C, and Choice A are all scaling exponents that dimensional analysis DOES determine."
    },
    {
      "id": "w2ph-011",
      "number": 11,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Wave Speed on a String Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "For a taut string of tension $T_s$ (in $\\text{N}$) and linear mass density $\\mu$ (in $\\text{kg/m}$), which formula has the dimensions of **wave speed** ($[L T^{-1}]$)?",
      "choices": [
        "$\\sqrt{T_s \\cdot \\mu}$",
        "$T_s / \\mu$",
        "$\\sqrt{\\mu / T_s}$",
        "$\\sqrt{T_s / \\mu}$"
      ],
      "answerIndex": 3,
      "solution": "Check $[T_s / \\mu] = \\frac{\\text{kg}\\cdot\\text{m/s}^2}{\\text{kg/m}} = \\text{m}^2/\\text{s}^2 = [L^2 T^{-2}]$. Taking the square root gives $[L T^{-1}]$ ($\\text{m/s}$).",
      "calculatorTip": "Cancel $\\text{kg}$ first: $(\\text{kg}\\cdot\\text{m/s}^2) \\div (\\text{kg/m}) = \\text{m}^2/\\text{s}^2$, then square root gives $\\text{m/s}$.",
      "trap": "Choice C gives $\\text{s/m}$; Choice B gives $\\text{m}^2/\\text{s}^2$ (speed squared); Choice A gives $\\text{kg}/(\\text{s})$."
    },
    {
      "id": "w2ph-012",
      "number": 12,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Dimensionless Group Recognition",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In fluid mechanics, the Reynolds number is $Re = \\frac{\\rho v D}{\\mu}$, where $\\rho$ is density, $v$ is speed, $D$ is pipe diameter, and $\\mu$ is dynamic viscosity. What is the SI unit of $Re$?",
      "choices": [
        "Dimensionless (unitless)",
        "$\\text{Pa}\\cdot\\text{s}$",
        "$\\text{m}^2/\\text{s}$",
        "$\\text{kg}/(\\text{m}\\cdot\\text{s})$"
      ],
      "answerIndex": 0,
      "solution": "Numerator $[\\rho v D] = (M L^{-3})(L T^{-1})(L) = M L^{-1} T^{-1}$. Denominator $[\\mu] = M L^{-1} T^{-1}$. All dimensions cancel identically, making $Re$ dimensionless.",
      "calculatorTip": "Kinematic viscosity $\\nu = \\mu/\\rho$ has units $\\text{m}^2/\\text{s}$, matching $vD$, so $vD/\\nu$ is unitless.",
      "trap": "Choice C is kinematic viscosity $\\nu = \\mu/\\rho$; Choice D and Choice B are units of dynamic viscosity $\\mu$."
    },
    {
      "id": "w2ph-013",
      "number": 13,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Coulomb Constant k_e Dimensions",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "From Coulomb's law $F = k_e \\frac{q_1 q_2}{r^2}$ with charge $q = I t$, what are the SI base dimensions $[M, L, T, I]$ of $k_e$?",
      "choices": [
        "$[M L^2 T^{-4} I^{-2}]$",
        "$[M L^3 T^{-4} I^{-1}]$",
        "$[M L^3 T^{-2} I^{-2}]$",
        "$[M L^3 T^{-4} I^{-2}]$"
      ],
      "answerIndex": 3,
      "solution": "$k_e = \\frac{F r^2}{q^2}$. With $[F] = M L T^{-2}$, $[r^2] = L^2$, and $[q^2] = (I T)^2 = I^2 T^2$, we get $[k_e] = \\frac{M L^3 T^{-2}}{I^2 T^2} = [M L^3 T^{-4} I^{-2}]$.",
      "calculatorTip": "Don't forget $q = I t$ contributes $T^2$ in the denominator, turning $T^{-2}$ into $T^{-4}$!",
      "trap": "Choice C forgets the $T^2$ from $q^2$; Choice A forgets to square $r$; Choice B uses $q$ instead of $q^2$ for the current exponent."
    },
    {
      "id": "w2ph-014",
      "number": 14,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Polynomial Kinematics Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A particle's position is given by $x(t) = c_1 + c_2 t + c_3 t^2 + c_4 t^3$, where $x$ is in meters and $t$ is in seconds. What are the units of **$c_4$**?",
      "choices": [
        "$\\text{m/s}$",
        "$\\text{m/s}^3$",
        "$\\text{m}\\cdot\\text{s}^3$",
        "$\\text{m/s}^2$"
      ],
      "answerIndex": 1,
      "solution": "Each term in a sum must have units of meters ($\\text{m}$). Thus $[c_4 t^3] = \\text{m} \\implies [c_4] = \\text{m/s}^3$ (jerk).",
      "calculatorTip": "Divide $\\text{m}$ by the power of $t$ multiplying the constant: $c_4$ multiplies $t^3$, so $[c_4] = \\text{m/s}^3$.",
      "trap": "Choice D corresponds to $c_3$ (acceleration); Choice C multiplies by $\\text{s}^3$ instead of dividing; Choice A corresponds to $c_2$ (velocity)."
    },
    {
      "id": "w2ph-015",
      "number": 15,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Intensity Unit Conversion Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A sound intensity is reported as **$10^{-4}\\text{ W/cm}^2$**. What is this intensity in standard SI units ($\\text{W/m}^2$)?",
      "choices": [
        "$1\\text{ W/m}^2$",
        "$10^{-2}\\text{ W/m}^2$",
        "$10^{-8}\\text{ W/m}^2$",
        "$10^{-6}\\text{ W/m}^2$"
      ],
      "answerIndex": 0,
      "solution": "Since $1\\text{ m} = 100\\text{ cm}$, $1\\text{ m}^2 = 10^4\\text{ cm}^2$. Multiplying $10^{-4}\\frac{\\text{W}}{\\text{cm}^2} \\times \\frac{10^4\\text{ cm}^2}{1\\text{ m}^2} = 1\\text{ W/m}^2$.",
      "calculatorTip": "Never divide by $10^4$ when converting $/ \\text{cm}^2 \\to / \\text{m}^2$: a square meter is $10{,}000$ times bigger than a $\\text{cm}^2$, so it receives $10{,}000$ times more Watts!",
      "trap": "Choice C divides by $10^4$ instead of multiplying; Choice B multiplies by $10^2$ (forgetting to square $100$); Choice D divides by $10^2$."
    },
    {
      "id": "w2ph-016",
      "number": 16,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Impulse vs Work Unit Check",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Which pair of physical quantities has **identical** SI base dimensions?",
      "choices": [
        "Impulse and linear momentum",
        "Pressure and force",
        "Power and work",
        "Impulse and kinetic energy"
      ],
      "answerIndex": 0,
      "solution": "Impulse $J = F\\,\\Delta t$ has units $\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$, identical to linear momentum $p = mv$ ($[M L T^{-1}]$).",
      "calculatorTip": "Impulse equals change in momentum ($J = \\Delta p$), so they MUST share the same units $\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$.",
      "trap": "Choice D compares $[M L T^{-1}]$ with $[M L^2 T^{-2}]$; Choice C compares $[M L^2 T^{-3}]$ with $[M L^2 T^{-2}]$; Choice B compares $[M L^{-1} T^{-2}]$ with $[M L T^{-2}]$."
    },
    {
      "id": "w2ph-017",
      "number": 17,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Thermal Conductivity Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In Fourier's law of heat conduction $\\dot{Q} = k A \\frac{\\Delta T}{L}$, where $\\dot{Q}$ is heat transfer rate (W), $A$ is area ($\\text{m}^2$), $\\Delta T$ is temperature difference (K), and $L$ is thickness (m), what are the SI units of $k$?",
      "choices": [
        "$\\text{W}\\cdot\\text{m}/\\text{K}$",
        "$\\text{W}/(\\text{m}^2\\cdot\\text{K})$",
        "$\\text{W}/(\\text{m}\\cdot\\text{K})$",
        "$\\text{J}/(\\text{m}\\cdot\\text{K})$"
      ],
      "answerIndex": 2,
      "solution": "Solve for $k = \\frac{\\dot{Q} L}{A \\Delta T}$. Units: $\\frac{\\text{W}\\cdot\\text{m}}{\\text{m}^2\\cdot\\text{K}} = \\text{W}/(\\text{m}\\cdot\\text{K})$.",
      "calculatorTip": "Notice $L/A$ cancels one $\\text{m}$, leaving $\\text{m}$ in the denominator.",
      "trap": "Choice B forgets the $L$ factor (that's heat transfer coefficient $h$); Choice D uses $\\text{J}$ instead of $\\text{W}$; Choice A fails to cancel $\\text{m}/\\text{m}^2$."
    },
    {
      "id": "w2ph-018",
      "number": 18,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Magnetic Flux Density Units",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "From the Lorentz magnetic force $F = q v B \\sin\\theta$, what are the SI base dimensions $[M, L, T, I]$ of magnetic field $B$ (Tesla)?",
      "choices": [
        "$[M L T^{-2} I^{-1}]$",
        "$[M T^{-1} I^{-1}]$",
        "$[M L^2 T^{-2} I^{-1}]$",
        "$[M T^{-2} I^{-1}]$"
      ],
      "answerIndex": 3,
      "solution": "$B = \\frac{F}{q v} = \\frac{M L T^{-2}}{(I T)(L T^{-1})} = \\frac{M L T^{-2}}{I L} = [M T^{-2} I^{-1}]$. Notice length $L$ cancels out!",
      "calculatorTip": "$q v$ has dimensions $I T \\cdot (L/T) = I L$, so dividing $F = M L T^{-2}$ by $I L$ cancels $L$ cleanly!",
      "trap": "Choice A forgets to cancel $L$; Choice C multiplies by $L$ instead of dividing; Choice B drops one power of $T^{-1}$."
    },
    {
      "id": "w2ph-019",
      "number": 19,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Centripetal Acceleration Formula Check",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Using dimensional analysis, which expression CANNOT represent centripetal acceleration $a_c$ for an object moving at speed $v$ in a circle of radius $r$?",
      "choices": [
        "$v^2 / r$",
        "$\\omega v$",
        "$v^2 / r^2$",
        "$\\omega^2 r$"
      ],
      "answerIndex": 2,
      "solution": "Acceleration has dimensions $[L T^{-2}]$. Check each: $v^2/r \\to (L^2 T^{-2})/L = L T^{-2}$; $\\omega^2 r \\to T^{-2} L$; $\\omega v \\to T^{-1}(L T^{-1}) = L T^{-2}$. Meanwhile $v^2/r^2 \\to T^{-2}$, which is wrong!",
      "calculatorTip": "Verify $[L T^{-2}]$: $v^2/r^2$ has no length $L$ left, so it has units of $\\text{s}^{-2}$, not $\\text{m/s}^2$.",
      "trap": "Choice A, Choice D, and Choice B are all algebraically equivalent forms of $a_c$ with dimensions $[L T^{-2}]$."
    },
    {
      "id": "w2ph-020",
      "number": 20,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Concept/Twist",
      "twistType": "Escape Velocity Scaling Check",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Which expression for escape velocity $v_{\\text{esc}}$ from a planet of mass $M$, radius $R$, and gravitational constant $G$ ($[M^{-1} L^3 T^{-2}]$) has the correct dimensions of speed $[L T^{-1}]$?",
      "choices": [
        "$\\sqrt{\\dfrac{2 G R}{M}}$",
        "$\\sqrt{\\dfrac{2 G M}{R}}$",
        "$\\sqrt{\\dfrac{2 G M}{R^2}}$",
        "$\\dfrac{2 G M}{R}$"
      ],
      "answerIndex": 1,
      "solution": "Compute $[GM/R] = \\frac{(M^{-1} L^3 T^{-2}) M}{L} = L^2 T^{-2}$. Taking the square root gives $[L T^{-1}]$, matching velocity.",
      "calculatorTip": "Remember $GM/R$ is gravitational potential ($\\text{m}^2/\\text{s}^2 = v^2$), while $GM/R^2$ is gravitational field $g$ ($\\text{m/s}^2$).",
      "trap": "Choice C gives $\\sqrt{g}$ ($\\text{m}^{1/2}/\\text{s}$); Choice D gives $v^2$ ($\\text{m}^2/\\text{s}^2$); Choice A puts $M$ in the denominator."
    },
    {
      "id": "w2ph-021",
      "number": 21,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Computation",
      "twistType": "Drag Force Exponent Solving",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A sphere experiences drag force $F_D = C \\rho^a v^b D^c$, where $C$ is dimensionless, $\\rho$ is fluid density ($\\text{kg/m}^3$), $v$ is speed ($\\text{m/s}$), and $D$ is diameter ($\\text{m}$). What is the sum of exponents $a + b + c$?",
      "choices": [
        "$5$",
        "$6$",
        "$4$",
        "$3$"
      ],
      "answerIndex": 0,
      "solution": "Match $[M^1 L^1 T^{-2}] = [M L^{-3}]^a [L T^{-1}]^b [L]^c = M^a L^{-3a+b+c} T^{-b}$. From $M$: $a = 1$. From $T$: $-b = -2 \\implies b = 2$. From $L$: $-3(1) + 2 + c = 1 \\implies c = 2$. Thus $a + b + c = 1 + 2 + 2 = 5$ (corresponding to $F_D \\propto \\rho v^2 D^2$).",
      "calculatorTip": "Solve $M$ first ($a=1$), then $T$ ($b=2$), then $L$ ($c=2$), and add $1+2+2 = 5$.",
      "trap": "Choice D uses $b=1, c=1$ (Stokes viscous drag without $\\rho$); Choice C sets $c=1$ forgetting area scales as $D^2$; Choice B miscalculates $c=3$."
    },
    {
      "id": "w2ph-022",
      "number": 22,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Computation",
      "twistType": "Compound Unit Conversion (kWh to MJ)",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A residential solar battery stores **$2.5\\text{ kWh}$** of electrical energy. How many **megajoules (MJ)** of energy is this?",
      "choices": [
        "$0.90\\text{ MJ}$",
        "$2.5\\text{ MJ}$",
        "$9.0\\text{ MJ}$",
        "$90.0\\text{ MJ}$"
      ],
      "answerIndex": 2,
      "solution": "Since $1\\text{ kW} = 1{,}000\\text{ J/s}$ and $1\\text{ h} = 3{,}600\\text{ s}$, $1\\text{ kWh} = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}$. Therefore $2.5\\text{ kWh} \\times 3.6\\text{ MJ/kWh} = 9.0\\text{ MJ}$.",
      "calculatorTip": "Memorize $1\\text{ kWh} = 3.6\\text{ MJ}$: multiply `2.5 × 3.6 = 9.0`.",
      "trap": "Choice B assumes $1\\text{ kWh} = 1\\text{ MJ}$; Choice A uses $360\\text{ s/h}$ instead of $3{,}600\\text{ s/h}$; Choice D shifts the decimal by a factor of $10$."
    },
    {
      "id": "w2ph-023",
      "number": 23,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Computation",
      "twistType": "Density & Volume Unit Conversion",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Transformer insulating oil has a specific gravity of $0.88$ (relative to water at $1{,}000\\text{ kg/m}^3$) and fills a **$450\\text{ L}$** tank. What is the oil's mass in **kilograms**?",
      "choices": [
        "$3{,}960\\text{ kg}$",
        "$396\\text{ kg}$",
        "$39.6\\text{ kg}$",
        "$511\\text{ kg}$"
      ],
      "answerIndex": 1,
      "solution": "Oil density is $\\rho = 0.88 \\times 1{,}000\\text{ kg/m}^3 = 880\\text{ kg/m}^3$. Convert volume: $450\\text{ L} = 0.450\\text{ m}^3$. Mass $m = \\rho V = 880 \\times 0.450 = 396\\text{ kg}$.",
      "calculatorTip": "Shortcut: `1 L` of water is `1 kg`, so `450 L` of SG `0.88` oil is simply `450 × 0.88 = 396 kg`!",
      "trap": "Choice C misplaces the decimal when converting L to $\\text{m}^3$ ($0.045$); Choice A uses $4.5\\text{ m}^3$; Choice D divides $450 / 0.88$ instead of multiplying."
    },
    {
      "id": "w2ph-024",
      "number": 24,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Dimensional Reasoning & Unit Consistency",
      "path": [
        "ESAS",
        "Physics 1",
        "Dimensional Reasoning & Unit Consistency"
      ],
      "category": "Computation",
      "twistType": "Speed & Power Unit Consistency",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A pump lifts water at a steady mechanical power of **$1.8\\text{ kW}$** against a constant resisting force while moving a piston at **$7.2\\text{ km/h}$**. What is the resisting force in **newtons**?",
      "choices": [
        "$250\\text{ N}$",
        "$900\\text{ N}$",
        "$90\\text{ N}$",
        "$3{,}240\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "Convert speed to SI: $v = 7.2\\text{ km/h} \\div 3.6 = 2.0\\text{ m/s}$, and power $P = 1{,}800\\text{ W}$. From $P = F v$, $F = P / v = 1{,}800 / 2.0 = 900\\text{ N}$.",
      "calculatorTip": "Always convert $\\text{km/h} \\div 3.6 \\to \\text{m/s}$ and $\\text{kW} \\times 1000 \\to \\text{W}$ before using $P = F v$.",
      "trap": "Choice A divides $1{,}800 / 7.2$ without converting km/h to m/s; Choice D multiplies $1{,}800 \\times 1.8$ or uses wrong conversion; Choice C drops a zero ($180/2$)."
    },
    {
      "id": "w2ph-025",
      "number": 25,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Projectile Peak Acceleration Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A ball is launched at $45^\\circ$ above horizontal ground (neglecting air resistance). At the very highest point of its trajectory, what are its **velocity** and **acceleration**?",
      "choices": [
        "Both velocity and acceleration are instantaneously zero.",
        "Velocity is zero; acceleration is $g$ downward.",
        "Velocity is horizontal ($v_x \\neq 0$); acceleration is zero.",
        "Velocity is horizontal ($v_x \\neq 0$); acceleration is $g$ downward."
      ],
      "answerIndex": 3,
      "solution": "At the peak, only the vertical velocity $v_y = 0$, while horizontal velocity $v_x = v_0\\cos\\theta$ remains constant. Gravity never turns off, so acceleration is ALWAYS $g = 9.8\\text{ m/s}^2$ downward.",
      "calculatorTip": "Only $v_y = 0$ at the apex; $v_x$ and $a_y = -g$ are unchanged throughout flight.",
      "trap": "Choice A assumes stopping vertically means total stop and zero gravity; Choice B forgets the constant horizontal velocity $v_x$; Choice C confuses $v_y = 0$ with $a_y = 0$."
    },
    {
      "id": "w2ph-026",
      "number": 26,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Complementary Launch Angles",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two identical projectiles are fired from level ground with the same initial speed $v_0$ at launch angles of **$30^\\circ$** and **$60^\\circ$** (no air drag). How do their **horizontal ranges** and **times of flight** compare?",
      "choices": [
        "Equal horizontal ranges and equal times of flight.",
        "The $30^\\circ$ shot has a greater range because it has a larger horizontal speed.",
        "The $60^\\circ$ shot has a greater range and stays in the air longer.",
        "Equal horizontal ranges; the $60^\\circ$ shot stays in the air longer."
      ],
      "answerIndex": 3,
      "solution": "Range $R = \\frac{v_0^2 \\sin(2\\theta)}{g}$ is identical for complementary angles ($30^\\circ + 60^\\circ = 90^\\circ$) since $\\sin 60^\\circ = \\sin 120^\\circ$. However, time of flight $t = \\frac{2 v_0\\sin\\theta}{g}$ is larger for $60^\\circ$.",
      "calculatorTip": "Complementary angles ($\\theta_1 + \\theta_2 = 90^\\circ$) give the SAME range on level ground, but the steeper angle spends more time in the air.",
      "trap": "Choice C ignores the $\\sin(2\\theta)$ symmetry; Choice A wrongly assumes equal range implies equal flight time; Choice B ignores the shorter flight time of the $30^\\circ$ shot."
    },
    {
      "id": "w2ph-027",
      "number": 27,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Free-Fall Distance Ratio",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A stone is dropped from rest from a tall bridge. Neglecting air resistance, what is the ratio of the distance fallen during the **first $2\\text{ s}$** to the distance fallen during the **first $4\\text{ s}$**?",
      "choices": [
        "$1 : 4$",
        "$1 : 2$",
        "$1 : 8$",
        "$1 : 3$"
      ],
      "answerIndex": 0,
      "solution": "From rest, $y = \\frac{1}{2} g t^2 \\propto t^2$. Doubling the time from $2\\text{ s}$ to $4\\text{ s}$ multiplies the total distance by $2^2 = 4$, so the ratio is $1:4$.",
      "calculatorTip": "Distance from rest scales as $t^2$, NOT $t$: $2^2 : 4^2 = 4 : 16 = 1 : 4$.",
      "trap": "Choice B assumes constant speed ($y \\propto t$); Choice D confuses total distance with the distance in the 2nd interval ($1:3$); Choice C uses $t^3$ scaling."
    },
    {
      "id": "w2ph-028",
      "number": 28,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Velocity-Time Graph Meaning",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "On a velocity-versus-time ($v$ vs. $t$) graph for straight-line motion, what do the **slope** of the curve and the **signed area** between the curve and the time axis represent?",
      "choices": [
        "Slope is velocity; signed area is distance traveled.",
        "Slope is jerk; signed area is average velocity.",
        "Slope is acceleration; signed area is displacement.",
        "Slope is displacement; signed area is acceleration."
      ],
      "answerIndex": 2,
      "solution": "By calculus, $a = dv/dt$ (slope of $v$-$t$) and $\\Delta x = \\int v\\,dt$ (signed area under $v$-$t$). Signed area gives displacement (negative area subtracts), whereas unsigned area gives total distance.",
      "calculatorTip": "Check units: slope $= (\\text{m/s})/\\text{s} = \\text{m/s}^2$ (acceleration); area $= (\\text{m/s})\\cdot\\text{s} = \\text{m}$ (displacement).",
      "trap": "Choice D swaps slope and area; Choice A forgets the graph already plots velocity and ignores sign; Choice B assigns $x$-$t$ or $a$-$t$ meanings."
    },
    {
      "id": "w2ph-029",
      "number": 29,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Upward vs Downward Throw Symmetry",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "From a cliff edge, Ball A is thrown straight **up** at speed $v_0$ and Ball B is thrown straight **down** at the same speed $v_0$. Ignoring air drag, how do their speeds compare when they hit the valley floor below?",
      "choices": [
        "Ball B hits faster because it started heading toward the ground.",
        "Both balls hit the valley floor with the exact same speed.",
        "Ball B hits faster by an amount equal to $2 v_0$.",
        "Ball A hits faster because it fell from a greater maximum height."
      ],
      "answerIndex": 1,
      "solution": "When Ball A returns to the cliff edge on its way down, its speed is $v_0$ downward—identical to Ball B's initial state! From the cliff edge to the valley floor, both undergo the same drop $\\Delta y$ and therefore hit with the exact same speed ($v^2 = v_0^2 + 2gh$).",
      "calculatorTip": "Use energy or $v^2 = v_0^2 + 2gh$: speed depends on $v_0^2$ and drop $h$, not whether $v_0$ pointed up or down!",
      "trap": "Choice A confuses shorter flight time with higher impact speed; Choice D forgets Ball A had to lose speed going up first; Choice C adds speeds without justification."
    },
    {
      "id": "w2ph-030",
      "number": 30,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Uniform Circular Motion Acceleration",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A car travels around a flat circular track at a **constant speed** of $20\\text{ m/s}$. Which statement about its acceleration is true?",
      "choices": [
        "Its acceleration is constant in both magnitude and direction.",
        "Its acceleration is zero because its speed is constant.",
        "Its acceleration is nonzero and points radially inward toward the center.",
        "Its acceleration points tangentially forward along the track."
      ],
      "answerIndex": 2,
      "solution": "Velocity is a vector; even at constant speed, its direction continuously turns inward. Thus centripetal acceleration $a_c = v^2/r$ is nonzero and always points toward the center (changing direction as the car moves).",
      "calculatorTip": "Constant speed $\\neq$ constant velocity! Turning requires inward acceleration $a_c = v^2/r$.",
      "trap": "Choice B confuses speed with velocity; Choice D describes tangential acceleration (which is zero here); Choice A forgets the inward direction rotates around the circle."
    },
    {
      "id": "w2ph-031",
      "number": 31,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Concept/Twist",
      "twistType": "Average Velocity vs Average Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A runner completes one full lap around a **$400\\text{ m}$** circular track in **$50\\text{ s}$**, returning to the exact starting line. What are her **average speed** and **average velocity**?",
      "choices": [
        "Average speed $= 8\\text{ m/s}$; average velocity $= 8\\text{ m/s}$.",
        "Average speed $= 0\\text{ m/s}$; average velocity $= 8\\text{ m/s}$.",
        "Average speed $= 4\\text{ m/s}$; average velocity $= 0\\text{ m/s}$.",
        "Average speed $= 8\\text{ m/s}$; average velocity $= 0\\text{ m/s}$."
      ],
      "answerIndex": 3,
      "solution": "Average speed $= \\text{total distance} / t = 400 / 50 = 8\\text{ m/s}$. Average velocity $= \\text{net displacement} / t = 0 / 50 = 0\\text{ m/s}$ because start and end positions coincide.",
      "calculatorTip": "Full loop back to start $\\implies$ net displacement $\\Delta\\vec{r} = 0 \\implies \\vec{v}_{\\text{avg}} = 0$.",
      "trap": "Choice A equates velocity with speed; Choice B swaps the two definitions; Choice C halves the distance."
    },
    {
      "id": "w2ph-032",
      "number": 32,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Computation",
      "twistType": "Braking Distance Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A truck traveling at **$72\\text{ km/h}$** brakes with a constant deceleration of **$4.0\\text{ m/s}^2$** until it stops. How far does it travel while braking?",
      "choices": [
        "$100\\text{ m}$",
        "$50\\text{ m}$",
        "$648\\text{ m}$",
        "$25\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Convert $v_0 = 72 / 3.6 = 20\\text{ m/s}$. Using $v^2 = v_0^2 + 2 a \\Delta x$ with $v = 0$ and $a = -4.0\\text{ m/s}^2$: $\\Delta x = \\frac{v_0^2}{2|a|} = \\frac{20^2}{2(4.0)} = \\frac{400}{8} = 50\\text{ m}$.",
      "calculatorTip": "Convert $72 \\div 3.6 = 20\\text{ m/s}$, then `20^2 ÷ (2 × 4) = 50 m`.",
      "trap": "Choice A forgets the factor of $2$ in $2a\\Delta x$; Choice C forgets to convert $\\text{km/h}$ to $\\text{m/s}$; Choice D divides by $16$ instead of $8$."
    },
    {
      "id": "w2ph-033",
      "number": 33,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Computation",
      "twistType": "Horizontal Launch from Cliff",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A rescue package is launched horizontally at **$30\\text{ m/s}$** from a cliff **$45\\text{ m}$** above flat ground. Using $g = 10\\text{ m/s}^2$ and ignoring air drag, how far horizontally from the cliff base does it land?",
      "choices": [
        "$90\\text{ m}$",
        "$45\\text{ m}$",
        "$135\\text{ m}$",
        "$60\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "Vertical fall time from $y = \\frac{1}{2}gt^2$: $45 = \\frac{1}{2}(10)t^2 \\implies t^2 = 9 \\implies t = 3.0\\text{ s}$. Horizontal distance $x = v_x t = 30 \\times 3.0 = 90\\text{ m}$.",
      "calculatorTip": "Find time from vertical drop first (`t = sqrt(2h/g) = sqrt(90/10) = 3 s`), then multiply by horizontal speed.",
      "trap": "Choice C uses $t = 45/10 = 4.5\\text{ s}$; Choice B uses $t = 1.5\\text{ s}$ or confuses height with range; Choice D uses $t = 2\\text{ s}$."
    },
    {
      "id": "w2ph-034",
      "number": 34,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Kinematics & Projectiles",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics & Projectiles"
      ],
      "category": "Computation",
      "twistType": "Centripetal Acceleration Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A turbine rotor tip moves at a constant tangential speed of **$60\\text{ m/s}$** along a circular path of radius **$1.5\\text{ m}$**. What is the magnitude of its centripetal acceleration?",
      "choices": [
        "$5{,}400\\text{ m/s}^2$",
        "$90\\text{ m/s}^2$",
        "$2{,}400\\text{ m/s}^2$",
        "$40\\text{ m/s}^2$"
      ],
      "answerIndex": 2,
      "solution": "Centripetal acceleration is $a_c = \\frac{v^2}{r} = \\frac{60^2}{1.5} = \\frac{3{,}600}{1.5} = 2{,}400\\text{ m/s}^2$.",
      "calculatorTip": "Square the speed BEFORE dividing by radius: `60^2 ÷ 1.5 = 2400`.",
      "trap": "Choice D forgets to square $v$ ($60/1.5$); Choice A multiplies $3{,}600 \\times 1.5$; Choice B multiplies $60 \\times 1.5$."
    },
    {
      "id": "w2ph-035",
      "number": 35,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Action-Reaction Pair Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A heavy truck collides head-on with a small compact car. During the impact, how does the magnitude of the force the truck exerts on the car compare to the force the car exerts on the truck?",
      "choices": [
        "They are exactly equal in magnitude and opposite in direction.",
        "The truck exerts a larger force because it has greater mass.",
        "The car exerts a larger force because it experiences greater acceleration.",
        "The truck exerts a larger force because its momentum changes less."
      ],
      "answerIndex": 0,
      "solution": "By Newton's Third Law, interaction forces between two bodies are ALWAYS equal in magnitude and opposite in direction ($F_{\\text{truck}\\to\\text{car}} = -F_{\\text{car}\\to\\text{truck}}$). The car suffers greater acceleration ($a = F/m$) solely because its mass $m$ is smaller.",
      "calculatorTip": "Never confuse equal FORCE with equal ACCELERATION: the forces are equal, while $a = F/m$ hits the lighter car harder.",
      "trap": "Choice B confuses mass with interaction force; Choice D confuses momentum change (also equal!) with force; Choice C confuses acceleration with force."
    },
    {
      "id": "w2ph-036",
      "number": 36,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Self-Adjusting Static Friction",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A $20\\text{ kg}$ crate rests on a horizontal floor with $\\mu_s = 0.50$ and $\\mu_k = 0.30$ ($g = 10\\text{ m/s}^2$). If you push horizontally with only **$40\\text{ N}$**, what is the actual friction force acting on the crate?",
      "choices": [
        "$60\\text{ N}$",
        "$100\\text{ N}$",
        "$40\\text{ N}$",
        "$0\\text{ N}$"
      ],
      "answerIndex": 2,
      "solution": "The maximum static friction is $f_{s,\\max} = \\mu_s N = 0.50(20 \\times 10) = 100\\text{ N}$. Because the $40\\text{ N}$ push is below $100\\text{ N}$, the crate stays at rest, and static friction self-adjusts to match the push: $f_s = 40\\text{ N}$.",
      "calculatorTip": "Always check $P_{\\text{applied}} \\le f_{s,\\max}$ first! Static friction only pushes back as hard as needed to stop motion.",
      "trap": "Choice B blindly reports $f_{s,\\max} = \\mu_s N$ (which would accelerate the crate backward!); Choice A uses kinetic friction $\\mu_k N$; Choice D assumes zero friction when stationary."
    },
    {
      "id": "w2ph-037",
      "number": 37,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Elevator Apparent Weight Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "You stand on a bathroom scale inside an elevator that is **moving upward** while **slowing down** to stop at the top floor. How does the scale reading compare to your true weight $mg$?",
      "choices": [
        "Zero",
        "Greater than $mg$",
        "Less than $mg$",
        "Equal to $mg$"
      ],
      "answerIndex": 2,
      "solution": "Moving upward while slowing down means acceleration $a$ points **downward**. From $N - mg = m(-a)$, the normal force (scale reading) is $N = m(g - a) < mg$.",
      "calculatorTip": "Direction of velocity doesn't matter—only acceleration direction matters! Slowing down while going UP = accelerating DOWN = lighter.",
      "trap": "Choice B looks only at upward velocity and picks $m(g+a)$; Choice D assumes constant-velocity equilibrium; Choice A applies only to free fall ($a = g$)."
    },
    {
      "id": "w2ph-038",
      "number": 38,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Normal Force on an Incline",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A block slides down a frictionless ramp inclined at angle $\\theta$ above the horizontal. What is the magnitude of the **normal force** $N$ exerted by the ramp on the block?",
      "choices": [
        "$mg\\sin\\theta$",
        "$mg\\cos\\theta$",
        "$mg\\tan\\theta$",
        "$mg$"
      ],
      "answerIndex": 1,
      "solution": "Resolve weight perpendicular to the ramp: there is no acceleration perpendicular to the surface, so $N = mg\\cos\\theta$, while $mg\\sin\\theta$ accelerates the block down the slope.",
      "calculatorTip": "Check the limit $\\theta \\to 0$ (flat floor): $\\cos 0^\\circ = 1 \\implies N = mg$, whereas $\\sin 0^\\circ = 0$.",
      "trap": "Choice A is the component parallel to the ramp; Choice D ignores the tilt angle; Choice C confuses normal force with banked-curve ratio."
    },
    {
      "id": "w2ph-039",
      "number": 39,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Banked Curve Ideal Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A highway curve of radius $r$ is banked at angle $\\theta$ so that a car can round it at design speed $v$ **without relying on any friction**. Which variable does NOT affect this ideal design speed $v$?",
      "choices": [
        "The banking angle $\\theta$",
        "Gravitational acceleration $g$",
        "The mass $m$ of the car",
        "The radius $r$ of the curve"
      ],
      "answerIndex": 2,
      "solution": "Setting $N\\sin\\theta = mv^2/r$ and $N\\cos\\theta = mg$ and dividing gives $\\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}$. Mass $m$ cancels out completely!",
      "calculatorTip": "In $v = \\sqrt{rg\\tan\\theta}$, $m$ cancels—light cars and heavy trucks share the exact same frictionless banking speed.",
      "trap": "Choice D, Choice A, and Choice B all appear explicitly inside $v = \\sqrt{rg\\tan\\theta}$."
    },
    {
      "id": "w2ph-040",
      "number": 40,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Terminal Velocity Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A skydiver reaches terminal velocity when quadratic air drag $F_D = \\frac{1}{2}\\rho C_D A v^2$ balances weight $mg$. If a denser solid sphere of the **same size and shape** has **$4$ times the mass**, how does its terminal velocity $v_t$ change?",
      "choices": [
        "It increases by a factor of $2$.",
        "It increases by a factor of $16$.",
        "It remains unchanged, just like free fall in a vacuum.",
        "It increases by a factor of $4$."
      ],
      "answerIndex": 0,
      "solution": "At terminal velocity, $\\frac{1}{2}\\rho C_D A v_t^2 = mg \\implies v_t \\propto \\sqrt{m}$. Increasing $m$ by $4\\times$ increases $v_t$ by $\\sqrt{4} = 2\\times$.",
      "calculatorTip": "Because drag scales as $v^2$, terminal speed scales as $\\sqrt{m}$: $4\\times$ mass $\\to 2\\times$ speed.",
      "trap": "Choice D assumes linear drag ($F_D \\propto v$); Choice B squares the mass factor instead of taking its square root; Choice C ignores air resistance."
    },
    {
      "id": "w2ph-041",
      "number": 41,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Concept/Twist",
      "twistType": "Centrifugal Force Misconception",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "When a passenger slides toward the outside door of a car turning sharply to the left, what actually pushes the passenger toward the door in an inertial (ground) frame?",
      "choices": [
        "No outward force pushes the passenger; inertia keeps them moving straight while the car turns left.",
        "The car's centripetal force reverses direction on passengers inside the cabin.",
        "Static friction from the seat pushes the passenger radially outward.",
        "A real outward centrifugal force exerted by the Earth's gravity."
      ],
      "answerIndex": 0,
      "solution": "In an inertial frame, there is NO outward centrifugal force. By Newton's First Law, the passenger's inertia tends to continue in a straight line while the car accelerates leftward underneath them.",
      "calculatorTip": "Centrifugal force is a fictitious (apparent) force only felt inside a rotating frame—in reality, inertia wants straight-line motion.",
      "trap": "Choice D and Choice B invent nonexistent outward forces; Choice C reverses the direction of seat friction (which actually tries to pull the passenger inward)."
    },
    {
      "id": "w2ph-042",
      "number": 42,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Computation",
      "twistType": "Elevator Tension Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$600\\text{ kg}$** elevator cabin is accelerated **upward** at **$2.2\\text{ m/s}^2$** by its hoist cable ($g = 9.8\\text{ m/s}^2$). What is the cable tension?",
      "choices": [
        "$5{,}880\\text{ N}$",
        "$1{,}320\\text{ N}$",
        "$7{,}200\\text{ N}$",
        "$4{,}560\\text{ N}$"
      ],
      "answerIndex": 2,
      "solution": "Apply $\\sum F_y = T - mg = ma \\implies T = m(g + a) = 600(9.8 + 2.2) = 600(12.0) = 7{,}200\\text{ N}$.",
      "calculatorTip": "Accelerating upward adds to gravity: `600 × (9.8 + 2.2) = 7200 N`.",
      "trap": "Choice A is the static weight $mg$ ($a=0$); Choice D subtracts $a$ ($m(g-a)$); Choice B computes only $ma$ without $mg$."
    },
    {
      "id": "w2ph-043",
      "number": 43,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Computation",
      "twistType": "Atwood Machine Acceleration",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two masses, **$m_1 = 6.0\\text{ kg}$** and **$m_2 = 4.0\\text{ kg}$**, hang from opposite ends of a light string over a frictionless, massless pulley ($g = 10\\text{ m/s}^2$). What is the magnitude of their acceleration?",
      "choices": [
        "$10.0\\text{ m/s}^2$",
        "$2.0\\text{ m/s}^2$",
        "$3.3\\text{ m/s}^2$",
        "$5.0\\text{ m/s}^2$"
      ],
      "answerIndex": 1,
      "solution": "Net driving force is $(m_1 - m_2)g = (6.0 - 4.0)(10) = 20\\text{ N}$, accelerating total mass $m_1 + m_2 = 10\\text{ kg}$. Thus $a = \\frac{(m_1 - m_2)g}{m_1 + m_2} = \\frac{20}{10} = 2.0\\text{ m/s}^2$.",
      "calculatorTip": "Atwood shortcut: `a = (m1 - m2)g / (m1 + m2) = 2×10 / 10 = 2.0 m/s²`.",
      "trap": "Choice A forgets the counterweight entirely; Choice D divides by $m_2 = 4\\text{ kg}$ only; Choice C divides by $m_1 = 6\\text{ kg}$ only."
    },
    {
      "id": "w2ph-044",
      "number": 44,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Newton's Laws, Friction & Circular Motion",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws, Friction & Circular Motion"
      ],
      "category": "Computation",
      "twistType": "Flat Curve Maximum Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A car rounds a flat, unbanked curve of radius **$45\\text{ m}$** on dry asphalt where the static friction coefficient is **$\\mu_s = 0.80$** ($g = 10\\text{ m/s}^2$). What is the maximum safe speed without skidding?",
      "choices": [
        "$19.0\\text{ m/s}$",
        "$23.7\\text{ m/s}$",
        "$15.0\\text{ m/s}$",
        "$360\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "Static friction provides centripetal force: $\\mu_s m g = m v_{\\max}^2 / r \\implies v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0.80 \\times 10 \\times 45} = \\sqrt{360} \\approx 18.97\\text{ m/s} \\approx 19.0\\text{ m/s}$.",
      "calculatorTip": "Don't forget the square root in `v = sqrt(mu_s * g * r) = sqrt(360) = 19.0 m/s`.",
      "trap": "Choice D forgets the square root ($v^2 = 360$); Choice B divides by $\\mu_s$ instead of multiplying ($\\sqrt{450/0.8}$); Choice C uses $\\mu_s = 0.50$."
    },
    {
      "id": "w2ph-045",
      "number": 45,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Zero Work by Centripetal Force",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A satellite orbits Earth in a perfectly circular path at constant speed. How much **work** does Earth's gravitational force do on the satellite over one quarter-orbit?",
      "choices": [
        "Zero",
        "Negative, equal to $-\\frac{1}{2}m v^2$",
        "Positive, equal to $G M m / r$",
        "Equal to $F_g \\cdot (\\frac{\\pi r}{2})$"
      ],
      "answerIndex": 0,
      "solution": "Work is $W = \\int \\vec{F}\\cdot d\\vec{r} = F\\,ds\\cos\\theta$. On a circular orbit, gravity points radially inward while velocity $d\\vec{r}$ is tangential ($\\theta = 90^\\circ$), so $\\cos 90^\\circ = 0$ and $W = 0$. (Speed and KE stay constant!)",
      "calculatorTip": "Any force always perpendicular to motion (centripetal force, magnetic force, normal force on a stationary surface) does ZERO work.",
      "trap": "Choice C and Choice B confuse potential or kinetic energy with work done; Choice D multiplies force by arc length without $\\cos 90^\\circ$."
    },
    {
      "id": "w2ph-046",
      "number": 46,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Rebound Impulse Sign Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A rubber ball and a lump of wet clay, both of mass $m$, hit a vertical wall at the same horizontal speed $v$. The clay sticks to the wall, while the rubber ball bounces straight back at speed $v$. Which delivers a greater **impulse** to the wall?",
      "choices": [
        "Both deliver the exact same impulse $m v$ because they had equal initial momentum.",
        "The rubber ball delivers zero net impulse because its final speed equals its initial speed.",
        "The rubber ball delivers twice as much impulse as the clay.",
        "The clay delivers more impulse because all of its kinetic energy was absorbed."
      ],
      "answerIndex": 2,
      "solution": "Impulse equals change in momentum $\\Delta p = m(v_f - v_i)$. For clay: $|0 - mv| = mv$. For the rebounding ball: $|-mv - mv| = 2mv$—twice the impulse!",
      "calculatorTip": "Direction flip doubles $\\Delta v$: `(-v) - (+v) = -2v`, so rebounding ALWAYS delivers up to `2×` the impulse of sticking!",
      "trap": "Choice A forgets that velocity is a vector; Choice D confuses kinetic energy loss with momentum transfer; Choice B ignores the sign reversal of velocity."
    },
    {
      "id": "w2ph-047",
      "number": 47,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Elastic vs Inelastic Collision",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In a **completely inelastic** collision between two carts on a frictionless track (where the carts stick together), which conservation law(s) hold?",
      "choices": [
        "Neither momentum nor kinetic energy is conserved because the carts stick together.",
        "Both total linear momentum and total kinetic energy are conserved.",
        "Total linear momentum is conserved, but mechanical kinetic energy is NOT conserved.",
        "Total kinetic energy is conserved, but linear momentum is lost to heat."
      ],
      "answerIndex": 2,
      "solution": "With no external horizontal forces, total linear momentum $\\sum m\\vec{v}$ is ALWAYS conserved in every collision. In an inelastic collision, deformation/heat converts part of the kinetic energy into thermal/internal energy, so KE decreases.",
      "calculatorTip": "Momentum is conserved in ALL isolated collisions; kinetic energy is conserved ONLY in elastic collisions.",
      "trap": "Choice B describes an elastic collision; Choice D reverses the two laws; Choice A forgets that internal sticking forces cancel in pairs."
    },
    {
      "id": "w2ph-048",
      "number": 48,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "KE vs Momentum Mass Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A light sports car and a heavy truck have the **same kinetic energy** $K$. Which vehicle has the **larger magnitude of linear momentum** $p$?",
      "choices": [
        "The light sports car",
        "The heavy truck",
        "Both have equal momentum",
        "It depends on their speeds, not masses"
      ],
      "answerIndex": 1,
      "solution": "Relate momentum and kinetic energy via $K = \\frac{p^2}{2m} \\implies p = \\sqrt{2 m K}$. At equal $K$, the larger mass $m$ (the heavy truck) has the larger momentum $p$.",
      "calculatorTip": "Use `p = sqrt(2mK)`: equal KE favors the heavier object for momentum; equal momentum (`K = p²/2m`) favors the lighter object for KE!",
      "trap": "Choice A applies the equal-momentum rule (`K = p²/2m`) backward; Choice C assumes equal KE implies equal $p$; Choice D ignores that $v$ is fixed by $K$ and $m$."
    },
    {
      "id": "w2ph-049",
      "number": 49,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Spring Energy Compression Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "It takes **$10\\text{ J}$** of work to compress an ideal linear spring by **$2\\text{ cm}$** from its relaxed length. How much **total work** from the relaxed state is required to compress it by **$6\\text{ cm}$**?",
      "choices": [
        "$80\\text{ J}$",
        "$90\\text{ J}$",
        "$30\\text{ J}$",
        "$180\\text{ J}$"
      ],
      "answerIndex": 1,
      "solution": "Elastic potential energy scales as $U_s = \\frac{1}{2}k x^2 \\propto x^2$. Tripling compression ($2\\text{ cm} \\to 6\\text{ cm}$, $3\\times$) multiplies stored energy by $3^2 = 9$: $9 \\times 10\\text{ J} = 90\\text{ J}$.",
      "calculatorTip": "Spring energy scales with $x^2$: `3×` compression $\\to$ `3² = 9×` energy (`90 J`). Note: the additional work from 2 cm to 6 cm is `80 J`, while total from relaxed is `90 J`.",
      "trap": "Choice C assumes linear scaling ($3 \\times 10$); Choice A is the additional work from $2\\text{ cm}$ to $6\\text{ cm}$, not total from relaxed; Choice D multiplies by $2 \\times 9$."
    },
    {
      "id": "w2ph-050",
      "number": 50,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Conservative Force Path Independence",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Three identical balls are released from rest at the top of a frictionless height $h$: Ball 1 drops straight down, Ball 2 slides down a straight ramp, and Ball 3 slides down a curved chute. How do their speeds at the bottom compare?",
      "choices": [
        "All three arrive at the bottom with the exact same speed $\\sqrt{2gh}$.",
        "Ball 1 is fastest because it takes the shortest path.",
        "Ball 3 is fastest because it curves steeply at the start.",
        "Ball 2 is fastest because its acceleration is constant."
      ],
      "answerIndex": 0,
      "solution": "Gravity is a conservative force and the normal force does zero work ($\\perp$ to motion). By conservation of mechanical energy, $mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh}$ depends only on vertical drop $h$, not path shape.",
      "calculatorTip": "Final speed without friction depends ONLY on vertical height $h$ (though arrival time depends on the path!).",
      "trap": "Choice B, Choice D, and Choice C confuse arrival time (which differs by path) with final speed (which is identical)."
    },
    {
      "id": "w2ph-051",
      "number": 51,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Ballistic Pendulum Conservation Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In a ballistic pendulum, a bullet embeds into a hanging wooden block, which then swings upward to height $h$. Which conservation principle applies to **Step 1 (impact)** vs. **Step 2 (upward swing)**?",
      "choices": [
        "Mechanical energy is conserved in Step 1; momentum is conserved in Step 2.",
        "Mechanical energy is conserved throughout both Step 1 and Step 2.",
        "Linear momentum is conserved throughout both Step 1 and Step 2.",
        "Momentum is conserved in Step 1; mechanical energy is conserved in Step 2."
      ],
      "answerIndex": 3,
      "solution": "Step 1 is a completely inelastic collision (KE is lost to wood deformation, while horizontal momentum is conserved). Step 2 is a smooth swing where tension does zero work and gravity converts KE into $mgh$ (mechanical energy conserved, while momentum changes due to gravity/tension).",
      "calculatorTip": "Never equate $\\frac{1}{2}m v_{\\text{bullet}}^2 = (m+M)gh$ directly! You MUST bridge Step 1 with momentum and Step 2 with energy.",
      "trap": "Choice A reverses the two steps; Choice B ignores inelastic KE loss during impact; Choice C ignores external gravity/tension during the swing."
    },
    {
      "id": "w2ph-052",
      "number": 52,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Computation",
      "twistType": "Inelastic Collision Final Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$4.0\\text{ kg}$** cart moving right at **$6.0\\text{ m/s}$** collides and locks together with a stationary **$2.0\\text{ kg}$** cart on a frictionless track. How much **kinetic energy** is lost in the collision?",
      "choices": [
        "$72\\text{ J}$",
        "$24\\text{ J}$",
        "$48\\text{ J}$",
        "$12\\text{ J}$"
      ],
      "answerIndex": 1,
      "solution": "By momentum conservation: $v_f = \\frac{4.0(6.0) + 0}{4.0 + 2.0} = 4.0\\text{ m/s}$. Initial $K_i = \\frac{1}{2}(4.0)(6.0)^2 = 72\\text{ J}$. Final $K_f = \\frac{1}{2}(6.0)(4.0)^2 = 48\\text{ J}$. Lost $\\Delta K = 72 - 48 = 24\\text{ J}$.",
      "calculatorTip": "Find $v_f$ from momentum first (`24 / 6 = 4 m/s`), then compute `K_i - K_f = 72 - 48 = 24 J`.",
      "trap": "Choice C is the remaining kinetic energy $K_f$; Choice A is the initial kinetic energy $K_i$; Choice D miscalculates $K_i$ or $K_f$ by half."
    },
    {
      "id": "w2ph-053",
      "number": 53,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Computation",
      "twistType": "Work-Energy Braking Force",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$1{,}200\\text{ kg}$** car moving at **$15\\text{ m/s}$** skids to a stop in **$25\\text{ m}$** on level pavement. What is the magnitude of the average braking force?",
      "choices": [
        "$10{,}800\\text{ N}$",
        "$5{,}400\\text{ N}$",
        "$360\\text{ N}$",
        "$2{,}700\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "By the work-energy theorem, $F d = \\frac{1}{2} m v^2$: $F = \\frac{0.5 \\times 1{,}200 \\times 15^2}{25} = \\frac{135{,}000}{25} = 5{,}400\\text{ N}$.",
      "calculatorTip": "`0.5 × 1200 × 225 ÷ 25 = 600 × 9 = 5400 N`.",
      "trap": "Choice A omits the $1/2$ factor in kinetic energy; Choice C forgets to square $15\\text{ m/s}$; Choice D divides by $50$ instead of $25$."
    },
    {
      "id": "w2ph-054",
      "number": 54,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Computation",
      "twistType": "Hydroelectric Pump Power",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A pump raises **$300\\text{ kg}$** of water per minute through a vertical lift of **$12\\text{ m}$** ($g = 10\\text{ m/s}^2$). What minimum mechanical **power** in watts is required?",
      "choices": [
        "$36{,}000\\text{ W}$",
        "$60\\text{ W}$",
        "$3{,}600\\text{ W}$",
        "$600\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Mass flow rate is $\\dot{m} = 300\\text{ kg} / 60\\text{ s} = 5.0\\text{ kg/s}$. Power $P = \\dot{m} g h = 5.0 \\times 10 \\times 12 = 600\\text{ W}$.",
      "calculatorTip": "Convert per-minute to per-second first (`300 ÷ 60 = 5 kg/s`), then `5 × 10 × 12 = 600 W`.",
      "trap": "Choice A forgets to divide by $60\\text{ s/min}$; Choice C divides by $10$ instead of $60$; Choice B drops $g = 10$ or divides by $600$."
    },
    {
      "id": "w2ph-055",
      "number": 55,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Instantaneous Power Dot Product",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A crate is pulled at constant velocity along a rough horizontal floor by a rope angled at $\\theta$ above the horizontal with tension $T$. What is the instantaneous mechanical power delivered by the rope?",
      "choices": [
        "$T v \\tan\\theta$",
        "$T v$",
        "$T v \\sin\\theta$",
        "$T v \\cos\\theta$"
      ],
      "answerIndex": 3,
      "solution": "Instantaneous power is the dot product $P = \\vec{F}\\cdot\\vec{v} = F v \\cos\\theta$. Since velocity $\\vec{v}$ is horizontal and $T$ is at angle $\\theta$ to horizontal, $P = T v \\cos\\theta$.",
      "calculatorTip": "Only the force component along velocity ($T\\cos\\theta$) does work, so $P = (T\\cos\\theta)v$.",
      "trap": "Choice C uses the vertical component $T\\sin\\theta$ (which is perpendicular to motion and does zero work); Choice B omits $\\cos\\theta$; Choice A uses $\\tan\\theta$."
    },
    {
      "id": "w2ph-056",
      "number": 56,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Work, Energy, Power & Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Work, Energy, Power & Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Recoil Speed Ratio",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A $60\\text{ kg}$ astronaut at rest in deep space throws a $2\\text{ kg}$ wrench forward at $15\\text{ m/s}$. How does the **kinetic energy** of the wrench compare to the recoil kinetic energy of the astronaut?",
      "choices": [
        "The astronaut carries $30$ times more kinetic energy due to larger mass.",
        "The wrench carries $30$ times more kinetic energy than the astronaut.",
        "The wrench carries $\\sqrt{30}$ times more kinetic energy.",
        "Both carry the exact same kinetic energy by momentum conservation."
      ],
      "answerIndex": 1,
      "solution": "Both receive equal and opposite momentum $p = mv$. Since $K = \\frac{p^2}{2m}$, kinetic energy is **inversely** proportional to mass: $\\frac{K_{\\text{wrench}}}{K_{\\text{astro}}} = \\frac{m_{\\text{astro}}}{m_{\\text{wrench}}} = \\frac{60}{2} = 30$.",
      "calculatorTip": "In an explosion/recoil from rest, equal momentum means the lighter piece gets `M_heavy / m_light` times more KE!",
      "trap": "Choice D confuses momentum equality with energy equality; Choice A inverts the mass ratio; Choice C takes a square root."
    },
    {
      "id": "w2ph-057",
      "number": 57,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Rolling Race Inertia Ranking",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A solid sphere ($I = \\frac{2}{5}mR^2$), a solid cylinder ($I = \\frac{1}{2}mR^2$), and a thin hoop ($I = mR^2$) are released from rest simultaneously at the top of an incline and roll without slipping. In what order do they reach the bottom?",
      "choices": [
        "All three arrive together because mass and radius cancel.",
        "Solid sphere first, then solid cylinder, then thin hoop.",
        "Solid cylinder first, then solid sphere, then thin hoop.",
        "Thin hoop first, then solid cylinder, then solid sphere."
      ],
      "answerIndex": 1,
      "solution": "Rolling without slipping splits potential energy $mgh$ into translational $\\frac{1}{2}mv^2$ and rotational $\\frac{1}{2}I\\omega^2 = \\frac{1}{2}c\\,mv^2$, giving $v = \\sqrt{\\frac{2gh}{1+c}}$. Smaller shape factor $c = I/(mR^2)$ wins: sphere ($0.4$) beats cylinder ($0.5$) beats hoop ($1.0$).",
      "calculatorTip": "Lower $c = I/(mR^2)$ means less energy 'locked' in spinning and more in forward speed: Sphere ($2/5$) < Disk ($1/2$) < Hoop ($1$).",
      "trap": "Choice A forgets rotational kinetic energy; Choice D reverses the ranking (thinking larger $I$ helps); Choice C misorders $2/5 = 0.4$ vs $1/2 = 0.5$."
    },
    {
      "id": "w2ph-058",
      "number": 58,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Ice Skater Angular Momentum",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An ice skater spinning on frictionless ice pulls her extended arms inward, cutting her moment of inertia $I$ in **half**. What happens to her angular speed $\\omega$ and rotational kinetic energy $K_{\\text{rot}}$?",
      "choices": [
        "$\\omega$ doubles and $K_{\\text{rot}}$ doubles.",
        "$\\omega$ quadruples and $K_{\\text{rot}}$ doubles.",
        "$\\omega$ halves and $K_{\\text{rot}}$ halves.",
        "$\\omega$ doubles and $K_{\\text{rot}}$ stays constant."
      ],
      "answerIndex": 0,
      "solution": "With zero external torque, angular momentum $L = I\\omega$ is conserved: halving $I$ **doubles** $\\omega$. Rotational KE is $K_{\\text{rot}} = \\frac{L^2}{2I}$: with $L$ constant and $I$ halved, $K_{\\text{rot}}$ **doubles** (the extra energy comes from internal muscle work pulling arms inward).",
      "calculatorTip": "Use $L = I\\omega$ (constant) and $K_{\\text{rot}} = \\frac{1}{2}L\\omega$: if $\\omega$ doubles while $L$ is constant, $K_{\\text{rot}}$ MUST double too!",
      "trap": "Choice D wrongly assumes rotational KE is conserved when internal muscle work is done; Choice B squares the $\\omega$ change; Choice C inverts the $L=I\\omega$ relation."
    },
    {
      "id": "w2ph-059",
      "number": 59,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Parallel-Axis Theorem Direction",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "For any rigid body of mass $M$, how does its moment of inertia $I_{\\text{CM}}$ about an axis through its center of mass compare to $I$ about any parallel axis shifted by distance $d > 0$?",
      "choices": [
        "$I$ is always smaller than $I_{\\text{CM}}$ by $M d^2$.",
        "$I$ can be smaller or larger than $I_{\\text{CM}}$ depending on $d$.",
        "$I$ equals $I_{\\text{CM}}$ as long as the axes remain parallel.",
        "$I$ is always strictly greater than $I_{\\text{CM}}$ by $M d^2$."
      ],
      "answerIndex": 3,
      "solution": "By the Parallel-Axis Theorem, $I = I_{\\text{CM}} + M d^2$. Since $M > 0$ and $d^2 > 0$, $I_{\\text{CM}}$ is ALWAYS the minimum moment of inertia among all parallel axes.",
      "calculatorTip": "Center of mass ALWAYS has the **minimum** moment of inertia; shifting the axis by $d$ ALWAYS adds $+M d^2$.",
      "trap": "Choice A subtracts $Md^2$ instead of adding; Choice C ignores the shift; Choice B forgets $Md^2$ is strictly positive."
    },
    {
      "id": "w2ph-060",
      "number": 60,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Moment of Inertia Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two solid uniform disks are cut from the same thickness of steel plate, but Disk B has **$2$ times the radius** of Disk A. What is the ratio of their moments of inertia $I_B / I_A$ about their central axes?",
      "choices": [
        "$16$",
        "$8$",
        "$4$",
        "$2$"
      ],
      "answerIndex": 0,
      "solution": "Since thickness and density are equal, mass scales with area: $M \\propto R^2$, so $M_B = 4 M_A$. Moment of inertia $I = \\frac{1}{2}M R^2 \\propto R^2 \\cdot R^2 = R^4$. Thus $I_B / I_A = 2^4 = 16$.",
      "calculatorTip": "Same material & thickness means $M \\propto R^2$, so $I \\propto M R^2 \\propto R^4$: `2^4 = 16`!",
      "trap": "Choice C forgets that mass also quadruples ($R^2 \\to 4$); Choice B uses $R^3$ scaling; Choice D uses linear $R$ scaling."
    },
    {
      "id": "w2ph-061",
      "number": 61,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Rolling Static Friction Work",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "When a wheel rolls smoothly without slipping down a rough ramp, why does **static friction** do **zero net work** on the wheel?",
      "choices": [
        "Because the wheel's center of mass moves at constant speed.",
        "Because the contact point on the wheel is instantaneously at rest relative to the ramp.",
        "Because static friction points perpendicular to the ramp surface.",
        "Because static friction is always zero on any rolling object."
      ],
      "answerIndex": 1,
      "solution": "In pure rolling without slipping, the bottom point touching the ramp has zero instantaneous velocity ($v_{\\text{contact}} = v_{\\text{cm}} - \\omega R = 0$). Since $dW = \\vec{f}_s\\cdot\\vec{v}_{\\text{contact}}\\,dt = 0$, static friction does zero work and conserves mechanical energy!",
      "calculatorTip": "No slipping = contact point doesn't slide = zero work by static friction (even though static friction IS nonzero to provide torque!).",
      "trap": "Choice D wrongly thinks $f_s = 0$ (without $f_s$, a ball would slide without spinning); Choice C confuses friction with normal force; Choice A is false on a ramp."
    },
    {
      "id": "w2ph-062",
      "number": 62,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Torque Lever Arm Maximizing",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "To loosen a stuck nut with a wrench of length $L$ using a fixed force magnitude $F$, at what angle $\\theta$ relative to the wrench handle should you pull to produce maximum torque?",
      "choices": [
        "$180^\\circ$ (pushing straight into the bolt)",
        "$45^\\circ$ (halfway between parallel and perpendicular)",
        "$90^\\circ$ (perpendicular to the wrench handle)",
        "$0^\\circ$ (straight along the wrench handle)"
      ],
      "answerIndex": 2,
      "solution": "Torque magnitude is $\\tau = r F \\sin\\theta$, which reaches its maximum $\\tau_{\\max} = L F$ when $\\sin\\theta = 1$, i.e., $\\theta = 90^\\circ$.",
      "calculatorTip": "Maximum $\\sin\\theta = 1$ occurs at $90^\\circ$ (perpendicular lever arm).",
      "trap": "Choice D and Choice A give $\\sin 0^\\circ = \\sin 180^\\circ = 0$ (zero torque); Choice B gives only $0.707\\,LF$."
    },
    {
      "id": "w2ph-063",
      "number": 63,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Rotational vs Translational KE Share",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A uniform solid cylinder ($I = \\frac{1}{2}mR^2$) rolls without slipping along a level floor. What fraction of its **total kinetic energy** is **rotational** kinetic energy?",
      "choices": [
        "$1/3$",
        "$1/2$",
        "$1/4$",
        "$2/3$"
      ],
      "answerIndex": 0,
      "solution": "Translational KE is $K_{\\text{tr}} = \\frac{1}{2}mv^2$. Rotational KE is $K_{\\text{rot}} = \\frac{1}{2}(\\frac{1}{2}mR^2)(v/R)^2 = \\frac{1}{4}mv^2 = \\frac{1}{2}K_{\\text{tr}}$. Total KE is $\\frac{3}{4}mv^2$, so $\\frac{K_{\\text{rot}}}{K_{\\text{tot}}} = \\frac{1/4}{3/4} = \\frac{1}{3}$.",
      "calculatorTip": "Fraction is $\\frac{c}{1+c}$ where $c = I/(mR^2)$: for a disk ($c = 1/2$), $\\frac{1/2}{1 + 1/2} = \\frac{1}{3}$.",
      "trap": "Choice B uses $c = 1/2$ directly (that's for a hoop $c=1 \\to 1/2$); Choice D is the translational fraction $K_{\\text{tr}}/K_{\\text{tot}}$; Choice C divides $1/4$ by $1$ instead of $3/4$."
    },
    {
      "id": "w2ph-064",
      "number": 64,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Angular Momentum of Straight-Line Particle",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A particle moves in a straight line at constant velocity $\\vec{v}$ along a path that passes at perpendicular distance $b > 0$ from the origin $O$. What is its angular momentum $\\vec{L}$ about $O$?",
      "choices": [
        "Zero, because net torque about $O$ is nonzero",
        "Zero, because the particle is not moving in a circle",
        "Constant and nonzero, with magnitude $m v b$",
        "Increasing linearly with time as distance from $O$ grows"
      ],
      "answerIndex": 2,
      "solution": "Angular momentum about $O$ is $\\vec{L} = \\vec{r}\\times\\vec{p}$, whose magnitude is $m v r_\\perp = m v b$. Since $m$, $v$, and perpendicular lever arm $b$ are all constant, $L = mvb$ is nonzero and constant!",
      "calculatorTip": "A particle doesn't need to move in a circle to have angular momentum: $L = m v b$ whenever its straight line misses the origin by $b$!",
      "trap": "Choice B mistakenly requires circular motion; Choice D uses total distance $r(t)$ instead of perpendicular lever arm $b$; Choice A forgets that zero force means zero torque."
    },
    {
      "id": "w2ph-065",
      "number": 65,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Concept/Twist",
      "twistType": "Flywheel Energy Storage Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An energy-storage flywheel spins at angular speed $\\omega$. If engineers double its angular speed to $2\\omega$ without changing its mass or shape, by what factor does its stored rotational kinetic energy increase?",
      "choices": [
        "$4$",
        "$8$",
        "$2$",
        "$16$"
      ],
      "answerIndex": 0,
      "solution": "Rotational kinetic energy is $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 \\propto \\omega^2$. Doubling $\\omega$ multiplies stored energy by $2^2 = 4$.",
      "calculatorTip": "Just like $\\frac{1}{2}mv^2$, rotational KE scales as $\\omega^2$: $2\\times$ speed $\\to 4\\times$ energy.",
      "trap": "Choice C assumes linear scaling with $\\omega$ (like $L = I\\omega$); Choice B and Choice D over-scale the exponent."
    },
    {
      "id": "w2ph-066",
      "number": 66,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Computation",
      "twistType": "Turntable Angular Momentum Conservation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A horizontal turntable ($I_1 = 4.0\\text{ kg}\\cdot\\text{m}^2$) coasts freely at **$3.0\\text{ rad/s}$**. A lump of putty drops straight down onto it, increasing the system's moment of inertia to **$6.0\\text{ kg}\\cdot\\text{m}^2$**. What is the new angular speed?",
      "choices": [
        "$1.5\\text{ rad/s}$",
        "$2.4\\text{ rad/s}$",
        "$4.5\\text{ rad/s}$",
        "$2.0\\text{ rad/s}$"
      ],
      "answerIndex": 3,
      "solution": "Dropping putty vertically applies zero external torque about the axis, so $I_1 \\omega_1 = I_2 \\omega_2 \\implies \\omega_2 = \\frac{4.0 \\times 3.0}{6.0} = 2.0\\text{ rad/s}$.",
      "calculatorTip": "Conserve $L = I\\omega$: `4.0 × 3.0 ÷ 6.0 = 2.0 rad/s`.",
      "trap": "Choice C inverts the ratio ($6/4 \\times 3$); Choice A halves $\\omega_1$; Choice B uses $K_{\\text{rot}}$ conservation ($\\sqrt{4/6} \\times 3 \\approx 2.45$), which fails because putty impact is inelastic."
    },
    {
      "id": "w2ph-067",
      "number": 67,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Computation",
      "twistType": "Motor Rotor Torque Acceleration",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A solid cylindrical rotor of mass **$20\\text{ kg}$** and radius **$0.50\\text{ m}$** ($I = \\frac{1}{2}mR^2$) accelerates uniformly from rest to **$12\\text{ rad/s}$** in **$3.0\\text{ s}$**. What constant net torque acts on the rotor?",
      "choices": [
        "$40\\text{ N}\\cdot\\text{m}$",
        "$20\\text{ N}\\cdot\\text{m}$",
        "$10\\text{ N}\\cdot\\text{m}$",
        "$5.0\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 2,
      "solution": "Compute $I = \\frac{1}{2}(20)(0.50)^2 = 2.5\\text{ kg}\\cdot\\text{m}^2$ and $\\alpha = \\frac{12 - 0}{3.0} = 4.0\\text{ rad/s}^2$. Net torque $\\tau = I\\alpha = 2.5 \\times 4.0 = 10\\text{ N}\\cdot\\text{m}$.",
      "calculatorTip": "Disk $I = 0.5 \\times 20 \\times 0.25 = 2.5$, $\\alpha = 12/3 = 4$, so $\\tau = 2.5 \\times 4 = 10\\text{ N}\\cdot\\text{m}$.",
      "trap": "Choice B omits the $1/2$ in $I = \\frac{1}{2}mR^2$; Choice D forgets to square $R$ or halves twice; Choice A omits $1/2$ and miscalculates $\\alpha$."
    },
    {
      "id": "w2ph-068",
      "number": 68,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Rotational Inertia & Angular Momentum",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Inertia & Angular Momentum"
      ],
      "category": "Computation",
      "twistType": "Parallel-Axis Rod Inertia",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A uniform slender rod of mass **$3.0\\text{ kg}$** and length **$2.0\\text{ m}$** has $I_{\\text{CM}} = \\frac{1}{12}mL^2$ about its center. What is its moment of inertia about a parallel axis through **one end**?",
      "choices": [
        "$4.0\\text{ kg}\\cdot\\text{m}^2$",
        "$3.0\\text{ kg}\\cdot\\text{m}^2$",
        "$1.0\\text{ kg}\\cdot\\text{m}^2$",
        "$13.0\\text{ kg}\\cdot\\text{m}^2$"
      ],
      "answerIndex": 0,
      "solution": "About the center: $I_{\\text{CM}} = \\frac{1}{12}(3.0)(2.0)^2 = 1.0\\text{ kg}\\cdot\\text{m}^2$. Shifting to the end ($d = L/2 = 1.0\\text{ m}$) via $I = I_{\\text{CM}} + m d^2$: $I = 1.0 + 3.0(1.0)^2 = 4.0\\text{ kg}\\cdot\\text{m}^2$ (matching $\\frac{1}{3}mL^2$).",
      "calculatorTip": "Check with the end-pivot formula $I_{\\text{end}} = \\frac{1}{3}mL^2 = \\frac{1}{3}(3)(4) = 4.0\\text{ kg}\\cdot\\text{m}^2$!",
      "trap": "Choice C is $I_{\\text{CM}}$ at the center; Choice D uses $d = L = 2.0\\text{ m}$ instead of $L/2$; Choice B forgets $I_{\\text{CM}}$ and reports only $md^2$."
    },
    {
      "id": "w2ph-069",
      "number": 69,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "Altitude vs Radius Gravity Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A satellite orbits at an altitude **$h = R_E$** above Earth's surface (where $R_E$ is Earth's radius). What is the gravitational acceleration $g$ at that altitude compared to $g_0$ at the surface?",
      "choices": [
        "$g_0 / 9$",
        "$g_0$",
        "$g_0 / 2$",
        "$g_0 / 4$"
      ],
      "answerIndex": 3,
      "solution": "Gravity depends on distance $r = R_E + h$ from Earth's **center**, NOT altitude $h$. At $h = R_E$, $r = 2 R_E$, so $g = g_0\\left(\\frac{R_E}{R_E + h}\\right)^2 = g_0\\left(\\frac{1}{2}\\right)^2 = \\frac{g_0}{4}$.",
      "calculatorTip": "Always add Earth's radius first: $r = R_E + h = 2R_E \\implies 1/2^2 = 1/4$!",
      "trap": "Choice C forgets the square in inverse-square law; Choice B assumes $g$ is constant; Choice A uses $r = 3R_E$."
    },
    {
      "id": "w2ph-070",
      "number": 70,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "Simple Pendulum Mass Independence",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A simple pendulum has period $T = 2.0\\text{ s}$ with a $1\\text{ kg}$ brass bob. If you replace the bob with a **$4\\text{ kg}$** lead bob on the **same length** string (small angles), what is the new period?",
      "choices": [
        "$8.0\\text{ s}$",
        "$2.0\\text{ s}$",
        "$1.0\\text{ s}$",
        "$4.0\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "For a simple pendulum, $T = 2\\pi\\sqrt{L/g}$ does NOT depend on the bob mass $m$ (just as all masses fall with the same acceleration $g$). Thus $T$ stays $2.0\\text{ s}$.",
      "calculatorTip": "Pendulum period depends ONLY on $L$ and $g$ (mass cancels); spring period $T = 2\\pi\\sqrt{m/k}$ DOES depend on $m$!",
      "trap": "Choice D, Choice C, and Choice A mistakenly apply spring-mass scaling $\\sqrt{m}$ or $1/\\sqrt{m}$ to a pendulum."
    },
    {
      "id": "w2ph-071",
      "number": 71,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "SHM Acceleration & Velocity Phase",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A mass oscillating on a horizontal frictionless spring passes through its **equilibrium position** ($x = 0$). At that exact instant, what are its **speed** and **acceleration**?",
      "choices": [
        "Both speed and acceleration are maximum.",
        "Speed is maximum; acceleration is zero.",
        "Both speed and acceleration are zero.",
        "Speed is zero; acceleration is maximum."
      ],
      "answerIndex": 1,
      "solution": "At equilibrium ($x = 0$), spring force $F = -kx = 0$, so acceleration $a = 0$. All energy is kinetic, so speed $v = \\omega A$ is at its maximum!",
      "calculatorTip": "At center ($x=0$): max $v$, zero $a$. At endpoints ($x = \\pm A$): zero $v$, max $a = \\omega^2 A$.",
      "trap": "Choice A forgets $a = -\\omega^2 x = 0$ at $x=0$; Choice D describes the turning points $x = \\pm A$; Choice C assumes zero motion at equilibrium."
    },
    {
      "id": "w2ph-072",
      "number": 72,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "Kepler's Third Law Orbital Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Planet X orbits the Sun in a circular orbit of radius $4\\text{ AU}$ (four times Earth's $1\\text{ AU}$ orbital radius). How many Earth years is Planet X's orbital period?",
      "choices": [
        "$8\\text{ years}$",
        "$2\\text{ years}$",
        "$16\\text{ years}$",
        "$4\\text{ years}$"
      ],
      "answerIndex": 0,
      "solution": "By Kepler's Third Law, $T^2 \\propto r^3 \\implies T = r^{3/2}$. With $r = 4\\text{ AU}$: $T = 4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8\\text{ years}$.",
      "calculatorTip": "Kepler's 3rd law shortcut: $T_2/T_1 = (r_2/r_1)^{3/2} = 4^{3/2} = 8$.",
      "trap": "Choice D uses $T \\propto r$; Choice C uses $T \\propto r^2$; Choice B uses $\\sqrt{r}$."
    },
    {
      "id": "w2ph-073",
      "number": 73,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "Springs in Series vs Parallel",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two identical springs each of stiffness $k$ are connected in **parallel** to support a mass $m$, rather than using a single spring $k$. How does the oscillation frequency $f$ change?",
      "choices": [
        "It halves ($0.5\\times$).",
        "It increases by a factor of $\\sqrt{2}$.",
        "It decreases by a factor of $\\sqrt{2}$.",
        "It doubles ($2\\times$)."
      ],
      "answerIndex": 1,
      "solution": "Springs in parallel share displacement and add forces, so $k_{\\text{eq}} = k + k = 2k$. Since $f = \\frac{1}{2\\pi}\\sqrt{k_{\\text{eq}}/m} \\propto \\sqrt{k_{\\text{eq}}}$, doubling $k$ increases $f$ by $\\sqrt{2}$.",
      "calculatorTip": "Parallel springs act stiffer ($k_{\\text{eq}} = 2k$, like resistors in series!); series springs act softer ($k_{\\text{eq}} = k/2$).",
      "trap": "Choice C uses series-spring stiffness ($k/2$); Choice D forgets the square root in $\\sqrt{k/m}$; Choice A both inverts and drops the square root."
    },
    {
      "id": "w2ph-074",
      "number": 74,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Concept/Twist",
      "twistType": "Young's Modulus Material Property",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A steel rod is cut to **half** its original length and machined to **twice** its original cross-sectional area. How does its **Young's modulus** $E$ change?",
      "choices": [
        "It remains unchanged because $E$ is an intrinsic material property.",
        "It increases by a factor of $4$.",
        "It doubles.",
        "It decreases by a factor of $4$."
      ],
      "answerIndex": 0,
      "solution": "Young's modulus $E = \\text{stress}/\\text{strain}$ depends ONLY on the material's atomic bonding (and temperature), NOT on length $L$ or area $A$ (unlike spring stiffness $k = EA/L$).",
      "calculatorTip": "Distinguish **Young's modulus $E$** (material constant, unchanged by geometry) from **axial stiffness $k = EA/L$** (which DOES scale with $A/L$).",
      "trap": "Choice B, Choice D, and Choice C confuse Young's modulus $E$ with geometric axial stiffness $k = EA/L$."
    },
    {
      "id": "w2ph-075",
      "number": 75,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Computation",
      "twistType": "Spring SHM Maximum Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$0.50\\text{ kg}$** block attached to a spring of stiffness **$k = 200\\text{ N/m}$** oscillates horizontally with amplitude **$A = 0.10\\text{ m}$**. What is its **maximum speed**?",
      "choices": [
        "$2.0\\text{ m/s}$",
        "$20\\text{ m/s}$",
        "$4.0\\text{ m/s}$",
        "$0.20\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "Angular frequency $\\omega = \\sqrt{k/m} = \\sqrt{200 / 0.50} = \\sqrt{400} = 20\\text{ rad/s}$. Maximum speed $v_{\\max} = \\omega A = 20 \\times 0.10 = 2.0\\text{ m/s}$.",
      "calculatorTip": "Compute `omega = sqrt(k/m) = 20`, then `v_max = omega * A = 20 * 0.10 = 2.0 m/s`.",
      "trap": "Choice C uses $\\frac{1}{2}mv^2 = kA^2$ without the $1/2$ canceling or doubles $v_{\\max}$; Choice D forgets to multiply by $10$ or uses $0.10\\times 2$; Choice B forgets to multiply by $A = 0.10\\text{ m}$."
    },
    {
      "id": "w2ph-076",
      "number": 76,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Computation",
      "twistType": "Poisson's Ratio Lateral Contraction",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A metal bar with Poisson's ratio **$\\nu = 0.30$** is stretched axially to a tensile strain of **$\\varepsilon_{\\text{axial}} = +0.0020$**. What is the **lateral (transverse) strain**?",
      "choices": [
        "$+0.00060$",
        "$-0.0014$",
        "$-0.0067$",
        "$-0.00060$"
      ],
      "answerIndex": 3,
      "solution": "Poisson's ratio is $\\nu = -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{axial}}}$, so $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{axial}} = -0.30(+0.0020) = -0.00060$ (negative means the bar thins sideways).",
      "calculatorTip": "Stretching longer makes a bar thinner: multiply `-0.30 × 0.0020 = -0.00060`.",
      "trap": "Choice A omits the minus sign (implying the bar gets fatter when stretched); Choice C divides by $\\nu$ instead of multiplying; Choice B subtracts $1 - \\nu$."
    },
    {
      "id": "w2ph-077",
      "number": 77,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Computation",
      "twistType": "Escape Velocity Scaling Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Earth's escape velocity is **$11.2\\text{ km/s}$**. What is the escape velocity from a planet that has **$2$ times Earth's mass** and **$0.5$ times Earth's radius**?",
      "choices": [
        "$5.6\\text{ km/s}$",
        "$44.8\\text{ km/s}$",
        "$22.4\\text{ km/s}$",
        "$11.2\\text{ km/s}$"
      ],
      "answerIndex": 2,
      "solution": "Escape velocity is $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$. Scaling factor is $\\sqrt{\\frac{2}{0.5}} = \\sqrt{4} = 2$. Thus $v_{\\text{esc}} = 2 \\times 11.2 = 22.4\\text{ km/s}$.",
      "calculatorTip": "Plug ratios into `sqrt(M_ratio / R_ratio) = sqrt(2 / 0.5) = 2`, then `2 × 11.2 = 22.4 km/s`.",
      "trap": "Choice B forgets the square root; Choice D multiplies $2 \\times 0.5 = 1$; Choice A inverts the ratio to $\\sqrt{0.5/2} = 0.5$."
    },
    {
      "id": "w2ph-078",
      "number": 78,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Gravitation, Elasticity & SHM",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation, Elasticity & SHM"
      ],
      "category": "Computation",
      "twistType": "Pendulum Length for 1-Second Period",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Using $g = \\pi^2\\text{ m/s}^2 \\approx 9.87\\text{ m/s}^2$, what length $L$ gives a simple pendulum a full period of **$T = 2.0\\text{ s}$** (a 'seconds pendulum' with $1.0\\text{ s}$ per half-swing)?",
      "choices": [
        "$1.0\\text{ m}$",
        "$2.0\\text{ m}$",
        "$4.0\\text{ m}$",
        "$0.25\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "From $T = 2\\pi\\sqrt{L/g}$, square both sides: $T^2 = 4\\pi^2 L / g$. With $g = \\pi^2$ and $T = 2.0\\text{ s}$: $4 = 4\\pi^2 L / \\pi^2 = 4 L \\implies L = 1.0\\text{ m}$.",
      "calculatorTip": "Great board-exam trick: $g \\approx \\pi^2$, so `T = 2*sqrt(L)`! For $T = 2\\text{ s}$, `L = 1 m`.",
      "trap": "Choice B sets $L = T$ without squaring; Choice D uses $T = 1.0\\text{ s}$ instead of $2.0\\text{ s}$; Choice C forgets the $4$ from $(2\\pi)^2$."
    },
    {
      "id": "w2ph-079",
      "number": 79,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Wave Crossing Media Invariant",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A sound wave travels from air into water, where its speed increases roughly fourfold. As the wave crosses the boundary, which wave property remains **unchanged**?",
      "choices": [
        "Both wavelength $\\lambda$ and wave speed $v$",
        "Wave speed $v$",
        "Wavelength $\\lambda$",
        "Frequency $f$"
      ],
      "answerIndex": 3,
      "solution": "When any wave crosses from one medium to another, the driving oscillations at the boundary match cycle-for-cycle, so **frequency $f$ is invariant**. Because $v = f\\lambda$, an increase in speed $v$ forces wavelength $\\lambda$ to increase proportionally.",
      "calculatorTip": "Frequency $f$ is set by the source and NEVER changes on entering a new medium; $v$ and $\\lambda$ change together.",
      "trap": "Choice C changes proportionally with $v$; Choice B changes by definition of the new medium; Choice A lists the two properties that DO change."
    },
    {
      "id": "w2ph-080",
      "number": 80,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Closed-Open Pipe Odd Harmonics",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An organ pipe is **closed at one end and open at the other**. Which harmonics can form standing waves inside this pipe?",
      "choices": [
        "Even harmonics only ($2, 4, 6, \\dots$)",
        "Odd harmonics only ($1, 3, 5, \\dots$)",
        "Only the fundamental ($n = 1$) and second harmonic ($n = 2$)",
        "All integer harmonics ($1, 2, 3, 4, \\dots$)"
      ],
      "answerIndex": 1,
      "solution": "A closed end forces a displacement node while the open end forces an antinode. Only an odd number of quarter-wavelengths fits ($L = n\\lambda/4$ for odd $n = 1, 3, 5, \\dots$), giving $f_n = n \\frac{v}{4L}$ for odd $n$ only.",
      "calculatorTip": "**Closed-Open** = **O**dd only ($f_n = n v / 4L$); **Open-Open** (or string) = **A**ll integers ($f_n = n v / 2L$).",
      "trap": "Choice D applies to open-open pipes and strings; Choice A is impossible because even harmonics would put a node at the open end; Choice C omits higher odd harmonics."
    },
    {
      "id": "w2ph-081",
      "number": 81,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Node-to-Node Spacing Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "On a vibrating string with a standing wave, the distance between **two adjacent nodes** is $0.25\\text{ m}$. What is the **wavelength** $\\lambda$ of the traveling waves forming this pattern?",
      "choices": [
        "$0.50\\text{ m}$",
        "$0.125\\text{ m}$",
        "$1.00\\text{ m}$",
        "$0.25\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "Adjacent nodes (or adjacent antinodes) are separated by **half a wavelength** ($\\lambda / 2$), NOT a full wavelength! Thus $\\lambda = 2 \\times 0.25\\text{ m} = 0.50\\text{ m}$.",
      "calculatorTip": "Adjacent nodes = $\\lambda / 2$; node to nearest antinode = $\\lambda / 4$. Always multiply node-to-node distance by `2`!",
      "trap": "Choice D mistakes node-to-node spacing for a full $\\lambda$; Choice B halves instead of doubling; Choice C multiplies by $4$ (the rule for node-to-antinode)."
    },
    {
      "id": "w2ph-082",
      "number": 82,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "String Tension Speed Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A guitar string is tuned by tightening its tension $T_s$ to **$4$ times** its original value (with negligible change in length or linear density $\\mu$). By what factor does its fundamental frequency increase?",
      "choices": [
        "$1/2$",
        "$4$",
        "$2$",
        "$16$"
      ],
      "answerIndex": 2,
      "solution": "Wave speed on a string is $v = \\sqrt{T_s / \\mu}$, and $f_1 = \\frac{v}{2L} \\propto \\sqrt{T_s}$. Quadrupling tension increases $f_1$ by $\\sqrt{4} = 2$.",
      "calculatorTip": "String frequency scales as $\\sqrt{T_s}$: `4×` tension $\\to$ `2×` frequency (one octave up!).",
      "trap": "Choice B forgets the square root in $v = \\sqrt{T_s/\\mu}$; Choice A inverts the relation; Choice D squares instead of taking the square root."
    },
    {
      "id": "w2ph-083",
      "number": 83,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Transverse vs Longitudinal Polarization",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Why can **light waves** be polarized, whereas **sound waves in air** CANNOT be polarized?",
      "choices": [
        "Light travels much faster than sound in air.",
        "Light is a transverse electromagnetic wave, while sound in air is a longitudinal compression wave.",
        "Sound waves have wavelengths too long to pass through polarizing filters.",
        "Sound waves carry no energy perpendicular to their source."
      ],
      "answerIndex": 1,
      "solution": "Polarization restricts vibrations to one direction perpendicular to wave travel. Only **transverse** waves (like light) vibrate perpendicular to propagation; **longitudinal** waves (like sound in air) vibrate parallel to travel, so they have no perpendicular axis to select.",
      "calculatorTip": "Polarization is the signature test for **transverse** waves—longitudinal waves cannot be polarized!",
      "trap": "Choice A cites speed, which is irrelevant to oscillation geometry; Choice C confuses wavelength with polarization capability; Choice D misstates how energy propagates."
    },
    {
      "id": "w2ph-084",
      "number": 84,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Open vs Closed Pipe Fundamental Ratio",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Pipe A is open at both ends and Pipe B is closed at one end, and both have the **same length** $L$. How does Pipe A's fundamental frequency $f_A$ compare to Pipe B's fundamental frequency $f_B$?",
      "choices": [
        "$f_A = f_B$",
        "$f_A = 2 f_B$",
        "$f_A = 4 f_B$",
        "$f_A = \\frac{1}{2} f_B$"
      ],
      "answerIndex": 1,
      "solution": "Open-open fundamental is $f_A = \\frac{v}{2L}$. Closed-open fundamental is $f_B = \\frac{v}{4L}$. Therefore $f_A = 2 f_B$ (open pipe is one octave higher).",
      "calculatorTip": "Closing one end of an open pipe doubles the fundamental wavelength ($2L \\to 4L$) and halves the frequency!",
      "trap": "Choice A ignores the boundary condition difference; Choice D reverses the $2\\times$ factor; Choice C uses a factor of $4$ instead of $2$."
    },
    {
      "id": "w2ph-085",
      "number": 85,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Overtone vs Harmonic Terminology Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "For a **closed-open pipe** (one end closed, one open), the **first overtone** corresponds to which harmonic?",
      "choices": [
        "The $2\\text{nd}$ harmonic ($2 f_1$)",
        "The $4\\text{th}$ harmonic ($4 f_1$)",
        "The $3\\text{rd}$ harmonic ($3 f_1$)",
        "The $1\\text{st}$ harmonic ($f_1$)"
      ],
      "answerIndex": 2,
      "solution": "An 'overtone' is any allowed resonant frequency above the fundamental. Since a closed-open pipe allows only **odd** harmonics ($1f_1, 3f_1, 5f_1, \\dots$), the very next allowed mode above $f_1$ (the 1st overtone) is the **$3\\text{rd}$ harmonic**!",
      "calculatorTip": "1st overtone = next mode above $f_1$. For open pipes/strings that's $2f_1$; for closed-open pipes that's $3f_1$!",
      "trap": "Choice A assumes all harmonics exist (true for open pipes/strings, false for closed-open); Choice D confuses fundamental with 1st overtone; Choice B picks an even harmonic."
    },
    {
      "id": "w2ph-086",
      "number": 86,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Wave Speed Independence of Amplitude",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "If a speaker doubles the **amplitude** of a pure $500\\text{ Hz}$ sound wave in room-temperature air without changing the air temperature, what happens to the wave's **speed**?",
      "choices": [
        "It doubles.",
        "It quadruples.",
        "It increases by $\\sqrt{2}$.",
        "It remains unchanged."
      ],
      "answerIndex": 3,
      "solution": "Wave speed in a linear medium depends ONLY on the medium's properties (elasticity and inertia—for air, mainly temperature), NOT on amplitude or frequency. Doubling amplitude increases intensity ($I \\propto A^2$), not speed.",
      "calculatorTip": "Medium sets speed $v$; source sets $f$ and $A$. Changing $A$ changes loudness/energy, never speed.",
      "trap": "Choice A confuses speed with amplitude; Choice B confuses speed with intensity ($I \\propto A^2$); Choice C applies an arbitrary root factor."
    },
    {
      "id": "w2ph-087",
      "number": 87,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Wave Phase Difference & Path",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two points along a sinusoidal traveling wave are separated by a distance of $\\Delta x = \\frac{1}{4}\\lambda$ at a given instant. What is their **phase difference** $\\Delta\\phi$ in radians?",
      "choices": [
        "$2\\pi\\text{ rad}$ ($360^\\circ$)",
        "$\\pi\\text{ rad}$ ($180^\\circ$)",
        "$\\pi / 2\\text{ rad}$ ($90^\\circ$)",
        "$\\pi / 4\\text{ rad}$ ($45^\\circ$)"
      ],
      "answerIndex": 2,
      "solution": "One full wavelength $\\lambda$ corresponds to $2\\pi\\text{ rad}$. Thus $\\Delta\\phi = 2\\pi \\frac{\\Delta x}{\\lambda} = 2\\pi \\left(\\frac{1}{4}\\right) = \\frac{\\pi}{2}\\text{ rad}$.",
      "calculatorTip": "Phase difference = $2\\pi \\times (\\Delta x / \\lambda)$: quarter-wave = $2\\pi/4 = \\pi/2$.",
      "trap": "Choice B corresponds to $\\lambda/2$; Choice A corresponds to $1\\lambda$; Choice D uses $\\pi$ instead of $2\\pi$ for one full cycle."
    },
    {
      "id": "w2ph-088",
      "number": 88,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Speed of Sound Temperature Dependence",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Why does the speed of sound in an ideal gas increase when the gas temperature rises?",
      "choices": [
        "Faster-moving gas molecules transfer pressure disturbances more rapidly ($v \\propto \\sqrt{T}$).",
        "Higher temperature increases the frequency of the sound source.",
        "Warmer gas has higher density, which always speeds up sound.",
        "Sound waves are electromagnetic and accelerate in hot air."
      ],
      "answerIndex": 0,
      "solution": "In an ideal gas, $v = \\sqrt{\\gamma R T / M} \\propto \\sqrt{T}$ (in Kelvin): hotter molecules have higher thermal speeds, transmitting compressions faster.",
      "calculatorTip": "Use $v \\approx 331 + 0.6\\,T_C\\text{ m/s}$ (or $v \\propto \\sqrt{T_K}$): warmer air = faster sound.",
      "trap": "Choice C gets density backward (heating at constant $P$ actually lowers density!); Choice B forgets frequency is set by the source; Choice D misclassifies sound as EM."
    },
    {
      "id": "w2ph-089",
      "number": 89,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Concept/Twist",
      "twistType": "Electromagnetic Wave in Vacuum",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In a vacuum, how does the speed of a $100\\text{ MHz}$ FM radio wave compare to the speed of a $5 \\times 10^{14}\\text{ Hz}$ green light wave?",
      "choices": [
        "Green light travels faster because it carries higher-energy photons.",
        "The radio wave travels faster because its wavelength is longer.",
        "Both travel at the exact same speed $c = 3.0 \\times 10^8\\text{ m/s}$.",
        "Green light travels faster because its frequency is higher."
      ],
      "answerIndex": 2,
      "solution": "All electromagnetic waves—radio, microwaves, IR, visible, UV, X-rays, gamma—travel at the exact same speed $c = 3.0 \\times 10^8\\text{ m/s}$ in vacuum regardless of frequency or wavelength.",
      "calculatorTip": "In vacuum, $c$ is universal for ALL EM waves; higher $f$ simply means shorter $\\lambda = c/f$.",
      "trap": "Choice D and Choice A confuse photon energy ($hf$) with wave speed; Choice B confuses wavelength with speed."
    },
    {
      "id": "w2ph-090",
      "number": 90,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Computation",
      "twistType": "Closed-Open Pipe Fundamental",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A vertical tube closed at the bottom and open at the top has length **$0.85\\text{ m}$**. Taking the speed of sound in air as **$340\\text{ m/s}$**, what is its **fundamental frequency**?",
      "choices": [
        "$50\\text{ Hz}$",
        "$200\\text{ Hz}$",
        "$400\\text{ Hz}$",
        "$100\\text{ Hz}$"
      ],
      "answerIndex": 3,
      "solution": "For a closed-open pipe, $f_1 = \\frac{v}{4L} = \\frac{340}{4(0.85)} = \\frac{340}{3.40} = 100\\text{ Hz}$.",
      "calculatorTip": "Closed-open fundamental uses `4L` in the denominator: `340 ÷ (4 × 0.85) = 100 Hz`.",
      "trap": "Choice B uses $2L$ (open-open pipe formula); Choice C uses $L$ without the $4$; Choice A divides by $8L$."
    },
    {
      "id": "w2ph-091",
      "number": 91,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Computation",
      "twistType": "String Wave Speed & Frequency",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$0.80\\text{ m}$** wire of total mass **$0.016\\text{ kg}$** is stretched to a tension of **$180\\text{ N}$**. What is the speed of transverse waves along this wire?",
      "choices": [
        "$9{,}000\\text{ m/s}$",
        "$3.00\\text{ m/s}$",
        "$94.9\\text{ m/s}$",
        "$75.9\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "Linear mass density is $\\mu = \\frac{m}{L} = \\frac{0.016}{0.80} = 0.020\\text{ kg/m}$. Wave speed $v = \\sqrt{\\frac{T_s}{\\mu}} = \\sqrt{\\frac{180}{0.020}} = \\sqrt{9{,}000} \\approx 94.87\\text{ m/s} \\approx 94.9\\text{ m/s}$.",
      "calculatorTip": "Find $\\mu = m/L$ first (`0.016 / 0.80 = 0.02 kg/m`), then `sqrt(180 / 0.02) = sqrt(9000) = 94.9 m/s`.",
      "trap": "Choice B divides $180$ by $0.016$ without dividing by $L$ or misplaces decimal ($\\sqrt{9} = 3$); Choice A forgets the square root; Choice D multiplies by $0.80$ instead of dividing."
    },
    {
      "id": "w2ph-092",
      "number": 92,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Waves & Standing Waves",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves & Standing Waves"
      ],
      "category": "Computation",
      "twistType": "Open-Open Pipe Third Harmonic",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An organ pipe open at both ends is **$1.20\\text{ m}$** long in air where sound speed is **$348\\text{ m/s}$**. What is the frequency of its **$3\\text{rd}$ harmonic**?",
      "choices": [
        "$145\\text{ Hz}$",
        "$290\\text{ Hz}$",
        "$217.5\\text{ Hz}$",
        "$435\\text{ Hz}$"
      ],
      "answerIndex": 3,
      "solution": "For an open-open pipe, $f_n = n\\frac{v}{2L}$. With $n = 3$: $f_3 = 3\\left(\\frac{348}{2 \\times 1.20}\\right) = 3(145) = 435\\text{ Hz}$.",
      "calculatorTip": "Open-open uses `n * v / (2L)`: `3 × 348 ÷ 2.4 = 435 Hz`.",
      "trap": "Choice A is the fundamental $f_1$; Choice C uses the closed-open formula $3v/(4L)$; Choice B reports the 2nd harmonic $f_2$."
    },
    {
      "id": "w2ph-093",
      "number": 93,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Decibel +3 dB Doubling Rule",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "One loudspeaker produces a sound level of **$80\\text{ dB}$** at a listener's ear. If a second identical, incoherent loudspeaker is turned on at the same distance, what is the new sound level?",
      "choices": [
        "$86\\text{ dB}$",
        "$90\\text{ dB}$",
        "$83\\text{ dB}$",
        "$160\\text{ dB}$"
      ],
      "answerIndex": 2,
      "solution": "Adding a second identical incoherent source doubles the sound intensity ($I \\to 2I$). In decibels, $\\Delta\\beta = 10\\log_{10}(2) \\approx +3.01\\text{ dB}$, so $80 + 3 = 83\\text{ dB}$.",
      "calculatorTip": "Memorize: **$2\\times$ intensity = $+3\\text{ dB}$**; **$10\\times$ intensity = $+10\\text{ dB}$**. Never add dB values directly!",
      "trap": "Choice D blindly adds $80 + 80$; Choice B adds $+10\\text{ dB}$ (which requires 10 speakers, not 2!); Choice A adds $+6\\text{ dB}$ (which is $4\\times$ intensity)."
    },
    {
      "id": "w2ph-094",
      "number": 94,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Distance Doubling -6 dB Rule",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An outdoor alarm behaves as a point source radiating uniformly in all directions. If you walk from **$10\\text{ m}$** away to **$20\\text{ m}$** away, how does the decibel sound level change?",
      "choices": [
        "It drops by half.",
        "It drops by $3\\text{ dB}$.",
        "It drops by $12\\text{ dB}$.",
        "It drops by $6\\text{ dB}$."
      ],
      "answerIndex": 3,
      "solution": "By the inverse-square law $I = \\frac{P}{4\\pi r^2}$, doubling distance ($r \\to 2r$) cuts intensity to $1/4$. In dB: $\\Delta\\beta = 10\\log_{10}(1/4) \\approx -6.02\\text{ dB}$.",
      "calculatorTip": "Doubling distance from a point source cuts $I$ by $4$, which ALWAYS drops $\\beta$ by **`6 dB`**!",
      "trap": "Choice B forgets the square in $1/r^2$ (cutting $I$ by $2 \\to -3\\text{ dB}$); Choice A applies linear halving to dB; Choice C quadruples $3\\text{ dB}$."
    },
    {
      "id": "w2ph-095",
      "number": 95,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Sound Intensity Formula Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A student's formula sheet prints $\\text{Sound Intensity} = \\text{Power} / \\text{Time}$. Why is this formula dimensionally wrong, and what is the correct definition?",
      "choices": [
        "Power/Time has units $\\text{J}$; sound intensity is $\\text{Energy} / \\text{Time}$ ($\\text{W}$).",
        "Sound intensity is $\\text{Force} / \\text{Time}$ ($\\text{N/s}$).",
        "Power/Time has units $\\text{W/s}$; sound intensity is $\\text{Power} / \\text{Area}$ ($\\text{W/m}^2$).",
        "Sound intensity is $\\text{Power} \\times \\text{Area}$ ($\\text{W}\\cdot\\text{m}^2$)."
      ],
      "answerIndex": 2,
      "solution": "Intensity measures power flowing per unit cross-sectional area perpendicular to the wave: $I = P / A$ in $\\text{W/m}^2$ (for a point source, $I = \\frac{P}{4\\pi r^2}$).",
      "calculatorTip": "Watch out for that notes typo! Sound intensity is **Power / Area** ($\\text{W/m}^2$), NEVER Power / Time.",
      "trap": "Choice A defines power itself; Choice D multiplies by area instead of dividing; Choice B gives an unrelated unit."
    },
    {
      "id": "w2ph-096",
      "number": 96,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Doppler Effect: Approaching vs Receding",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An ambulance siren emits a constant $800\\text{ Hz}$ tone. As the ambulance approaches you at high speed, passes you, and speeds away, what do you hear?",
      "choices": [
        "A lower pitch while approaching and a higher pitch while receding.",
        "A pitch that climbs continuously higher as it approaches and drops continuously lower after it passes.",
        "The exact same $800\\text{ Hz}$ pitch, only louder as it gets closer.",
        "A constant higher pitch while approaching, dropping suddenly to a constant lower pitch while receding."
      ],
      "answerIndex": 3,
      "solution": "At constant approach speed $v_s$, the Doppler formula $f' = f\\frac{v}{v - v_s}$ gives a **constant** higher frequency until it passes you, then switches to a **constant** lower frequency $f\\frac{v}{v + v_s}$ as it recedes. (Only loudness changes smoothly as $1/r^2$.)",
      "calculatorTip": "Constant speed = constant Doppler-shifted pitch! It doesn't keep rising while approaching.",
      "trap": "Choice B confuses rising loudness with rising pitch; Choice A reverses approach and recession signs; Choice C ignores the Doppler shift."
    },
    {
      "id": "w2ph-097",
      "number": 97,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Doppler Source vs Observer Asymmetry",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In air (sound speed $v$), compare two cases with the same relative speed $u$: (1) source moves toward stationary observer at $u$, vs. (2) observer moves toward stationary source at $u$. Which yields the higher observed frequency?",
      "choices": [
        "Moving source ($f \\frac{v}{v - u}$) gives a slightly higher frequency than moving observer ($f \\frac{v + u}{v}$).",
        "Moving source gives a lower frequency because wavefronts stretch behind it.",
        "Both yield the exact same frequency because only relative speed matters.",
        "Moving observer gives a higher frequency because it meets more wavefronts."
      ],
      "answerIndex": 0,
      "solution": "Compare $\\frac{v}{v-u} = \\frac{1}{1 - u/v} = 1 + \\frac{u}{v} + \\left(\\frac{u}{v}\\right)^2 + \\dots$ against $\\frac{v+u}{v} = 1 + \\frac{u}{v}$. Moving source is strictly larger (and blows up as $u \\to v$, creating a sonic boom!).",
      "calculatorTip": "For sound in a medium (unlike light in vacuum!), source motion and observer motion are NOT symmetric: $1/(1 - u/v) > 1 + u/v$.",
      "trap": "Choice D reverses the inequality; Choice C confuses acoustic Doppler with relativistic light Doppler; Choice B looks behind the source instead of ahead."
    },
    {
      "id": "w2ph-098",
      "number": 98,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Beat Frequency Tuning Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A piano tuner strikes a $440\\text{ Hz}$ tuning fork together with a piano string and hears **$4\\text{ beats per second}$**. What can the tuner conclude about the piano string's frequency?",
      "choices": [
        "It is definitely $444\\text{ Hz}$.",
        "It is either $438\\text{ Hz}$ or $442\\text{ Hz}$.",
        "It is either $436\\text{ Hz}$ or $444\\text{ Hz}$.",
        "It is definitely $436\\text{ Hz}$."
      ],
      "answerIndex": 2,
      "solution": "Beat frequency is the absolute difference $f_{\\text{beat}} = |f_1 - f_2| = 4\\text{ Hz}$, so $f_{\\text{string}} = 440 \\pm 4\\text{ Hz}$, meaning either $436\\text{ Hz}$ or $444\\text{ Hz}$. (Tightening the string tests which one!)",
      "calculatorTip": "Beat frequency $|f_1 - f_2|$ NEVER tells you which frequency is higher—there are ALWAYS two possibilities: $f_0 \\pm f_{\\text{beat}}$.",
      "trap": "Choice A and Choice D assume a single sign without checking; Choice B halves the beat frequency."
    },
    {
      "id": "w2ph-099",
      "number": 99,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Echo Distance Half-Time Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A sonar pulse sent straight down from a boat reflects off the seafloor and returns **$2.4\\text{ s}$** later. Why must you multiply the sound speed by **$1.2\\text{ s}$** (half the time) to find the water depth?",
      "choices": [
        "Because sonar waves lose half their wavelength on reflection.",
        "Because sound travels twice as fast downward as upward.",
        "Because water depth equals half the acoustic wavelength.",
        "Because $2.4\\text{ s}$ is the round-trip time (down and back up)."
      ],
      "answerIndex": 3,
      "solution": "An echo travels to the target and back ($2d = v\\,t_{\\text{echo}}$), so the one-way depth is $d = \\frac{1}{2} v\\,t_{\\text{echo}}$.",
      "calculatorTip": "Always divide echo/radar/sonar time by `2` before multiplying by speed!",
      "trap": "Choice B, Choice A, and Choice C invent false physical effects instead of the round-trip geometry."
    },
    {
      "id": "w2ph-100",
      "number": 100,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Reference Threshold of Hearing",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In the decibel formula $\\beta = 10\\log_{10}(I / I_0)$, what does $I_0 = 10^{-12}\\text{ W/m}^2$ represent, and what decibel level corresponds to $I = I_0$?",
      "choices": [
        "The reference intensity at $1\\text{ W/m}^2$; $\\beta = 10\\text{ dB}$.",
        "The threshold of pain; $\\beta = 120\\text{ dB}$.",
        "The standard threshold of human hearing; $\\beta = 0\\text{ dB}$.",
        "Complete absence of sound energy ($I = 0$); $\\beta = 0\\text{ dB}$."
      ],
      "answerIndex": 2,
      "solution": "$I_0 = 10^{-12}\\text{ W/m}^2$ is the standard threshold of hearing. When $I = I_0$, $\\beta = 10\\log_{10}(1) = 0\\text{ dB}$. Note that $0\\text{ dB}$ does NOT mean zero sound energy!",
      "calculatorTip": "$0\\text{ dB}$ means $I = I_0 = 10^{-12}\\text{ W/m}^2$, NOT $I = 0$! (Sounds quieter than $I_0$ even have negative dB.)",
      "trap": "Choice B is $I = 1\\text{ W/m}^2$; Choice D mistakes $0\\text{ dB}$ for $0\\text{ W/m}^2$; Choice A confuses $I_0$ with $1\\text{ W/m}^2$."
    },
    {
      "id": "w2ph-101",
      "number": 101,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Sonic Boom Mach Cone Angle",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A supersonic jet flies horizontally at Mach $2.0$ ($v_s = 2 v_{\\text{sound}}$). What is the half-angle $\\theta$ of its conical shock wave (Mach cone)?",
      "choices": [
        "$15^\\circ$",
        "$30^\\circ$",
        "$60^\\circ$",
        "$45^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "The Mach cone half-angle satisfies $\\sin\\theta = \\frac{v_{\\text{sound}}}{v_s} = \\frac{1}{\\text{Mach}} = \\frac{1}{2} \\implies \\theta = 30^\\circ$.",
      "calculatorTip": "Remember `sin(theta) = 1 / Mach`: Mach 2 $\\to \\sin\\theta = 0.5 \\to 30^\\circ$.",
      "trap": "Choice C uses $\\cos\\theta = 1/2$ instead of $\\sin\\theta = 1/2$; Choice D uses $\\tan\\theta = 1$; Choice A halves $30^\\circ$."
    },
    {
      "id": "w2ph-102",
      "number": 102,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Concept/Twist",
      "twistType": "Decibel Difference Ratio",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Machine A produces **$75\\text{ dB}$** and Machine B produces **$95\\text{ dB}$** at the same distance. How many times greater is Machine B's sound intensity $I_B$ compared to $I_A$?",
      "choices": [
        "$1{,}000$ times",
        "$20$ times",
        "$2$ times",
        "$100$ times"
      ],
      "answerIndex": 3,
      "solution": "The difference is $\\Delta\\beta = 95 - 75 = 20\\text{ dB}$. Since every $+10\\text{ dB}$ multiplies intensity by $10$, $+20\\text{ dB}$ multiplies intensity by $10^{20/10} = 10^2 = 100$.",
      "calculatorTip": "Intensity ratio = `10^(delta_dB / 10)`: `+20 dB` $\\to$ `10^2 = 100×`!",
      "trap": "Choice B reports the dB difference itself; Choice C divides $20/10$; Choice A uses $+30\\text{ dB}$ ($10^3$)."
    },
    {
      "id": "w2ph-103",
      "number": 103,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Computation",
      "twistType": "Decibel Level from Power & Distance",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An omnidirectional siren radiates **$4\\pi \\times 10^{-2}\\text{ W}$** of acoustic power. What is the decibel sound level at a distance of **$10\\text{ m}$**? ($I_0 = 10^{-12}\\text{ W/m}^2$)",
      "choices": [
        "$90\\text{ dB}$",
        "$70\\text{ dB}$",
        "$80\\text{ dB}$",
        "$100\\text{ dB}$"
      ],
      "answerIndex": 2,
      "solution": "Intensity $I = \\frac{P}{4\\pi r^2} = \\frac{4\\pi \\times 10^{-2}}{4\\pi (10)^2} = 10^{-4}\\text{ W/m}^2$. Decibel level $\\beta = 10\\log_{10}\\left(\\frac{10^{-4}}{10^{-12}}\\right) = 10\\log_{10}(10^8) = 80\\text{ dB}$.",
      "calculatorTip": "Cancel $4\\pi$ cleanly: $I = 10^{-2} / 10^2 = 10^{-4}$, then $10\\log_{10}(10^{-4}/10^{-12}) = 80\\text{ dB}$.",
      "trap": "Choice D forgets $r^2 = 100$ ($I = 10^{-2}$); Choice A uses $r = 10$ without squaring; Choice B miscounts the exponent as $10^7$."
    },
    {
      "id": "w2ph-104",
      "number": 104,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Computation",
      "twistType": "Doppler Approaching Source Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A train horn emits **$510\\text{ Hz}$** while approaching a stationary rail worker at **$34\\text{ m/s}$**. Taking sound speed in air as **$340\\text{ m/s}$**, what frequency does the worker hear?",
      "choices": [
        "$561\\text{ Hz}$",
        "$459\\text{ Hz}$",
        "$567\\text{ Hz}$",
        "$464\\text{ Hz}$"
      ],
      "answerIndex": 2,
      "solution": "Approaching source compresses wavefronts: $f' = f\\left(\\frac{v}{v - v_s}\\right) = 510\\left(\\frac{340}{340 - 34}\\right) = 510\\left(\\frac{340}{306}\\right) = 510\\left(\\frac{10}{9}\\right) = 566.7\\text{ Hz} \\approx 567\\text{ Hz}$.",
      "calculatorTip": "Approaching = higher pitch = smaller denominator `(v - v_s)`: `510 × 340 ÷ 306 = 566.7 Hz`.",
      "trap": "Choice D uses $v + v_s$ (receding source); Choice A uses the moving-observer formula $f(v+u)/v$; Choice B uses $f(v-u)/v$."
    },
    {
      "id": "w2ph-105",
      "number": 105,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Computation",
      "twistType": "Beat Frequency & Tension Tuning",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two guitar strings are plucked together and produce **$3\\text{ beats/s}$**. String A is known to be **$330\\text{ Hz}$**. When String B is tightened slightly, the beat frequency increases to **$5\\text{ beats/s}$**. What was String B's initial frequency?",
      "choices": [
        "$333\\text{ Hz}$",
        "$335\\text{ Hz}$",
        "$327\\text{ Hz}$",
        "$325\\text{ Hz}$"
      ],
      "answerIndex": 0,
      "solution": "Initially String B was $330 \\pm 3\\text{ Hz}$ ($327$ or $333\\text{ Hz}$). Tightening raises String B's frequency. Since raising $f_B$ increased the beat gap from $3$ to $5\\text{ Hz}$, $f_B$ must already have been above $330\\text{ Hz}$, i.e., **$333\\text{ Hz}$** (moving to $335\\text{ Hz}$).",
      "calculatorTip": "Tightening raises $f_B$: if beats get FASTER, $f_B$ is moving AWAY from $f_A$ (so $f_B > f_A \\implies 330 + 3 = 333\\text{ Hz}$).",
      "trap": "Choice C would move closer to $330\\text{ Hz}$ (decreasing beats) when tightened; Choice B and Choice D report the final frequencies instead of the initial one."
    },
    {
      "id": "w2ph-106",
      "number": 106,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Acoustics, Doppler & Beats",
      "path": [
        "ESAS",
        "Physics 2",
        "Acoustics, Doppler & Beats"
      ],
      "category": "Computation",
      "twistType": "Acoustic Power from Decibel Level",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "At **$5.0\\text{ m}$** from a small speaker, the sound level is **$90\\text{ dB}$** ($I_0 = 10^{-12}\\text{ W/m}^2$). Assuming uniform spherical radiation, what acoustic power does the speaker emit?",
      "choices": [
        "$3.14\\text{ W}$",
        "$0.0785\\text{ W}$",
        "$0.0250\\text{ W}$",
        "$0.314\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "From $\\beta = 90\\text{ dB}$, $I = I_0 \\times 10^9 = 10^{-3}\\text{ W/m}^2$. Total power $P = I(4\\pi r^2) = 10^{-3} \\times 4\\pi(5.0)^2 = 10^{-3} \\times 100\\pi = 0.1\\pi \\approx 0.314\\text{ W}$.",
      "calculatorTip": "`90 dB` $\\to$ `10^-3 W/m²`, multiply by sphere area `4π(5)² = 100π`: `0.1π = 0.314 W`.",
      "trap": "Choice B uses $\\pi r^2$ instead of $4\\pi r^2$; Choice A uses $100\\text{ dB}$ ($10^{-2}$); Choice C omits $4\\pi$."
    },
    {
      "id": "w2ph-107",
      "number": 107,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Plane Mirror Minimum Height",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A $1.80\\text{ m}$ tall engineer stands in front of a vertical flat wall mirror. What is the **minimum vertical height** of mirror needed so she can see her entire body from head to toe?",
      "choices": [
        "$1.80\\text{ m}$",
        "$1.20\\text{ m}$",
        "$0.90\\text{ m}$",
        "$0.45\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "By the law of reflection ($\\theta_i = \\theta_r$), light from her toes reflects halfway up to her eyes, and light from the top of her head reflects halfway down to her eyes. Thus the required mirror height is **exactly half her height** ($1.80 / 2 = 0.90\\text{ m}$), independent of distance!",
      "calculatorTip": "Minimum flat mirror height = **half** the person's height (`H/2`), regardless of how far they stand from the mirror!",
      "trap": "Choice A assumes a 1:1 mirror size; Choice D divides by $4$; Choice B picks an arbitrary fraction."
    },
    {
      "id": "w2ph-108",
      "number": 108,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Moving Plane Mirror Image Speed",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A man stands still while a flat vertical mirror moves toward him at **$1.5\\text{ m/s}$**. How fast does his image move toward him?",
      "choices": [
        "$0.75\\text{ m/s}$",
        "$1.5\\text{ m/s}$",
        "$3.0\\text{ m/s}$",
        "$6.0\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "If the man is at $x = 0$ and the mirror is at distance $d(t)$, his virtual image is at $x_{\\text{img}} = 2\\,d(t)$. Differentiating gives $v_{\\text{img}} = 2\\,v_{\\text{mirror}} = 2(1.5) = 3.0\\text{ m/s}$.",
      "calculatorTip": "When a plane mirror moves at $v_m$ toward a stationary object, the image approaches at **`2 × v_m`**!",
      "trap": "Choice B forgets the factor of $2$ from $x_{\\text{img}} = 2d$; Choice A halves instead of doubling; Choice D quadruples."
    },
    {
      "id": "w2ph-109",
      "number": 109,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Convex Mirror Image Nature",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Why are passenger-side automotive side-view mirrors always **convex** rather than concave or flat?",
      "choices": [
        "A convex mirror magnifies distant vehicles so they appear closer than they are.",
        "A convex mirror always forms a diminished, upright virtual image with a wider field of view.",
        "A convex mirror eliminates all spherical aberration for parallel rays.",
        "A convex mirror forms a real, inverted image that is easier to focus on."
      ],
      "answerIndex": 1,
      "solution": "For any real object in front of a diverging (convex) mirror ($f < 0$), $s' < 0$ and $0 < m < 1$: the image is ALWAYS **virtual, upright, and smaller** (hence 'objects in mirror are closer than they appear'), giving a much wider field of view.",
      "calculatorTip": "Convex mirror (and concave lens) for a real object ALWAYS gives **U**pright, **V**irtual, **S**maller (**UVS**).",
      "trap": "Choice A describes a concave makeup mirror ($s < f$); Choice D describes a concave mirror with $s > f$; Choice C is false (only parabolic mirrors remove spherical aberration for axial rays)."
    },
    {
      "id": "w2ph-110",
      "number": 110,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Converging Lens Inside Focal Point",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A stamp collector holds a **converging (magnifying) lens** of focal length $f = +10\\text{ cm}$ at a distance of $s = 6\\text{ cm}$ from a stamp. What kind of image is formed?",
      "choices": [
        "Virtual, upright, and enlarged",
        "Real, inverted, and enlarged",
        "Real, upright, and diminished",
        "Virtual, inverted, and diminished"
      ],
      "answerIndex": 0,
      "solution": "When $s < f$ for a converging lens, $\\frac{1}{s'} = \\frac{1}{10} - \\frac{1}{6} = -\\frac{1}{15} \\implies s' = -15\\text{ cm} < 0$ (virtual) and $m = -s'/s = +2.5 > 1$ (upright and enlarged).",
      "calculatorTip": "Inside $f$ ($s < f$), a converging lens (or concave mirror) acts as a magnifier: **virtual, upright, enlarged**!",
      "trap": "Choice B happens when $f < s < 2f$; Choice C mixes real with upright; Choice D mixes virtual with inverted."
    },
    {
      "id": "w2ph-111",
      "number": 111,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Half-Covered Lens Brightness Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A converging lens projects a sharp, full image of a candle onto a screen. If you cover the **top half** of the lens with opaque black cardboard, what happens to the image on the screen?",
      "choices": [
        "Only the top half of the candle image appears on the screen.",
        "Only the bottom half of the candle image appears on the screen.",
        "The entire candle image remains visible, but it becomes half as bright.",
        "The image disappears completely because parallel rays are blocked."
      ],
      "answerIndex": 2,
      "solution": "Every point on the candle sends light rays through **every** part of the lens to reach its corresponding image point. Blocking half the lens cuts the light flux (brightness) in half, while the remaining half still forms the **complete** image!",
      "calculatorTip": "Covering half a lens dims the whole image (`50%` brightness)—it NEVER slices off half the image!",
      "trap": "Choice B and Choice A wrongly assume one-to-one spatial blocking (only true right at the object/image plane); Choice D ignores the open bottom half."
    },
    {
      "id": "w2ph-112",
      "number": 112,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Myopia Corrective Lens Sign",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A nearsighted (myopic) student cannot clearly see distant road signs because her eye focuses parallel rays **in front of** the retina. What type of eyeglass lens corrects this?",
      "choices": [
        "A converging (convex) lens with positive diopter power",
        "A cylindrical lens with positive spherical power",
        "A plane glass plate with zero optical power",
        "A diverging (concave) lens with negative diopter power"
      ],
      "answerIndex": 3,
      "solution": "Myopia over-converges light in front of the retina, so a **diverging (concave) lens** ($f < 0$, negative diopters) spreads incoming rays slightly before they enter the eye, pushing the focus back onto the retina.",
      "calculatorTip": "**Myopia** = focuses too soon = needs **diverging** (`-` diopters); **Hyperopia** = focuses too far = needs **converging** (`+` diopters).",
      "trap": "Choice A corrects farsightedness (hyperopia); Choice C provides no refraction; Choice B corrects astigmatism, not simple myopia."
    },
    {
      "id": "w2ph-113",
      "number": 113,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Submerged Glass Lens Focal Length",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A glass converging lens ($n_{\\text{glass}} = 1.50$) has focal length $f_{\\text{air}} = +20\\text{ cm}$ in air ($n = 1.00$). If it is submerged in water ($n_{\\text{water}} = 1.33$), what happens to its focal length?",
      "choices": [
        "It remains converging, but its focal length becomes much longer ($f_{\\text{water}} > 20\\text{ cm}$).",
        "It turns into a diverging lens with negative focal length.",
        "It stays exactly $+20\\text{ cm}$ because curvature did not change.",
        "It becomes shorter ($f_{\\text{water}} < 20\\text{ cm}$) because water slows light down."
      ],
      "answerIndex": 0,
      "solution": "By the lensmaker's equation, $\\frac{1}{f} = \\left(\\frac{n_{\\text{lens}}}{n_{\\text{med}}} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. In water, the index contrast drops from $(1.50/1.00 - 1) = 0.50$ to $(1.50/1.33 - 1) \\approx 0.128$, making $1/f$ roughly $4\\times$ smaller and $f$ roughly $4\\times$ **longer**!",
      "calculatorTip": "Smaller index difference $\\implies$ weaker bending $\\implies$ **longer** focal length! (Still converging as long as $n_{\\text{lens}} > n_{\\text{med}}$.)",
      "trap": "Choice C ignores the surrounding medium $n_{\\text{med}}$; Choice D assumes slower light bends more; Choice B only happens if $n_{\\text{med}} > n_{\\text{lens}}$."
    },
    {
      "id": "w2ph-114",
      "number": 114,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Real vs Virtual Image Screen Test",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Which statement correctly distinguishes a **real image** from a **virtual image**?",
      "choices": [
        "Virtual images cannot be seen by the human eye or photographed by a camera.",
        "Light rays actually converge at a real image so it can be projected onto a screen; virtual rays only appear to diverge from behind the optic.",
        "Real images are always upright, whereas virtual images are always inverted.",
        "Real images can only be formed by lenses, whereas mirrors only form virtual images."
      ],
      "answerIndex": 1,
      "solution": "At a real image, light rays physically intersect ($s' > 0$) and can illuminate a screen. At a virtual image ($s' < 0$), rays only trace backward to a perceived origin—though your eye's lens or a camera CAN focus those diverging rays onto a retina/sensor!",
      "calculatorTip": "Real = rays truly meet (can hit a screen); Virtual = rays only appear to come from there (eye/camera can still see it!).",
      "trap": "Choice C reverses upright/inverted (single-optic real images are inverted, virtual are upright); Choice D forgets concave mirrors form real images; Choice A forgets our eyes see virtual images every day in bathroom mirrors."
    },
    {
      "id": "w2ph-115",
      "number": 115,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Spherical Mirror Radius vs Focal Length",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A spherical concave mirror is submerged in clear oil ($n = 1.50$). How does its focal length $f = R/2$ change compared to in air?",
      "choices": [
        "It increases by a factor of $1.50$.",
        "It does not change at all because reflection depends only on geometry.",
        "It becomes negative because oil is denser than air.",
        "It decreases by a factor of $1.50$."
      ],
      "answerIndex": 1,
      "solution": "Reflection obeys $\\theta_i = \\theta_r$ regardless of refractive index $n$, so a mirror's focal length $f = R/2$ depends **only** on its radius of curvature $R$, NOT on the surrounding medium!",
      "calculatorTip": "Lenses depend on $n_{\\text{lens}}/n_{\\text{med}}$; **mirrors** NEVER depend on $n$!",
      "trap": "Choice A, Choice D, and Choice C mistakenly apply the lensmaker's refractive-index dependence to a mirror."
    },
    {
      "id": "w2ph-116",
      "number": 116,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Illuminance Cosine Law & Typo Fix",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A small streetlamp of luminous intensity $I$ (in candelas) hangs at slant distance $s$ from a flat pavement point, with light hitting the pavement at angle $\\theta$ from the vertical normal. What is the horizontal illuminance $E$?",
      "choices": [
        "$E = \\dfrac{I}{s^2}\\sin\\theta$",
        "$E = \\dfrac{1}{s^2}\\cos\\theta$",
        "$E = \\dfrac{I}{s}\\cos\\theta$",
        "$E = \\dfrac{I}{s^2}\\cos\\theta$"
      ],
      "answerIndex": 3,
      "solution": "Point-source illuminance obeys the inverse-square law times Lambert's cosine factor: $E = \\frac{I}{s^2}\\cos\\theta$ (measured in lux $= \\text{lm/m}^2$). Note that $I$ is luminous intensity in candelas, NOT the number $1$!",
      "calculatorTip": "Watch out for the printed typo `1/s² cos θ` in old handouts—it MUST have capital **`I`** (candelas) in the numerator!",
      "trap": "Choice B repeats the `1` typo (which is dimensionally wrong!); Choice A uses $\\sin\\theta$ instead of $\\cos\\theta$ from the normal; Choice C omits the square in $1/s^2$."
    },
    {
      "id": "w2ph-117",
      "number": 117,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Concept/Twist",
      "twistType": "Minimum Object-to-Real-Image Distance",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "For a thin converging lens of focal length $f > 0$, what is the **minimum possible distance** $D = s + s'$ between a real object and its **real image** on a screen?",
      "choices": [
        "$3 f$",
        "$4 f$",
        "$2 f$",
        "$f$"
      ],
      "answerIndex": 1,
      "solution": "Since $s' = \\frac{sf}{s-f}$, total separation is $D(s) = s + \\frac{sf}{s-f} = \\frac{s^2}{s-f}$. Setting $dD/ds = 0$ gives $s = 2f$ and $s' = 2f$, so $D_{\\min} = 2f + 2f = 4f$!",
      "calculatorTip": "Symmetric $2f$ setup ($s = s' = 2f$, $m = -1$) gives the minimum screen-to-object distance: **`4f`**!",
      "trap": "Choice C is the single-side distance $s = 2f$; Choice D is the focal length; Choice A underestimates the sum."
    },
    {
      "id": "w2ph-118",
      "number": 118,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Computation",
      "twistType": "Thin Converging Lens Image & Magnification",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An object is placed **$30\\text{ cm}$** in front of a converging lens of focal length **$f = +10\\text{ cm}$**. Where does the image form, and what is its lateral magnification $m$?",
      "choices": [
        "$s' = +7.5\\text{ cm}$, $m = -0.25$",
        "$s' = -15\\text{ cm}$, $m = +0.50$",
        "$s' = +15\\text{ cm}$, $m = -0.50$",
        "$s' = +15\\text{ cm}$, $m = +0.50$"
      ],
      "answerIndex": 2,
      "solution": "Using $\\frac{1}{s'} = \\frac{1}{f} - \\frac{1}{s} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} = \\frac{1}{15}$, so $s' = +15\\text{ cm}$ (real). Lateral magnification $m = -\\frac{s'}{s} = -\\frac{15}{30} = -0.50$ (inverted, half-size).",
      "calculatorTip": "`1/s' = 1/10 - 1/30 = 1/15` $\\to$ `s' = +15 cm`, and `m = -s'/s = -15/30 = -0.50`.",
      "trap": "Choice A adds $\\frac{1}{10} + \\frac{1}{30}$ instead of subtracting; Choice B reverses $1/s - 1/f$; Choice D drops the minus sign in $m = -s'/s$."
    },
    {
      "id": "w2ph-119",
      "number": 119,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Computation",
      "twistType": "Concave Mirror Magnified Real Image",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A concave mirror has a radius of curvature **$R = 24\\text{ cm}$**. An object is placed **$18\\text{ cm}$** in front of the mirror. Where does the image form?",
      "choices": [
        "$s' = +10.3\\text{ cm}$ (real, in front of mirror)",
        "$s' = +72\\text{ cm}$ (real, in front of mirror)",
        "$s' = +36\\text{ cm}$ (real, in front of mirror)",
        "$s' = -36\\text{ cm}$ (virtual, behind mirror)"
      ],
      "answerIndex": 2,
      "solution": "Focal length is $f = R/2 = +12\\text{ cm}$. Then $\\frac{1}{s'} = \\frac{1}{12} - \\frac{1}{18} = \\frac{3 - 2}{36} = \\frac{1}{36} \\implies s' = +36\\text{ cm}$ (real, inverted, $2\\times$ magnified).",
      "calculatorTip": "Remember `f = R/2 = 12 cm` first! Then `1/s' = 1/12 - 1/18 = 1/36` $\\to$ `s' = +36 cm`.",
      "trap": "Choice B forgets to halve $R$ ($f = 24\\text{ cm}$); Choice D flips the sign; Choice A adds $1/12 + 1/18$."
    },
    {
      "id": "w2ph-120",
      "number": 120,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Computation",
      "twistType": "Myopia Diopter Prescription",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A nearsighted person's far point is **$50\\text{ cm}$** (they cannot focus clearly beyond $0.50\\text{ m}$). What eyeglass lens power in **diopters** allows them to see distant objects clearly?",
      "choices": [
        "$-2.0\\text{ D}$",
        "$-0.020\\text{ D}$",
        "$-0.50\\text{ D}$",
        "$+2.0\\text{ D}$"
      ],
      "answerIndex": 0,
      "solution": "To image an object at $s = \\infty$ at the eye's far point $s' = -0.50\\text{ m}$ (virtual), $\\frac{1}{f} = \\frac{1}{\\infty} + \\frac{1}{-0.50} = -2.0\\text{ m}^{-1} = -2.0\\text{ D}$.",
      "calculatorTip": "Convert far point to **meters** first (`0.50 m`), then `P = -1 / 0.50 = -2.0 D`!",
      "trap": "Choice D uses positive power (for hyperopia); Choice C forgets to take the reciprocal; Choice B forgets to convert cm to meters ($1/-50$)."
    },
    {
      "id": "w2ph-121",
      "number": 121,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Computation",
      "twistType": "Diverging Lens Image Location",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An object is placed **$20\\text{ cm}$** in front of a diverging lens of focal length **$f = -20\\text{ cm}$**. Where is the image located?",
      "choices": [
        "At infinity ($\\infty$)",
        "$-40\\text{ cm}$ (virtual, same side as object)",
        "$+10\\text{ cm}$ (real, opposite side)",
        "$-10\\text{ cm}$ (virtual, same side as object)"
      ],
      "answerIndex": 3,
      "solution": "Apply $\\frac{1}{s'} = \\frac{1}{f} - \\frac{1}{s} = \\frac{1}{-20} - \\frac{1}{20} = -\\frac{2}{20} = -\\frac{1}{10} \\implies s' = -10\\text{ cm}$ (virtual, upright, $m = +0.5$).",
      "calculatorTip": "Diverging lens ALWAYS has negative $f$: `1/(-20) - 1/20 = -1/10` $\\to$ `-10 cm`.",
      "trap": "Choice C drops the negative sign on $f$; Choice A uses $f = +20\\text{ cm}$ giving $1/20 - 1/20 = 0$; Choice B adds distances directly."
    },
    {
      "id": "w2ph-122",
      "number": 122,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Geometric Optics: Mirrors & Thin Lenses",
      "path": [
        "ESAS",
        "Physics 2",
        "Geometric Optics: Mirrors & Thin Lenses"
      ],
      "category": "Computation",
      "twistType": "Horizontal Surface Illuminance",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$400\\text{ cd}$** point lamp hangs **$4.0\\text{ m}$** directly above a workbench, and illuminates a point **$3.0\\text{ m}$** horizontally away from the point directly beneath the lamp. What is the **horizontal illuminance** $E$ at that point?",
      "choices": [
        "$12.8\\text{ lx}$",
        "$9.6\\text{ lx}$",
        "$16.0\\text{ lx}$",
        "$25.0\\text{ lx}$"
      ],
      "answerIndex": 0,
      "solution": "Slant distance is $s = \\sqrt{4.0^2 + 3.0^2} = 5.0\\text{ m}$, and $\\cos\\theta = \\frac{h}{s} = \\frac{4.0}{5.0} = 0.80$. Thus $E = \\frac{I}{s^2}\\cos\\theta = \\frac{400}{5.0^2}(0.80) = 16 \\times 0.80 = 12.8\\text{ lx}$.",
      "calculatorTip": "3-4-5 triangle! `s = 5 m`, `cos(theta) = 4/5 = 0.8`, so `E = (400 / 25) × 0.8 = 12.8 lx`.",
      "trap": "Choice C omits the $\\cos\\theta$ factor; Choice B uses $\\sin\\theta = 3/5 = 0.6$ instead of $\\cos\\theta$; Choice D divides by $h^2 = 16$ without $\\cos\\theta$."
    },
    {
      "id": "w2ph-123",
      "number": 123,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Total Internal Reflection Condition",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Under what condition can **total internal reflection (TIR)** occur at the boundary between two transparent media?",
      "choices": [
        "Light strikes the boundary exactly along the normal ($\\theta_1 = 0^\\circ$).",
        "Light travels from higher to lower refractive index ($n_1 > n_2$) at any angle.",
        "Light travels from higher to lower refractive index ($n_1 > n_2$) at an angle $\\theta_1 \\ge \\theta_c$.",
        "Light travels from lower to higher refractive index ($n_1 < n_2$) at any angle."
      ],
      "answerIndex": 2,
      "solution": "TIR requires TWO conditions: (1) light must be inside the optically **denser** medium heading toward a **rarer** medium ($n_1 > n_2$, so it bends away from the normal), and (2) the incidence angle $\\theta_1$ must exceed the critical angle $\\theta_c = \\arcsin(n_2/n_1)$.",
      "calculatorTip": "TIR = **Slow-to-Fast** ($n_1 > n_2$) AND **$\\theta_1 \\ge \\theta_c$** (never happens from air into glass/water!).",
      "trap": "Choice D reverses the $n_1, n_2$ condition (air $\\to$ glass can NEVER have TIR); Choice B ignores the critical angle threshold; Choice A gives $0^\\circ$ where almost all light transmits."
    },
    {
      "id": "w2ph-124",
      "number": 124,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Bending Toward vs Away from Normal",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A laser beam passes from air ($n_1 = 1.00$) into glass ($n_2 = 1.50$) at a $40^\\circ$ angle of incidence. How do the ray's angle and wavelength change inside the glass?",
      "choices": [
        "It bends toward the normal ($\\theta_2 < 40^\\circ$) and its wavelength decreases.",
        "It bends away from the normal ($\\theta_2 > 40^\\circ$) and its wavelength increases.",
        "It bends toward the normal ($\\theta_2 < 40^\\circ$) and its frequency decreases.",
        "It continues straight without bending because air and glass are transparent."
      ],
      "answerIndex": 0,
      "solution": "Entering a higher-$n$ medium slows light ($v = c/n$), so Snell's law $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ forces $\\theta_2 < \\theta_1$ (bends **toward** the normal). Frequency $f$ stays constant, so $\\lambda_n = \\lambda_0 / n$ decreases.",
      "calculatorTip": "**Higher $n$** = slower speed, shorter $\\lambda$, **smaller $\\theta$** (closer to normal); frequency $f$ NEVER changes!",
      "trap": "Choice B applies the dense-to-rare rule backward; Choice C wrongly changes frequency $f$; Choice D ignores the index change."
    },
    {
      "id": "w2ph-125",
      "number": 125,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Apparent Depth Illusion",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "When you look straight down into a clear swimming pool of water ($n = 1.33$), why does the pool bottom appear **shallower** than its true depth?",
      "choices": [
        "Water absorbs red light and shifts the image upward.",
        "Rays leaving the water bend away from the normal, making them appear to diverge from a shallower point ($d_{\\text{app}} = d / n$).",
        "Rays leaving the water bend toward the normal, magnifying the depth ($d_{\\text{app}} = n d$).",
        "Total internal reflection traps light at the surface."
      ],
      "answerIndex": 1,
      "solution": "Rays from a submerged point travel from $n_1 = 1.33$ (water) to $n_2 = 1.00$ (air) and bend **away** from the normal. Tracing those steeper rays back into the water places the virtual image at $d_{\\text{app}} = d \\frac{n_2}{n_1} = \\frac{d}{1.33} < d$.",
      "calculatorTip": "Looking from air into water: `apparent depth = true depth / n` (looks shallower, $\\approx 3/4$ of true depth!).",
      "trap": "Choice A cites color absorption; Choice C reverses the bending direction; Choice D applies only to rays beyond $\\theta_c$."
    },
    {
      "id": "w2ph-126",
      "number": 126,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Prism Dispersion Color Order",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "White light passes through a glass prism and spreads into a rainbow spectrum. Which color bends **the most** (has the largest deviation angle), and why?",
      "choices": [
        "Red light, because red light has the longest wavelength and travels slowest in glass.",
        "Violet light, because violet light travels faster in glass than red light.",
        "Green light, because it sits at the center of the visible spectrum.",
        "Violet light, because glass has a slightly higher refractive index $n$ for shorter wavelengths."
      ],
      "answerIndex": 3,
      "solution": "In normal glass dispersion, refractive index $n(\\lambda)$ increases as wavelength $\\lambda$ decreases: $n_{\\text{violet}} > n_{\\text{red}}$. Higher $n$ means violet slows down more and bends **more** than red.",
      "calculatorTip": "Shorter $\\lambda$ (Violet) $\\to$ higher $n$ $\\to$ bends **more**! ('**R**ed bends **l**ess, **V**iolet bends **m**ore.')",
      "trap": "Choice A reverses both the color and speed; Choice B gets the speed direction backward (higher $n$ = slower); Choice C picks the middle color."
    },
    {
      "id": "w2ph-127",
      "number": 127,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Fiber Optic Core vs Cladding",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "An optical fiber guides laser pulses around bends using total internal reflection between a central glass **core** and an outer **cladding**. How must their refractive indices compare?",
      "choices": [
        "Both core and cladding must have identical refractive indices.",
        "The core must have a higher refractive index than the cladding ($n_{\\text{core}} > n_{\\text{clad}}$).",
        "The core must have $n_{\\text{core}} < 1.00$ so light exceeds $c$.",
        "The cladding must have a higher refractive index than the core ($n_{\\text{clad}} > n_{\\text{core}}$)."
      ],
      "answerIndex": 1,
      "solution": "For light inside the core to undergo TIR at the core-cladding boundary, the core must be optically denser: $n_{\\text{core}} > n_{\\text{clad}}$.",
      "calculatorTip": "TIR only traps light inside the **higher-$n$** material, so $n_{\\text{core}} > n_{\\text{clad}}$ always!",
      "trap": "Choice D prevents TIR completely; Choice A causes zero reflection at the boundary; Choice C is unphysical for passive glass."
    },
    {
      "id": "w2ph-128",
      "number": 128,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Brewster's Angle & Reflected Polarization",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Unpolarized sunlight reflects off a calm horizontal lake ($n = 1.33$). At Brewster's angle ($\\theta_B = \\arctan n$), what is true about the **reflected** light?",
      "choices": [
        "Zero light is reflected at Brewster's angle.",
        "It is completely linearly polarized parallel to the water surface (horizontal).",
        "It is completely linearly polarized perpendicular to the water surface.",
        "It is completely unpolarized."
      ],
      "answerIndex": 1,
      "solution": "At Brewster's angle $\\tan\\theta_B = n_2/n_1$, the reflected and refracted rays are perpendicular ($\\theta_B + \\theta_r = 90^\\circ$). The electric-field component in the plane of incidence cannot radiate along the reflected ray, leaving the reflected light **$100\\%$ horizontally polarized** (which is why polarized sunglasses block lake glare!).",
      "calculatorTip": "Polarized sunglasses block **horizontal** glare because reflection at Brewster's angle is $100\\%$ polarized parallel to the surface!",
      "trap": "Choice D ignores polarization by reflection; Choice C reverses the polarization axis; Choice A confuses Brewster's angle with an anti-reflection coating."
    },
    {
      "id": "w2ph-129",
      "number": 129,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Critical Angle vs Medium Index",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A diamond ($n = 2.42$) sparkles much more brilliantly than crown glass ($n = 1.52$) in air. Why?",
      "choices": [
        "Diamond's higher $n$ gives a much larger critical angle ($\\approx 65^\\circ$), letting more light escape.",
        "Diamond absorbs incoming light and re-emits it as fluorescence.",
        "Diamond's higher $n$ gives a much smaller critical angle ($\\approx 24.4^\\circ$), trapping light via repeated TIR.",
        "Diamond has $n < 1$ for blue wavelengths."
      ],
      "answerIndex": 2,
      "solution": "Since $\\sin\\theta_c = 1/n$, larger $n$ produces a **smaller** critical angle ($24.4^\\circ$ for diamond vs. $41.1^\\circ$ for glass). Almost any internal ray hits at $\\theta > 24.4^\\circ$ and undergoes multiple internal reflections before exiting the top facets.",
      "calculatorTip": "Higher $n$ $\\implies$ **smaller** $\\theta_c = \\arcsin(1/n)$ $\\implies$ easier to trap light by TIR!",
      "trap": "Choice A inverts $\\sin\\theta_c = 1/n$; Choice B confuses TIR sparkle with fluorescence; Choice D is unphysical."
    },
    {
      "id": "w2ph-130",
      "number": 130,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Refractive Index & Speed Definition",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "If a transparent crystal has a refractive index of $n = 2.0$, what is the speed of light inside this crystal?",
      "choices": [
        "$1.5 \\times 10^8\\text{ m/s}$",
        "$0.75 \\times 10^8\\text{ m/s}$",
        "$6.0 \\times 10^8\\text{ m/s}$",
        "$3.0 \\times 10^8\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "Refractive index is defined as $n = c / v$, so $v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{2.0} = 1.5 \\times 10^8\\text{ m/s}$.",
      "calculatorTip": "Speed in a medium is ALWAYS `v = c / n` (never faster than $c$!).",
      "trap": "Choice C multiplies $c \\times n$ (violating $v \\le c$!); Choice D uses vacuum speed $c$; Choice B divides by $n^2$."
    },
    {
      "id": "w2ph-131",
      "number": 131,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Concept/Twist",
      "twistType": "Normal Incidence No-Bending Rule",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A light ray enters a glass block ($n = 1.50$) from air **perpendicular** to the surface ($\\theta_1 = 0^\\circ$). What happens to the ray inside the glass?",
      "choices": [
        "It bends $45^\\circ$ toward the glass surface.",
        "It undergoes total internal reflection at the air-glass interface.",
        "It continues straight at the same speed $c$ and same wavelength.",
        "It continues straight ($\\theta_2 = 0^\\circ$) at reduced speed $c/1.50$ and shorter wavelength."
      ],
      "answerIndex": 3,
      "solution": "At $\\theta_1 = 0^\\circ$, Snell's law $1.00\\sin 0^\\circ = 1.50\\sin\\theta_2$ gives $\\theta_2 = 0^\\circ$ (no bending), while speed still drops to $c/n$ and wavelength drops to $\\lambda_0/n$.",
      "calculatorTip": "Normal incidence ($\\theta_1 = 0^\\circ$) = no directional bend, **but** speed and wavelength still drop by factor $n$!",
      "trap": "Choice A invents bending at $0^\\circ$; Choice B forgets TIR is impossible from air to glass; Choice C forgets $v = c/n$."
    },
    {
      "id": "w2ph-132",
      "number": 132,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Computation",
      "twistType": "Snell's Law Angle Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A light ray in air ($n_1 = 1.00$) strikes a flat sapphire plate ($n_2 = 1.732 \\approx \\sqrt{3}$) at an angle of incidence **$\\theta_1 = 60^\\circ$**. What is the angle of refraction $\\theta_2$ inside the sapphire?",
      "choices": [
        "$45^\\circ$",
        "$35.3^\\circ$",
        "$30^\\circ$",
        "$60^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "By Snell's law: $1.00\\sin 60^\\circ = \\sqrt{3}\\sin\\theta_2 \\implies \\frac{\\sqrt{3}}{2} = \\sqrt{3}\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{2} \\implies \\theta_2 = 30^\\circ$.",
      "calculatorTip": "Notice $\\sin 60^\\circ = \\sqrt{3}/2$ cancels $\\sqrt{3}$ cleanly: `sin(theta_2) = 0.5` $\\to$ `30°`!",
      "trap": "Choice A guesses half-way or miscalculates; Choice B divides $1/\\sqrt{3}$; Choice D assumes no refraction."
    },
    {
      "id": "w2ph-133",
      "number": 133,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Computation",
      "twistType": "Critical Angle Glass-to-Water",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A light ray inside glass (**$n_1 = 1.60$**) strikes a boundary with water (**$n_2 = 1.33$**). What is the **critical angle** $\\theta_c$ for total internal reflection?",
      "choices": [
        "$48.8^\\circ$",
        "$33.8^\\circ$",
        "$38.7^\\circ$",
        "$56.2^\\circ$"
      ],
      "answerIndex": 3,
      "solution": "At the critical angle, $\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1.33}{1.60} = 0.83125 \\implies \\theta_c = \\arcsin(0.83125) \\approx 56.23^\\circ \\approx 56.2^\\circ$.",
      "calculatorTip": "Always put the **smaller** $n$ on top: `sin(theta_c) = n_2 / n_1 = 1.33 / 1.60` $\\to$ `56.2°`.",
      "trap": "Choice C uses glass-to-air ($\\arcsin(1/1.60)$); Choice A uses water-to-air ($\\arcsin(1/1.33)$); Choice B uses $\\arccos(1.33/1.60)$."
    },
    {
      "id": "w2ph-134",
      "number": 134,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Refraction, Snell's Law & TIR",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction, Snell's Law & TIR"
      ],
      "category": "Computation",
      "twistType": "Wavelength Inside Water",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Green laser light has a wavelength of **$\\lambda_0 = 532\\text{ nm}$** in vacuum. What is its wavelength inside water ($n = 1.33$)?",
      "choices": [
        "$708\\text{ nm}$",
        "$400\\text{ nm}$",
        "$532\\text{ nm}$",
        "$301\\text{ nm}$"
      ],
      "answerIndex": 1,
      "solution": "Wavelength in a medium shrinks by factor $n$: $\\lambda_n = \\frac{\\lambda_0}{n} = \\frac{532\\text{ nm}}{1.33} = 400\\text{ nm}$.",
      "calculatorTip": "Divide by $n$: `532 ÷ 1.33 = 400 nm` cleanly!",
      "trap": "Choice A multiplies $532 \\times 1.33$; Choice C assumes wavelength is invariant (confusing $\\lambda$ with $f$); Choice D divides by $n^2$."
    },
    {
      "id": "w2ph-135",
      "number": 135,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Double-Slit Fringe Spacing Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In Young's double-slit experiment, how does the bright-fringe spacing $\\Delta y = \\frac{\\lambda L}{d}$ change if you **halve** the slit separation $d$ while keeping $\\lambda$ and screen distance $L$ fixed?",
      "choices": [
        "The fringe spacing halves.",
        "The fringe spacing doubles.",
        "The fringe spacing remains unchanged.",
        "The fringe spacing quadruples."
      ],
      "answerIndex": 1,
      "solution": "Since $\\Delta y = \\frac{\\lambda L}{d}$ is **inversely** proportional to slit separation $d$, halving $d$ doubles $\\Delta y$ (closer slits spread fringes farther apart!).",
      "calculatorTip": "Diffraction/interference spreads **wider** when openings get **smaller**: $\\Delta y \\propto 1/d$.",
      "trap": "Choice A assumes direct proportionality $\\Delta y \\propto d$; Choice D squares the factor; Choice C ignores $d$."
    },
    {
      "id": "w2ph-136",
      "number": 136,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Single-Slit Central Maximum Width Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In single-slit diffraction of wavelength $\\lambda$ through slit width $a$, the first dark fringes occur at $\\sin\\theta_1 = \\pm\\lambda/a$. What is the **full angular width** of the central bright maximum?",
      "choices": [
        "$2\\lambda / a$ (in radians, for small angles)",
        "$4\\lambda / a$ (in radians, for small angles)",
        "$\\lambda / a$ (in radians, for small angles)",
        "$\\lambda / (2a)$ (in radians, for small angles)"
      ],
      "answerIndex": 0,
      "solution": "The central maximum spans from the first dark minimum on the left ($-\\lambda/a$) to the first dark minimum on the right ($+\\lambda/a$), so its **full** angular width is $2\\theta_1 \\approx \\frac{2\\lambda}{a}$—twice as wide as the side fringes!",
      "calculatorTip": "Central maximum of a single slit is **twice** as wide as side maxima: full width = `2 * lambda / a`!",
      "trap": "Choice C reports only the half-angle $\\theta_1$ from center to first minimum; Choice D halves $\\theta_1$; Choice B doubles the full width."
    },
    {
      "id": "w2ph-137",
      "number": 137,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Thin-Film Phase Shift on Reflection",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "When a light wave in air ($n_1 = 1.00$) reflects off the front surface of a soap film ($n_2 = 1.33$), what phase shift does the reflected wave experience?",
      "choices": [
        "A $\\pi/2\\text{ rad}$ ($90^\\circ$) phase shift",
        "Zero phase shift ($0\\text{ rad}$)",
        "A $\\pi\\text{ rad}$ ($180^\\circ$, or $\\lambda/2$) phase inversion",
        "A $2\\pi\\text{ rad}$ ($360^\\circ$) phase shift"
      ],
      "answerIndex": 2,
      "solution": "Reflection from a **higher** refractive index medium ($n_2 > n_1$, 'hard' boundary) introduces a $\\pi\\text{ rad}$ ($\\lambda/2$) phase inversion. Reflection from a **lower** index medium ($n_2 < n_1$) gives zero phase shift.",
      "calculatorTip": "**Low-to-High $n$** reflection = **`180°` ($\\lambda/2$) flip**; **High-to-Low $n$** reflection = **no flip**!",
      "trap": "Choice B applies to high-to-low index reflection (like the back surface of the soap film); Choice A and Choice D are incorrect phase values."
    },
    {
      "id": "w2ph-138",
      "number": 138,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Submerged Double-Slit Pattern",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A Young's double-slit apparatus is moved from air into clear water ($n = 1.33$) using the same laser source. What happens to the interference fringes on the screen?",
      "choices": [
        "The interference pattern disappears completely underwater.",
        "The fringes spread farther apart because light slows down in water.",
        "The fringe spacing stays identical because laser frequency is unchanged.",
        "The fringes move closer together because $\\lambda_{\\text{water}} = \\lambda_{\\text{air}}/n$ decreases."
      ],
      "answerIndex": 3,
      "solution": "Fringe spacing is $\\Delta y = \\frac{\\lambda_{\\text{med}} L}{d}$. In water, $\\lambda_{\\text{water}} = \\lambda_0 / n$ is smaller, so $\\Delta y$ shrinks by $1/n$ (fringes pack closer together).",
      "calculatorTip": "Submerging in index $n$ shrinks $\\lambda$ by $1/n$, so interference/diffraction fringes shrink by $1/n$ too!",
      "trap": "Choice B reverses the $\\lambda$ change; Choice C forgets $\\Delta y$ depends on $\\lambda$ (not $f$); Choice A is false."
    },
    {
      "id": "w2ph-139",
      "number": 139,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Diffraction Grating Sharpness",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Compared to a double slit with the same slit spacing $d$, how do the bright maxima produced by a **diffraction grating** (thousands of slits) look?",
      "choices": [
        "Completely smeared into a continuous white band.",
        "At the same angles $d\\sin\\theta = m\\lambda$, but much sharper, narrower, and brighter.",
        "At much smaller angles, and much broader and dimmer.",
        "At half the angles of a double slit."
      ],
      "answerIndex": 1,
      "solution": "Both satisfy $d\\sin\\theta = m\\lambda$ for principal maxima, so the angles are the same for equal $d$. However, constructive interference across $N$ slits makes the peaks $N$ times narrower and $N^2$ times brighter!",
      "calculatorTip": "Same peak equation $d\\sin\\theta = m\\lambda$, but $N$ slits make peaks **razor-sharp**!",
      "trap": "Choice C and Choice D change the spacing equation wrongly; Choice A confuses diffraction grating with single-slit smearing."
    },
    {
      "id": "w2ph-140",
      "number": 140,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Three-Polarizer Paradox",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Unpolarized light of intensity $I_0$ passes through a vertical polarizer ($P_1$) and then a horizontal polarizer ($P_2$), blocking all light. If a **third polarizer** ($P_3$) oriented at **$45^\\circ$** is inserted **between** $P_1$ and $P_2$, what happens?",
      "choices": [
        "Light emerges with intensity $I_0 / 8$.",
        "Light emerges with intensity $I_0 / 2$.",
        "Still zero light emerges because $P_1$ and $P_2$ remain crossed.",
        "Light emerges with intensity $I_0 / 4$."
      ],
      "answerIndex": 0,
      "solution": "After $P_1$: $I_1 = \\frac{1}{2}I_0$ (vertical). After $P_3$ at $45^\\circ$: $I_3 = I_1\\cos^2 45^\\circ = \\frac{1}{2}I_0(\\frac{1}{2}) = \\frac{1}{4}I_0$. After $P_2$ at $90^\\circ$ ($45^\\circ$ from $P_3$): $I_2 = I_3\\cos^2 45^\\circ = \\frac{1}{4}I_0(\\frac{1}{2}) = \\frac{1}{8}I_0$!",
      "calculatorTip": "Inserting a $45^\\circ$ polarizer between crossed polarizers lets **`I_0 / 8`** through: `(1/2) × cos²(45°) × cos²(45°) = 1/8`!",
      "trap": "Choice C forgets that $P_3$ rotates the polarization vector to $45^\\circ$; Choice D forgets one of the $\\cos^2 45^\\circ = 1/2$ factors; Choice B stops after $P_1$."
    },
    {
      "id": "w2ph-141",
      "number": 141,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Rayleigh Criterion Resolution",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "According to the Rayleigh criterion ($\\theta_{\\min} = 1.22\\frac{\\lambda}{D}$), how can a telescope or microscope resolve finer details (smaller $\\theta_{\\min}$)?",
      "choices": [
        "Decrease both wavelength $\\lambda$ and aperture diameter $D$.",
        "Increase magnification alone without changing $\\lambda$ or $D$.",
        "Use a longer wavelength $\\lambda$ (e.g., red/IR) and a smaller aperture $D$.",
        "Use a shorter wavelength $\\lambda$ (e.g., blue/UV) or a larger aperture diameter $D$."
      ],
      "answerIndex": 3,
      "solution": "Resolution improves as $\\theta_{\\min} = 1.22\\frac{\\lambda}{D}$ gets **smaller**, which requires smaller $\\lambda$ (blue/UV/electrons) and larger aperture $D$.",
      "calculatorTip": "Smaller $\\theta_{\\min}$ = sharper resolution $\\implies$ **shorter $\\lambda$** and **wider $D$**!",
      "trap": "Choice C maximizes diffraction blur; Choice A makes $D$ smaller which worsens diffraction; Choice B confuses empty magnification with diffraction-limited resolution."
    },
    {
      "id": "w2ph-142",
      "number": 142,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Coherence Requirement for Interference",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Why don't two ordinary flashlights aimed at the same wall produce a visible stationary double-slit interference pattern?",
      "choices": [
        "Their light waves are incoherent, with rapidly and randomly shifting phase differences.",
        "Flashlight photons bounce off each other before reaching the wall.",
        "Two separate sources always cancel destructively everywhere.",
        "White light has zero wavelength."
      ],
      "answerIndex": 0,
      "solution": "Sustained interference requires **coherent** sources (constant phase relationship and matching frequency). Independent thermal/LED flashlights emit uncorrelated wave trains whose phase difference scrambles every nanosecond, washing out fringes into uniform brightness.",
      "calculatorTip": "Stable interference fringes require **coherent** waves (fixed phase difference, e.g., one laser split through two slits).",
      "trap": "Choice B is false (photons don't collide classically); Choice D is false; Choice C violates energy conservation."
    },
    {
      "id": "w2ph-143",
      "number": 143,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Path Difference Destructive Interference",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two coherent, in-phase speakers emit sound of wavelength $\\lambda = 0.80\\text{ m}$. At a listener's location, the path length difference from the two speakers is $\\Delta r = 1.20\\text{ m}$. What type of interference occurs?",
      "choices": [
        "Completely destructive interference (quiet spot)",
        "Partial interference with $90^\\circ$ phase shift",
        "Completely constructive interference (loud spot)",
        "Beat frequency oscillation"
      ],
      "answerIndex": 0,
      "solution": "Divide path difference by wavelength: $\\frac{\\Delta r}{\\lambda} = \\frac{1.20}{0.80} = 1.5$ wavelengths. A half-integer ($1.5 = (1 + \\frac{1}{2})\\lambda$) means the waves arrive $180^\\circ$ out of phase, causing **completely destructive interference**.",
      "calculatorTip": "Check `delta_r / lambda`: integer (`0, 1, 2...`) = **constructive**; half-integer (`0.5, 1.5, 2.5...`) = **destructive**!",
      "trap": "Choice C requires an integer number of wavelengths; Choice B corresponds to $\\frac{1}{4}\\lambda$ or $\\frac{3}{4}\\lambda$; Choice D requires different frequencies."
    },
    {
      "id": "w2ph-144",
      "number": 144,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Unpolarized Light Through First Polarizer",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Unpolarized sunlight of intensity $I_0$ passes through a single ideal linear polarizing filter. What is the transmitted intensity?",
      "choices": [
        "$0$",
        "$0.25\\,I_0$",
        "$I_0$",
        "$0.50\\,I_0$"
      ],
      "answerIndex": 3,
      "solution": "Unpolarized light has electric fields distributed uniformly over all angles $\\theta$, and the average of $\\cos^2\\theta$ over $0$ to $2\\pi$ is $\\frac{1}{2}$. Thus the first ideal polarizer ALWAYS transmits **$50\\%$** ($0.50\\,I_0$), regardless of its orientation angle!",
      "calculatorTip": "First polarizer on **unpolarized** light = **`I_0 / 2`** (always!); **Malus's law** $I_1\\cos^2\\theta$ only applies to the **second** (already polarized) step!",
      "trap": "Choice C ignores the $50\\%$ loss; Choice B applies $1/2$ twice; Choice A requires a second crossed polarizer."
    },
    {
      "id": "w2ph-145",
      "number": 145,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Concept/Twist",
      "twistType": "Diffraction Grating Missing Order",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In a diffraction grating with slit spacing $d$ and individual slit width $a$, why can a predicted grating maximum ($d\\sin\\theta = m\\lambda$) sometimes be missing?",
      "choices": [
        "Constructive interference fails for even integers $m$.",
        "The grating absorbs that specific order $m$.",
        "It coincides with a single-slit diffraction minimum ($a\\sin\\theta = k\\lambda$).",
        "The wavelength shifts at higher orders."
      ],
      "answerIndex": 2,
      "solution": "The overall intensity is the product of the multi-slit interference pattern and the single-slit diffraction envelope. Whenever $d\\sin\\theta = m\\lambda$ falls on a single-slit zero ($a\\sin\\theta = k\\lambda$, i.e., $m/k = d/a$), that order is suppressed ('missing order').",
      "calculatorTip": "Missing order occurs when a grating peak hits a single-slit zero ($m = k \\cdot d/a$).",
      "trap": "Choice B, Choice D, and Choice A invent false mechanisms."
    },
    {
      "id": "w2ph-146",
      "number": 146,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Computation",
      "twistType": "Malus's Law Intensity Calculation",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Vertically polarized laser light of intensity **$80\\text{ W/m}^2$** passes through a polarizing analyzer whose transmission axis is tilted **$30^\\circ$** from the vertical. What is the transmitted intensity?",
      "choices": [
        "$69.3\\text{ W/m}^2$",
        "$20\\text{ W/m}^2$",
        "$40\\text{ W/m}^2$",
        "$60\\text{ W/m}^2$"
      ],
      "answerIndex": 3,
      "solution": "By Malus's law, $I = I_0\\cos^2\\theta = 80\\cos^2(30^\\circ) = 80\\left(\\frac{\\sqrt{3}}{2}\\right)^2 = 80(0.75) = 60\\text{ W/m}^2$.",
      "calculatorTip": "Remember to **square** $\\cos\\theta$: `80 × (cos 30°)² = 80 × 0.75 = 60 W/m²`!",
      "trap": "Choice B uses $\\sin^2 30^\\circ = 0.25$; Choice C halves $I_0$ (for unpolarized light); Choice A forgets to square $\\cos 30^\\circ$ ($80\\times 0.866$)."
    },
    {
      "id": "w2ph-147",
      "number": 147,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Computation",
      "twistType": "Double-Slit Wavelength from Fringe Spacing",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "In a double-slit setup with slit separation **$d = 0.25\\text{ mm}$** and screen distance **$L = 2.0\\text{ m}$**, adjacent bright fringes are spaced **$\\Delta y = 4.0\\text{ mm}$** apart. What is the laser wavelength $\\lambda$?",
      "choices": [
        "$800\\text{ nm}$",
        "$200\\text{ nm}$",
        "$500\\text{ nm}$",
        "$125\\text{ nm}$"
      ],
      "answerIndex": 2,
      "solution": "From $\\Delta y = \\frac{\\lambda L}{d}$, solve $\\lambda = \\frac{\\Delta y \\cdot d}{L} = \\frac{(4.0\\times 10^{-3}\\text{ m})(0.25\\times 10^{-3}\\text{ m})}{2.0\\text{ m}} = 0.50\\times 10^{-6}\\text{ m} = 500\\text{ nm}$.",
      "calculatorTip": "Convert mm to m (`10^-3`): `(4e-3 × 0.25e-3) ÷ 2.0 = 5e-7 m = 500 nm`.",
      "trap": "Choice B, Choice A, and Choice D misplace powers of $2$ or $10$ when rearranging $\\lambda = \\Delta y \\cdot d / L$."
    },
    {
      "id": "w2ph-148",
      "number": 148,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Wave Optics: Interference, Diffraction & Polarization",
      "path": [
        "ESAS",
        "Physics 2",
        "Wave Optics: Interference, Diffraction & Polarization"
      ],
      "category": "Computation",
      "twistType": "Single-Slit Central Max Width on Screen",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A **$600\\text{ nm}$** laser illuminates a single slit of width **$a = 0.12\\text{ mm}$**, projecting onto a screen **$2.0\\text{ m}$** away. What is the **full width** of the central bright maximum on the screen?",
      "choices": [
        "$5.0\\text{ mm}$",
        "$40\\text{ mm}$",
        "$10\\text{ mm}$",
        "$20\\text{ mm}$"
      ],
      "answerIndex": 3,
      "solution": "First dark fringe is at $y_1 = \\frac{\\lambda L}{a} = \\frac{(600\\times 10^{-9})(2.0)}{0.12\\times 10^{-3}} = 10\\times 10^{-3}\\text{ m} = 10\\text{ mm}$. Full width of the central maximum is $2 y_1 = 20\\text{ mm}$.",
      "calculatorTip": "Compute `y_1 = lambda*L/a = 10 mm`, then **double** it (`2 * y_1 = 20 mm`) for the full central maximum width!",
      "trap": "Choice C reports only the half-width $y_1$; Choice A divides by $2$; Choice B doubles $20\\text{ mm}$."
    },
    {
      "id": "w2ph-149",
      "number": 149,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Coulomb Inverse-Square Scaling",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two point charges exert an electrostatic force $F$ on each other when separated by distance $r$. If both charges are **doubled** and their separation is **halved** ($r/2$), what is the new force?",
      "choices": [
        "$16 F$",
        "$F$",
        "$8 F$",
        "$4 F$"
      ],
      "answerIndex": 0,
      "solution": "From $F = k_e \\frac{q_1 q_2}{r^2}$: numerator scales by $2 \\times 2 = 4$, while denominator scales by $(1/2)^2 = 1/4$. Dividing $4 / (1/4) = 16$, so the new force is $16 F$.",
      "calculatorTip": "Plug scale factors into `q1*q2 / r²`: `(2 × 2) / (0.5)² = 4 / 0.25 = 16`!",
      "trap": "Choice D forgets the $r^2$ change or only scales $q$; Choice C forgets to square $1/2$; Choice B assumes the changes cancel."
    },
    {
      "id": "w2ph-150",
      "number": 150,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Electric Field Inside a Hollow Conductor",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A solid or hollow metal conductor carries a net static charge $+Q$ in electrostatic equilibrium. What is the **electric field** $\\vec{E}$ everywhere inside the conducting material (and inside an empty cavity)?",
      "choices": [
        "Increasing linearly from the center to the surface",
        "Zero ($\\vec{E} = 0$)",
        "Equal to the external applied field",
        "Uniform and radially outward, $k_e Q / R^2$"
      ],
      "answerIndex": 1,
      "solution": "In electrostatic equilibrium, free charges move to the outer surface until there is zero net force on interior charges, making $\\vec{E} = 0$ throughout the conductor (Faraday cage shielding).",
      "calculatorTip": "Electrostatic equilibrium inside ANY conductor: **$\\vec{E} = 0$** and **electric potential $V = \\text{constant}$**!",
      "trap": "Choice D applies only outside the sphere ($r > R$); Choice A describes a uniformly charged insulator; Choice C ignores Faraday shielding."
    },
    {
      "id": "w2ph-151",
      "number": 151,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Electric Potential vs Field Inside Sphere",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A hollow conducting sphere of radius $R$ carries charge $+Q$, giving surface potential $V_0 = k_e Q / R$. What are the electric field $E$ and electric potential $V$ at the **exact center** of the sphere?",
      "choices": [
        "$E = 0$ and $V = 0$",
        "$E = k_e Q / R^2$ and $V = k_e Q / R$",
        "$E = 0$ and $V = k_e Q / R$",
        "$E = 0$ and $V = \\infty$"
      ],
      "answerIndex": 2,
      "solution": "Since $E = -dV/dr = 0$ everywhere inside the conductor, $V$ cannot change as you move inward from the surface—so $V$ stays constant at $V_0 = k_e Q / R$ all the way to the center!",
      "calculatorTip": "Zero field ($E=0$) means zero slope of $V$, NOT zero $V$! Potential inside a charged conducting shell equals its **surface potential** $k_e Q / R$.",
      "trap": "Choice A wrongly thinks $E = 0 \\implies V = 0$; Choice B uses the outside field; Choice D treats the shell like a point charge at $r=0$."
    },
    {
      "id": "w2ph-152",
      "number": 152,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Equipotential & Field Perpendicularity",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "What is the geometric angle between electric field lines $\\vec{E}$ and equipotential surfaces at every point where $\\vec{E} \\neq 0$?",
      "choices": [
        "$45^\\circ$",
        "It varies depending on charge sign",
        "$90^\\circ$ (perpendicular)",
        "$0^\\circ$ (parallel)"
      ],
      "answerIndex": 2,
      "solution": "Moving a charge along an equipotential surface requires zero work ($\\Delta V = 0 \\implies W = q\\vec{E}\\cdot\\Delta\\vec{r} = 0$), which forces $\\vec{E}$ to be strictly **perpendicular** ($90^\\circ$) to the equipotential surface.",
      "calculatorTip": "Electric field $\\vec{E}$ ALWAYS crosses equipotentials at **`90°`**, pointing from high $V$ to low $V$.",
      "trap": "Choice D would require nonzero work along an equipotential; Choice A and Choice B violate $W = q E \\Delta r \\cos\\theta = 0$."
    },
    {
      "id": "w2ph-153",
      "number": 153,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Thermal Radiation Kelvin Fourth-Power Trap",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A blackbody radiator ($P = \\epsilon \\sigma A T^4$) increases in temperature from **$27^\\circ\\text{C}$** to **$327^\\circ\\text{C}$**. By what factor does its radiated thermal power increase?",
      "choices": [
        "$16$",
        "$12.1^4$",
        "$4$",
        "$2$"
      ],
      "answerIndex": 0,
      "solution": "Stefan-Boltzmann's law ALWAYS requires **Kelvin**: $T_1 = 27 + 273 = 300\\text{ K}$ and $T_2 = 327 + 273 = 600\\text{ K}$. Doubling absolute temperature ($2\\times$) multiplies radiated power by $2^4 = 16$!",
      "calculatorTip": "Convert to Kelvin first! `27°C = 300 K`, `327°C = 600 K` $\\to$ `2^4 = 16×` power!",
      "trap": "Choice D forgets the $T^4$ power; Choice B plugs raw Celsius ($327/27 \\approx 12.1$) into $T^4$; Choice C uses $T^2$."
    },
    {
      "id": "w2ph-154",
      "number": 154,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Conduction Slab Thickness & Area",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A flat insulating wall of thickness $L$ and area $A$ conducts heat at rate $\\dot{Q}$ for a fixed temperature difference $\\Delta T$. If you **double** the wall thickness to $2L$ while keeping $A$, $k$, and $\\Delta T$ unchanged, how does $\\dot{Q}$ change?",
      "choices": [
        "It doubles ($2\\dot{Q}$).",
        "It is cut in half ($\\dot{Q}/2$).",
        "It remains unchanged.",
        "It drops to one-fourth ($\\dot{Q}/4$)."
      ],
      "answerIndex": 1,
      "solution": "By Fourier's law, $\\dot{Q} = k A \\frac{\\Delta T}{L}$, which is inversely proportional to thickness $L$. Doubling $L$ doubles thermal resistance $R_{\\text{th}} = L/(kA)$ and halves heat flow $\\dot{Q}$.",
      "calculatorTip": "Thicker insulation = more thermal resistance = less heat flow ($\\dot{Q} \\propto 1/L$).",
      "trap": "Choice A puts $L$ in the numerator; Choice D squares $L$; Choice C ignores thickness."
    },
    {
      "id": "w2ph-155",
      "number": 155,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Three Heat Transfer Modes",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "How does thermal energy from the Sun reach Earth across the near-vacuum of outer space?",
      "choices": [
        "Convection currents in space",
        "Acoustic pressure waves",
        "Conduction through interplanetary gas",
        "Radiation (electromagnetic waves)"
      ],
      "answerIndex": 3,
      "solution": "Conduction and convection both require a material medium (atoms/molecules). Only **thermal radiation** (electromagnetic waves) can propagate through a vacuum.",
      "calculatorTip": "Vacuum blocks conduction and convection—only **radiation** travels through empty space!",
      "trap": "Choice C and Choice A require matter; Choice B cannot propagate in vacuum."
    },
    {
      "id": "w2ph-156",
      "number": 156,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Wien's Displacement Law Color Shift",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "As a steel bar in a furnace is heated from a dull red glow ($1{,}000\\text{ K}$) to a bright white-hot glow ($3{,}000\\text{ K}$), what happens to its peak emission wavelength $\\lambda_{\\max}$?",
      "choices": [
        "$\\lambda_{\\max}$ shifts to $1/3$ of its original value (shorter, toward blue/white).",
        "$\\lambda_{\\max}$ shifts by $1/3^4 = 1/81$.",
        "$\\lambda_{\\max}$ triples (longer, toward far infrared).",
        "$\\lambda_{\\max}$ stays fixed while only total brightness rises."
      ],
      "answerIndex": 0,
      "solution": "By Wien's displacement law, $\\lambda_{\\max} T = 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K} = \\text{constant}$, so $\\lambda_{\\max} \\propto 1/T$. Tripling $T$ cuts $\\lambda_{\\max}$ to $1/3$ (hotter stars/metals look bluer/whiter).",
      "calculatorTip": "Hotter = **shorter** peak wavelength ($\\lambda_{\\max} \\propto 1/T$): red $\\to$ orange $\\to$ white $\\to$ blue!",
      "trap": "Choice C inverts Wien's law; Choice D ignores the color shift; Choice B confuses Wien's law ($1/T$) with Stefan-Boltzmann ($T^4$)."
    },
    {
      "id": "w2ph-157",
      "number": 157,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Gauss's Law Flux Independence of Shape",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A point charge $+q$ sits at the center of a spherical Gaussian surface of radius $R$. If you replace the sphere with a **cube** of side $2R$ enclosing the same $+q$, how does the total electric flux $\\Phi_E$ change?",
      "choices": [
        "It becomes zero because the cube is not symmetric.",
        "It remains unchanged, $\\Phi_E = q / \\varepsilon_0$.",
        "It increases because the cube has a larger surface area.",
        "It decreases because the corners are farther from $+q$."
      ],
      "answerIndex": 1,
      "solution": "By Gauss's law, total electric flux through ANY closed surface depends **only** on the enclosed charge: $\\Phi_E = Q_{\\text{enc}} / \\varepsilon_0$, completely independent of surface size or shape.",
      "calculatorTip": "Gauss's law flux = `Q_enclosed / epsilon_0`: shape and size of the closed surface NEVER matter!",
      "trap": "Choice C and Choice D forget that $E \\propto 1/r^2$ and $A \\propto r^2$ cancel over any closed surface; Choice A confuses ease of calculation with validity of Gauss's law."
    },
    {
      "id": "w2ph-158",
      "number": 158,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Newton's Law of Cooling Rate",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A cup of hot coffee cools from $90^\\circ\\text{C}$ to $80^\\circ\\text{C}$ in $2$ minutes in a $20^\\circ\\text{C}$ room. Roughly how long will it take to cool from $50^\\circ\\text{C}$ to $40^\\circ\\text{C}$ in the same room?",
      "choices": [
        "Exactly $2$ minutes, because both drops are $10^\\circ\\text{C}$.",
        "Longer than $2$ minutes, because the temperature excess $\\Delta T$ above room temperature is smaller.",
        "Less than $2$ minutes, because the coffee has less thermal energy left.",
        "Exactly $1$ minute, because $\\Delta T$ dropped by half."
      ],
      "answerIndex": 1,
      "solution": "By Newton's law of cooling, $\\frac{dT}{dt} \\propto -(T - T_{\\text{room}})$. At $90\\to 80^\\circ\\text{C}$, average excess is $65^\\circ\\text{C}$; at $50\\to 40^\\circ\\text{C}$, average excess is only $25^\\circ\\text{C}$, so cooling is much slower and takes longer than $2$ minutes.",
      "calculatorTip": "Smaller temperature gap to room air = **slower** cooling rate!",
      "trap": "Choice A assumes linear constant cooling; Choice C and Choice D reverse the proportionality."
    },
    {
      "id": "w2ph-159",
      "number": 159,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Work Moving Charge on Equipotential",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "How much work is done by an electric field when a $+5.0\\text{ }\\mu\\text{C}$ test charge is moved along a $10\\text{ cm}$ curved path that lies entirely on a **$+120\\text{ V}$ equipotential surface**?",
      "choices": [
        "$2.4 \\times 10^{-3}\\text{ J}$",
        "$6.0 \\times 10^{-4}\\text{ J}$",
        "$6.0 \\times 10^{-5}\\text{ J}$",
        "$0\\text{ J}$"
      ],
      "answerIndex": 3,
      "solution": "Work done by the electric field is $W = -q\\Delta V$. Because both start and end points lie on the same $+120\\text{ V}$ equipotential, $\\Delta V = 0$, so $W = 0\\text{ J}$ regardless of path length!",
      "calculatorTip": "Same equipotential = $\\Delta V = 0$ = **`0 J` work**!",
      "trap": "Choice B multiplies $q \\cdot V$ instead of $q \\cdot \\Delta V$; Choice C multiplies by $0.10\\text{ m}$; Choice A divides $V$ by $q$ or miscalculates."
    },
    {
      "id": "w2ph-160",
      "number": 160,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Concept/Twist",
      "twistType": "Series Thermal Conduction Resistance",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two slabs of equal area $A$ and equal thickness $L$, with thermal conductivities $k_1$ and $k_2$, are placed back-to-back in **series** between hot and cold reservoirs. What is the effective thermal conductivity $k_{\\text{eff}}$ of the $2L$ composite wall?",
      "choices": [
        "$\\dfrac{k_1 + k_2}{2}$ (arithmetic mean)",
        "$\\sqrt{k_1 k_2}$ (geometric mean)",
        "$k_1 + k_2$",
        "$\\dfrac{2 k_1 k_2}{k_1 + k_2}$ (harmonic mean)"
      ],
      "answerIndex": 3,
      "solution": "Thermal resistances add in series: $R_{\\text{tot}} = \\frac{L}{k_1 A} + \\frac{L}{k_2 A} = \\frac{2L}{k_{\\text{eff}} A}$. Canceling $L/A$ gives $\\frac{2}{k_{\\text{eff}}} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_{\\text{eff}} = \\frac{2 k_1 k_2}{k_1 + k_2}$.",
      "calculatorTip": "Series slabs add thermal resistances ($L/kA$), giving the **harmonic mean** $\\frac{2 k_1 k_2}{k_1 + k_2}$ (just like parallel slabs give the arithmetic mean!).",
      "trap": "Choice A applies to slabs in **parallel**, not series; Choice C adds conductivities directly; Choice B uses geometric mean."
    },
    {
      "id": "w2ph-161",
      "number": 161,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Computation",
      "twistType": "Coulomb Force Between Two Charges",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "Two point charges **$q_1 = +2.0\\text{ }\\mu\\text{C}$** and **$q_2 = -4.0\\text{ }\\mu\\text{C}$** are separated by **$0.30\\text{ m}$** in vacuum ($k_e = 9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). What is the magnitude of the attractive force between them?",
      "choices": [
        "$0.80\\text{ N}$",
        "$0.24\\text{ N}$",
        "$0.080\\text{ N}$",
        "$2.4\\text{ N}$"
      ],
      "answerIndex": 0,
      "solution": "Compute $F = \\frac{k_e |q_1 q_2|}{r^2} = \\frac{(9.0\\times 10^9)(2.0\\times 10^{-6})(4.0\\times 10^{-6})}{(0.30)^2} = \\frac{72\\times 10^{-3}}{0.09} = 0.80\\text{ N}$.",
      "calculatorTip": "`9e9 × 2e-6 × 4e-6 = 72e-3 = 0.072`, divided by `0.3² = 0.09` gives `0.80 N`!",
      "trap": "Choice B forgets to square $r = 0.30$; Choice D uses $0.03$ for $r^2$; Choice C drops a factor of $10$."
    },
    {
      "id": "w2ph-162",
      "number": 162,
      "subject": "ESAS",
      "prcTopic": "B. Physics",
      "subtopic": "Electrostatics & Heat Transfer",
      "path": [
        "ESAS",
        "Physics 2",
        "Electrostatics & Heat Transfer"
      ],
      "category": "Computation",
      "twistType": "Heat Conduction Through Glass Window",
      "sourceTag": "Wave 2 ESAS Physics",
      "prompt": "A single-pane glass window ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$) has area **$1.5\\text{ m}^2$** and thickness **$6.0\\text{ mm}$**. If the indoor face is at **$22^\\circ\\text{C}$** and the outdoor face is at **$34^\\circ\\text{C}$**, what is the rate of heat gain through the glass?",
      "choices": [
        "$2.4\\text{ W}$",
        "$1{,}600\\text{ W}$",
        "$240\\text{ W}$",
        "$2{,}400\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Convert thickness $L = 6.0\\text{ mm} = 0.0060\\text{ m}$ and $\\Delta T = 34 - 22 = 12\\text{ K}$. Then $\\dot{Q} = k A \\frac{\\Delta T}{L} = 0.80 \\times 1.5 \\times \\frac{12}{0.0060} = 1.2 \\times 2{,}000 = 2{,}400\\text{ W}$.",
      "calculatorTip": "Convert mm to m (`0.006 m`)! `0.8 × 1.5 × 12 ÷ 0.006 = 2400 W`.",
      "trap": "Choice C uses $L = 0.06\\text{ m}$; Choice A forgets to convert mm to m ($L = 6$); Choice B omits $k = 0.80$ or miscalculates area."
    }
  ]
});
