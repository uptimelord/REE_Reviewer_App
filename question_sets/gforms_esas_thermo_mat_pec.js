window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_esas_thermo_mat_pec",
  "title": "G-Forms ESAS & PEC Terms — Fluids, Thermo, Materials & PEC 2017 (Verified Practice)",
  "shortTitle": "G-Forms ESAS & PEC Pt 2",
  "subject": "ESAS",
  "weekTag": "G-Forms Past Boards & Terms · ESAS Pt 2",
  "recommendedMinutes": 178,
  "description": "238 independently verified practice questions curated from Telegram community Google Forms (GF-ESAS-14 to GF-ESAS-28) — practice only, never an official PRC exam paper. Covers Fluid Mechanics (49), Thermodynamics (44), Engineering Materials (85), and Philippine Electrical Code (PEC 2017) (60); 44 defective, ambiguous, or outdated pre-2017 candidates were quarantined.",
  "codes": {
    "G-Forms Past Boards & Terms": "GF-ESAS-14–28"
  },
  "questions": [
    {
      "id": "gfes2-001",
      "number": 1,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Fluid Definition",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q01)",
      "prompt": "Which statement is true for a fluid?",
      "choices": [
        "It cannot sustain a shear force at rest.",
        "It is liquid only.",
        "It cannot sustain a shear force in motion.",
        "It has a very regular molecular structure."
      ],
      "answerIndex": 0,
      "solution": "By definition, a **fluid** is a substance that deforms continuously under even the smallest applied shear (sideways) stress, so it **cannot sustain a shear force at rest**—stationary fluids exert only normal pressure perpendicular to surfaces. Saying a fluid is liquid only fails because gases are also fluids; saying it cannot sustain shear in motion fails because real viscous fluids develop shear stress ($\\tau = \\mu\\,du/dy$) while flowing; and a very regular molecular structure describes crystalline solids, not disordered fluids.",
      "calculatorTip": "Think of trying to balance a shear push on water: if it is still, any sideways push makes it slide immediately (zero static shear stress).",
      "trap": "Do not confuse a fluid at rest (zero shear stress) with a real fluid in motion (which does experience viscous shear stress).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-002",
      "number": 2,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Newton's Law of Viscosity",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q02)",
      "prompt": "For a fluid, viscosity is defined as the constant of proportionality between shear stress and this other variable.",
      "choices": [
        "The spatial derivative of velocity",
        "The time derivative of pressure",
        "The time derivative of density",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "In Newton's law of viscosity for a Newtonian fluid, $\\tau = \\mu\\,\\dfrac{du}{dy}$, dynamic viscosity $\\mu$ is the proportionality constant linking shear stress $\\tau$ to the velocity gradient $du/dy$—the **spatial derivative of velocity** perpendicular to the flow (equal to the rate of angular shear strain). The time derivative of pressure ($dP/dt$) and the time derivative of density ($d\\rho/dt$) do not govern viscous shear drag, so neither defines viscosity, making None of the above unnecessary.",
      "calculatorTip": "Write $\\tau = \\mu\\,(du/dy)$: $u$ is velocity and $y$ is distance across layers, so $du/dy$ is a spatial derivative of velocity (units: $\\text{s}^{-1}$).",
      "trap": "Students sometimes mix up the rate of shear strain ($d\\gamma/dt$, a time derivative of strain) with the velocity gradient ($du/dy$, a spatial derivative of velocity)—they are mathematically equal!",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-003",
      "number": 3,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Conservation of Mass Scope",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q03)",
      "prompt": "Under what condition is mass conserved in fluid flow?",
      "choices": [
        "The flow is adiabatic.",
        "It is always conserved.",
        "The fluid is isentropic.",
        "The fluid is incompressible."
      ],
      "answerIndex": 1,
      "solution": "Conservation of mass (the continuity principle) is a universal law of classical fluid mechanics—**mass is always conserved** in any non-nuclear fluid flow, expressed generally as $\\dot{m}_{\\text{in}} - \\dot{m}_{\\text{out}} = dm_{\\text{cv}}/dt$. Restricting the flow to be isentropic (reversible adiabatic), adiabatic (no heat transfer), or incompressible (constant density) is NOT required; incompressibility merely simplifies mass conservation into volume-flow conservation ($Q = A_1 v_1 = A_2 v_2$).",
      "calculatorTip": "Mass conservation holds ALWAYS (compressible or incompressible, viscous or inviscid, heated or insulated). Only volume conservation ($A_1 v_1 = A_2 v_2$) needs constant density.",
      "trap": "Do not confuse conservation of mass ($\\dot{m} = \\rho A v$) with conservation of volumetric flow rate ($Q = Av$), which requires an incompressible fluid.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-004",
      "number": 4,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Governing Law Origin",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q04)",
      "prompt": "Which is the origin of the energy conservation equation used in a flow system?",
      "choices": [
        "Newton's second law of motion",
        "The first law of thermodynamics",
        "Newton's first law of motion",
        "The second law of thermodynamics"
      ],
      "answerIndex": 1,
      "solution": "The energy conservation equation for a flowing control volume (the Steady-Flow Energy Equation) comes directly from **the first law of thermodynamics**, which tracks heat input, shaft/flow work, internal energy, kinetic energy, and potential energy. Newton's first law defines inertia, Newton's second law produces the linear momentum (and Navier–Stokes/Euler) equations rather than the general energy balance, and the second law of thermodynamics governs entropy and the direction of processes.",
      "calculatorTip": "Link each flow equation to its parent law: Continuity $\\to$ Mass conservation; Momentum/Navier–Stokes $\\to$ Newton's 2nd Law; Energy equation $\\to$ 1st Law of Thermodynamics.",
      "trap": "While mechanical Bernoulli's equation can be derived by integrating Newton's 2nd law along a streamline, the general flow energy equation comes from the 1st Law of Thermodynamics.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-005",
      "number": 5,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Inverted Ratio Trap",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q06)",
      "prompt": "Which statement is incorrect?",
      "choices": [
        "Steady flow does not change with time at any point.",
        "The Reynolds number is the ratio of the viscous force to the inertial force.",
        "Bernoulli's equation only holds on the same streamline.",
        "The Navier-Stokes equation is the equation of motion for a viscous Newtonian fluid."
      ],
      "answerIndex": 1,
      "solution": "The Reynolds number is defined as $\\text{Re} = \\dfrac{\\rho v D}{\\mu} = \\dfrac{\\text{inertial force}}{\\text{viscous force}}$—so calling it the **ratio of the viscous force to the inertial force** flips the fraction upside down and is **incorrect**. The other three statements are standard fluid mechanics truths: steady flow means fluid properties do not vary with time at any fixed point, the Navier–Stokes equation is the momentum equation of motion for viscous Newtonian fluids, and the general Bernoulli equation is derived along a single streamline (extending across streamlines only if the flow is also irrotational).",
      "calculatorTip": "Check $\\text{Re} = \\rho v D / \\mu$: viscosity $\\mu$ sits in the DENOMINATOR, so viscous force is on the bottom and inertial force is on top!",
      "trap": "Always read carefully for inverted ratios—high speed ($v$) increases inertia and raises $\\text{Re}$, whereas thick honey (high $\\mu$) lowers $\\text{Re}$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-006",
      "number": 6,
      "subtopic": "Fluid Statics",
      "category": "Concept/Twist",
      "twistType": "Hydrostatic Law Recall",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q08)",
      "prompt": "A physical law that states \"pressure set up in a confined liquid acts equally in all directions, and always at right angles to the containing surfaces.\"",
      "choices": [
        "Boyle's law",
        "Charles's law",
        "Pascal's law",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "**Pascal's law** states that pressure applied anywhere to a confined, incompressible fluid is transmitted undiminished equally in all directions and acts perpendicular (at right angles) to every containing wall—the operating principle of hydraulic presses and brakes. Boyle's law ($PV = \\text{const}$ at constant temperature) and Charles's law ($V/T = \\text{const}$ at constant pressure) describe ideal gas behavior rather than confined-liquid pressure transmission, ruling out None of the above.",
      "calculatorTip": "Hydraulic press formula from Pascal's law: $P_1 = P_2 \\implies F_1/A_1 = F_2/A_2$.",
      "trap": "Do not confuse Pascal's law (confined static liquid pressure transmission) with ideal-gas laws like Boyle's or Charles's law.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-007",
      "number": 7,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Engineering Chart ID",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q09)",
      "prompt": "A chart used to determine the coefficient of friction in pipe flow.",
      "choices": [
        "Morse chart",
        "Mollier chart",
        "Crane chart",
        "Moody chart"
      ],
      "answerIndex": 3,
      "solution": "The **Moody chart** (Moody diagram) plots the Darcy friction factor $f$ (often called the pipe friction coefficient in exam questions) against Reynolds number $\\text{Re}$ and relative roughness $\\varepsilon/D$ for laminar and turbulent pipe flow. The Mollier chart is a thermodynamic enthalpy–entropy ($h$–$s$) diagram for steam, while Crane chart and Morse chart are distractors rather than the standard friction-factor diagram.",
      "calculatorTip": "Chart memory key: **Moody** = pipe friction factor $f$; **Mollier** = steam $h$–$s$; **Psychrometric** = moist air humidity.",
      "trap": "Moody and Mollier sound alike—link **Moody** to turbulent/laminar pipe moods (friction factor $f$) and **Mollier** to steam turbines ($h$–$s$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-008",
      "number": 8,
      "subtopic": "Fluid Statics",
      "category": "Concept/Twist",
      "twistType": "Instrument Recognition",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q10)",
      "prompt": "A device used to determine the specific gravity of liquids.",
      "choices": [
        "Hydrometer",
        "Venturi meter",
        "Psychrometer",
        "Manometer"
      ],
      "answerIndex": 0,
      "solution": "A **hydrometer** is a weighted, calibrated glass float that sinks deeper in lighter liquids and floats higher in denser liquids (via Archimedes' principle), directly reading the **specific gravity** of liquids such as battery acid or coolant. A psychrometer measures air humidity using wet- and dry-bulb thermometers, a manometer measures fluid pressure differences, and a Venturi meter measures volumetric flow rate in a pipe.",
      "calculatorTip": "**Hydrometer** (with a **d** for **d**ensity) measures liquid specific gravity; **hygrometer** / **psychrometer** measures air humidity.",
      "trap": "Do not mix up a hydrometer (liquid density/SG) with a psychrometer (humidity) or a manometer (pressure).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-009",
      "number": 9,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Uniform vs. Steady Flow",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q11)",
      "prompt": "The type of flow in which the velocities of liquid particles in all sections of the pipe or channel are equal, and is generally referred to as flow in a channel.",
      "choices": [
        "Steady flow",
        "Uniform flow",
        "Unsteady flow",
        "Non-uniform flow"
      ],
      "answerIndex": 1,
      "solution": "**Uniform flow** occurs when the flow velocity does not change from section to section along the length of a pipe or open channel ($\\partial V/\\partial s = 0$). Non-uniform flow means velocity varies from one section to another (such as in a tapered pipe), while steady and unsteady flow describe whether velocity stays constant or changes with **time** at a fixed point ($\\partial V/\\partial t$).",
      "calculatorTip": "Space vs. Time rule: **Uniform** = constant across **space** (all sections); **Steady** = constant across **time**.",
      "trap": "Steady flow and uniform flow are independent—flow through a narrowing nozzle at constant discharge is steady (no time change) yet non-uniform (speed rises along the nozzle).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-010",
      "number": 10,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Flow Visualization Lines",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q12)",
      "prompt": "The instantaneous positions of all fluid particles that pass through a given point.",
      "choices": [
        "Streamline",
        "Streak line",
        "Critical line",
        "None of the above"
      ],
      "answerIndex": 1,
      "solution": "A **streak line** (streakline) is the snapshot at one instant showing the locus of all fluid particles that have passed through a fixed injection point—just like a continuous plume of smoke from a chimney or dye from a nozzle. A streamline is a curve everywhere tangent to the instantaneous velocity vectors, and a critical line is not a standard flow-visualization curve (critical flow relates to Froude number $= 1$), leaving None of the above incorrect.",
      "calculatorTip": "Three lines to separate: **Streamline** = tangent to velocity now; **Pathline** = trail of one particle over time; **Streak line** = snapshot of all dye particles from one fixed point.",
      "trap": "In steady flow, streamlines, pathlines, and streak lines coincide—so exams test their distinct definitions in general (unsteady) flow.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-011",
      "number": 11,
      "subtopic": "Flow Measurement",
      "category": "Concept/Twist",
      "twistType": "Velocity vs. Discharge Meter",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q13)",
      "prompt": "A device used to measure fluid velocity.",
      "choices": [
        "Venturi meter",
        "Bourdon tube",
        "Pitot tube",
        "Manometer"
      ],
      "answerIndex": 2,
      "solution": "A **Pitot tube** faces directly into the moving stream to bring the fluid to rest at a stagnation point and compares stagnation pressure to static pressure, directly yielding local **fluid velocity** via $v = \\sqrt{2(P_{\\text{stag}} - P_{\\text{static}})/\\rho}$. A Bourdon tube and a manometer measure pressure (not velocity directly), while a Venturi meter is an obstruction flowmeter designed to measure total pipe volumetric discharge ($Q$).",
      "calculatorTip": "Aircraft airspeed indicators use a **Pitot-static tube**; pipe discharge measurement uses a **Venturi meter** or orifice plate.",
      "trap": "Do not confuse a Pitot tube (point fluid velocity) with a Venturi meter (pipe volumetric flow rate) or a Bourdon tube (mechanical pressure gauge).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-012",
      "number": 12,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Ideal vs. Real Fluid",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q15)",
      "prompt": "A fluid that is frictionless and incompressible.",
      "choices": [
        "Gas and liquid",
        "Incompressible fluid",
        "Ideal fluid",
        "Liquid"
      ],
      "answerIndex": 2,
      "solution": "An **ideal fluid** is an idealized model defined by two simultaneous assumptions: zero viscosity (**frictionless**, $\\mu = 0$) and constant density (**incompressible**, $\\rho = \\text{const}$). Real liquids and gases always possess finite viscosity, and an incompressible fluid only guarantees constant density without requiring zero viscosity.",
      "calculatorTip": "Ideal fluid = **inviscid** ($\\mu = 0$) + **incompressible** ($\\rho = \\text{const}$). Real fluids always have viscosity!",
      "trap": "Picking incompressible fluid misses the frictionless ($\\mu = 0$) requirement—water is nearly incompressible, yet it is a real viscous fluid.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-013",
      "number": 13,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Cohesion vs. Adhesion",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q16)",
      "prompt": "The property of a fluid with its molecules attracted to each other.",
      "choices": [
        "Cohesion",
        "Surface tension",
        "Viscosity",
        "Adhesion"
      ],
      "answerIndex": 0,
      "solution": "**Cohesion** is the intermolecular attraction between **like molecules** of the same fluid sticking to one another (for example, mercury molecules clinging tightly together into rounded droplets). Adhesion is attraction between unlike molecules (such as liquid sticking to a glass wall), surface tension is the macroscopic interfacial force per unit length caused by unbalanced cohesion at a free surface, and viscosity is resistance to shear flow.",
      "calculatorTip": "**Co-**hesion = **co**workers of the **same** kind sticking together; **Ad-**hesion = sticking to a **different** surface (like adhesive tape).",
      "trap": "Do not confuse cohesion (like-to-like attraction) with adhesion (liquid-to-wall attraction) or surface tension (the surface-level manifestation of cohesion).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-014",
      "number": 14,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Assumptions",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q18)",
      "prompt": "The equation which states that the total energy in the steady flow of a frictionless and incompressible fluid is constant.",
      "choices": [
        "Continuity equation",
        "Reynolds equation",
        "Bernoulli's equation",
        "General energy equation"
      ],
      "answerIndex": 2,
      "solution": "**Bernoulli's equation**, $\\dfrac{P}{\\gamma} + \\dfrac{v^2}{2g} + z = \\text{const}$, states that total mechanical energy per unit weight stays constant along a streamline for steady, frictionless (inviscid), and incompressible flow with no pump or turbine work. The continuity equation expresses conservation of mass, the Reynolds equation applies to hydrodynamic lubrication or turbulent averaging, and the general energy equation extends Bernoulli's relation to real viscous flows with head losses, pumps, and turbines.",
      "calculatorTip": "Bernoulli's 4 classic restrictions: **S-I-I-S** = Steady, Incompressible, Inviscid (frictionless), along a Streamline.",
      "trap": "Do not pick the general energy equation when the prompt specifies a frictionless fluid—the general energy equation specifically accounts for friction head loss $h_L$ and shaft work.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-015",
      "number": 15,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Viscosity Definition",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q19)",
      "prompt": "The property of a fluid which offers resistance to shear.",
      "choices": [
        "Surface tension",
        "Friction loss",
        "Viscosity",
        "Density"
      ],
      "answerIndex": 2,
      "solution": "**Viscosity** is the intrinsic fluid property that measures internal resistance to shear deformation when adjacent fluid layers slide past one another ($\\tau = \\mu\\,du/dy$). Friction loss is a system energy drop caused by flow through a pipe (not a fluid property), density is mass per unit volume, and surface tension acts only at a liquid interface.",
      "calculatorTip": "Think of pouring honey vs. water: honey's high internal resistance to sliding layers is high **viscosity** ($\\mu$).",
      "trap": "Friction loss is an outcome in a pipe ($h_f$), whereas viscosity is the underlying fluid property.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-016",
      "number": 16,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Steady Flow Definition",
      "sourceTag": "G-Forms · GF-ESAS-14 (GF-ESAS-14-Q20)",
      "prompt": "The flow in which the quantity of fluid per unit time is constant.",
      "choices": [
        "Critical flow",
        "Unsteady flow",
        "Steady flow",
        "Laminar flow"
      ],
      "answerIndex": 2,
      "solution": "In **steady flow**, flow conditions—including the discharge (quantity of fluid passing a section per unit time)—remain constant over time ($\\partial Q/\\partial t = 0$). Unsteady flow varies with time, laminar flow describes smooth non-mixing layers regardless of whether flow rate is changing slowly, and critical flow is an open-channel condition where Froude number equals $1$.",
      "calculatorTip": "**Steady** always means zero change with **time** ($\\partial / \\partial t = 0$).",
      "trap": "Do not confuse steady flow (constant over time) with laminar flow (smooth parallel layers—turbulent flow can also be steady in time-average, and laminar flow can be unsteady).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-017",
      "number": 17,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Unsteady Flow Definition",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q01)",
      "prompt": "The flow in which the quantity of fluid per unit time is NOT constant.",
      "choices": [
        "Unsteady flow",
        "Laminar flow",
        "Steady flow",
        "Critical flow"
      ],
      "answerIndex": 0,
      "solution": "**Unsteady flow** (transient flow) occurs whenever fluid discharge or local velocity changes with time ($\\partial Q/\\partial t \\ne 0$), such as when opening a valve or draining a tank as its water level drops. Steady flow has constant discharge over time, laminar flow refers to smooth layered motion, and critical flow marks the transition between subcritical and supercritical open-channel flow.",
      "calculatorTip": "Watch for the word **NOT** in the stem: changing with time = **unsteady** flow.",
      "trap": "Reading too fast misses the capitalized **NOT** and leads students to select steady flow by habit.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-018",
      "number": 18,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Flow Regime Identification",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q02)",
      "prompt": "The flow in which the paths of the individual particles of fluid do not cross each other.",
      "choices": [
        "Laminar flow",
        "Critical flow",
        "Steady flow",
        "Turbulent flow"
      ],
      "answerIndex": 0,
      "solution": "In **laminar flow** (pipe Reynolds number $\\text{Re} < 2{,}100$), viscous forces damp out disturbances so fluid moves in smooth, orderly parallel sheets (laminae) whose particle trajectories do not cross or mix chaotically. In turbulent flow particles swirl and cross paths randomly, steady flow describes time invariance rather than path crossing, and critical flow refers to Froude number $= 1$ or the laminar-to-turbulent threshold.",
      "calculatorTip": "**Laminar** comes from the Latin 'lamina' (thin smooth sheet)—particles glide in parallel layers without crossing.",
      "trap": "Steady flow does not guarantee non-crossing particle paths—fully turbulent pipe flow can still have a steady mean flow rate.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-019",
      "number": 19,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Flow Regime Identification",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q03)",
      "prompt": "The flow in which the paths of individual particles cross each other and particles have no definite paths.",
      "choices": [
        "Steady flow",
        "Laminar flow",
        "Turbulent flow",
        "Critical flow"
      ],
      "answerIndex": 2,
      "solution": "**Turbulent flow** (pipe $\\text{Re} > 4{,}000$) is dominated by inertial forces and swirling three-dimensional eddies, causing fluid particles to mix vigorously along erratic, intersecting paths with no fixed smooth trajectory. Laminar flow keeps particle paths smooth and parallel, critical flow marks a regime boundary, and steady flow describes time-independent average properties.",
      "calculatorTip": "Pipe flow regimes: **Laminar** ($\\text{Re} < 2{,}100$, parallel layers) vs. **Turbulent** ($\\text{Re} > 4{,}000$, chaotic mixing eddies).",
      "trap": "Do not confuse turbulent flow (spatial mixing and eddies) with unsteady flow (time-varying mean discharge).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-020",
      "number": 20,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Flow Dimensionality",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q04)",
      "prompt": "The flow of a fluid or stream which may be represented by a straight line.",
      "choices": [
        "One-dimensional flow",
        "Steady flow",
        "Two-dimensional flow",
        "Turbulent flow"
      ],
      "answerIndex": 0,
      "solution": "In classical hydraulics, **one-dimensional flow** ignores transverse variations across a conduit so flow properties depend on only a single spatial coordinate along a **straight line** (one axis). Two-dimensional flow requires two spatial coordinates in a plane (curved streamlines in a plane), while turbulent flow and steady flow describe mixing and time behavior rather than geometric dimensionality.",
      "calculatorTip": "Dimension count = coordinate count: **1D** = straight line ($x$); **2D** = planar curve ($x, y$); **3D** = full space ($x, y, z$).",
      "trap": "Students sometimes think straight flow means laminar or steady, forgetting that straight-line coordinate reduction defines 1D flow.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-021",
      "number": 21,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Flow Dimensionality",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q05)",
      "prompt": "The flow of a fluid or stream which may be represented by a curve.",
      "choices": [
        "Constant flow",
        "One-dimensional flow",
        "Two-dimensional flow",
        "Steady flow"
      ],
      "answerIndex": 2,
      "solution": "In classical hydraulics, **two-dimensional flow** occurs when fluid particles move along identical **curved paths** in parallel planes (such as water spilling over a wide dam crest), requiring two spatial coordinates ($x$ and $y$) to specify velocity and streamline shape. One-dimensional flow is represented along a single straight-line axis, while steady flow and constant flow describe time invariance rather than curved planar geometry.",
      "calculatorTip": "Pair the two textbook definitions: straight line (1 coordinate) $\\to$ **1D flow**; planar curve (2 coordinates) $\\to$ **2D flow**.",
      "trap": "A curved streamline in a plane requires two coordinates ($x, y$), distinguishing it from straight-line 1D hydraulics flow.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-022",
      "number": 22,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Streamline Definition",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q07)",
      "prompt": "An imaginary line, a tangent to which at any point indicates the direction of motion at that point.",
      "choices": [
        "Streak line",
        "Critical line",
        "Streamline",
        "Channel line"
      ],
      "answerIndex": 2,
      "solution": "A **streamline** is defined as an imaginary curve drawn in a moving fluid so that its tangent at every point aligns with the instantaneous velocity vector (direction of motion) at that point—meaning no fluid can cross a streamline. A streak line connects all particles that passed through one fixed point, whereas critical line and channel line are distractors.",
      "calculatorTip": "**Tangent to velocity** = **streamline**; **snapshot of particles from one fixed point** = **streak line**.",
      "trap": "Streamline and streak line are the classic pair to confuse—look for the cue word **tangent** to lock in streamline immediately.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-023",
      "number": 23,
      "subtopic": "Fluid Kinematics",
      "category": "Concept/Twist",
      "twistType": "Non-Uniform vs. Unsteady",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q09)",
      "prompt": "The flow in which the velocities of liquid particles in all sections of the pipe or channel are not equal.",
      "choices": [
        "Non-uniform flow",
        "Steady flow",
        "Transient flow",
        "Unsteady flow"
      ],
      "answerIndex": 0,
      "solution": "**Non-uniform flow** occurs when flow velocity changes from one cross-section to another along the pipe or channel ($\\partial V/\\partial s \\ne 0$), such as water speeding up through a contracting reducer. Transient flow and unsteady flow both refer to velocity changing over **time** at a fixed location, while steady flow means velocity stays constant with time.",
      "calculatorTip": "Different speeds at different **sections** (space) = **non-uniform**; different speeds at different **times** = **unsteady/transient**.",
      "trap": "Notice that transient flow and unsteady flow mean essentially the same thing (time variation), which immediately points away from them toward spatial non-uniformity.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-024",
      "number": 24,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Energy vs. Bernoulli Scope",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q10)",
      "prompt": "An equation for fluid flow based on the first law of thermodynamics which states that the heat input into the system added to the work done on the system is equal to the change in energy of the system.",
      "choices": [
        "Reynolds equation",
        "Bernoulli's equation",
        "Energy equation",
        "Continuity equation"
      ],
      "answerIndex": 2,
      "solution": "Stating $\\Delta E = Q_{\\text{in}} + W_{\\text{on}}$ is the direct fluid-flow statement of the First Law of Thermodynamics—known as the **energy equation**. Bernoulli's equation is a restricted mechanical balance assuming zero heat transfer, zero shaft work, and zero friction; the continuity equation tracks conservation of mass; and the Reynolds equation deals with thin-film lubrication or turbulent stresses.",
      "calculatorTip": "Whenever **heat input ($Q$)** or **shaft work ($W$)** enters a flow balance, you need the **energy equation**, not plain Bernoulli's equation.",
      "trap": "Students often pick Bernoulli's equation for any flow energy prompt, forgetting that Bernoulli's equation excludes heat addition, pumps, turbines, and friction.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-025",
      "number": 25,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Centrifugal Pump Energy",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q11)",
      "prompt": "In a centrifugal pump, pumping action is accomplished by imparting _____ to the fluid through a high-speed revolving impeller with vanes.",
      "choices": [
        "Potential energy",
        "Flow energy",
        "Centrifugal force",
        "Kinetic energy"
      ],
      "answerIndex": 3,
      "solution": "A centrifugal pump's high-speed spinning impeller accelerates the liquid radially outward, imparting **kinetic energy** (velocity) to the fluid; the surrounding volute casing then slows the fluid to convert that kinetic energy into pressure head. Centrifugal force is an apparent inertial force rather than an energy form imparted to the fluid, potential energy is gained later as water climbs in elevation, and flow energy ($Pv$) rises mainly in the diffuser/volute casing after leaving the impeller.",
      "calculatorTip": "Two-step centrifugal pump action: **Impeller** adds **kinetic energy** (speed) $\\to$ **Volute casing** converts it into **pressure head**.",
      "trap": "Seeing 'centrifugal pump' tempts students to pick centrifugal force, but pumps impart **energy**—specifically kinetic energy—via the spinning impeller.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-026",
      "number": 26,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Type Classification",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q12)",
      "prompt": "A vertical turbine pump with the pump and motor close-coupled and designed to be installed underground, as in the case of a deep-well pump.",
      "choices": [
        "Turbine pump",
        "Shallow pump",
        "Booster pump",
        "Submersible pump"
      ],
      "answerIndex": 3,
      "solution": "A **submersible pump** is a close-coupled vertical turbine pump-and-motor assembly sealed to operate completely submerged underground inside a deep well, eliminating the need for a long surface-to-well drive shaft. A generic turbine pump can have its motor mounted above ground, a booster pump raises pressure in an existing supply line, and a shallow pump draws from near-surface water levels.",
      "calculatorTip": "Deep-well cue: **motor submerged underground close-coupled to pump** = **submersible pump**; **motor above ground with long vertical column shaft** = **vertical shaft turbine pump**.",
      "trap": "Do not pick generic turbine pump when the motor is close-coupled and installed underground—that specifically defines a submersible pump.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-027",
      "number": 27,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Type Classification",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q13)",
      "prompt": "A centrifugal pump with one or more impellers discharging into one or more bowls, and a vertical or column pipe used to connect the bowls to the discharge head on which the pump driver is mounted.",
      "choices": [
        "Turbine pump",
        "Vertical shaft turbine pump",
        "Shallow pump",
        "Booster pump"
      ],
      "answerIndex": 1,
      "solution": "By Hydraulic Institute and NFPA 20 standards, a **vertical shaft turbine pump** consists of submerged multi-stage impeller bowls connected via a vertical column pipe (housing the line shaft) up to a surface discharge head where the electric motor or engine driver is mounted. Generic turbine pump is too broad (it also covers horizontal regenerative turbine pumps without bowls or a column pipe), a booster pump increases pressure in a pressurized pipeline, and a shallow pump operates near the surface.",
      "calculatorTip": "Spot the three parts in the stem: **bowls** + **vertical column pipe** + **driver on top discharge head** = **vertical shaft turbine pump**.",
      "trap": "Generic turbine pump is a partial distractor—always choose the exact standard classification when the vertical column and top-mounted driver are specified.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-028",
      "number": 28,
      "subtopic": "Hydrology & Hydraulics",
      "category": "Concept/Twist",
      "twistType": "Discipline Scope Distinction",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q14)",
      "prompt": "The mechanics of water or other liquids whether at rest or in motion is known as:",
      "choices": [
        "Hydraulics",
        "Fluid coupling",
        "Fluid machinery",
        "Fluid mechanics"
      ],
      "answerIndex": 0,
      "solution": "**Hydraulics** (from the Greek 'hydor', meaning water) is specifically the branch of engineering mechanics dealing with **water and other liquids** at rest or in motion. Fluid mechanics is the broader science covering **all** fluids—both liquids and gases; fluid machinery refers to devices like pumps and turbines; and a fluid coupling is a hydrodynamic power-transmission device.",
      "calculatorTip": "**Fluid mechanics** = liquids **+ gases**; **Hydraulics** = **water / liquids** specifically.",
      "trap": "Do not pick fluid mechanics when the prompt specifically narrows the scope to water or other liquids rather than gases.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-029",
      "number": 29,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Mounting Geometry",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q15)",
      "prompt": "A centrifugal pump in which the driving unit is supported by the pump having its suction and discharge flanges approximately at the center.",
      "choices": [
        "Horizontal pump",
        "In-line pump",
        "Shallow pump",
        "Vertical pump"
      ],
      "answerIndex": 1,
      "solution": "An **in-line pump** is a centrifugal pump whose suction and discharge flanges lie on approximately the same straight pipe centerline and whose casing directly supports the drive motor, allowing it to bolt right into a straight run of piping like a valve. Horizontal and vertical pumps refer broadly to shaft orientation (and typically mount on separate baseplates), while a shallow pump draws from a shallow water source.",
      "calculatorTip": "Suction and discharge aligned along the **same pipe line** + motor supported on the pump casing = **in-line pump**.",
      "trap": "Many in-line pumps happen to have vertical shafts, so students pick vertical pump—focus on the aligned suction/discharge flanges and self-supported driver.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-030",
      "number": 30,
      "subtopic": "Flow Measurement",
      "category": "Concept/Twist",
      "twistType": "Pitot vs. Piezometer",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q16)",
      "prompt": "A device used to measure the pressure of water discharged from a nozzle or flowing in a pipe by having its open end in the water and the other end connected to a gauge or manometer.",
      "choices": [
        "Manometer",
        "Piezometer",
        "Pitot tube",
        "Bourdon gauge"
      ],
      "answerIndex": 2,
      "solution": "A **Pitot tube** (including nozzle Pitot gauges used in fire-flow testing) inserts its small open tip directly into a moving pipe stream or free nozzle jet to capture total stagnation pressure, while its other end attaches to a pressure gauge or manometer. A piezometer is an open vertical standpipe tapped flush with a pipe wall (it reads static head by liquid rise and cannot measure a free nozzle jet), while a manometer and Bourdon gauge are the pressure readout instruments connected to the tube rather than the probe itself.",
      "calculatorTip": "Spot the cue **discharged from a nozzle** + **connected to a gauge or manometer**—only a **Pitot tube** captures velocity/stagnation pressure from a free jet.",
      "trap": "Piezometers only measure static pressure inside a closed pipe wall and have no gauge attached—they cannot read a nozzle discharge jet.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-031",
      "number": 31,
      "subtopic": "Fluid Statics",
      "category": "Concept/Twist",
      "twistType": "Gauge vs. Absolute Pressure",
      "sourceTag": "G-Forms · GF-ESAS-15 (GF-ESAS-15-Q20)",
      "prompt": "The term implying the pressure on a gauge in open air, the gauge being connected to a closed pipe.",
      "choices": [
        "Gauge pressure",
        "Partial pressure",
        "Absolute pressure",
        "Atmospheric pressure"
      ],
      "answerIndex": 0,
      "solution": "A pressure gauge sitting in open air measures the difference between the fluid pressure inside the closed pipe and the surrounding atmospheric pressure—this reading is **gauge pressure** ($P_{\\text{gauge}} = P_{\\text{abs}} - P_{\\text{atm}}$). Absolute pressure is referenced to a perfect vacuum, atmospheric pressure is the ambient air pressure alone, and partial pressure is the pressure contribution of one gas in a mixture.",
      "calculatorTip": "Remember: $P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}$. An ordinary dial gauge exposed to open air reads $0$ when vented to the atmosphere.",
      "trap": "Do not confuse atmospheric pressure (the reference baseline around the gauge) with gauge pressure (the pressure **above** atmosphere inside the pipe).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-032",
      "number": 32,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Component Role",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q01)",
      "prompt": "The basic part of a centrifugal pump that imparts velocity to liquid, resulting from centrifugal force as it is rotated.",
      "choices": [
        "Shaft",
        "Casing",
        "Impeller",
        "Eye"
      ],
      "answerIndex": 2,
      "solution": "The **impeller** is the rotating vaned rotor inside a centrifugal pump that spins the liquid outward, imparting velocity (kinetic energy) to the fluid. The casing collects the exiting flow and converts velocity into pressure head, the shaft merely transmits mechanical torque from the motor to the impeller, and the eye is the central suction inlet where liquid enters the impeller.",
      "calculatorTip": "Pump anatomy split: **Eye** = liquid entry; **Shaft** = drives rotation; **Impeller** = adds velocity; **Casing** = converts velocity to pressure.",
      "trap": "Do not confuse the impeller (adds velocity) with the volute casing (converts velocity into pressure).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-033",
      "number": 33,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Component Role",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q02)",
      "prompt": "A basic part of the centrifugal pump that gives direction to the flow from the impeller and converts this velocity energy into pressure that is usually measured in meters of head.",
      "choices": [
        "Casing",
        "Pump eye",
        "Impeller",
        "Shaft"
      ],
      "answerIndex": 0,
      "solution": "The **casing** (volute or diffuser casing) encloses the impeller, guides the discharging stream toward the outlet flange, and gradually expands the flow area to slow the fluid down—converting velocity (kinetic) energy into static **pressure head**. The impeller adds kinetic energy rather than diffusing it to pressure, the pump eye is the suction entry, and the shaft transmits torque.",
      "calculatorTip": "Expanding spiral **volute casing** slows the liquid ($v\\downarrow$) so Bernoulli raises pressure ($P\\uparrow$).",
      "trap": "Students often pick impeller for any centrifugal-pump energy question—look closely at whether velocity is being **added** (impeller) or **converted to pressure** (casing).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-034",
      "number": 34,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Pump Selection Basics",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q03)",
      "prompt": "One of the most popular pumps because of its simplicity, low cost, and ability to operate under a wide variety of conditions.",
      "choices": [
        "Reciprocating pumps",
        "Diaphragm pumps",
        "Rotary pumps",
        "Centrifugal pumps"
      ],
      "answerIndex": 3,
      "solution": "**Centrifugal pumps** are the most widely used industrial and municipal pumps because they have a simple rotating design (no suction/discharge valves or pistons), low purchase and maintenance cost, smooth non-pulsating output, and wide operating flexibility. Reciprocating, rotary, and diaphragm pumps are positive-displacement machines reserved for specialized high-pressure, high-viscosity, or precise metering tasks.",
      "calculatorTip": "Workhorse general-purpose pump = **centrifugal**; high-pressure / metering / viscous specialty = **positive-displacement** (reciprocating, rotary, diaphragm).",
      "trap": "Reciprocating and diaphragm pumps cost more and require check valves and pulsation dampers, making them far less universal than centrifugal pumps.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-035",
      "number": 35,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Centrifugal Throttling Behavior",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q04)",
      "prompt": "What can you say about the following statement regarding centrifugal pumps? \"The discharge of centrifugal pumps can be throttled without building up excessive pressure or overloading its driving unit.\"",
      "choices": [
        "The statement is true.",
        "The statement is not applicable for centrifugal pumps.",
        "The statement is not true.",
        "The statement is true only for reciprocating pumps."
      ],
      "answerIndex": 0,
      "solution": "**The statement is true** for standard radial-flow centrifugal pumps: throttling or briefly closing the discharge valve limits head to a finite shutoff head (only moderately above rated head) and actually **reduces** shaft power demand—which is why centrifugal pumps are commonly started against a closed discharge valve. Claiming the statement is false or not applicable misses this key advantage, and saying it is true only for reciprocating pumps is completely backwards—throttling a positive-displacement reciprocating pump without a relief valve builds dangerous pressure and overloads the motor.",
      "calculatorTip": "Start a radial **centrifugal pump** with discharge valve **closed** (minimum motor load); NEVER close the discharge of a **reciprocating** pump without a relief valve! (Note: avoid prolonged dead-heading so trapped fluid does not overheat.)",
      "trap": "Do not confuse centrifugal pumps with positive-displacement reciprocating pumps—throttling a reciprocating pump causes runaway pressure and motor overload.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-036",
      "number": 36,
      "subtopic": "Hydrology & Hydraulics",
      "category": "Concept/Twist",
      "twistType": "Groundwater Terminology",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q05)",
      "prompt": "An underground formation that contains sufficient saturated permeable material to yield significant quantities of water.",
      "choices": [
        "Water line",
        "Water table",
        "Aquifer",
        "Reservoir"
      ],
      "answerIndex": 2,
      "solution": "An **aquifer** is an underground geological layer of water-bearing permeable rock, sand, or gravel capable of storing and transmitting usable quantities of groundwater to wells and springs. The water table is only the **upper surface** of the saturated zone (not the rock formation itself), a reservoir generally refers to an above-ground storage impoundment, and a water line is a pipe or surface elevation mark.",
      "calculatorTip": "**Aquifer** = underground permeable water-bearing **formation**; **water table** = top **surface** of groundwater saturation.",
      "trap": "Do not confuse the water table (a 2D elevation boundary) with the aquifer (the 3D saturated rock/gravel formation below it).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-037",
      "number": 37,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Cavitation Location Check",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q07)",
      "prompt": "Cavitation may appear along stationary parts of the pump casing or along the impeller's moving vanes. This statement for a centrifugal pump is:",
      "choices": [
        "True",
        "False",
        "Not applicable",
        "Applicable only for a reciprocating pump"
      ],
      "answerIndex": 0,
      "solution": "This statement is **True**. Cavitation occurs anywhere local static liquid pressure drops below the liquid's vapor pressure, causing vapor bubbles to form and violently implode downstream. In a centrifugal pump, low-pressure zones arise most commonly along the suction side of the **moving impeller vanes**, and can also form along **stationary casing parts** such as the suction throat, diffuser vanes, or volute tongue—ruling out False, Not applicable, and reciprocating-only options.",
      "calculatorTip": "Cavitation depends strictly on local $P_{\\text{static}} < P_{\\text{vapor}}$, which can happen on both moving impeller blades and stationary casing passages.",
      "trap": "Students often assume cavitation damages only the spinning impeller, forgetting that stationary diffuser vanes and volute cutwaters also suffer cavitation pitting.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-038",
      "number": 38,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Hydraulic Transient ID",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q08)",
      "prompt": "It is an increase in pressure in a pipe caused by a sudden velocity decrease, usually caused by a valve's closure.",
      "choices": [
        "Cavitation",
        "Capillarity",
        "Aeroevaporation",
        "Water hammer"
      ],
      "answerIndex": 3,
      "solution": "**Water hammer** (hydraulic surge) is the sharp pressure spike ($\\Delta P = \\rho c \\Delta v$) that propagates through a pipeline when moving liquid is abruptly decelerated by rapid valve closure or sudden pump shutdown. Cavitation is vapor-bubble formation from a pressure **drop** below vapor pressure, capillarity is liquid rise/fall in narrow tubes due to surface tension, and aeroevaporation is a distractor.",
      "calculatorTip": "Sudden valve slam $\\to$ huge pressure **spike** = **water hammer**; low suction pressure below $P_v$ $\\to$ vapor bubbles = **cavitation**.",
      "trap": "Do not mix up water hammer (high-pressure shock wave from sudden deceleration) with cavitation (low-pressure boiling).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-039",
      "number": 39,
      "subtopic": "Pumps & Turbomachinery",
      "category": "Concept/Twist",
      "twistType": "Cavitation Mechanism",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q09)",
      "prompt": "It refers to conditions within the pump where cavities filled with vapor are formed due to a pressure drop on the suction side.",
      "choices": [
        "Vibration of the unit",
        "Cavitation",
        "Decrease in capacity",
        "Pitting due to chemical reaction"
      ],
      "answerIndex": 1,
      "solution": "**Cavitation** is the formation of vapor-filled cavities (bubbles) when local liquid pressure on the suction side drops below the liquid's vapor pressure, followed by violent bubble collapse in higher-pressure regions. Vibration of the unit and decrease in capacity are secondary **symptoms** of cavitation rather than the phenomenon itself, and cavitation pitting is caused by mechanical shock waves from imploding bubbles, not chemical corrosion.",
      "calculatorTip": "Key prevention check: keep available $\\text{NPSH}_A$ safely above required $\\text{NPSH}_R$ so suction pressure never falls below vapor pressure $P_v$.",
      "trap": "Cavitation pitting looks like corrosion, so students sometimes pick chemical reaction—in reality it is purely mechanical erosion from microscopic bubble implosions.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-040",
      "number": 40,
      "subtopic": "Pipe Flow & Friction",
      "category": "Concept/Twist",
      "twistType": "Dimensionless Number Recall",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q10)",
      "prompt": "A dimensionless ratio of the inertial flow forces to the viscous forces within the fluid is known as:",
      "choices": [
        "Reynolds number",
        "Kinematic viscosity",
        "Absolute viscosity",
        "Euler's number"
      ],
      "answerIndex": 0,
      "solution": "The **Reynolds number**, $\\text{Re} = \\dfrac{\\rho v D}{\\mu} = \\dfrac{v D}{\\nu}$, is the dimensionless ratio of **inertial forces to viscous forces** that determines whether flow is laminar or turbulent. Euler's number is the ratio of pressure forces to inertial forces, while absolute viscosity ($\\mu$) and kinematic viscosity ($\\nu$) are dimensional fluid properties, not dimensionless ratios.",
      "calculatorTip": "Memorize the force ratios: **Reynolds** = inertia / viscous; **Froude** = inertia / gravity; **Euler** = pressure / inertia; **Mach** = speed / sound speed.",
      "trap": "Absolute and kinematic viscosity have physical units ($\\text{Pa}\\cdot\\text{s}$ and $\\text{m}^2/\\text{s}$), so they can never be a dimensionless ratio.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-041",
      "number": 41,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Head Terms",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q11)",
      "prompt": "In Bernoulli's energy equation, the specific kinetic energy is known as:",
      "choices": [
        "Elevation head",
        "Velocity head",
        "Head loss",
        "Pressure head"
      ],
      "answerIndex": 1,
      "solution": "In head form of Bernoulli's equation, $\\dfrac{P}{\\gamma} + \\dfrac{v^2}{2g} + z = H$, the kinetic energy per unit weight $\\dfrac{v^2}{2g}$ is called the **velocity head** (measured in meters of fluid). Pressure head ($P/\\gamma$) represents static pressure/flow energy, elevation head ($z$) represents gravitational potential energy, and head loss ($h_L$) accounts for irreversible friction energy dissipated in real pipes.",
      "calculatorTip": "Check dimensions of $v^2/(2g)$: $(\\text{m/s})^2 / (\\text{m/s}^2) = \\text{m}$—kinetic energy expressed as vertical height of fluid!",
      "trap": "Do not confuse velocity head ($v^2/2g$, dynamic/kinetic) with pressure head ($P/\\gamma$, static) or elevation head ($z$, potential).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-042",
      "number": 42,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Head Terms",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q12)",
      "prompt": "In Bernoulli's energy equation, the static energy is known as:",
      "choices": [
        "Velocity head",
        "Pressure head",
        "Elevation head",
        "Head loss"
      ],
      "answerIndex": 1,
      "solution": "In Bernoulli's head equation, $\\dfrac{P}{\\gamma} + \\dfrac{v^2}{2g} + z = H$, the static pressure (flow) energy per unit weight $\\dfrac{P}{\\gamma}$ is the **pressure head**. Velocity head ($v^2/2g$) represents dynamic kinetic energy, elevation head ($z$) represents gravitational potential energy, and head loss ($h_L$) represents frictional dissipation.",
      "calculatorTip": "Bernoulli's three heads: **Pressure head** $P/\\gamma$ (static energy), **Velocity head** $v^2/(2g)$ (kinetic energy), **Elevation head** $z$ (potential energy).",
      "trap": "Notice that elevation head is called **potential** energy, while static pressure energy ($P/\\gamma$) is **pressure head**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-043",
      "number": 43,
      "subtopic": "Fluid Dynamics",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Head Terms",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q13)",
      "prompt": "In Bernoulli's energy equation, the potential energy is known as:",
      "choices": [
        "Pressure head",
        "Head loss",
        "Velocity head",
        "Elevation head"
      ],
      "answerIndex": 3,
      "solution": "Dividing gravitational potential energy $m g z$ by fluid weight $m g$ leaves height $z$, which in Bernoulli's equation ($P/\\gamma + v^2/(2g) + z = H$) is called the **elevation head** (or potential head). Velocity head ($v^2/2g$) is kinetic energy, pressure head ($P/\\gamma$) is static pressure energy, and head loss ($h_L$) is friction loss.",
      "calculatorTip": "Potential energy per unit weight = $m g z / (m g) = z$ (**elevation head** in meters).",
      "trap": "Always measure elevation head $z$ vertically from one consistent horizontal datum across both points in Bernoulli's equation.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-044",
      "number": 44,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Property vs. Stress",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q14)",
      "prompt": "It is a measure of the resistance to flow of a certain fluid.",
      "choices": [
        "Reynolds stress",
        "Euler's stress",
        "Viscosity",
        "Shear stress"
      ],
      "answerIndex": 2,
      "solution": "**Viscosity** ($\\mu$) is the fluid property measuring how strongly a fluid resists flowing or shearing—thick oils have high viscosity while water and air have low viscosity. Shear stress ($\\tau$) is the force per unit area acting on a flow plane (not the intrinsic material resistance), Reynolds stress represents turbulent momentum transfer from velocity fluctuations, and Euler's stress is a distractor.",
      "calculatorTip": "In $\\tau = \\mu\\,(du/dy)$, **viscosity $\\mu$** is the material resistance property, whereas **shear stress $\\tau$** is the resulting stress.",
      "trap": "Do not confuse shear stress (which depends on how fast you shear the fluid) with viscosity (the fluid's own resistance to flow).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-045",
      "number": 45,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Dynamic vs. Kinematic Viscosity Units",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q15)",
      "prompt": "The common unit of kinematic viscosity is:",
      "choices": [
        "$\\text{N}\\cdot\\text{s/m}^2$",
        "$\\text{m}^2/\\text{s}$",
        "$\\text{dyne}\\cdot\\text{s/cm}^2$",
        "$\\text{slug}/(\\text{ft}\\cdot\\text{s})$"
      ],
      "answerIndex": 1,
      "solution": "Kinematic viscosity is defined as $\\nu = \\dfrac{\\mu}{\\rho}$. Dividing dynamic viscosity ($\\text{kg}/(\\text{m}\\cdot\\text{s})$) by density ($\\text{kg/m}^3$) cancels mass completely, leaving pure area-per-time units: **$\\text{m}^2/\\text{s}$** (or $\\text{cm}^2/\\text{s} = \\text{Stokes}$ in CGS). All three distractors—$\\text{N}\\cdot\\text{s/m}^2$ (SI), $\\text{dyne}\\cdot\\text{s/cm}^2$ (Poise, CGS), and $\\text{slug}/(\\text{ft}\\cdot\\text{s})$ (US)—contain mass/force and are units of **dynamic (absolute) viscosity** $\\mu$, not kinematic viscosity.",
      "calculatorTip": "**Kinematic** means pure motion (length & time only, ZERO force or mass): look for $\\text{m}^2/\\text{s}$, $\\text{cm}^2/\\text{s}$, or $\\text{ft}^2/\\text{s}$!",
      "trap": "Students often grab $\\text{N}\\cdot\\text{s/m}^2$ ($\\text{Pa}\\cdot\\text{s}$) for any SI viscosity question—remember that $\\text{Pa}\\cdot\\text{s}$ is dynamic viscosity $\\mu$, while kinematic $\\nu$ has NO Newtons or kilograms.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-046",
      "number": 46,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "CGS Viscosity Conversion",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q16)",
      "prompt": "One poise is equivalent to:",
      "choices": [
        "$\\text{dyne}\\cdot\\text{s/cm}^2$",
        "$\\text{N}\\cdot\\text{s/m}^2$",
        "$\\text{slug}/(\\text{ft}\\cdot\\text{s})$",
        "$\\text{cm}^2/\\text{s}$"
      ],
      "answerIndex": 0,
      "solution": "In the CGS system, $1\\text{ Poise} = 1\\text{ g}/(\\text{cm}\\cdot\\text{s}) = 1\\text{ dyne}\\cdot\\text{s/cm}^2$ because $1\\text{ dyne} = 1\\text{ g}\\cdot\\text{cm/s}^2$, so dividing by $\\text{cm}^2$ and multiplying by $\\text{s}$ gives $\\text{g}/(\\text{cm}\\cdot\\text{s})$. Meanwhile, $\\text{cm}^2/\\text{s}$ is $1\\text{ Stokes}$ (kinematic viscosity), $1\\text{ N}\\cdot\\text{s/m}^2 = 10\\text{ Poise}$ (ten times larger, not $1\\text{ Poise}$), and $1\\text{ slug}/(\\text{ft}\\cdot\\text{s}) \\approx 478.8\\text{ Poise}$.",
      "calculatorTip": "Memorize both CGS benchmarks: $1\\text{ Poise} = 1\\text{ dyne}\\cdot\\text{s/cm}^2 = 0.1\\text{ Pa}\\cdot\\text{s}$; $1\\text{ Stokes} = 1\\text{ cm}^2/\\text{s} = 10^{-4}\\text{ m}^2/\\text{s}$.",
      "trap": "Do not equate $1\\text{ Poise}$ with $1\\text{ N}\\cdot\\text{s/m}^2$—they differ by a factor of $10$ ($1\\text{ Pa}\\cdot\\text{s} = 10\\text{ Poise}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-047",
      "number": 47,
      "subtopic": "Fluid Properties",
      "category": "Concept/Twist",
      "twistType": "Instrument Recognition",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q17)",
      "prompt": "An instrument used to measure the viscosity of a fluid.",
      "choices": [
        "Viscometer",
        "Hydrometer",
        "Baumanometer",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "A **viscometer** (viscosimeter) measures the viscosity of a fluid—for example by timing liquid flow through a calibrated capillary tube (Ostwald/Saybolt viscometer) or measuring drag torque on a rotating spindle. A hydrometer measures liquid specific gravity, and a baumanometer (sphygmomanometer) measures blood pressure, ruling out None of the above.",
      "calculatorTip": "Root word check: **visco**-meter $\\to$ viscosity; **hydro**-meter $\\to$ liquid density/specific gravity.",
      "trap": "Do not confuse hydrometer (density/specific gravity) with viscometer (resistance to flow).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-048",
      "number": 48,
      "subtopic": "Flow Measurement",
      "category": "Concept/Twist",
      "twistType": "False-Friend Instrument Trap",
      "sourceTag": "G-Forms · GF-ESAS-16 (GF-ESAS-16-Q20)",
      "prompt": "A rotameter is a device used to measure:",
      "choices": [
        "Rotation",
        "Absolute pressure",
        "Velocity of fluid",
        "Flow"
      ],
      "answerIndex": 3,
      "solution": "A **rotameter** is a variable-area **flowmeter** consisting of a tapered vertical tube and a buoyant float that rises to a calibrated scale height directly reading volumetric **flow** rate (such as $\\text{L/min}$ or $\\text{GPM}$). Despite its name (which comes from slanted slots that gently spin the float for stability), it does NOT measure shaft rotation (a tachometer does), nor absolute pressure (barometer/pressure transducer), nor local point velocity (a Pitot tube does).",
      "calculatorTip": "Classic exam false friend: **Rotameter** measures **flow rate** (variable-area flowmeter), NOT rotation! **Tachometer** measures RPM/rotation.",
      "trap": "The root 'rota-' tricks students into picking rotation—always link rotameter to a clear vertical tapered flow tube with a floating bob.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-049",
      "number": 49,
      "subtopic": "Thermodynamic Systems",
      "category": "Concept/Twist",
      "twistType": "Control Volume vs. Control Mass",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q01)",
      "prompt": "Which of the following would be identified with a control volume in thermodynamics?",
      "choices": [
        "Compression of air in a cylinder",
        "Expansion of the gas in a cylinder after combustion",
        "The Goodyear blimp during flight",
        "Filling a tire with air at the service station"
      ],
      "answerIndex": 3,
      "solution": "A **control volume** (open system) is a region in space whose boundary allows **mass** to cross in or out. **Filling a tire with air at the service station** has compressed air flowing into the tire across the valve boundary, making it a classic unsteady control volume. In contrast, gas expanding after combustion in a closed cylinder (valves shut), air being compressed in a closed cylinder, and a sealed Goodyear blimp during flight each keep a fixed mass inside—making them **closed systems (control masses)**.",
      "calculatorTip": "Ask one question: does **mass cross the boundary**? Yes = **control volume (open system)**; No = **control mass (closed system)**.",
      "trap": "Moving boundaries like a piston cylinder or a flying blimp do not make a system open—only **mass flow across the boundary** makes it a control volume.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-050",
      "number": 50,
      "subtopic": "Work & Heat",
      "category": "Concept/Twist",
      "twistType": "Free Expansion Zero-Work Trap",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q02)",
      "prompt": "Which of the following does NOT transfer work to or from a system?",
      "choices": [
        "A moving piston",
        "An electrical resistance heater",
        "A membrane that bursts",
        "The expanding membrane of a balloon"
      ],
      "answerIndex": 2,
      "solution": "**A membrane that bursts** (for example, puncturing a thin diaphragm separating pressurized gas from a vacuum chamber) causes unrestrained free expansion against zero resisting pressure, so **zero boundary work** ($W = 0$) is transferred to or from the system. By contrast, a moving piston and the expanding membrane of a balloon push against external pressure to perform moving-boundary work ($W = \\int P\\,dV$), and an electrical resistance heater transfers **electrical work** ($W_e = V I \\Delta t$) across the wires entering a system that encloses the heating element.",
      "calculatorTip": "Boundary work requires pushing against a resisting external force—free expansion through a burst membrane into vacuum always has $W = 0$.",
      "trap": "Many students pick the electrical resistance heater thinking of heat—remember that in Cengel thermodynamics, electric current crossing the system boundary into an enclosed resistor counts as **electrical work** ($VI\\Delta t$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-051",
      "number": 51,
      "subtopic": "Thermodynamic Processes",
      "category": "Concept/Twist",
      "twistType": "Adiabatic vs. Isentropic Trap",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q05)",
      "prompt": "An adiabatic process is characterized by which of the following?",
      "choices": [
        "It is isothermal",
        "The entropy change is zero",
        "The heat transfer is zero",
        "It is reversible"
      ],
      "answerIndex": 2,
      "solution": "By definition, an **adiabatic process** is one in which **the heat transfer is zero** ($Q = 0$)—either because the system is well insulated or the process occurs too quickly for heat to cross the boundary. It does NOT have to be reversible (throttling and frictional compression are irreversible adiabatic processes), it is generally NOT isothermal (temperature drops on adiabatic expansion and rises on compression), and its entropy change is zero ONLY if the process is also reversible (isentropic).",
      "calculatorTip": "Adiabatic = $Q = 0$ ONLY. Isentropic = $Q = 0$ **AND** reversible ($\\Delta S = 0$).",
      "trap": "Do not equate adiabatic with zero entropy change—an irreversible adiabatic process (like throttling) still has $Q = 0$ yet increases entropy ($\\Delta S > 0$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-052",
      "number": 52,
      "subtopic": "Thermodynamic Systems",
      "category": "Concept/Twist",
      "twistType": "Open vs. Closed Device ID",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q06)",
      "prompt": "An open-system First Law of Thermodynamics analysis should be utilized for all of the following EXCEPT:",
      "choices": [
        "A turbine",
        "A nozzle",
        "A compressor",
        "A piston-cylinder device with no inlet/exhaust valves"
      ],
      "answerIndex": 3,
      "solution": "**A piston-cylinder device with no inlet/exhaust valves** traps a fixed mass of working fluid inside a sealed chamber—no mass can enter or leave, so it is a **closed system** (analyzed with $\\Delta U = Q - W$), NOT an open system. A turbine, a compressor, and a nozzle all have fluid continuously flowing in and out across their boundaries, requiring the open-system Steady-Flow Energy Equation.",
      "calculatorTip": "Closed-system cue: **sealed tank** or **piston-cylinder without valves**. Open-system cue: **turbine, pump, compressor, boiler, condenser, nozzle, diffuser, valve**.",
      "trap": "Watch for the word **EXCEPT**—a moving piston changes volume, but without inlet or exhaust valves, zero mass crosses the boundary.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-053",
      "number": 53,
      "subtopic": "Thermodynamic Properties",
      "category": "Concept/Twist",
      "twistType": "Enthalpy Definition",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q07)",
      "prompt": "Which of the following in thermodynamics is considered the heat content of a system?",
      "choices": [
        "Internal heat",
        "Entropy",
        "Molar heat",
        "Enthalpy"
      ],
      "answerIndex": 3,
      "solution": "**Enthalpy** ($H = U + PV$) is classically referred to as the **heat content** of a system because during a constant-pressure process with only boundary work, the heat added equals the change in enthalpy ($Q_P = \\Delta H$). Entropy measures energy dispersal or disorder rather than heat content, molar heat refers to heat capacity per mole, and internal heat is not a standard thermodynamic state property (the stored energy alone is called internal energy $U$).",
      "calculatorTip": "Remember $H = U + PV$: at constant pressure, $Q = \\Delta H$ (which is why steam tables list enthalpy $h$ for boilers and heat exchangers).",
      "trap": "Strictly speaking heat is energy in transit rather than stored inside a body, yet board exams classically tie the phrase 'heat content' to **enthalpy** ($H$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-054",
      "number": 54,
      "subtopic": "Temperature Scales",
      "category": "Concept/Twist",
      "twistType": "Temperature Conversion Formula",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q08)",
      "prompt": "Which of the following formulas is CORRECT for temperature conversion?",
      "choices": [
        "$T_F = \\frac{9}{5}T_C + 32$",
        "$T_F = \\frac{9}{5}T_C - 32$",
        "$T_F = \\frac{5}{9}T_C - 32$",
        "$T_F = \\frac{5}{9}T_C + 32$"
      ],
      "answerIndex": 0,
      "solution": "The exact Celsius-to-Fahrenheit conversion is **$T_F = \\dfrac{9}{5}T_C + 32$** (or $1.8\\,T_C + 32$). Check two everyday anchors: water freezes at $T_C = 0^\\circ\\text{C} \\implies \\frac{9}{5}(0) + 32 = 32^\\circ\\text{F}$ (ruling out both $-32$ formulas), and boils at $T_C = 100^\\circ\\text{C} \\implies \\frac{9}{5}(100) + 32 = 212^\\circ\\text{F}$ (whereas $\\frac{5}{9}(100) + 32 = 87.6^\\circ\\text{F}$, ruling out the $\\frac{5}{9}$ formulas).",
      "calculatorTip": "Instant sanity test: plug $T_C = 0$ (must give $32$) and $T_C = 100$ (must give $212$). Only $\\frac{9}{5}T_C + 32$ passes both!",
      "trap": "Do not confuse $T_F = \\frac{9}{5}T_C + 32$ with the reverse formula $T_C = \\frac{5}{9}(T_F - 32)$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-055",
      "number": 55,
      "subtopic": "Heat Transfer",
      "category": "Concept/Twist",
      "twistType": "Heat Transfer Mode ID",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q09)",
      "prompt": "What is the transfer of heat due to motions of a fluid near the surface of an object?",
      "choices": [
        "Insulation",
        "Convection",
        "Radiation",
        "Conduction"
      ],
      "answerIndex": 1,
      "solution": "**Convection** is heat transfer between a solid surface and an adjacent moving liquid or gas, governed by Newton's law of cooling ($\\dot{Q} = h A (T_s - T_\\infty)$)—whether driven by buoyancy (natural convection) or a fan/pump (forced convection). Conduction transfers heat through stationary matter by direct molecular vibration/collision, radiation transfers energy via electromagnetic waves even across a vacuum, and insulation is a material that slows heat flow.",
      "calculatorTip": "Three modes: **Conduction** = solid/direct contact; **Convection** = moving fluid currents; **Radiation** = EM waves across space.",
      "trap": "Whenever the stem mentions a **moving fluid** touching a surface, lock in **convection**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-056",
      "number": 56,
      "subtopic": "Entropy & Second Law",
      "category": "Concept/Twist",
      "twistType": "Entropy Definition",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q10)",
      "prompt": "What refers to the measure of the disorder present in a given substance or system?",
      "choices": [
        "Entropy",
        "Molar heat",
        "Heat capacity",
        "Enthalpy"
      ],
      "answerIndex": 0,
      "solution": "**Entropy** ($S$, units $\\text{J/K}$ or $\\text{kJ/K}$) is the thermodynamic property quantifying molecular disorder or the dispersal of energy in a system (statistically $S = k_B \\ln \\Omega$, and classically $dS = \\delta Q_{\\text{rev}}/T$). Enthalpy ($H = U + PV$) measures total thermal plus flow energy, while heat capacity and molar heat measure how much heat is required to raise temperature by $1\\text{ K}$.",
      "calculatorTip": "**Entropy ($S$)** = molecular disorder / energy unavailability; increases in all real isolated processes ($\\Delta S_{\\text{univ}} \\ge 0$).",
      "trap": "Do not mix up **enthalpy** ($H = U + PV$, heat content) with **entropy** ($S$, molecular disorder)—their similar spelling trips rushed readers.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-057",
      "number": 57,
      "subtopic": "First Law of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Rigid-Container Zero-Work Trap",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q11)",
      "prompt": "A rigid container is heated by the sun. There is NO shaft work associated with the container. From the first law of thermodynamics, what is the resulting work equal to?",
      "choices": [
        "The heat transfer",
        "The change in internal energy",
        "The volume times the change in pressure",
        "Zero"
      ],
      "answerIndex": 3,
      "solution": "Because the container is **rigid**, its volume cannot change ($dV = 0$), so moving-boundary work is $W_b = \\int P\\,dV = 0$. With **no shaft work** either (and no electrical work crossing the boundary), the total resulting work is **Zero** ($W = 0$), so all solar heat goes straight into internal energy ($\\Delta U = Q$). Both the change in internal energy and the heat transfer equal $Q$ (not $W$), while volume times change in pressure ($V\\,\\Delta P$) applies to incompressible steady-flow pumps ($-\\int v\\,dP$), NOT a sealed rigid container.",
      "calculatorTip": "Rigid container ($dV = 0$) + no shaft/electrical work $\\implies W = 0$ immediately, and $\\Delta U = Q$.",
      "trap": "The biggest distractor is $V\\,\\Delta P$: pressure rises inside a sun-heated rigid tank, yet because the walls do not move ($dV = 0$), closed-system boundary work $\\int P\\,dV$ is strictly **zero**!",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-058",
      "number": 58,
      "subtopic": "Laws of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Laws Identification",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q12)",
      "prompt": "The thermodynamic statement of the conservation of energy of a system is the:",
      "choices": [
        "Third law",
        "First law",
        "Fourth law",
        "Second law"
      ],
      "answerIndex": 1,
      "solution": "The **First law** of thermodynamics is the principle of **conservation of energy**: energy cannot be created or destroyed, only transferred (as heat or work) or converted between forms ($\\Delta E = Q - W$). The second law governs entropy and heat-flow direction, the third law states that a perfect crystal's entropy approaches zero at absolute zero ($0\\text{ K}$), and there is no standard fourth law of thermodynamics.",
      "calculatorTip": "Four laws checklist: **0th** = thermal equilibrium/temperature; **1st** = energy conservation; **2nd** = entropy/direction; **3rd** = $S \\to 0$ at $0\\text{ K}$.",
      "trap": "Do not confuse conservation of energy (First law) with efficiency limits and entropy (Second law).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-059",
      "number": 59,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Carnot Ceiling Comparison",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q13)",
      "prompt": "Which of the following engines is the most efficient?",
      "choices": [
        "Gas turbine",
        "Carnot engine",
        "Diesel engine",
        "Gasoline engine"
      ],
      "answerIndex": 1,
      "solution": "By Carnot's theorem (a direct consequence of the Second Law), the ideal reversible **Carnot engine** sets the theoretical maximum thermal efficiency ($\\eta_{\\text{Carnot}} = 1 - T_L/T_H$) possible for any heat engine operating between the same hot and cold reservoir temperatures. All real or practical internal-combustion cycles—gasoline (Otto), gas turbine (Brayton), and diesel—suffer from irreversibilities and non-isothermal heat transfer, placing their efficiencies strictly below the Carnot limit.",
      "calculatorTip": "No engine between fixed $T_H$ and $T_L$ can ever beat $\\eta_{\\text{Carnot}} = 1 - T_L/T_H$ (with $T$ in Kelvin).",
      "trap": "Among real engines, diesel engines are typically more efficient than gasoline engines—but when the theoretical **Carnot engine** is listed, it beats every practical engine.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-060",
      "number": 60,
      "subtopic": "First Law of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Thermo vs. Mechanics Focus",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q14)",
      "prompt": "In thermodynamics, our attention is focused on which form of energy?",
      "choices": [
        "Total energy",
        "Potential energy",
        "Internal energy",
        "Kinetic energy"
      ],
      "answerIndex": 2,
      "solution": "While classical mechanics focuses on macroscopic kinetic energy and potential energy, thermodynamics uniquely focuses on **internal energy** ($U$)—the microscopic sensible, latent, chemical, and molecular energy stored inside matter that responds to heat and temperature changes. Kinetic energy and potential energy are macroscopic mechanical forms (often zero for stationary closed systems), and total energy ($E = U + \\text{KE} + \\text{PE}$) is the combined sum of all forms rather than one specific form of energy.",
      "calculatorTip": "Mechanics tracks macroscopic $\\text{KE} + \\text{PE}$; Thermodynamics introduces and centers on microscopic **internal energy ($U$)**.",
      "trap": "Total energy is tempting because $E$ appears in the First Law, but the question specifically asks for the distinct **form** of energy that thermodynamics focuses on—internal energy.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-061",
      "number": 61,
      "subtopic": "Laws of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Zeroth Law Definition",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q15)",
      "prompt": "When two bodies, isolated from other environments, are in thermal equilibrium with a third body, the two are in thermal equilibrium with each other. What do you call this statement?",
      "choices": [
        "First Law of Thermodynamics",
        "Zeroth Law of Thermodynamics",
        "Second Law of Thermodynamics",
        "Third Law of Thermodynamics"
      ],
      "answerIndex": 1,
      "solution": "This transitivity of thermal equilibrium is the **Zeroth Law of Thermodynamics**: if body A is in thermal equilibrium with C (a thermometer) and body B is also in thermal equilibrium with C, then A and B share the same temperature and are in thermal equilibrium with each other. The First Law states energy conservation, the Second Law governs entropy and heat-flow direction, and the Third Law defines absolute zero entropy for a perfect crystal.",
      "calculatorTip": "Think of a **thermometer** as the 'third body'—that immediately identifies the **Zeroth Law**!",
      "trap": "It was named 'Zeroth' because it was formulated after the 1st and 2nd laws yet logically precedes them by defining temperature.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-062",
      "number": 62,
      "subtopic": "Entropy & Second Law",
      "category": "Concept/Twist",
      "twistType": "Dual Second-Law Statements",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q16)",
      "prompt": "The second law of thermodynamics can be stated as:\n\nI - heat flows spontaneously from a hot object to a cold one, but not the reverse;\nII - natural processes tend to move toward a state of greater disorder or greater entropy.",
      "choices": [
        "I and II",
        "I only",
        "II only",
        "Neither I nor II"
      ],
      "answerIndex": 0,
      "solution": "Both statements are classic, equivalent expressions of the Second Law of Thermodynamics, so **I and II** is correct. Statement I reflects the Clausius statement (spontaneous heat transfer goes only from higher temperature to lower temperature unless external work is supplied), and Statement II reflects the entropy-increase principle (spontaneous natural processes in isolated systems proceed toward greater disorder / higher entropy, $\\Delta S_{\\text{univ}} \\ge 0$). Choosing I only, II only, or Neither I nor II omits valid formulations of the Second Law.",
      "calculatorTip": "Three faces of the **2nd Law**: (1) Kelvin–Planck (no $100\\%$ heat engine), (2) Clausius (heat flows hot $\\to$ cold spontaneously), (3) Entropy increase ($\\Delta S_{\\text{univ}} \\ge 0$).",
      "trap": "Students sometimes memorize only the Clausius heat-direction version and overlook the entropy-disorder statement (or vice versa).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-063",
      "number": 63,
      "subtopic": "Thermodynamic Systems",
      "category": "Concept/Twist",
      "twistType": "Open System Definition",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q17)",
      "prompt": "What do you call a system in which there is a flow of matter through the boundary? This system usually encloses a device that involves mass flow, such as a compressor, turbine, or nozzle.",
      "choices": [
        "Open system",
        "Isolated system",
        "Closed system",
        "All of these"
      ],
      "answerIndex": 0,
      "solution": "An **open system** (control volume) allows both **matter (mass)** and energy to cross its boundaries, making it the standard model for continuous-flow equipment like compressors, turbines, pumps, and nozzles. A closed system allows energy—but NO mass—to cross its boundary, an isolated system allows neither mass nor energy to cross, and All of these fails because only open systems allow mass transfer.",
      "calculatorTip": "**Open** = mass + energy cross; **Closed** = energy only; **Isolated** = neither crosses.",
      "trap": "Do not confuse an open system (mass crosses) with a closed system (energy crosses, mass stays fixed).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-064",
      "number": 64,
      "subtopic": "Hydraulic Turbines",
      "category": "Concept/Twist",
      "twistType": "Impulse vs. Reaction Turbine",
      "sourceTag": "G-Forms · GF-ESAS-17 (GF-ESAS-17-Q20)",
      "prompt": "An impulse-type hydraulic turbine named after its creator.",
      "choices": [
        "Kaplan",
        "Propeller",
        "Pelton",
        "Francis"
      ],
      "answerIndex": 2,
      "solution": "The **Pelton** wheel—invented by American engineer Lester Allan Pelton—is an **impulse** hydraulic turbine in which high-velocity water jets strike spoon-shaped buckets in open atmospheric air, ideal for very high head and low discharge sites. Kaplan (adjustable-blade axial flow), Francis (mixed radial-axial flow), and Propeller (fixed-blade axial flow) are all **reaction** turbines operating completely submerged under water pressure.",
      "calculatorTip": "Hydro turbine match: **Pelton** = **impulse** (very high head); **Francis** = reaction (medium head); **Kaplan / Propeller** = axial reaction (low head, huge flow).",
      "trap": "Francis and Kaplan are also named after their inventors, so check the cue word **impulse**—only the Pelton wheel is an impulse hydro turbine.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Fluid Mechanics"
      ]
    },
    {
      "id": "gfes2-065",
      "number": 65,
      "subtopic": "Refrigeration Cycles",
      "category": "Concept/Twist",
      "twistType": "Cycle Alias Recall",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q01)",
      "prompt": "The reversed Joule cycle is also known as:",
      "choices": [
        "Brayton cycle",
        "Stirling cycle",
        "Rankine cycle",
        "Bell-Coleman cycle"
      ],
      "answerIndex": 3,
      "solution": "Running the Joule (Brayton) gas power cycle in reverse produces a gas refrigeration cycle (2 isentropic + 2 isobaric processes) classically named the **Bell-Coleman cycle**, widely used in air-cycle aircraft cooling. The Brayton cycle is the forward power version of the Joule cycle (not reversed), the Rankine cycle is a steam vapor power cycle, and the Stirling cycle is a regenerative closed gas power cycle.",
      "calculatorTip": "Gas cycle synonyms: Forward **Brayton = Joule**; Reversed **Brayton = Reversed Joule = Bell-Coleman**.",
      "trap": "Do not pick Brayton cycle—Brayton equals the **forward** Joule cycle, whereas the **reversed** Joule cycle is the Bell-Coleman refrigeration cycle.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-066",
      "number": 66,
      "subtopic": "Mechanics & Properties",
      "category": "Concept/Twist",
      "twistType": "Elasticity Law Recall",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q02)",
      "prompt": "The simple mathematical statement of the relationship between elastic stress and strain: stress is proportional to strain. What is this law?",
      "choices": [
        "Charles's law",
        "Hooke's law",
        "Gas law",
        "Boyle's law"
      ],
      "answerIndex": 1,
      "solution": "**Hooke's law** ($\\sigma = E\\,\\varepsilon$) states that within a material's linear elastic limit, normal stress ($\\sigma$) is directly proportional to normal strain ($\\varepsilon$), with Young's modulus of elasticity ($E$) as the proportionality constant. Boyle's law, Charles's law, and the ideal gas law govern pressure, volume, and temperature of gases rather than elastic deformation of solids.",
      "calculatorTip": "Linear elastic region: $\\sigma = E\\,\\varepsilon$ (axial) and $\\tau = G\\,\\gamma$ (shear)—both are forms of **Hooke's law**.",
      "trap": "Do not get thrown off by gas-law distractors in a mixed ESAS exam—stress proportional to strain is always **Hooke's law**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-067",
      "number": 67,
      "subtopic": "Energy Units",
      "category": "Computation",
      "twistType": "Power-Time Unit Conversion",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q03)",
      "prompt": "$1\\text{ kWh}$ is equal to how many kilojoules?",
      "choices": [
        "1000",
        "360",
        "100",
        "3600"
      ],
      "answerIndex": 3,
      "solution": "Since $1\\text{ kW} = 1\\text{ kJ/s}$ and $1\\text{ hour} = 3{,}600\\text{ seconds}$, multiplying power by time converts kilowatt-hours straight into kilojoules: $$1\\text{ kWh} = \\left(1\\,\\frac{\\text{kJ}}{\\text{s}}\\right)(3{,}600\\text{ s}) = 3{,}600\\text{ kJ}$$ So **3600** is exact. The distractors 360 and 100 drop a factor of $10$ or use minutes improperly, while 1000 confuses the kilo- prefix ($1\\text{ kW} = 1{,}000\\text{ W}$) with the number of seconds in an hour.",
      "calculatorTip": "Always expand $1\\text{ kW} = 1\\text{ kJ/s}$ and $1\\text{ hr} = 60 \\times 60 = 3{,}600\\text{ s}$, giving $1\\text{ kWh} = 3{,}600\\text{ kJ} = 3.6\\text{ MJ}$.",
      "trap": "Students sometimes think 'kilo' means $1{,}000$ and pick 1000, forgetting that both kWh and kJ already share the kilo- prefix—the only conversion left is hours to seconds ($3{,}600$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-068",
      "number": 68,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "IC Engine Cycle Match",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q04)",
      "prompt": "The dual combustion cycle is used in:",
      "choices": [
        "Steam engine",
        "Diesel engine",
        "Gas engine",
        "Petrol engine"
      ],
      "answerIndex": 1,
      "solution": "The **dual combustion cycle** (also called the limited-pressure or semi-Diesel cycle) models modern high-speed **Diesel engines**, where fuel injection causes part of combustion to happen rapidly at nearly constant volume and the rest to finish at nearly constant pressure. Spark-ignition petrol and gas engines are modeled primarily by the constant-volume Otto cycle, while steam engines follow the vapor Rankine cycle.",
      "calculatorTip": "Cycle map: **Otto** = petrol/gasoline (const-$V$); **Diesel** = slow-speed diesel (const-$P$); **Dual** = modern high-speed **Diesel** (const-$V$ + const-$P$).",
      "trap": "Real high-speed diesel engines do not stay strictly constant-pressure during combustion, which is why the dual (semi-Diesel) cycle models them better than the pure Diesel cycle.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-069",
      "number": 69,
      "subtopic": "Thermodynamic Processes",
      "category": "Concept/Twist",
      "twistType": "Throttling SFEE Check",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q05)",
      "prompt": "In a throttling process:",
      "choices": [
        "There is no heat transfer",
        "There is no work done",
        "There is no change in enthalpy",
        "All of these"
      ],
      "answerIndex": 3,
      "solution": "In an ideal steady-flow **throttling process** (forcing fluid through a partially opened valve or capillary tube), the device has no moving parts (**no work done**, $W = 0$) and has tiny surface area/transit time (**no heat transfer**, $Q = 0$). Plugging $q = 0$, $w_s = 0$, and negligible $\\Delta\\text{KE}, \\Delta\\text{PE}$ into the Steady-Flow Energy Equation leaves $h_1 = h_2$ (**no change in enthalpy**, isenthalpic)—so **All of these** are true!",
      "calculatorTip": "Throttling signature: $Q = 0$, $W = 0$, $h_1 = h_2$ (isenthalpic), $P$ drops sharply, and entropy **increases** ($\\Delta S > 0$, irreversible!).",
      "trap": "Do not stop at the first true property you recognize (such as constant enthalpy)—check all three statements before ruling out All of these.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-070",
      "number": 70,
      "subtopic": "Work & Energy",
      "category": "Concept/Twist",
      "twistType": "Gravitational Work Sign",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q07)",
      "prompt": "Pluto travels from perihelion to aphelion. What is the work done by gravity on Pluto?",
      "choices": [
        "Undetermined",
        "Negative",
        "Zero",
        "Positive"
      ],
      "answerIndex": 1,
      "solution": "**Perihelion** is the closest point to the Sun ($r_p$) and **aphelion** is the farthest point ($r_a > r_p$). As Pluto moves outward from perihelion to aphelion, the Sun's gravitational force pulls inward opposite to the outward radial displacement, slowing Pluto down ($\\Delta\\text{KE} < 0$) and raising gravitational potential energy ($\\Delta U_g > 0$). Therefore $W_g = -\\Delta U_g = GMm\\left(\\dfrac{1}{r_a} - \\dfrac{1}{r_p}\\right) < 0$—strictly **Negative**. Work by gravity is Zero only over a full closed orbit (not a half-orbit), Positive only when falling inward from aphelion back to perihelion, and completely determined by the two endpoints.",
      "calculatorTip": "Remember **A**phelion = **A**way from Sun ($r_{\\max}$, slowest speed). Moving outward against inward gravity always slows the planet $\\implies W_g = \\Delta\\text{KE} < 0$.",
      "trap": "Students confuse a full closed orbit ($W_{\\text{net}} = 0$) or a circular orbit ($W = 0$) with an elliptical half-orbit from perihelion to aphelion (where radius increases and $W_g < 0$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-071",
      "number": 71,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Steam Power Plant Cycle",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q11)",
      "prompt": "Which of the following cycles is used in a vapor-cycle power plant?",
      "choices": [
        "Diesel cycle",
        "Ericsson cycle",
        "Brayton cycle",
        "Rankine cycle"
      ],
      "answerIndex": 3,
      "solution": "The **Rankine cycle** (Pump $\\to$ Boiler $\\to$ Steam Turbine $\\to$ Condenser) is the ideal thermodynamic model for **vapor-cycle (steam) power plants** such as coal, nuclear, and geothermal plants, because its working fluid boils into vapor and condenses back to liquid. The Brayton (gas turbine), Diesel (compression-ignition engine), and Ericsson cycles are all single-phase **gas** power cycles rather than two-phase vapor cycles.",
      "calculatorTip": "Two-phase water/steam power plant = **Rankine cycle**; single-phase gas turbine = **Brayton cycle**.",
      "trap": "Do not confuse gas-turbine plants (Brayton) with steam/vapor power plants (Rankine).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-072",
      "number": 72,
      "subtopic": "Thermodynamic Processes",
      "category": "Concept/Twist",
      "twistType": "Process Prefix Match",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q13)",
      "prompt": "A process in which pressure is constant.",
      "choices": [
        "Isobaric",
        "Isochoric",
        "Isometric",
        "Isothermal"
      ],
      "answerIndex": 0,
      "solution": "An **isobaric** process (from the Greek 'baros', meaning weight/pressure—just like a barometer) occurs at **constant pressure** ($P = \\text{const}$, polytropic exponent $n = 0$). Isochoric and isometric are both names for a constant-volume process ($V = \\text{const}$), and isothermal means constant temperature ($T = \\text{const}$).",
      "calculatorTip": "**Bar**ometer measures pressure $\\implies$ iso**bar**ic = constant **pressure**; **therm**ometer measures temperature $\\implies$ iso**therm**al = constant **temperature**.",
      "trap": "Isochoric and isometric mean the same thing (constant volume), which immediately eliminates both from being the unique answer.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-073",
      "number": 73,
      "subtopic": "Thermodynamic Processes",
      "category": "Concept/Twist",
      "twistType": "Process vs. Path Distinction",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q15)",
      "prompt": "The change that a system undergoes from one equilibrium state to another is known as a:",
      "choices": [
        "Path",
        "Process",
        "Entropy change",
        "Enthalpy change"
      ],
      "answerIndex": 1,
      "solution": "In thermodynamics (Cengel & Boles Ch. 1), any transformation that a system undergoes from one equilibrium state to another is called a **process**. By contrast, the **path** is the specific series of intermediate states through which the system passes **during** that process, while enthalpy change ($\\Delta H$) and entropy change ($\\Delta S$) are changes in individual state properties.",
      "calculatorTip": "**Process** = the overall change from state 1 to state 2; **Path** = the exact curve of intermediate states connecting state 1 to state 2.",
      "trap": "Path and process are paired right next to each other in every thermo textbook—look for 'change from one equilibrium state to another' (**process**) vs. 'series of states passed through' (**path**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-074",
      "number": 74,
      "subtopic": "Refrigeration Cycles",
      "category": "Concept/Twist",
      "twistType": "Refrigeration Component Role",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q16)",
      "prompt": "During a refrigeration cycle, heat is rejected in a:",
      "choices": [
        "Condenser",
        "Evaporator",
        "Expansion valve",
        "Compressor"
      ],
      "answerIndex": 0,
      "solution": "In a vapor-compression refrigeration cycle, hot high-pressure refrigerant vapor releases (rejects) heat $Q_H$ to the warm outdoor air or cooling water inside the **condenser**, condensing back into high-pressure liquid. The evaporator **absorbs** heat $Q_L$ from the cold room to boil the refrigerant, the compressor adds mechanical work $W_{\\text{in}}$ to raise pressure and temperature, and the expansion valve throttles the liquid adiabatically ($Q = 0$, $h_1 = h_2$).",
      "calculatorTip": "4 refrigeration steps: **Evaporator** absorbs $Q_L$ (cold side) $\\to$ **Compressor** adds $W_{\\text{in}}$ $\\to$ **Condenser** rejects $Q_H$ (hot side) $\\to$ **Expansion valve** throttles ($h = C$).",
      "trap": "Do not swap evaporator and condenser: the coils behind your refrigerator feel hot because the **condenser** dumps rejected heat into the kitchen.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-075",
      "number": 75,
      "subtopic": "Thermodynamic Properties",
      "category": "Concept/Twist",
      "twistType": "Enthalpy Formula ID",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q17)",
      "prompt": "$(U + PV)$ is a quantity called:",
      "choices": [
        "Shaft work",
        "Enthalpy",
        "Entropy",
        "Flow energy"
      ],
      "answerIndex": 1,
      "solution": "The combination $H = U + PV$ (or on a per-unit-mass basis, $h = u + Pv$) is the exact definition of **enthalpy**, summing internal energy ($U$) and flow work ($PV$). Flow energy is the $PV$ term **alone** (without $U$), shaft work is mechanical energy transmitted by a rotating shaft, and entropy is $S$ ($dS = \\delta Q_{\\text{rev}}/T$).",
      "calculatorTip": "Break $H = U + PV$ into two pieces: $U$ = internal energy; $PV$ = flow energy (flow work); $U + PV$ together = **Enthalpy ($H$)**.",
      "trap": "Do not pick flow energy—flow energy is only $PV$, missing internal energy $U$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-076",
      "number": 76,
      "subtopic": "Ideal Gas Laws",
      "category": "Concept/Twist",
      "twistType": "Gas Law Equation Match",
      "sourceTag": "G-Forms · GF-ESAS-18 (GF-ESAS-18-Q20)",
      "prompt": "Which of the following is Charles's law?",
      "choices": [
        "$V = k \\times \\frac{1}{P}$",
        "$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$",
        "$PV = mRT$",
        "$\\frac{V}{T} = k$"
      ],
      "answerIndex": 3,
      "solution": "**Charles's law** states that for a fixed mass of ideal gas at **constant pressure**, volume is directly proportional to absolute temperature: **$\\dfrac{V}{T} = k$** (or $V_1/T_1 = V_2/T_2$). $V = k \\times \\frac{1}{P}$ (constant $T$) is Boyle's law, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$ (constant $V$) is Gay-Lussac's law, and $PV = mRT$ is the full ideal gas equation of state.",
      "calculatorTip": "Gas law trio from $PV/T = C$: **Boyle** holds $T$ fixed ($PV = C$); **Charles** holds $P$ fixed ($V/T = C$); **Gay-Lussac** holds $V$ fixed ($P/T = C$).",
      "trap": "Remember $T$ in Charles's law MUST be in absolute units (Kelvin or Rankine)—never Celsius or Fahrenheit.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-077",
      "number": 77,
      "subtopic": "Ideal Gas Laws",
      "category": "Concept/Twist",
      "twistType": "Equation of State Match",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q01)",
      "prompt": "Which of the following is the ideal gas law?",
      "choices": [
        "$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$",
        "$V = k \\times \\frac{1}{P}$",
        "$PV = mRT$",
        "$\\frac{V}{T} = k$"
      ],
      "answerIndex": 2,
      "solution": "The **ideal gas law** (ideal gas equation of state) combines Boyle's, Charles's, and Gay-Lussac's laws into **$PV = mRT$** (or $PV = n R_u T$ on a molar basis), linking absolute pressure $P$, volume $V$, mass $m$, specific gas constant $R$, and absolute temperature $T$. $V/T = k$ is Charles's law (constant $P$), $P_1/T_1 = P_2/T_2$ is Gay-Lussac's law (constant $V$), and $V = k/P$ is Boyle's law (constant $T$).",
      "calculatorTip": "In SI units with $P$ in $\\text{kPa}$, $V$ in $\\text{m}^3$, $m$ in $\\text{kg}$, and $T$ in $\\text{K}$, use $R$ in $\\text{kJ}/(\\text{kg}\\cdot\\text{K})$ (for air, $R = 0.287$).",
      "trap": "Always plug **absolute** pressure ($P_{\\text{abs}}$) and **absolute** temperature ($\\text{K}$ or $^\\circ\\text{R}$) into $PV = mRT$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-078",
      "number": 78,
      "subtopic": "Laws of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Etymology Recall",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q02)",
      "prompt": "The term \"thermodynamics\" comes from the Greek words therme and dynamis, which mean:",
      "choices": [
        "Heat, transfer",
        "Heat, energy",
        "Heat, power",
        "Heat, motion"
      ],
      "answerIndex": 2,
      "solution": "As stated in Cengel & Boles (Ch. 1), the word **thermodynamics** derives from the Greek roots **therme** (**heat**) and **dynamis** (**power**), reflecting the discipline's historical birth in converting heat into mechanical power via steam engines. Motion (Greek 'kinesis'), transfer, and energy ('energeia') are different Greek roots and do not translate 'dynamis'.",
      "calculatorTip": "Think of a **dynamo** (power generator) and a **therm**ometer (heat/temperature): 'therme' + 'dynamis' = **heat + power**.",
      "trap": "Students often guess 'heat, motion' because 'dynamics' sounds like motion—in Greek, 'kinesis' means motion while 'dynamis' means **power** (force/strength).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-079",
      "number": 79,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Otto Cycle Characteristic",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q03)",
      "prompt": "The Otto cycle is also known as the:",
      "choices": [
        "Constant entropy cycle",
        "Constant volume cycle",
        "Constant pressure cycle",
        "Constant temperature cycle"
      ],
      "answerIndex": 1,
      "solution": "In the ideal air-standard **Otto cycle** (spark-ignition gasoline engine), both heat addition (spark ignition at top dead center) and heat rejection occur at **constant volume**, so it is classically known as the **constant volume cycle**. Constant pressure characterizes Brayton/Joule heat transfer (and Diesel heat addition), constant temperature characterizes Carnot heat transfer, and constant entropy describes the compression/expansion strokes shared by almost all ideal cycles.",
      "calculatorTip": "Heat-addition match: **Otto** = constant **volume**; **Brayton/Joule** = constant **pressure**; **Carnot** = constant **temperature**.",
      "trap": "Do not mix up Otto (spark ignition, constant volume) with Brayton/Diesel (constant pressure heat addition).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-080",
      "number": 80,
      "subtopic": "Ideal Gas Laws",
      "category": "Concept/Twist",
      "twistType": "Joule's Ideal-Gas Property Law",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q04)",
      "prompt": "The enthalpy of an ideal gas is a function only of:",
      "choices": [
        "Internal energy",
        "Temperature",
        "Pressure",
        "The product of pressure and specific volume"
      ],
      "answerIndex": 1,
      "solution": "For an ideal gas, internal energy depends solely on temperature ($u = u(T)$ by Joule's experiment) and $Pv = RT$, so specific enthalpy $h = u(T) + RT = h(T)$ is an explicit function **only of temperature** ($dh = c_p(T)\\,dT$). Pressure has zero independent effect on an ideal gas's enthalpy, while internal energy and $Pv$ are themselves dependent functions of temperature rather than the governing independent state variable.",
      "calculatorTip": "Golden ideal-gas rule: $u(T)$, $h(T)$, $c_v(T)$, and $c_p(T)$ depend **ONLY on temperature**—so $\\Delta U = m c_v \\Delta T$ and $\\Delta H = m c_p \\Delta T$ for EVERY process!",
      "trap": "Even though $h = u + Pv$ contains $P$ and $v$, for an ideal gas $Pv = RT$, so changing $P$ at constant $T$ leaves enthalpy completely unchanged ($\\Delta h = 0$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-081",
      "number": 81,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Gas Turbine Cycle ID",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q05)",
      "prompt": "The cycle generally used for gas turbines is the:",
      "choices": [
        "Carnot cycle",
        "Brayton cycle",
        "Otto cycle",
        "Rankine cycle"
      ],
      "answerIndex": 1,
      "solution": "The **Brayton cycle** (also called the Joule cycle—consisting of isentropic compression, constant-pressure combustion, isentropic turbine expansion, and constant-pressure heat rejection) is the standard ideal cycle for **gas turbines** and jet engines. The Rankine cycle models steam vapor plants, the Otto cycle models spark-ignition piston engines, and the Carnot cycle is a theoretical upper-bound cycle impractical to build.",
      "calculatorTip": "Brayton ideal efficiency depends on pressure ratio $r_p = P_2/P_1$: $\\eta_{\\text{Brayton}} = 1 - r_p^{-(k-1)/k}$.",
      "trap": "Do not confuse steam turbines (**Rankine**) with gas turbines (**Brayton**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-082",
      "number": 82,
      "subtopic": "First Law of Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Open vs. Closed Reversible Work",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q06)",
      "prompt": "In a reversible steady-flow process, neglecting kinetic and potential energy changes, $-\\int V\\,dP$ (or $-V\\,dP$ differentially) represents:",
      "choices": [
        "Shaft work",
        "Flow energy",
        "Heat transfer",
        "Closed-system work"
      ],
      "answerIndex": 0,
      "solution": "Combining the reversible steady-flow energy equation ($\\delta q_{\\text{rev}} - \\delta w_s = dh$, with $\\Delta\\text{KE} = \\Delta\\text{PE} = 0$) and the Gibbs property relation ($dh = T\\,ds + v\\,dP = \\delta q_{\\text{rev}} + v\\,dP$) cancels $\\delta q_{\\text{rev}}$ and leaves **reversible shaft work**: $\\delta w_s = -v\\,dP$ (or $-V\\,dP$ on a total basis). Closed-system boundary work is $+P\\,dV$ (not $-V\\,dP$), heat transfer is $T\\,dS$, and flow energy is the product $PV$.",
      "calculatorTip": "Compare the two famous integrals: **Closed piston** $= +\\int P\\,dV$; **Open steady-flow machine (pump/turbine)** $= -\\int V\\,dP$!",
      "trap": "Notice the minus sign and the swapped differential ($dP$ instead of $dV$): in a steady-flow pump raising pressure ($dP > 0$), $-V\\,dP < 0$ correctly signals work input INTO the fluid.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-083",
      "number": 83,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Carnot Cycle Process Exclusion",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q07)",
      "prompt": "Which of the following is a process that cannot be found in a Carnot engine cycle?",
      "choices": [
        "Isothermal expansion",
        "Adiabatic compression",
        "Adiabatic expansion",
        "Isobaric expansion"
      ],
      "answerIndex": 3,
      "solution": "An ideal Carnot engine cycle consists exclusively of **four reversible processes**: isothermal expansion (heat in at $T_H$), reversible adiabatic (isentropic) expansion, isothermal compression (heat out at $T_L$), and reversible adiabatic (isentropic) compression. Therefore **isobaric expansion** (constant-pressure expansion, which belongs to Brayton or Diesel cycles) cannot be found in a Carnot cycle, while adiabatic compression, adiabatic expansion, and isothermal expansion are all part of it.",
      "calculatorTip": "Carnot's 4 legs on a $T$–$S$ diagram form a simple rectangle: **2 horizontal (isothermal)** + **2 vertical (reversible adiabatic/isentropic)**—zero isobaric or isochoric legs!",
      "trap": "Do not confuse Carnot (2 isothermal + 2 adiabatic) with Brayton (2 isobaric + 2 adiabatic) or Ericsson (2 isothermal + 2 isobaric).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-084",
      "number": 84,
      "subtopic": "Ideal Gas Laws",
      "category": "Concept/Twist",
      "twistType": "Specific Heat Ratio Name",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q08)",
      "prompt": "The ratio of $c_p$ and $c_v$ is called the:",
      "choices": [
        "Hyperbolic index",
        "Isothermal index",
        "Adiabatic index",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "The specific heat ratio $k = c_p / c_v$ (also written $\\gamma$; equal to $1.40$ for air and $1.67$ for monatomic gases) is called the **adiabatic index** (or isentropic exponent) because it serves as the exponent in the reversible adiabatic ideal-gas law $PV^k = \\text{const}$. The isothermal (hyperbolic) exponent is simply $n = 1$ (since $PV = \\text{const}$ is a hyperbola), ruling out Isothermal index, Hyperbolic index, and None of these.",
      "calculatorTip": "Check air: $c_p = 1.005$, $c_v = 0.718\\text{ kJ}/(\\text{kg}\\cdot\\text{K}) \\implies k = c_p/c_v = 1.40$ (**adiabatic index**).",
      "trap": "Remember $c_p > c_v$ ALWAYS for an ideal gas (because $c_p - c_v = R > 0$), so the adiabatic index $k = c_p/c_v$ is always strictly greater than $1$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-085",
      "number": 85,
      "subtopic": "Entropy & Second Law",
      "category": "Concept/Twist",
      "twistType": "T-S vs. P-V Diagram Area",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q09)",
      "prompt": "What is the area under the curve on a temperature-entropy ($T$–$S$) diagram?",
      "choices": [
        "Heat",
        "Work",
        "Entropy",
        "Volume"
      ],
      "answerIndex": 0,
      "solution": "From the definition of entropy for an internally reversible process, $dS = \\delta Q_{\\text{rev}}/T$, rearranging gives $Q_{\\text{rev}} = \\int T\\,dS$—which is the exact geometric **area under the process curve on a $T$–$S$ diagram**, representing **Heat** transferred (units: $\\text{K} \\times \\text{J/K} = \\text{J}$). Work ($\\int P\\,dV$) is the area under a $P$–$V$ diagram (not $T$–$S$), while entropy and volume are axis coordinates rather than areas under $T$–$S$.",
      "calculatorTip": "Pair the two fundamental diagram areas: Area under **$P$–$V$** = **Work ($W$)**; Area under **$T$–$S$** = **Heat ($Q$)**!",
      "trap": "For a complete closed reversible cycle, the area **enclosed** by the loop equals $Q_{\\text{net}} = W_{\\text{net}}$—but the area **under a process curve** on $T$–$S$ is specifically **heat** $Q$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-086",
      "number": 86,
      "subtopic": "Thermochemistry & Gases",
      "category": "Concept/Twist",
      "twistType": "Ozone Formation Mechanism",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q10)",
      "prompt": "Oxygen is converted into ozone by:",
      "choices": [
        "Electric discharge",
        "Great heat",
        "High pressure",
        "All of these"
      ],
      "answerIndex": 0,
      "solution": "Ozone ($\\text{O}_3$) is produced from diatomic oxygen ($\\text{O}_2$) by passing oxygen through a silent **electric discharge** (corona discharge in an ozonizer, or lightning in nature), which dissociates $\\text{O}_2$ molecules into oxygen atoms that combine with $\\text{O}_2$ ($3\\text{O}_2 \\to 2\\text{O}_3$). Great heat fails because high temperature actually **decomposes** unstable ozone rapidly back into $\\text{O}_2$, and high pressure alone cannot break the strong $\\text{O}=\\text{O}$ double bond—ruling out All of these.",
      "calculatorTip": "Remember the sharp smell near high-voltage corona or lightning—that is **ozone ($\\text{O}_3$)** created from $\\text{O}_2$ by **electric discharge**!",
      "trap": "Never pick great heat or All of these—heating destroys ozone ($2\\text{O}_3 \\to 3\\text{O}_2$) rather than creating it.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-087",
      "number": 87,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Carnot Cycle Composition",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q11)",
      "prompt": "The ideal, reversible Carnot cycle involves four basic processes. What type of processes are they?",
      "choices": [
        "All isothermal",
        "Two isothermal and two isentropic",
        "All adiabatic",
        "Two adiabatic and two isentropic"
      ],
      "answerIndex": 1,
      "solution": "The ideal reversible Carnot cycle consists of **two isothermal** processes (constant-temperature heat addition at $T_H$ and heat rejection at $T_L$) and **two isentropic** (reversible adiabatic) processes (compression and expansion). All isothermal or all adiabatic cannot form a closed cycle enclosing net work, and 'two adiabatic and two isentropic' is redundant/wrong because a reversible adiabatic process IS isentropic, leaving no heat-transfer legs.",
      "calculatorTip": "Carnot = **2 isothermal** ($T = C$) + **2 isentropic** ($S = C$) = a clean rectangle on the $T$–$S$ chart!",
      "trap": "Watch the sneaky distractor 'two adiabatic and two isentropic'—for a reversible cycle, adiabatic and isentropic are the same thing, so that option omits the two isothermal heat-exchange processes.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-088",
      "number": 88,
      "subtopic": "Entropy & Second Law",
      "category": "Concept/Twist",
      "twistType": "Isentropic vs. Adiabatic",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q13)",
      "prompt": "An isentropic process:",
      "choices": [
        "Is reversible but may not be adiabatic",
        "Is adiabatic but may not be reversible",
        "Is always reversible",
        "Is adiabatic and reversible"
      ],
      "answerIndex": 3,
      "solution": "In standard engineering thermodynamics and power-cycle analysis, an ideal **isentropic process** ($\\Delta S = 0$) **is adiabatic and reversible**—with zero heat transfer ($Q = 0$) and zero internal irreversibilities ($S_{\\text{gen}} = 0$), $\\Delta S = \\int \\delta Q/T + S_{\\text{gen}} = 0$. An adiabatic irreversible process always generates entropy ($\\Delta S = S_{\\text{gen}} > 0$, never isentropic), a reversible process with nonzero monotonic heat transfer changes entropy ($\\Delta S = \\int \\delta Q/T \\ne 0$), and 'always reversible' omits the adiabatic condition. (Note: in strict theory, an irreversible process whose heat rejection exactly balances entropy generation can keep $s_2 = s_1$, though standard cycle models treat isentropic as reversible adiabatic.)",
      "calculatorTip": "Exam anchor: **Reversible + Adiabatic $\\implies$ Isentropic** ($\\Delta S = 0$, $PV^k = C$ for an ideal gas).",
      "trap": "The most common misconception is 'adiabatic but may not be reversible'—adding friction to an insulated turbine keeps $Q = 0$ (adiabatic) yet strictly increases entropy ($\\Delta S > 0$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-089",
      "number": 89,
      "subtopic": "Heat Transfer",
      "category": "Concept/Twist",
      "twistType": "Direction of Convection vs. Radiation",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q15)",
      "prompt": "If you place your hand underneath, but not touching, a kettle of hot water, you mainly feel the presence of heat from:",
      "choices": [
        "Convection",
        "Radiation",
        "Conduction",
        "All of these"
      ],
      "answerIndex": 1,
      "solution": "Holding your hand **underneath** without touching a hot kettle eliminates direct solid contact—and still air is a very poor conductor—so **conduction** is negligible. Meanwhile, heated air expands and rises **upward** by buoyancy, carrying **convection** currents above the kettle rather than downward to your hand. The warmth you feel underneath travels downward as infrared electromagnetic waves—pure thermal **radiation**, ruling out Conduction, Convection, and All of these.",
      "calculatorTip": "Above a hot kettle = **convection** (rising hot air) + radiation; **underneath** (not touching) = **radiation** only!",
      "trap": "Students often pick convection or All of these whenever air is present, forgetting that buoyant hot air rises UP—not down toward a hand below the kettle.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-090",
      "number": 90,
      "subtopic": "Phase Change & Calorimetry",
      "category": "Concept/Twist",
      "twistType": "Constant-Temperature Phase Change",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q16)",
      "prompt": "When a vapor condenses to a liquid:",
      "choices": [
        "Its temperature falls",
        "It gives off internal energy",
        "Its temperature rises",
        "Its internal energy increases"
      ],
      "answerIndex": 1,
      "solution": "During condensation of a pure substance at constant pressure (such as steam condensing into water at $100^\\circ\\text{C}$ and $1\\text{ atm}$), the **temperature stays completely constant** (ruling out temperature falling or rising) while intermolecular bonds form and the substance releases its latent heat of vaporization—meaning **it gives off internal energy** ($\\Delta u = -u_{fg} < 0$, ruling out internal energy increasing).",
      "calculatorTip": "Phase-change plateau rule: **melting / boiling** absorbs latent heat at constant $T$ ($u\\uparrow$); **freezing / condensing** releases latent heat at constant $T$ ($u\\downarrow$).",
      "trap": "Many students instinctively pick 'its temperature falls'—remember that during condensation itself, temperature stays flat on the saturation plateau until all vapor has turned to liquid.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-091",
      "number": 91,
      "subtopic": "Ideal Gas Laws",
      "category": "Concept/Twist",
      "twistType": "Gas Law Name Match",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q18)",
      "prompt": "The pressure of a gas is directly proportional to the Kelvin temperature in:",
      "choices": [
        "Charles's law",
        "Boyle's law",
        "Boyd's law",
        "Gay-Lussac's law"
      ],
      "answerIndex": 3,
      "solution": "**Gay-Lussac's law** (also known as Amontons's law) states that for a fixed mass of ideal gas held at constant volume, absolute pressure is directly proportional to absolute Kelvin temperature ($P \\propto T$, or $P_1/T_1 = P_2/T_2$). Boyle's law relates pressure inversely to volume at constant temperature ($PV = C$), Charles's law relates volume directly to temperature at constant pressure ($V/T = C$), and Boyd's law is a fabricated distractor.",
      "calculatorTip": "Constant-volume rigid tank heating: $P_1/T_1 = P_2/T_2$ (**Gay-Lussac's law**—convert gauge pressure to absolute and $^\\circ\\text{C}$ to $\\text{K}$!).",
      "trap": "Do not confuse Charles's law ($V \\propto T$ at constant $P$) with Gay-Lussac's law ($P \\propto T$ at constant $V$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-092",
      "number": 92,
      "subtopic": "Power Cycles & Carnot",
      "category": "Concept/Twist",
      "twistType": "Joule-Brayton Heat Rejection",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q19)",
      "prompt": "In the Joule cycle, heat is rejected at constant:",
      "choices": [
        "Entropy",
        "Temperature",
        "Volume",
        "Pressure"
      ],
      "answerIndex": 3,
      "solution": "The **Joule cycle** (identical to the **Brayton cycle** for gas turbines) consists of two isentropic processes (compression and expansion) and two isobaric processes—both heat addition and heat rejection take place at constant **Pressure**. Constant-volume heat rejection belongs to the Otto and Diesel cycles, constant-temperature heat rejection belongs to the Carnot cycle, and constant entropy occurs during the adiabatic compression and expansion legs (where $Q = 0$).",
      "calculatorTip": "Joule = **Brayton** = 2 isentropic + **2 constant-pressure** (both heat in and heat out happen at constant $P$!).",
      "trap": "Do not confuse the Joule (Brayton) cycle with the Diesel cycle—Diesel adds heat at constant pressure but rejects heat at constant volume, whereas Joule/Brayton does BOTH at constant pressure.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-093",
      "number": 93,
      "subtopic": "Work & Heat",
      "category": "Concept/Twist",
      "twistType": "Diagram Axis Error Trap",
      "sourceTag": "G-Forms · GF-ESAS-19 (GF-ESAS-19-Q20)",
      "prompt": "Which of the following statements about work for a quasi-equilibrium process is incorrect?",
      "choices": [
        "The differential of work is inexact",
        "Work is the area under a P-T diagram",
        "Work is always zero for a constant-volume process",
        "Work is a path function"
      ],
      "answerIndex": 1,
      "solution": "Quasi-equilibrium moving-boundary work is $W = \\int P\\,dV$, which equals the area under a **$P$–$V$ diagram**—NOT a $P$–$T$ diagram! Therefore **Work is the area under a P-T diagram** is **incorrect**. The other three statements hold for quasi-equilibrium boundary work: work is not a state property so its differential $\\delta W$ is inexact, its magnitude depends on the path taken (path function), and when volume stays fixed ($dV = 0$, with no shaft/electrical work), boundary work $\\int P\\,dV$ is strictly zero.",
      "calculatorTip": "Check the axis pairs: **Work** = area under **$P$–$V$**; **Heat** = area under **$T$–$S$**. Area under $P$–$T$ is neither!",
      "trap": "Skimming too fast lets 'P-T diagram' slip past as 'P-V diagram'—always check both axes carefully on negative ('incorrect') questions.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Thermodynamics"
      ]
    },
    {
      "id": "gfes2-094",
      "number": 94,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Material Class Definition",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q01)",
      "prompt": "What is a combination of two or more materials that has properties that the component materials do not have by themselves?",
      "choices": [
        "Mixture",
        "Matrix",
        "Compound",
        "Composite"
      ],
      "answerIndex": 3,
      "solution": "A **composite** combines two or more physically distinct engineering materials (for example, stiff glass or carbon fibers inside a tough epoxy resin, or steel rebar inside concrete) so the finished material achieves combined strength, stiffness, or lightness that neither constituent achieves alone. **Compound** fails because a chemical compound bonds different chemical elements into a single uniform substance rather than combining separate engineering materials; **Mixture** is a broad everyday term that does not denote an engineered multiphase material with synergistic properties; and **Matrix** refers only to the continuous surrounding binder phase inside a composite, not the full combined material.",
      "calculatorTip": "Think **Composite** = Reinforcement + Matrix working together (like fiberglass or CFRP crossarms) for properties neither has alone.",
      "trap": "Do not confuse **Composite** (macroscopic combination of distinct materials) with **Compound** (chemical bonding of elements) or **Matrix** (only the binder phase).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-095",
      "number": 95,
      "subtopic": "Atomic Bonding & Structure",
      "category": "Concept/Twist",
      "twistType": "Fundamental Reference",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q02)",
      "prompt": "What is a reference sheet for the elements that can be used to form engineering materials?",
      "choices": [
        "Periodic Table",
        "Building blocks of Materials",
        "Truth Table",
        "Structure of Materials"
      ],
      "answerIndex": 0,
      "solution": "The **Periodic Table** is the universal reference chart organizing all chemical elements by atomic number, valence electrons, and recurring chemical properties—allowing engineers to select metals, semiconductors, ceramics, and polymer building blocks. **Truth Table** is a digital-logic tool mapping binary inputs to outputs; **Building blocks of Materials** and **Structure of Materials** are general descriptive phrases rather than the standard elemental reference chart.",
      "calculatorTip": "Metals sit on the left/center of the **Periodic Table**, semiconductors sit along Group IV (Si, Ge), and electronegative nonmetals sit on the upper right.",
      "trap": "Do not get distracted by **Truth Table** (digital logic) or generic textbook chapter titles like **Structure of Materials**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-096",
      "number": 96,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Thermal-Magnetic Threshold",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q04)",
      "prompt": "What physical property of a material refers to the temperature at which ferromagnetic materials can no longer be magnetized by outside forces?",
      "choices": [
        "Curie point",
        "Thermal conductivity",
        "Melting point",
        "Thermal expansion"
      ],
      "answerIndex": 0,
      "solution": "The **Curie point** (or **Curie temperature**, $T_C$, about $768\\,^\\circ\\text{C}$ for iron) is the critical temperature above which thermal agitation breaks up aligned magnetic domains so a ferromagnetic material loses its spontaneous magnetism and becomes paramagnetic. **Melting point** is the solid-to-liquid transition temperature; **Thermal conductivity** measures how fast heat flows through a material; and **Thermal expansion** describes how much a material grows in size when heated.",
      "calculatorTip": "Above the **Curie point** ($T_C \\approx 768\\,^\\circ\\text{C}$ for Fe), a ferromagnet turns **paramagnetic** (never diamagnetic).",
      "trap": "Do not confuse magnetic loss at the **Curie point** with melting—iron loses ferromagnetism at $768\\,^\\circ\\text{C}$, long before melting at $1538\\,^\\circ\\text{C}$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-097",
      "number": 97,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "ASTM Physical Property",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q05)",
      "prompt": "What physical property of a material refers to the amount of weight gain (%) experienced in a polymer after immersion in water for a specified length of time under a controlled environment?",
      "choices": [
        "Dielectric strength",
        "Thermal conductivity",
        "Electric resistivity",
        "Water absorption"
      ],
      "answerIndex": 3,
      "solution": "**Water absorption** (measured under standards like ASTM D570) is the percentage increase in a polymer's mass after being immersed in water for a set duration (commonly $24\\text{ h}$ at $23\\,^\\circ\\text{C}$); low water absorption is critical for electrical cable insulation because absorbed moisture lowers insulation resistance. **Dielectric strength** measures the maximum voltage per unit thickness an insulator withstands before breakdown; **Electric resistivity** measures bulk opposition to electric current; and **Thermal conductivity** measures heat-transfer rate.",
      "calculatorTip": "Weight gain (%) after water immersion = **Water absorption** (critical check for nylon and electrical polymer insulation).",
      "trap": "Moisture degrades insulation, which tempts some examinees toward **Dielectric strength**—read the stem carefully: it asks specifically for percent weight gain after immersion.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-098",
      "number": 98,
      "subtopic": "Physical & Thermal Properties",
      "category": "Concept/Twist",
      "twistType": "Fourier Conduction Law",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q06)",
      "prompt": "What physical property of a material refers to the rate of heat flow per unit time in a homogeneous material under steady-state conditions per unit area, per unit temperature gradient in a direction perpendicular to area?",
      "choices": [
        "Thermal expansion",
        "Water absorption",
        "Thermal conductivity",
        "Heat distortion temperature"
      ],
      "answerIndex": 2,
      "solution": "**Thermal conductivity** ($k$, in $\\text{W}/(\\text{m}\\cdot\\text{K})$) is the proportionality constant in Fourier's Law of Heat Conduction, $\\dot{Q} = -k A\\,(dT/dx)$, measuring how rapidly heat conducts across a unit area per unit temperature gradient under steady-state conditions. **Thermal expansion** measures dimensional change per degree of temperature rise; **Heat distortion temperature** is the temperature at which a loaded polymer bar deflects by a set amount; and **Water absorption** measures moisture weight gain.",
      "calculatorTip": "Fourier's Law: $k = (\\dot{Q}/A) / |dT/dx|$ $\\to$ **Thermal conductivity** (high in metals like Cu/Al, low in polymers and ceramics).",
      "trap": "Watch the keyword pair **rate of heat flow** + **temperature gradient**—that uniquely defines **Thermal conductivity**, not **Thermal expansion**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-099",
      "number": 99,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Insulation Breakdown Limit",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q07)",
      "prompt": "What physical property of a material refers to the highest potential difference (voltage) that an insulating material of given thickness can withstand for a specified time without occurrence of electrical breakdown through its bulk?",
      "choices": [
        "Thermal expansion",
        "Electrical resistivity",
        "Conductivity",
        "Dielectric strength"
      ],
      "answerIndex": 3,
      "solution": "**Dielectric strength** (typically reported as breakdown voltage divided by thickness, such as $\\text{kV/mm}$ or $\\text{V/mil}$) quantifies the maximum electric field—or highest voltage for a specified specimen thickness—an insulator can survive without puncturing into electrical breakdown. **Electrical resistivity** measures how strongly a material resists small leakage currents under normal voltage (not catastrophic breakdown); **Conductivity** is the reciprocal of resistivity; and **Thermal expansion** is a dimensional thermal property.",
      "calculatorTip": "**Dielectric strength** = breakdown voltage ceiling ($\\text{kV/mm}$); **Electrical resistivity** = everyday opposition to current flow ($\\Omega\\cdot\\text{m}$).",
      "trap": "Do not confuse **Dielectric strength** (maximum voltage before arc-through breakdown) with **Electrical resistivity** (bulk resistance to steady leakage current).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-100",
      "number": 100,
      "subtopic": "Physical & Thermal Properties",
      "category": "Concept/Twist",
      "twistType": "Thermal Ratio Definition",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q08)",
      "prompt": "What physical property of a material refers to the ratio of the amount of heat required to raise the temperature of a unit mass of a substance 1 degree to the heat required to raise the same mass of water by 1 degree?",
      "choices": [
        "Heat of fusion",
        "Specific heat",
        "Heat of fission",
        "Latent heat"
      ],
      "answerIndex": 1,
      "solution": "**Specific heat** is classically defined as the ratio of the heat needed to raise a unit mass of a substance by $1^\\circ$ to the heat needed to raise an equal mass of water by $1^\\circ$ (a dimensionless comparison to water's benchmark capacity of $1\\text{ cal}/(\\text{g}\\cdot^\\circ\\text{C}) \\approx 4.186\\text{ kJ}/(\\text{kg}\\cdot\\text{K})$). **Latent heat** and **Heat of fusion** involve heat absorbed or released during a phase change at constant temperature (no temperature rise); **Heat of fission** is nuclear energy released when heavy atomic nuclei split.",
      "calculatorTip": "Sensible heating of $1\\text{ unit mass}$ by $1^\\circ$ relative to water = **Specific heat**; constant-temperature phase change = **Latent heat**.",
      "trap": "Do not pick **Latent heat** or **Heat of fusion** when the temperature changes by $1^\\circ$—latent heats occur strictly at constant temperature.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-101",
      "number": 101,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Polymer Thermal Limit",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q09)",
      "prompt": "What physical property of a material refers to the temperature at which a polymer under a specified load shows a specified amount of deflection?",
      "choices": [
        "Specific heat",
        "Thermal conductivity",
        "Heat distortion temperature",
        "Curie temperature"
      ],
      "answerIndex": 2,
      "solution": "**Heat distortion temperature** (HDT, also called heat deflection temperature under ASTM D648) is the temperature at which a standard polymer test bar bends by a specified deflection (typically $0.25\\text{ mm}$) under a specified flexural stress ($0.45\\text{ MPa}$ or $1.82\\text{ MPa}$), marking the upper service temperature for load-bearing plastics. **Curie temperature** marks magnetic loss in ferromagnets; **Specific heat** measures heat stored per degree of temperature rise; and **Thermal conductivity** measures steady heat-flow rate.",
      "calculatorTip": "Polymer + specified load + specified bend/deflection = **Heat distortion temperature (HDT)**.",
      "trap": "Do not confuse **Heat distortion temperature** (mechanical softening under load) with **Curie temperature** (magnetic transition in ferromagnetic metals).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-102",
      "number": 102,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Creep vs. Stress Rupture",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q10)",
      "prompt": "What mechanical property of a material refers to the nominal stress at fracture in a tension test at constant load and constant temperature?",
      "choices": [
        "Hardness",
        "Stress rupture strength",
        "Creep strength",
        "Compressive yield strength"
      ],
      "answerIndex": 1,
      "solution": "**Stress rupture strength** (or creep-rupture strength) is the constant nominal tensile stress that causes actual **fracture** (rupture) at a given constant temperature over a specified test duration (for example, $1{,}000\\text{ h}$). **Creep strength** differs because it measures the constant stress that produces a specified amount of strain or creep rate (such as $1\\%$ strain in $10{,}000\\text{ h}$) without fracturing; **Compressive yield strength** applies to short-term compression yielding; and **Hardness** measures resistance to surface indentation.",
      "calculatorTip": "Constant load + constant temp + **fracture** = **Stress rupture strength**; constant load + specified **strain/rate** = **Creep strength**.",
      "trap": "The classic trap is **Creep strength**—always check whether the stem specifies a target strain rate (creep strength) or actual fracture (stress rupture strength).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-103",
      "number": 103,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Mechanical Property Match",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q11)",
      "prompt": "What mechanical property of a material refers to the resistance to plastic deformation?",
      "choices": [
        "Rigidity",
        "Hardness",
        "Plasticity",
        "Ductility"
      ],
      "answerIndex": 1,
      "solution": "**Hardness** measures a material's resistance to localized permanent (**plastic**) deformation such as indentation, scratching, or abrasion (tested via Brinell, Rockwell, or Vickers indenters). **Rigidity** measures resistance to elastic (recoverable) deformation; **Plasticity** is the ability to deform permanently without breaking (the opposite of resisting plastic deformation); and **Ductility** quantifies how much plastic stretching occurs before fracture.",
      "calculatorTip": "Resistance to **plastic** deformation = **Hardness**; resistance to **elastic** deformation = **Stiffness / Rigidity**.",
      "trap": "Do not pick **Plasticity** just because the stem contains the word 'plastic'—plasticity is willingness to deform permanently, whereas **Hardness** resists it.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-104",
      "number": 104,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Fatigue Testing Basics",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q12)",
      "prompt": "What is obtained by repeatedly loading a specimen at given stress levels until it fails?",
      "choices": [
        "Creep",
        "Elastic limit",
        "Endurance limit or fatigue strength of material",
        "All of the choices"
      ],
      "answerIndex": 2,
      "solution": "Repeatedly cycling specimens at set stress levels until fracture generates an $S\\text{–}N$ (stress vs. cycles) curve, which gives the **endurance limit or fatigue strength of material**—measuring resistance to cyclic failure well below static yield strength. **Elastic limit** is found from a single static tension test (not repeated cycling), and **Creep** is slow time-dependent deformation under a steady constant load at high temperature; because those two fail, **All of the choices** is also wrong.",
      "calculatorTip": "Repeated cyclic loading until failure $\\to$ $S\\text{–}N$ curve $\\to$ **Endurance limit / Fatigue strength**.",
      "trap": "Do not assume **All of the choices**—**Creep** uses a steady constant load (usually hot), and **Elastic limit** uses one monotonic pull, not repeated cycles.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-105",
      "number": 105,
      "subtopic": "Dimensional Properties & Manufacturing",
      "category": "Concept/Twist",
      "twistType": "Sheet-Metal Metrology",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q13)",
      "prompt": "What dimensional property of a material refers to the deviation from edge straightness?",
      "choices": [
        "Lay",
        "Camber",
        "Waviness",
        "Out of flat"
      ],
      "answerIndex": 1,
      "solution": "In sheet, strip, and plate metal standards (such as ASTM A568), **camber** is the greatest sideways deviation of a sheet edge from a straight line (think of a metal strip curving slightly like a banana along its edge). **Lay** is the dominant direction of machining tool marks on a surface; **Out of flat** measures deviation of the broad face from a flat plane (buckling or curl); and **Waviness** refers to widely spaced wave-like surface undulations.",
      "calculatorTip": "**Camber** = edge sideways curve (deviation from edge straightness); **Out of flat** = face flatness error.",
      "trap": "Do not mix up **Camber** (edge straightness deviation) with **Out of flat** (surface flatness error) or **Waviness** (periodic surface ripples).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-106",
      "number": 106,
      "subtopic": "Dimensional Properties & Manufacturing",
      "category": "Concept/Twist",
      "twistType": "Surface Metrology",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q14)",
      "prompt": "What dimensional property of a material refers to a wavelike variation from a perfect surface, generally much wider in spacing and higher in amplitude than surface roughness?",
      "choices": [
        "Waviness",
        "Lay",
        "Out of flat",
        "Surface finish"
      ],
      "answerIndex": 0,
      "solution": "Under surface-texture standards (ASME B46.1), **waviness** is the broader, longer-wavelength wavelike undulation superimposed on fine surface roughness—usually caused by machine vibration, chatter, or work deflection during machining. **Lay** describes the direction of the predominant surface pattern; **Surface finish** is the broad overall quality of a surface (encompassing roughness, waviness, and flaws); and **Out of flat** refers to macro-level deviation of an entire face from a flat plane.",
      "calculatorTip": "Fine closely spaced peaks = **Roughness**; wider, taller wavelike undulations = **Waviness**; groove direction = **Lay**.",
      "trap": "Do not pick **Surface finish**—it is the umbrella description, whereas the specific wider-spaced wavelike component is **Waviness**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-107",
      "number": 107,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Polymer Synthesis",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q15)",
      "prompt": "What is a polymer production process that involves forming a polymer chain containing two different monomers?",
      "choices": [
        "Alloying",
        "Copolymerization",
        "Blending",
        "Cross-linking"
      ],
      "answerIndex": 1,
      "solution": "**Copolymerization** chemically joins two (or more) different monomer species into the same polymer chain (producing random, alternating, block, or graft copolymers such as ABS or styrene-butadiene rubber). **Blending** and **Alloying** physically mix two already-formed separate polymers without linking different monomers into one backbone chain, while **Cross-linking** creates covalent bridges between adjacent polymer chains (as in thermosets and vulcanized rubber).",
      "calculatorTip": "Two different monomers chemically joined in ONE chain = **Copolymerization**; physical mixing of finished polymers = **Blending**.",
      "trap": "Do not confuse **Copolymerization** (chemically building chains from two monomers) with **Cross-linking** (tying separate chains together) or **Blending** (physical mixing).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-108",
      "number": 108,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Polymer Processing",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q16)",
      "prompt": "What is a process of forming continuous shapes by forcing a molten polymer through a metal die?",
      "choices": [
        "Calendering",
        "Thermoforming",
        "Lithography",
        "Extrusion"
      ],
      "answerIndex": 3,
      "solution": "**Extrusion** pushes molten polymer (typically with a rotating heated screw) continuously through a shaped metal die—much like squeezing toothpaste from a tube (as an everyday analogy for continuous die-shaping)—to manufacture pipes, rods, tubing, and electrical cable insulation jackets. **Calendering** squeezes molten polymer between heated rollers to make flat sheets or films; **Thermoforming** softens a preformed plastic sheet and pulls it over a mold; and **Lithography** patterns microscopic circuits or printing plates using light or masks.",
      "calculatorTip": "Molten polymer forced through a **metal die** into continuous lengths (pipes, wire insulation) = **Extrusion**.",
      "trap": "Do not confuse **Extrusion** (forcing melt through a shaped die) with **Calendering** (rolling melt between cylinders into sheets).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-109",
      "number": 109,
      "subtopic": "Corrosion & Environmental Degradation",
      "category": "Concept/Twist",
      "twistType": "Chemical Property Match",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q17)",
      "prompt": "What chemical property of a material refers to its ability to resist deterioration by chemical or electrochemical reactions with its environment?",
      "choices": [
        "Stereospecificity",
        "Electrical resistance",
        "Corrosion resistance",
        "Conductivity"
      ],
      "answerIndex": 2,
      "solution": "**Corrosion resistance** is a material's ability to withstand chemical or electrochemical breakdown caused by its surrounding environment (such as rusting of iron in humid air or pitting of metals in saltwater). **Stereospecificity** refers to the ordered spatial arrangement (tacticity) of side groups along a polymer chain, while **Conductivity** and **Electrical resistance** describe how easily or poorly electric charge flows through a material.",
      "calculatorTip": "Resisting chemical/electrochemical attack from the environment = **Corrosion resistance** (e.g., $\\text{Cr}_2\\text{O}_3$ passivation in stainless steel).",
      "trap": "Even though corrosion is electrochemical, do not pick **Electrical resistance**—that measures bulk opposition to electric current, not environmental stability.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-110",
      "number": 110,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Fracture Energy vs. Stress",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q18)",
      "prompt": "What is the amount of energy required to fracture a given volume of material?",
      "choices": [
        "Endurance limit",
        "Creep strength",
        "Impact strength",
        "Stress rupture strength"
      ],
      "answerIndex": 2,
      "solution": "In standard materials-selection references (such as Budinski), **impact strength** is defined as the energy required to fracture a given volume (or standardized notched specimen) of material—directly reflecting dynamic **toughness** measured by Charpy or Izod pendulum tests. All three distractors are stresses rather than energies: **Endurance limit** is the cyclic fatigue stress threshold, **Creep strength** is the constant stress producing a target creep strain/rate, and **Stress rupture strength** is the constant stress causing fracture after a given time at elevated temperature.",
      "calculatorTip": "Check the physical quantity: **energy** to fracture $\\to$ **Impact strength** (Charpy/Izod toughness), whereas the other three options are all **stresses**.",
      "trap": "Notice that **Toughness** (modulus of toughness) is not listed; among the four options, only **Impact strength** represents fracture energy rather than a stress level.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-111",
      "number": 111,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Time-Dependent Deformation",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q19)",
      "prompt": "What mechanical property of a material is a time-dependent permanent strain under stress?",
      "choices": [
        "Elasticity",
        "Elongation",
        "Creep",
        "Rupture"
      ],
      "answerIndex": 2,
      "solution": "**Creep** is slow, progressive, **time-dependent permanent (plastic) deformation** that develops while a material holds a constant load—becoming especially important in metals above roughly $0.4\\,T_m$ (such as turbine blades and boiler tubes) and in plastics even at room temperature. **Elongation** is the total tensile length increase (not specifically time-dependent under constant stress); **Elasticity** is reversible (temporary) deformation that springs back; and **Rupture** is final fracture/breaking apart.",
      "calculatorTip": "Time-dependent + permanent strain under constant stress (usually hot) = **Creep**.",
      "trap": "Do not confuse **Creep** (slow, time-dependent stretching under steady load) with **Fatigue** (cyclic loading) or **Elasticity** (reversible spring-back).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-112",
      "number": 112,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Offset Yield Definition",
      "sourceTag": "G-Forms · GF-ESAS-20 (GF-ESAS-20-Q20)",
      "prompt": "What refers to the stress at which a material exhibits a specified deviation from proportionality of stress to strain?",
      "choices": [
        "Tensile strength",
        "Yield strength",
        "Flexural strength",
        "Shear strength"
      ],
      "answerIndex": 1,
      "solution": "Under ASTM E8 and Callister, **yield strength** (specifically the offset yield strength, most commonly at **$0.2\\%$ plastic strain offset**) is defined as the stress at which a material exhibits a specified limiting deviation from the linear proportionality of stress to strain—marking the practical onset of permanent plastic deformation. **Tensile strength** is the peak maximum stress on the engineering curve; **Shear strength** is resistance to parallel sliding failure; and **Flexural strength** is maximum outer-fiber stress in a bending test.",
      "calculatorTip": "Specified deviation from Hooke's Law line (usually $0.2\\%$ offset) = **Yield strength** ($\\sigma_y$).",
      "trap": "Do not confuse **Yield strength** (specified deviation like $0.2\\%$ offset) with **Tensile strength** (the highest peak of the entire stress-strain curve).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-113",
      "number": 113,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Infinite-Life Fatigue Threshold",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q02)",
      "prompt": "What is the maximum stress below which a material can theoretically endure an infinite number of stress cycles?",
      "choices": [
        "Endurance limit",
        "Endurance state",
        "Endurance test",
        "Endurance strength"
      ],
      "answerIndex": 0,
      "solution": "The **endurance limit** (also called the fatigue limit, $S_e$) is the horizontal plateau on an $S\\text{–}N$ curve—common in ferrous steels and titanium alloys—below which the material can theoretically survive an **infinite number of stress cycles** without fatigue failure. **Endurance strength** (fatigue strength, $S_f$) is distinct in ASTM/Callister usage because it gives the failure stress at a specified finite number of cycles (needed for non-ferrous metals like aluminum that lack a flat asymptote); **Endurance state** and **Endurance test** are not stress-level properties.",
      "calculatorTip": "**Infinite cycles** (flat $S\\text{–}N$ knee in steel) = **Endurance limit**; **finite specified cycles** (e.g., $10^7$ cycles in Al) = **Fatigue / Endurance strength**.",
      "trap": "Watch the subtle contrast between **Endurance limit** (infinite-life stress boundary) and **Endurance strength** (finite-life stress at a stated cycle count).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-114",
      "number": 114,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Natural Ferromagnetism",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q03)",
      "prompt": "Which of the following is a natural magnet?",
      "choices": [
        "Steel",
        "Soft Iron",
        "Lodestone",
        "Magnesia"
      ],
      "answerIndex": 2,
      "solution": "**Lodestone** is naturally magnetized magnetite mineral ($\\text{Fe}_3\\text{O}_4$) found directly in nature and historically used to make the earliest magnetic compasses. **Steel** and **Soft Iron** are refined, man-made ferromagnetic metals (not natural magnets as mined), while **Magnesia** is magnesium oxide ($\\text{MgO}$)—a non-magnetic ceramic refractory (even though the ancient Greek region of Magnesia inspired the word magnet).",
      "calculatorTip": "Natural magnet = **Lodestone** (naturally magnetized magnetite, $\\text{Fe}_3\\text{O}_4$).",
      "trap": "Do not fall for **Magnesia** just because it sounds like 'magnet'—chemically, magnesia is non-magnetic $\\text{MgO}$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-115",
      "number": 115,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Magnetic Permeability Class",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q05)",
      "prompt": "Which of the following materials has permeability slightly less than that of free space?",
      "choices": [
        "Diamagnetic materials",
        "Non-magnetic materials",
        "Ferromagnetic materials",
        "Paramagnetic materials"
      ],
      "answerIndex": 0,
      "solution": "**Diamagnetic materials** (such as copper, bismuth, silver, and gold) have a tiny negative magnetic susceptibility ($\\chi_m < 0$, typically around $-10^{-5}$), so their relative permeability $\\mu_r = 1 + \\chi_m$ is **slightly less than $1$** ($\\mu < \\mu_0$) and they are weakly repelled by magnetic fields. **Paramagnetic materials** have $\\mu_r$ slightly greater than $1$; **Ferromagnetic materials** have very high permeability ($\\mu_r \\gg 1$); and **Non-magnetic materials** is an informal everyday label rather than the physical magnetic class with $\\mu < \\mu_0$.",
      "calculatorTip": "Permeability ladder vs. free space ($\\mu_0$): **Diamagnetic** ($\\mu < \\mu_0$) $<$ **Paramagnetic** ($\\mu$ slightly $> \\mu_0$) $\\ll$ **Ferromagnetic** ($\\mu \\gg \\mu_0$).",
      "trap": "Do not pick **Non-magnetic materials**—in physics, materials with permeability slightly below $\\mu_0$ are specifically **Diamagnetic materials**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-116",
      "number": 116,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Magnetic Permeability Class",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q06)",
      "prompt": "What materials have permeabilities slightly greater than that of free space?",
      "choices": [
        "Diamagnetic materials",
        "Non-magnetic materials",
        "Paramagnetic materials",
        "Ferromagnetic materials"
      ],
      "answerIndex": 2,
      "solution": "**Paramagnetic materials** (such as aluminum, platinum, and oxygen) have a small positive magnetic susceptibility ($\\chi_m > 0$, typically $10^{-5}$ to $10^{-3}$), giving them a relative permeability $\\mu_r = 1 + \\chi_m$ **slightly greater than $1$** ($\\mu$ slightly greater than $\\mu_0$) and weak attraction into a magnetic field. **Diamagnetic materials** have $\\mu$ slightly less than $\\mu_0$; **Ferromagnetic materials** have very high permeability ($\\mu_r$ in the hundreds to tens of thousands); and **Non-magnetic materials** is not the technical classification.",
      "calculatorTip": "**Para** = slightly above $\\mu_0$ ($\\chi_m > 0$ tiny: Al, Pt); **Dia** = slightly below $\\mu_0$; **Ferro** = hugely above $\\mu_0$.",
      "trap": "Watch the word **slightly**—both paramagnetic and ferromagnetic exceed $\\mu_0$, but only **Paramagnetic materials** are slightly greater than free space.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-117",
      "number": 117,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Magnetic Permeability Class",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q07)",
      "prompt": "Which of the materials have very high permeabilities?",
      "choices": [
        "Ferromagnetic materials",
        "Non-magnetic materials",
        "Paramagnetic materials",
        "Diamagnetic materials"
      ],
      "answerIndex": 0,
      "solution": "**Ferromagnetic materials** (iron, cobalt, nickel, and silicon electrical steel) form spontaneously aligned magnetic domains that amplify an applied field dramatically, yielding **very high permeabilities** ($\\mu_r \\gg 1$, often $10^2$ to $10^5$). **Paramagnetic materials** have permeability only slightly above $\\mu_0$; **Diamagnetic materials** fall slightly below $\\mu_0$; and **Non-magnetic materials** do not strongly concentrate magnetic flux.",
      "calculatorTip": "Very high permeability ($\\mu_r \\gg 1$, Fe/Co/Ni cores) = **Ferromagnetic materials**.",
      "trap": "Do not confuse **Paramagnetic** (tiny positive boost to flux) with **Ferromagnetic** (huge domain amplification used in transformer and motor cores).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-118",
      "number": 118,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "ASTM Material Definition",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q08)",
      "prompt": "What is defined by ASTM as a material that contains as an essential ingredient an organic substance of large molecular weight, is solid in its finished state, and at some stage in its manufacture or in its processing into finished articles, can be shaped by flow?",
      "choices": [
        "Ceramic",
        "Metal",
        "Plastic",
        "Metalloid"
      ],
      "answerIndex": 2,
      "solution": "This is the classic **ASTM D883** definition of a **plastic**: an engineering material built around high-molecular-weight **organic** polymer chains that is solid in its final product form yet flows into shape during molding, extrusion, or casting. **Metal**, **Metalloid**, and **Ceramic** are all inorganic material classes rather than organic high-molecular-weight substances.",
      "calculatorTip": "ASTM keywords: **organic** + **large molecular weight** + **solid when finished** + **shaped by flow** = **Plastic**.",
      "trap": "The single word **organic** immediately eliminates **Metal**, **Metalloid**, and **Ceramic**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-119",
      "number": 119,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Polymer Chain Terminology",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q10)",
      "prompt": "A large molecule with two alternating mers is called ____.",
      "choices": [
        "Copolymer or interpolymer",
        "Monomer",
        "Mers",
        "Elastomer"
      ],
      "answerIndex": 0,
      "solution": "A large macromolecule built from two different repeating units (mers)—such as alternating A–B–A–B units—is called a **copolymer** (specifically an alternating copolymer, also known in older ASTM terminology as an **interpolymer**). A **Monomer** is a single small unreacted starting molecule; **Mers** are the individual repeating units inside a chain (not the entire two-mer macromolecule); and an **Elastomer** is a rubberlike elastic polymer regardless of whether it is a homopolymer or copolymer.",
      "calculatorTip": "One repeat unit type = **Homopolymer**; two different mer types in one chain = **Copolymer (interpolymer)**.",
      "trap": "Do not confuse **Monomer** (one small building block before polymerization) with **Copolymer** (the full giant chain combining two different mers).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-120",
      "number": 120,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Polymer Classification",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q11)",
      "prompt": "What term is used to describe a polymer that has rubberlike properties?",
      "choices": [
        "Elasticmer",
        "Vulcanizer",
        "Elastomer",
        "Polychloroprene"
      ],
      "answerIndex": 2,
      "solution": "An **elastomer** is any polymer with rubberlike high elasticity—able to stretch to several times its original length and snap back when released because its coiled chains are lightly cross-linked. **Polychloroprene** (neoprene) is just one specific synthetic rubber rather than the general term; **Vulcanizer** is a chemical agent or equipment used to cure/cross-link rubber; and **Elasticmer** is an invented spelling trap.",
      "calculatorTip": "Rubberlike polymer class = **Elastomer** (natural rubber, neoprene, silicone rubber).",
      "trap": "Watch out for the fake look-alike **Elasticmer** and the overly narrow example **Polychloroprene**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-121",
      "number": 121,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Ferrous Alloy Definition",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q12)",
      "prompt": "What is defined as an alloy of iron and carbon, with the carbon being restricted within certain concentration limits?",
      "choices": [
        "Cast Iron",
        "Wrought Iron",
        "Tendons",
        "Steel"
      ],
      "answerIndex": 3,
      "solution": "**Steel** is an iron–carbon alloy whose carbon content is restricted below the maximum carbon solubility in austenite—under **$2.11\\text{ wt\\% C}$** (typically $0.05\\text{–}1.5\\%$ in commercial grades)—so the alloy remains strong yet malleable and forgeable. **Cast Iron** exceeds that carbon limit ($2.11\\text{–}4.5\\text{ wt\\% C}$, usually with high silicon); **Wrought Iron** is commercially pure iron ($<0.08\\%$ C) containing fibrous slag inclusions; and **Tendons** are prestressing steel cables (or biological tissue), not a ferrous alloy class.",
      "calculatorTip": "Carbon divider: **Steel** $< 2.11\\text{ wt\\% C}$ vs. **Cast Iron** $> 2.11\\text{ wt\\% C}$.",
      "trap": "Both steel and cast iron are Fe–C alloys, but **Steel** is specifically defined by restricting carbon below the $\\sim 2.1\\%$ solubility ceiling.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-122",
      "number": 122,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Steel Classification",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q13)",
      "prompt": "What type of steel has carbon as its principal hardening agent?",
      "choices": [
        "Stainless steel",
        "Galvanized steel",
        "Carbon steel",
        "Alloy steel"
      ],
      "answerIndex": 2,
      "solution": "**Carbon steel** (plain-carbon steel) relies on **carbon** as its main strengthening and hardening element, containing only small residual amounts of other elements (such as manganese and silicon for deoxidation). **Alloy steel** intentionally adds elements like Cr, Mo, Ni, or V to boost hardenability or hot strength; **Stainless steel** adds at least $11\\text{–}12\\%$ chromium for corrosion resistance; and **Galvanized steel** is steel with a protective surface coating of zinc.",
      "calculatorTip": "Carbon as principal hardening agent = **Carbon steel** (low $<0.25\\%$, medium $0.25\\text{–}0.60\\%$, high $>0.60\\%$ C).",
      "trap": "Do not pick **Alloy steel**—while carbon steel is technically an Fe–C alloy, 'alloy steel' denotes deliberate additions of non-carbon alloying metals.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-123",
      "number": 123,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Fe-C Phase Diagram Point",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q14)",
      "prompt": "What type of steel has 0.8% carbon and 100% pearlite?",
      "choices": [
        "Eutectoid",
        "Stainless steel",
        "Austenite",
        "Hyper-eutectoid"
      ],
      "answerIndex": 0,
      "solution": "A **eutectoid** steel sits right at the eutectoid composition of the iron–carbon diagram ($0.76\\text{–}0.80\\text{ wt\\% C}$): when cooled slowly through $727\\,^\\circ\\text{C}$, all of its austenite transforms directly into **$100\\%$ pearlite** (alternating layers of $\\approx 89\\%$ ferrite and $\\approx 11\\%$ cementite by the Lever Rule, with zero excess proeutectoid phase). **Hyper-eutectoid** steel ($>0.8\\%$ C) contains excess proeutectoid cementite plus pearlite; **Austenite** is the high-temperature FCC phase stable above $727\\,^\\circ\\text{C}$; and **Stainless steel** is a high-chromium corrosion-resistant family.",
      "calculatorTip": "Fe–C eutectoid point: **$0.76\\text{–}0.80\\%$ C** at **$727\\,^\\circ\\text{C}$** $\\to$ **$100\\%$ pearlite** on slow cooling.",
      "trap": "Keep the three steel zones crisp: hypoeutectoid ($<0.76\\%$ C = ferrite + pearlite), **eutectoid** ($0.76\\text{–}0.8\\%$ C = $100\\%$ pearlite), hypereutectoid ($>0.8\\%$ C = cementite + pearlite).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-124",
      "number": 124,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Carbon Steel Applications",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q15)",
      "prompt": "Steels that are used for axles, gears, and similar parts requiring medium to high hardness and strength are known as what?",
      "choices": [
        "High-carbon steel",
        "Very high-carbon steel",
        "Medium-carbon steel",
        "Low-carbon steel"
      ],
      "answerIndex": 2,
      "solution": "**Medium-carbon steel** ($\\approx 0.25\\text{–}0.60\\text{ wt\\% C}$) can be quenched and tempered to combine good toughness with medium-to-high strength, hardness, and wear resistance—making it the standard choice for **axles, gears, crankshafts, railway wheels, and shafts**. **Low-carbon steel** ($<0.25\\%$ C) is soft, ductile, and weldable for sheet metal and structural beams (not effectively quench-hardened); **High-carbon steel** ($0.60\\text{–}1.4\\%$ C) and **Very high-carbon steel** are harder but more brittle, reserved for cutting tools, springs, dies, and knives.",
      "calculatorTip": "Low-C = sheets/beams; **Medium-C** ($0.25\\text{–}0.60\\%$) = **axles, gears, shafts**; High-C = cutting tools, dies, springs.",
      "trap": "Do not jump to **High-carbon steel** just because you see 'high strength'—axles and gears also need toughness against shock, which is the signature balance of **Medium-carbon steel**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-125",
      "number": 125,
      "subtopic": "Corrosion & Environmental Degradation",
      "category": "Concept/Twist",
      "twistType": "Galvanic Protection",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q16)",
      "prompt": "Galvanized steels are steel products coated with _____.",
      "choices": [
        "Nickel",
        "Carbon",
        "Sulfur",
        "Zinc"
      ],
      "answerIndex": 3,
      "solution": "**Galvanizing** coats steel (by hot-dipping or electroplating) with a thin layer of **zinc** ($\\text{Zn}$). Because zinc is more chemically active (anodic) than iron in the galvanic series, zinc acts as a **sacrificial anode**—corroding preferentially to protect the underlying steel even if the coating gets scratched. **Carbon** is an internal alloying element inside steel; **Sulfur** is a harmful impurity causing hot shortness; and **Nickel** is more noble than steel (like tin, a scratched nickel coating can accelerate steel rusting rather than galvanically shielding it).",
      "calculatorTip": "**Galvanized steel** = steel + **Zinc** coating (sacrificial cathodic protection used on transmission towers).",
      "trap": "Remember: **Zinc** protects scratched steel sacrificially, whereas nobler coatings like tin or **Nickel** protect only while completely intact.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-126",
      "number": 126,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Steel Surface Cleaning",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q17)",
      "prompt": "The use of acids to remove oxides and scale on hot-worked steels is known as ______.",
      "choices": [
        "Machining",
        "Galvanizing",
        "Pickling",
        "Tempering"
      ],
      "answerIndex": 2,
      "solution": "**Pickling** immerses hot-rolled or hot-forged steel in an acid bath (commonly hydrochloric acid, $\\text{HCl}$, or sulfuric acid, $\\text{H}_2\\text{SO}_4$) to chemically dissolve surface iron oxides (mill scale) before cold rolling, coating, or galvanizing. **Tempering** is a reheating treatment that toughens quenched martensitic steel; **Machining** removes metal mechanically with cutting tools; and **Galvanizing** applies a zinc corrosion-protection coating (often performed after pickling cleans the steel).",
      "calculatorTip": "Acid bath to strip oxide mill scale off steel = **Pickling** (everyday word clue: soaking in acid, like pickling food in vinegar).",
      "trap": "Do not confuse **Pickling** (acid cleaning before coating) with **Galvanizing** (dipping the cleaned steel into molten zinc).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-127",
      "number": 127,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Alloying Element Role",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q18)",
      "prompt": "What is the purpose of molybdenum in steel alloying?",
      "choices": [
        "To increase dynamic and high-temperature strength and hardness",
        "To reduce brittleness, combine with sulfur",
        "To increase corrosion and resistance",
        "To increase brittleness"
      ],
      "answerIndex": 0,
      "solution": "**Molybdenum (Mo)** is a potent carbide former and hardenability booster in alloy and tool steels: it significantly **increases dynamic (fatigue/impact) strength, creep/high-temperature strength, and hot hardness**, while suppressing temper embrittlement. **To increase brittleness** is the opposite of Mo's effect; **To reduce brittleness, combine with sulfur** describes **manganese (Mn)** (which forms benign $\\text{MnS}$ instead of brittle $\\text{FeS}$); and **To increase corrosion and resistance** corresponds to the classic textbook role of **chromium (Cr)** (corrosion and oxidation resistance; although Mo aids pitting resistance in grades like 316 stainless, Cr is the primary corrosion-resistance alloying element).",
      "calculatorTip": "Key steel alloying hooks: **Mo** = high-temp/dynamic strength & hot hardness; **Mn** = ties up S; **Cr** = corrosion resistance.",
      "trap": "Do not pick the sulfur-binding option—tying up sulfur to stop hot-short brittleness is **Manganese (Mn)**, not molybdenum.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-128",
      "number": 128,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Tin-Mill Steel Terminology",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q19)",
      "prompt": "What refers to tin-mill steel without a coating?",
      "choices": [
        "White plate",
        "Black plate",
        "Dechromate tin",
        "Tin-free steel"
      ],
      "answerIndex": 1,
      "solution": "In steelmaking standards (ASTM A625), **black plate** is cold-reduced, low-carbon tin-mill steel sheet in its bare, **uncoated** state before any metallic coating is applied. Adding a tin coating turns black plate into tin plate, whereas adding an electrolytic chromium/chromium-oxide coating produces **Tin-free steel** (so tin-free steel does carry a chromium-based coating); **White plate** and **Dechromate tin** are non-standard distractors.",
      "calculatorTip": "Bare uncoated tin-mill sheet = **Black plate**; coated with tin = **Tin plate**; coated with Cr/Cr-oxide = **Tin-free steel (TFS)**.",
      "trap": "Do not fall for **Tin-free steel**—despite its name, TFS actually has an electrolytic chromium coating, whereas bare uncoated steel is **Black plate**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-129",
      "number": 129,
      "subtopic": "Non-Ferrous Alloys & Copper",
      "category": "Concept/Twist",
      "twistType": "Heating-Element Alloy",
      "sourceTag": "G-Forms · GF-ESAS-21 (GF-ESAS-21-Q20)",
      "prompt": "What combination of elements has high electrical resistance, high corrosion resistance, and high strength at red-heat temperatures, making it useful in resistance heating?",
      "choices": [
        "Aluminum bronze",
        "Hastelloy",
        "Nichrome",
        "Alnico"
      ],
      "answerIndex": 2,
      "solution": "**Nichrome** (a nickel–chromium alloy, commonly $80\\%$ Ni / $20\\%$ Cr) is the classic resistance-heating wire used in toasters, space heaters, and electric furnaces because it combines high electrical resistivity (generating $I^2R$ heat cleanly), a self-protecting $\\text{Cr}_2\\text{O}_3$ oxide layer that prevents burning out in air, and high mechanical strength at glowing red-heat temperatures. **Aluminum bronze** is a strong, wear-resistant Cu–Al alloy; **Hastelloy** is a Ni–Mo–Cr chemical-process corrosion superalloy; and **Alnico** (Al–Ni–Co) is a hard permanent-magnet alloy.",
      "calculatorTip": "**Ni**ckel + **Chrom**ium = **Nichrome** $\\to$ high resistivity + oxidation resistance at red heat (heating coils).",
      "trap": "Do not confuse **Nichrome** (resistance heating wire) with **Alnico** (permanent magnets) or **Hastelloy** (chemical-plant corrosion alloy).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-130",
      "number": 130,
      "subtopic": "Cast Irons & Ferrous Alloys",
      "category": "Concept/Twist",
      "twistType": "Cast Iron Composition",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q02)",
      "prompt": "Which of the following cast irons is a high carbon-silicon alloy?",
      "choices": [
        "Alloy iron",
        "Malleable iron",
        "Gray iron",
        "White iron"
      ],
      "answerIndex": 2,
      "solution": "While all cast irons are iron–carbon–silicon alloys ($>2.11\\text{ wt\\% C}$), **gray iron** specifically carries both **high carbon ($2.5\\text{–}4.0\\%$) and high silicon ($1.0\\text{–}3.0\\%$)** so that silicon promotes graphitization into characteristic graphite flakes during slow cooling. By contrast, **White iron** must keep silicon low ($<1.0\\%$) so carbon stays locked as hard cementite ($\\text{Fe}_3\\text{C}$); **Malleable iron** is heat-treated from lower-carbon/lower-silicon white iron; and **Alloy iron** adds substantial alloying metals such as Ni, Cr, Mo, or Cu.",
      "calculatorTip": "High C + High Si (graphitizer) $\\to$ graphite flakes = **Gray iron**; Low Si + rapid cool $\\to$ cementite = **White iron**.",
      "trap": "Remember silicon's job in cast iron: **high silicon** drives carbon into graphite flakes (**Gray iron**), whereas low silicon keeps hard cementite (**White iron**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-131",
      "number": 131,
      "subtopic": "Cast Irons & Ferrous Alloys",
      "category": "Concept/Twist",
      "twistType": "Cast Iron Heat Treatment",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q03)",
      "prompt": "Which of the following cast irons is heat-treated for ductility?",
      "choices": [
        "White iron",
        "Ductile iron",
        "Gray iron",
        "Malleable iron"
      ],
      "answerIndex": 3,
      "solution": "**Malleable iron** is made by taking brittle **white iron** and giving it a prolonged annealing **heat treatment** ($800\\text{–}900\\,^\\circ\\text{C}$ for many hours), which decomposes cementite into rounded clusters (rosettes) of temper graphite inside a ferrite/pearlite matrix—producing high ductility and shock resistance. The classic trap is **Ductile iron** (nodular iron): its spherical graphite forms as-cast by adding magnesium or cerium to molten iron before pouring, NOT by heat-treating white iron. **White iron** is hard and brittle, and **Gray iron** has brittle flake graphite.",
      "calculatorTip": "**Malleable iron** = white iron **heat-treated** for ductility; **Ductile (nodular) iron** = **Mg/Ce added** to molten metal before casting.",
      "trap": "Do not automatically click **Ductile iron** just because the stem says 'ductility'—the key clue is **heat-treated**, which defines **Malleable iron**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-132",
      "number": 132,
      "subtopic": "Cast Irons & Ferrous Alloys",
      "category": "Concept/Twist",
      "twistType": "Cast Iron Properties",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q04)",
      "prompt": "Which cast iron is hard and wear resistant?",
      "choices": [
        "Malleable iron",
        "Ductile iron",
        "Gray iron",
        "White iron"
      ],
      "answerIndex": 3,
      "solution": "**White iron** has low silicon and cools rapidly so almost all of its carbon stays chemically bound as massive iron carbide (**cementite**, $\\text{Fe}_3\\text{C}$), producing a silvery-white fracture surface and **extreme hardness and abrasion/wear resistance** (ideal for mill rollers and crushing liners, though very brittle and hard to machine). **Gray iron** is softer and easily machined due to graphite flakes, while **Ductile iron** and **Malleable iron** trade maximum hardness for strength and ductility.",
      "calculatorTip": "Hard, brittle, wear-resistant cast iron (cementite $\\text{Fe}_3\\text{C}$) = **White iron**.",
      "trap": "Do not confuse **White iron** (wear-resistant rollers/liners) with **Gray iron** (vibration-damping engine blocks and machine bases).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-133",
      "number": 133,
      "subtopic": "Cast Irons & Ferrous Alloys",
      "category": "Concept/Twist",
      "twistType": "Cast Iron Usage",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q05)",
      "prompt": "What is considered the oldest general-purpose and most widely used type of cast iron?",
      "choices": [
        "Malleable iron",
        "Ductile iron",
        "Gray iron",
        "Alloy iron"
      ],
      "answerIndex": 2,
      "solution": "**Gray iron** is the oldest, lowest-cost, and most widely produced general-purpose cast iron, prized for effortless castability into complex shapes, easy machinability, and high vibration damping from its graphite flakes (engine blocks, brake rotors, pipes, machine beds). **Ductile iron** was only invented in the 1940s; **Malleable iron** requires extra lengthy heat-treatment cycles; and **Alloy iron** is reserved for specialized corrosive, heat-resistant, or extreme-wear service.",
      "calculatorTip": "Oldest + cheapest + most widely used general-purpose cast iron = **Gray iron**.",
      "trap": "Even though **Ductile iron** is stronger, **Gray iron** remains the oldest and highest-tonnage general-purpose cast iron.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-134",
      "number": 134,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Earth Crust Abundance",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q06)",
      "prompt": "Iron is said to be abundant in nature. About what percentage of the Earth's crust is iron?",
      "choices": [
        "8%",
        "10%",
        "20%",
        "5%"
      ],
      "answerIndex": 3,
      "solution": "By mass, **iron** makes up roughly **$5\\%$** of the Earth's crust (about $5.0\\%$, making it the second most abundant metal in the crust and fourth most abundant element overall after oxygen at $\\approx 46.6\\%$, silicon at $\\approx 27.7\\%$, and aluminum at $\\approx 8.1\\%$). **$8\\%$** is the crustal abundance of aluminum (not iron), while **$10\\%$** and **$20\\%$** substantially overstate iron's share in the crust.",
      "calculatorTip": "Earth's crust by mass: O $\\approx 47\\%$, Si $\\approx 28\\%$, **Al $\\approx 8\\%$**, **Fe $\\approx 5\\%$**.",
      "trap": "Do not pick **$8\\%$**—that is **aluminum's** share of the Earth's crust, whereas iron is approximately **$5\\%$**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-135",
      "number": 135,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Quench Hardening Effects",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q07)",
      "prompt": "What is the advantage of quench hardening?",
      "choices": [
        "Wear characteristics",
        "Improved strength",
        "Hardness",
        "All of the choices"
      ],
      "answerIndex": 3,
      "solution": "Rapidly quenching austenitized steel traps carbon into a distorted body-centered tetragonal (**martensite**) lattice via a diffusionless shear transformation, simultaneously delivering **improved strength**, dramatically higher **hardness**, and superior **wear characteristics**—so **All of the choices** is correct. (Because as-quenched martensite is also brittle, engineers normally follow quenching with **tempering** to restore toughness.)",
      "calculatorTip": "Quenching $\\to$ Martensite $\\to$ boosts **strength + hardness + wear resistance** (at the expense of ductility).",
      "trap": "Do not stop after reading just **Hardness**—martensite increases tensile strength and wear resistance at the exact same time.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-136",
      "number": 136,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Diffusion Case Hardening",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q08)",
      "prompt": "What is the lowest-temperature diffusion hardening process and does not require a quench?",
      "choices": [
        "Carburizing",
        "Nitriding",
        "Heat-treating",
        "Tempering"
      ],
      "answerIndex": 1,
      "solution": "**Nitriding** diffuses nitrogen (typically from dissociated ammonia gas) into alloy steel at low subcritical temperatures—around **$495\\text{–}565\\,^\\circ\\text{C}$ ($925\\text{–}1050\\,^\\circ\\text{F}$)**, well below the $727\\,^\\circ\\text{C}$ lower critical temperature—forming ultra-hard alloy nitrides directly with **no quenching required**, which minimizes part warping. **Carburizing** runs much hotter ($850\\text{–}950\\,^\\circ\\text{C}$, in the austenite range) and requires quenching to form martensite; **Tempering** softens/toughens already-quenched steel rather than diffusion-hardening it; and **Heat-treating** is a broad umbrella term.",
      "calculatorTip": "**Nitriding** = lowest-temp diffusion hardening ($\\sim 500\\text{–}565\\,^\\circ\\text{C}$) + **no quench needed** = minimal distortion.",
      "trap": "Do not confuse **Nitriding** (subcritical nitrogen diffusion, no quench) with **Carburizing** (high-temp carbon diffusion requiring a quench).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-137",
      "number": 137,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Discipline Definition",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q09)",
      "prompt": "What field of study encompasses the procurement and production of metals?",
      "choices": [
        "Metallography",
        "Materials Science",
        "Metallurgy",
        "Geology"
      ],
      "answerIndex": 2,
      "solution": "**Metallurgy**—specifically extractive and process metallurgy—is the branch of science and engineering dedicated to extracting (procuring) metals from ores, refining them, alloying them, and producing finished metallic products. **Geology** studies Earth's rocks and structure rather than metal refining; **Metallography** is the narrower microscopic study of metal microstructures; and **Materials Science** is the broader field covering metals, ceramics, polymers, and composites.",
      "calculatorTip": "Extraction, refining, alloying, and production of **metals** = **Metallurgy**; microscope study of metal grains = **Metallography**.",
      "trap": "Do not confuse **Metallurgy** (entire metal extraction/production field) with **Metallography** (microscopic examination of polished metal samples).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-138",
      "number": 138,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Ore Processing Terminology",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q10)",
      "prompt": "What do you call the earth and stone mixed with iron oxides?",
      "choices": [
        "Ore",
        "Gangue",
        "Magnetite",
        "Hematite"
      ],
      "answerIndex": 1,
      "solution": "**Gangue** is the commercially worthless earthy and rocky waste material (sand, clay, silica, stone) physically mixed with valuable metal-bearing minerals in mined rock, which must be separated by crushing, washing, or slagging with limestone flux in a blast furnace. **Hematite** ($\\text{Fe}_2\\text{O}_3$) and **Magnetite** ($\\text{Fe}_3\\text{O}_4$) are the valuable iron-oxide minerals themselves, while **Ore** is the combined mined deposit containing both the metal mineral and the gangue.",
      "calculatorTip": "**Ore** = valuable mineral (e.g., hematite/magnetite) + worthless rock (**Gangue**).",
      "trap": "Do not pick **Ore**—ore is the whole mined mixture, whereas only the unwanted earth and stone portion is **Gangue**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-139",
      "number": 139,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Blast Furnace Fuel",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q11)",
      "prompt": "What is coal that has been previously burned in an oxygen-poor environment?",
      "choices": [
        "Hematite",
        "Diamond",
        "Tuyere",
        "Coke"
      ],
      "answerIndex": 3,
      "solution": "**Coke** is produced by heating bituminous coal in an oxygen-deficient (airtight) coking oven—driving off volatile tars and gases while leaving porous, nearly pure carbon that burns hot and supplies carbon monoxide ($\\text{CO}$) to reduce iron ore inside a blast furnace. **Tuyere** is the water-cooled air nozzle blowing hot blast air into the bottom of the furnace; **Diamond** is a high-pressure crystalline carbon allotrope; and **Hematite** ($\\text{Fe}_2\\text{O}_3$) is an iron oxide ore.",
      "calculatorTip": "Coal heated with minimal oxygen (destructive distillation) = **Coke** (blast-furnace fuel and reducing agent).",
      "trap": "Do not confuse **Coke** (carbon fuel) with **Tuyere** (the furnace air-injection pipe).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-140",
      "number": 140,
      "subtopic": "Non-Ferrous Alloys & Copper",
      "category": "Concept/Twist",
      "twistType": "Copper Alloying Basics",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q12)",
      "prompt": "What is the most common alloying ingredient in copper?",
      "choices": [
        "Brass",
        "Zinc",
        "Aluminum",
        "Nickel"
      ],
      "answerIndex": 1,
      "solution": "**Zinc** ($\\text{Zn}$) is the most widely used alloying element added to copper, producing the extensive family of **brasses** (used in electrical terminals, plumbing fittings, cartridge cases, and hardware). **Brass** is a classic trap because it is the finished alloy, not an alloying ingredient; **Nickel** (cupronickels) and **Aluminum** (aluminum bronzes) are important specialty copper alloying additions, but produced in far smaller volume than zinc-bearing brasses.",
      "calculatorTip": "Copper + **Zinc** = Brass (the #1 copper alloy family by volume).",
      "trap": "Watch the category trap: **Brass** is the resulting alloy, whereas the question asks for the alloying ingredient (**Zinc**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-141",
      "number": 141,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Surface Carbon Diffusion",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q13)",
      "prompt": "What refers to the casehardening process by which the carbon content of the steel near the surface of a part is increased?",
      "choices": [
        "Normalizing",
        "Annealing",
        "Martempering",
        "Carburizing"
      ],
      "answerIndex": 3,
      "solution": "**Carburizing** diffuses extra **carbon** into the outer surface layer of a low-carbon steel part at austenitizing temperatures ($850\\text{–}950\\,^\\circ\\text{C}$) using gas, pack, or liquid carbon sources; subsequent quenching creates a hard, wear-resistant high-carbon martensitic shell over a tough low-carbon core. **Annealing** and **Normalizing** soften or refine bulk steel without changing surface carbon chemistry, while **Martempering** is an interrupted quench in a hot salt bath to minimize distortion during martensite formation.",
      "calculatorTip": "Adding **carbon** into a steel surface = **Carburizing**; adding **nitrogen** = **Nitriding**.",
      "trap": "Do not confuse **Carburizing** (chemical surface carbon enrichment) with bulk cooling treatments like **Annealing**, **Normalizing**, or **Martempering**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-142",
      "number": 142,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Subcritical Reheating",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q14)",
      "prompt": "What is the process of heating a hardened steel to any temperature below the lower critical temperature, followed by any desired rate of cooling?",
      "choices": [
        "Tempering",
        "Normalizing",
        "Carburizing",
        "Spheroidizing"
      ],
      "answerIndex": 0,
      "solution": "This is the standard ASM definition of **tempering**: reheating quench-hardened (martensitic) steel to a controlled temperature below the lower critical temperature ($A_1 = 727\\,^\\circ\\text{C}$, typically $250\\text{–}650\\,^\\circ\\text{C}$) and cooling at a chosen rate to transform brittle martensite into **tempered martensite**, relieving internal stresses and restoring toughness. **Normalizing** and **Carburizing** heat steel above the critical temperature into austenite, while **Spheroidizing** holds high-carbon steel narrowly just below (or cycling around) $A_1$ for very long times specifically to round cementite into spheres for machinability—not any subcritical temperature on hardened steel.",
      "calculatorTip": "Reheat hardened martensite **below $727\\,^\\circ\\text{C}$** ($A_1$) to restore toughness = **Tempering**.",
      "trap": "Notice the phrase **any temperature below the lower critical temperature** applied to **hardened steel**—that uniquely defines **Tempering**, not **Spheroidizing**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-143",
      "number": 143,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Solid-State Transformation",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q15)",
      "prompt": "What is defined as an intimate mechanical mixture of two or more phases having a definite composition and a definite temperature of transformation within the solid state?",
      "choices": [
        "Austenite",
        "Pearlite",
        "Delta solid solution",
        "Eutectoid"
      ],
      "answerIndex": 3,
      "solution": "A **eutectoid** (eutectoid mixture/structure) is the general metallurgical term for an intimate mechanical mixture of two or more solid phases formed at a fixed composition and fixed transformation temperature entirely **within the solid state** ($\\gamma \\to \\alpha + \\beta$). **Pearlite** is only one specific example—the iron–carbon eutectoid mixture of ferrite and cementite—whereas the question defines the general concept without restricting to iron and carbon. **Austenite** and **Delta solid solution** are single-phase solid solutions of carbon in iron, not two-phase mixtures.",
      "calculatorTip": "Liquid $\\to$ 2 solids = **Eutectic**; Solid $\\to$ 2 solids = **Eutectoid** (in Fe–C specifically, the eutectoid mixture is named **Pearlite**).",
      "trap": "Do not jump straight to **Pearlite**—because the prompt does not mention iron, ferrite, or cementite, the general definition belongs to **Eutectoid**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-144",
      "number": 144,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Low-Temp Diffusion Case",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q17)",
      "prompt": "What is a method of casehardening involving diffusion in which the steel to be casehardened is machined, heat-treated, placed in an air-tight box, and heated to about $1000\\,^\\circ\\text{F}$?",
      "choices": [
        "Carburizing",
        "Normalizing",
        "Annealing",
        "Nitriding"
      ],
      "answerIndex": 3,
      "solution": "Converting the temperature gives $1000\\,^\\circ\\text{F} = (1000 - 32)\\times \\frac{5}{9} \\approx 538\\,^\\circ\\text{C}$, which sits right in the middle of the **nitriding** window ($495\\text{–}565\\,^\\circ\\text{C}$). Because nitriding runs well below $A_1 = 727\\,^\\circ\\text{C}$ and needs no post-quench, parts are finish-machined and core heat-treated first, then sealed in an airtight retort with ammonia gas at $\\approx 1000\\,^\\circ\\text{F}$ to form a hard nitride case with minimal distortion. **Carburizing** requires much higher austenitic temperatures ($1550\\text{–}1750\\,^\\circ\\text{F}$ / $850\\text{–}950\\,^\\circ\\text{C}$) plus quenching, while **Annealing** and **Normalizing** are bulk softening/refining processes, not diffusion casehardening.",
      "calculatorTip": "$1000\\,^\\circ\\text{F} \\approx 538\\,^\\circ\\text{C}$ (below $727\\,^\\circ\\text{C}$) + airtight box + already machined = **Nitriding**.",
      "trap": "Always check the temperature! **Carburizing** needs $\\sim 1700\\,^\\circ\\text{F}$ ($\\sim 925\\,^\\circ\\text{C}$), whereas **$1000\\,^\\circ\\text{F}$** ($538\\,^\\circ\\text{C}$) uniquely identifies **Nitriding**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-145",
      "number": 145,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Tensile Curve Landmark",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q18)",
      "prompt": "What is the ratio of the maximum load in a tension test to the original cross-sectional area of the test bar?",
      "choices": [
        "Yield strength",
        "Shear strength",
        "Tensile strength",
        "Flexural strength"
      ],
      "answerIndex": 2,
      "solution": "**Tensile strength** (ultimate tensile strength, $\\text{UTS} = F_{\\max}/A_0$) is the engineering stress at the highest load sustained during a tension test, always divided by the original cross-sectional area $A_0$ (just before necking begins in ductile metals). **Yield strength** uses the load at the onset of permanent plastic yielding (e.g., $0.2\\%$ offset), not the maximum load; **Shear strength** applies to parallel shear loading; and **Flexural strength** applies to bending tests.",
      "calculatorTip": "$\\text{UTS} = F_{\\max} / A_0$ = peak engineering **Tensile strength** (always uses original area $A_0$).",
      "trap": "Do not confuse **Tensile strength** (peak load $F_{\\max} / A_0$) with **Yield strength** (start of permanent deformation).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-146",
      "number": 146,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Hooke's Law Ratio",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q19)",
      "prompt": "What is the ratio of stress to strain in a material loaded within its elastic range?",
      "choices": [
        "Percent elongation",
        "Refractive index",
        "Poisson's ratio",
        "Modulus of elasticity"
      ],
      "answerIndex": 3,
      "solution": "Within the linear elastic region where Hooke's Law holds ($\\sigma = E\\varepsilon$), the ratio of engineering stress to engineering strain, $E = \\sigma / \\varepsilon$, is the **modulus of elasticity** (Young's modulus), which measures elastic stiffness. **Percent elongation** measures total plastic ductility at fracture; **Refractive index** is an optical property governing how light bends in a medium; and **Poisson's ratio** ($\\nu = -\\varepsilon_{\\text{lat}}/\\varepsilon_{\\text{long}}$) is a ratio of two strains, not stress to strain.",
      "calculatorTip": "Hooke's Law slope: $E = \\sigma / \\varepsilon$ = **Modulus of elasticity** (steel $\\approx 200\\text{ GPa}$, Al $\\approx 70\\text{ GPa}$).",
      "trap": "Do not confuse **Modulus of elasticity** (stress divided by strain) with **Poisson's ratio** (lateral strain divided by axial strain).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-147",
      "number": 147,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Elastic Stiffness Measure",
      "sourceTag": "G-Forms · GF-ESAS-22 (GF-ESAS-22-Q20)",
      "prompt": "What is a measure of rigidity?",
      "choices": [
        "Hardness",
        "Strength",
        "Modulus of elasticity",
        "Stiffness"
      ],
      "answerIndex": 2,
      "solution": "**Modulus of elasticity** ($E = \\sigma/\\varepsilon$ for tension/compression, paired with the shear modulus $G$—specifically termed modulus of rigidity—for shear) is the quantitative numerical **measure** of a material's rigidity or resistance to elastic deformation: higher modulus means less elastic bending or stretching under load. **Stiffness** is a synonym for the qualitative property of rigidity itself rather than the intrinsic material modulus measuring it; **Strength** measures stress before yielding or fracture; and **Hardness** measures resistance to surface plastic indentation.",
      "calculatorTip": "Qualitative property = rigidity/stiffness; quantitative **measure** = **Modulus of elasticity** (higher $E$ = more rigid).",
      "trap": "Do not pick **Stiffness** over **Modulus of elasticity**—stiffness and rigidity describe the behavior, while **Modulus of elasticity** is the standardized numerical measure.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-148",
      "number": 148,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "ASTM Tensile Ductility",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q01)",
      "prompt": "In tensile testing, the increase in the gage length, measured after the specimen fractures within the gage length, is called what?",
      "choices": [
        "Creep",
        "Elasticity",
        "Percent elongation",
        "Elongation"
      ],
      "answerIndex": 3,
      "solution": "Under ASTM E6 and E8 tensile-testing terminology, **elongation** is defined specifically as the permanent **increase in gage length** ($\\Delta L = L_f - L_0$), measured by fitting the broken halves back together after fracture occurs within the marked gage section. **Percent elongation** goes one step further by dividing that length increase by the original gage length and multiplying by $100\\%$ ($\\%\\text{EL} = \\frac{L_f - L_0}{L_0} \\times 100\\%$); **Creep** is slow time-dependent deformation under constant stress; and **Elasticity** is temporary, recoverable deformation.",
      "calculatorTip": "$\\Delta L = L_f - L_0$ (length increase) = **Elongation**; $\\frac{L_f - L_0}{L_0} \\times 100\\%$ = **Percent elongation**.",
      "trap": "Read closely: the prompt defines only the **increase in gage length** without mentioning a ratio or percentage of original length, so **Elongation** is exact while **Percent elongation** adds an unstated division.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-149",
      "number": 149,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Steel Impurities",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q02)",
      "prompt": "What impurity in steel can cause \"red shortness\", which means the steel becomes unworkable at high temperature?",
      "choices": [
        "Phosphorus",
        "Sulfur",
        "Manganese",
        "Silicon"
      ],
      "answerIndex": 1,
      "solution": "**Sulfur** reacts with iron to form low-melting iron sulfide ($\\text{FeS}$, forming a eutectic around $988\\,^\\circ\\text{C}$) that collects as brittle films along steel grain boundaries; when steel is heated to red-hot rolling or forging temperatures, those grain boundaries melt and tear apart—a defect called **red shortness** (or hot shortness). **Phosphorus** causes the opposite temperature defect, **cold shortness** (brittleness at room/low temperatures); **Manganese** actually cures red shortness by combining with sulfur into high-melting $\\text{MnS}$; and **Silicon** acts as a deoxidizer and strength/electrical-steel alloying element.",
      "calculatorTip": "**Sulfur** = **hot / red shortness** (cracks when red-hot); **Phosphorus** = **cold shortness** (brittle when cold); **Manganese** fixes sulfur.",
      "trap": "Do not swap **Sulfur** (red/hot shortness at high temperature) with **Phosphorus** (cold shortness at low temperature).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-150",
      "number": 150,
      "subtopic": "Polymers & Composites",
      "category": "Concept/Twist",
      "twistType": "Composite Reinforcements",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q04)",
      "prompt": "What is the common reinforcement for polymer composites?",
      "choices": [
        "Ceramic",
        "Boron",
        "Graphite",
        "Glass fiber"
      ],
      "answerIndex": 3,
      "solution": "**Glass fiber** (forming fiberglass / glass-fiber-reinforced polymer, GFRP) is by far the most common and widely manufactured reinforcement for polymer-matrix composites because glass fibers are inexpensive, corrosion-resistant, easy to draw in continuous strands, and strong in tension (used in boat hulls, pipes, utility crossarms, and car panels). **Boron** and **Graphite** (carbon) fibers are much costlier high-performance aerospace reinforcements, while **Ceramic** is a broad material class rather than the everyday polymer-composite fiber standard.",
      "calculatorTip": "Most common low-cost polymer composite reinforcement = **Glass fiber** (GFRP / fiberglass); premium aerospace = carbon/graphite or boron.",
      "trap": "Do not pick **Graphite** or **Boron** for the most **common** reinforcement—those are high-cost specialty fibers compared with everyday **Glass fiber**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-151",
      "number": 151,
      "subtopic": "Corrosion & Environmental Degradation",
      "category": "Concept/Twist",
      "twistType": "Localized Corrosion Forms",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q05)",
      "prompt": "What is defined as localized corrosion damage characterized by surface cavities?",
      "choices": [
        "Cracking",
        "Erosion",
        "Cavitation",
        "Pitting"
      ],
      "answerIndex": 3,
      "solution": "**Pitting** (pitting corrosion, ASTM G15) is a dangerous form of highly localized electrochemical attack confined to tiny spots on a metal surface—especially where a passive oxide film breaks down in chloride/saltwater environments—drilling deep narrow **surface cavities (pits)** that can perforate pipes or tanks with very little total weight loss. **Cracking** (such as stress-corrosion cracking) forms narrow fractures rather than pit cavities; **Cavitation** is mechanical damage from collapsing vapor bubbles in fast-moving liquid; and **Erosion** is mechanical wearing away by flowing fluids or solid particles.",
      "calculatorTip": "Localized electrochemical corrosion drilling small **surface cavities** = **Pitting**.",
      "trap": "Do not let the word 'cavities' lure you into **Cavitation**—cavitation is mechanical impact from collapsing fluid vapor bubbles (like on pump impellers), not localized chemical corrosion.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-152",
      "number": 152,
      "subtopic": "Corrosion & Environmental Degradation",
      "category": "Concept/Twist",
      "twistType": "Selective Leaching",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q06)",
      "prompt": "What refers to the removal of zinc from brasses?",
      "choices": [
        "Graphitization",
        "Dezincification",
        "Dealloying",
        "Stabilization"
      ],
      "answerIndex": 1,
      "solution": "**Dezincification** is the specific corrosion process in which **zinc** is selectively leached out of **brass** (copper–zinc alloys) in water or corrosive environments, leaving behind a weak, porous, reddish copper sponge that fractures easily. **Dealloying** (selective leaching) is the broader umbrella term covering selective removal of an element from any alloy (not specifically zinc from brass); **Graphitization** (graphitic corrosion) leaches iron out of gray cast iron leaving a graphite network; and **Stabilization** is an alloying/heat-treatment practice (such as adding Ti or Nb to stainless steel) that prevents sensitization.",
      "calculatorTip": "Selective leaching of **zinc** from **brass** = **Dezincification** (a specific type of dealloying).",
      "trap": "Both **Dezincification** and **Dealloying** relate to selective leaching, but **Dezincification** specifically names removing zinc from brass.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-153",
      "number": 153,
      "subtopic": "Corrosion & Environmental Degradation",
      "category": "Concept/Twist",
      "twistType": "Intergranular Flaking",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q07)",
      "prompt": "What is the scaling off of a surface in flakes or layers as the result of corrosion?",
      "choices": [
        "Fretting",
        "Scraping",
        "Corrosion fatigue",
        "Exfoliation"
      ],
      "answerIndex": 3,
      "solution": "**Exfoliation** (exfoliation corrosion, ASTM G15) is a form of subsurface intergranular corrosion—common in rolled or extruded aluminum alloys—where bulky corrosion products build up along elongated grain boundaries parallel to the surface and pry metal layers apart so the surface **scales off in flakes or sheets** (like pages of a wet book, as an everyday analogy). **Fretting** is wear/corrosion from tiny repeated rubbing vibrations between tightly clamped surfaces; **Corrosion fatigue** is premature cracking under combined cyclic stress and a corrosive medium; and **Scraping** is purely mechanical surface removal.",
      "calculatorTip": "Corrosion peeling metal off in **flakes or leaf-like layers** = **Exfoliation** (root word: folium = leaf).",
      "trap": "Remember the Latin root of **Exfoliation** (leaf/layer)—it describes layered corrosion flaking, unlike vibration wear (**Fretting**) or cyclic cracking (**Corrosion fatigue**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-154",
      "number": 154,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Stainless Steel Constituents",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q08)",
      "prompt": "What are the four major alloying elements of austenitic stainless steels?",
      "choices": [
        "Iron, chromium, zinc, and nickel",
        "Iron, chromium, carbon, and copper",
        "Iron, chromium, carbon, and nickel",
        "Iron, chromium, carbon, and zinc"
      ],
      "answerIndex": 2,
      "solution": "Austenitic stainless steels (the 300 series, such as classic 18-8 / AISI 304) are built around **iron** (the base metal), **chromium** (typically $18\\%$ to grow a self-healing passive $\\text{Cr}_2\\text{O}_3$ rust barrier), **nickel** (typically $8\\text{–}10\\%$ to stabilize the ductile, non-magnetic FCC austenite phase down to room temperature), and controlled low **carbon** (generally $\\le 0.08\\%$). **Zinc** is used for brasses and galvanizing—never as a major stainless-steel alloying element—eliminating both zinc options, and **copper** is not a standard austenite stabilizer replacing nickel in austenitic stainless steels.",
      "calculatorTip": "Austenitic stainless (304 / 18-8) = **Fe + Cr (corrosion shield) + Ni (austenite stabilizer) + low C**.",
      "trap": "Look for **nickel** paired with **chromium** and **carbon**—without nickel (or manganese), stainless steel stays ferritic or martensitic rather than austenitic.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-155",
      "number": 155,
      "subtopic": "Dimensional Properties & Manufacturing",
      "category": "Concept/Twist",
      "twistType": "Solidification Processing",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q09)",
      "prompt": "What refers to a shape achieved by allowing a liquid to solidify in a mold?",
      "choices": [
        "Molding",
        "Forming",
        "Casting",
        "All of the choices"
      ],
      "answerIndex": 2,
      "solution": "In foundry and manufacturing terminology, **casting** is both the process of pouring molten liquid material (such as molten metal) into a hollow mold cavity to solidify and the resulting solid object/shape (**a casting**). **Forming** (forging, rolling, extrusion, drawing) shapes solid material via plastic deformation rather than solidifying a liquid, which immediately rules out **All of the choices**; **Molding** generally denotes shaping a softened, pliable, or powdered substance (plastics, rubber, clay) under pressure inside a mold rather than freely solidifying a poured liquid metal.",
      "calculatorTip": "Pouring a **liquid** into a mold and letting it **solidify** = **Casting**; plastically shaping a **solid** = **Forming**.",
      "trap": "Do not pick **All of the choices**—**Forming** operates on solid metal without melting into a liquid.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-156",
      "number": 156,
      "subtopic": "Cast Irons & Ferrous Alloys",
      "category": "Concept/Twist",
      "twistType": "Graphite Morphology",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q10)",
      "prompt": "What cast iron has nodular or spheroidal graphite?",
      "choices": [
        "Wrought iron",
        "White iron",
        "Gray iron",
        "Ductile iron"
      ],
      "answerIndex": 3,
      "solution": "**Ductile iron** (also called **nodular iron** or **spheroidal-graphite iron**) is produced by adding a trace of magnesium or cerium to molten cast iron just before casting so carbon precipitates as smooth round **spheres (nodules)** instead of sharp flakes—eliminating internal crack-starter tips and giving steel-like strength and ductility. **Gray iron** contains sharp graphite flakes (brittle in tension); **White iron** holds carbon as hard cementite ($\\text{Fe}_3\\text{C}$) rather than graphite; and **Wrought iron** is nearly pure low-carbon iron with fibrous slag, not a cast iron.",
      "calculatorTip": "Graphite shapes in cast iron: **Flakes** = Gray iron; **Spheres/Nodules** = **Ductile iron**; **Rosettes** (annealed) = Malleable iron; **No graphite (cementite)** = White iron.",
      "trap": "Remember the exact three names for the same alloy: **Ductile iron** = **Nodular iron** = **Spheroidal-graphite (SG) iron**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-157",
      "number": 157,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Engineering Standards Acronym",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q11)",
      "prompt": "What does ASTM stand for?",
      "choices": [
        "Asian Society for Testing and Materials",
        "Allied Society for Testing and Materials",
        "Association of Steel Testing and Materials",
        "American Society for Testing and Materials"
      ],
      "answerIndex": 3,
      "solution": "**ASTM** stands for the **American Society for Testing and Materials** (now formally operating globally as ASTM International), the premier standards organization that publishes standard material specifications and test methods such as ASTM E8 (tensile testing) and ASTM A36 (structural steel). **Association of Steel Testing and Materials**, **Asian Society for Testing and Materials**, and **Allied Society for Testing and Materials** are invented look-alike acronyms.",
      "calculatorTip": "**ASTM** = **American Society for Testing and Materials** (writes standard test methods like ASTM E8 and D883).",
      "trap": "Do not fall for **Association of Steel...**—ASTM covers all engineering materials (metals, plastics, concrete, fuels), not just steel.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-158",
      "number": 158,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Dislocation Strengthening",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q12)",
      "prompt": "The wear-resistance of austenitic manganese steel (Hadfield steel) is attributed to its ability to _____, that is, the hardness is increased greatly when the steel is cold worked.",
      "choices": [
        "Strain harden",
        "Cool temperature",
        "Cold harden",
        "Stress harden"
      ],
      "answerIndex": 0,
      "solution": "**Strain harden** (work hardening) is the metallurgical mechanism by which cold working (plastic deformation below the recrystallization temperature) multiplies and tangles crystal dislocations so they block one another—dramatically raising hardness, yield strength, and wear resistance (famously exploited in Hadfield austenitic manganese steel for rock-crusher jaws and railroad frogs). **Cold harden**, **Stress harden**, and **Cool temperature** are non-standard phrasing traps that do not match the textbook term.",
      "calculatorTip": "Cold working $\\to$ tangled dislocations $\\to$ higher hardness & strength = **Strain hardening** (work hardening).",
      "trap": "Even though cold working causes it, the formal materials-science verb is **strain harden** (or work harden), not **cold harden** or **stress harden**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-159",
      "number": 159,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Jominy Depth of Hardening",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q14)",
      "prompt": "What refers to the ability of steel to be hardened through to its center in large sections?",
      "choices": [
        "Rigidity",
        "Hardenability",
        "Malleability",
        "Spheroidability"
      ],
      "answerIndex": 1,
      "solution": "**Hardenability** measures how deeply a steel can form hard martensite beneath the surface during quenching—especially whether a thick, large cross-section hardens all the way to its core (evaluated experimentally using the **Jominy end-quench test** and boosted by alloying elements like Mo, Cr, Mn, and Ni). **Malleability** is the ability to deform under compression into thin sheets; **Rigidity** is resistance to elastic deformation; and **Spheroidability** is a distractor related to forming globular carbides.",
      "calculatorTip": "**Hardness** = max surface hardness (controlled by **% C**); **Hardenability** = **depth** of hardening to the center (controlled by **alloying elements**).",
      "trap": "Never confuse **hardness** (how hard the surface gets) with **Hardenability** (how deep into a thick bar that hardening penetrates).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-160",
      "number": 160,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "TTT Diagram Regions",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q15)",
      "prompt": "What structure is formed when transformation occurs at temperatures down to the knee of the steel Time–Temperature–Transformation (TTT) curve?",
      "choices": [
        "Pearlite",
        "Austenite",
        "Bainite",
        "Martensite"
      ],
      "answerIndex": 0,
      "solution": "On a steel **Time–Temperature–Transformation (TTT)** C-curve, isothermal transformation of austenite at temperatures from the eutectoid line ($727\\,^\\circ\\text{C}$) **down to the knee (nose) of the curve** (around $540\\,^\\circ\\text{C}$) produces **pearlite** (coarse pearlite near $700\\,^\\circ\\text{C}$ and fine pearlite approaching the knee). **Bainite** forms below the knee down to the martensite-start temperature $M_s$; **Martensite** forms only when rapid quenching misses the knee entirely and cools below $M_s$; and **Austenite** is the starting high-temperature parent phase prior to transformation.",
      "calculatorTip": "TTT curve temperature zones: $727\\,^\\circ\\text{C}$ down to **knee/nose** ($\\sim 540\\,^\\circ\\text{C}$) = **Pearlite**; below knee to $M_s$ = **Bainite**; fast quench below $M_s$ = **Martensite**.",
      "trap": "Pay attention to **down to** the knee (above the nose $\\to$ **Pearlite**) versus **below** the knee (**Bainite**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-161",
      "number": 161,
      "subtopic": "Iron-Carbon System & Steels",
      "category": "Concept/Twist",
      "twistType": "Allotropes of Pure Iron",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q16)",
      "prompt": "What allotropic form of iron refers to iron that has a temperature range of room temperature to $1670\\,^\\circ\\text{F}$?",
      "choices": [
        "Beta iron",
        "Delta iron",
        "Alpha iron",
        "Gamma iron"
      ],
      "answerIndex": 2,
      "solution": "Converting $1670\\,^\\circ\\text{F}$ to Celsius gives $(1670 - 32)\\times \\frac{5}{9} = 910\\,^\\circ\\text{C}$ (the classic $A_3$ transition of pure iron, $910\\text{–}912\\,^\\circ\\text{C}$). **Alpha iron** ($\\alpha$-Fe, BCC ferrite) is the stable crystal form of pure iron from **room temperature up to $910\\text{–}912\\,^\\circ\\text{C}$ ($1670\\,^\\circ\\text{F}$)**. **Gamma iron** ($\\gamma$-Fe, FCC austenite) exists from $912\\,^\\circ\\text{C}$ to $1394\\,^\\circ\\text{C}$; **Delta iron** ($\\delta$-Fe, high-temp BCC) exists from $1394\\,^\\circ\\text{C}$ up to melting at $1538\\,^\\circ\\text{C}$; and **Beta iron** is an obsolete historical label once used for non-magnetic BCC $\\alpha$-Fe between its $768\\,^\\circ\\text{C}$ Curie point and $912\\,^\\circ\\text{C}$.",
      "calculatorTip": "Pure Fe allotropes: **Alpha ($\\alpha$, BCC)** room temp–$912\\,^\\circ\\text{C}$ ($1670\\,^\\circ\\text{F}$) $\\to$ **Gamma ($\\gamma$, FCC)** $912\\text{–}1394\\,^\\circ\\text{C}$ $\\to$ **Delta ($\\delta$, BCC)** $1394\\text{–}1538\\,^\\circ\\text{C}$.",
      "trap": "Convert $1670\\,^\\circ\\text{F}$ quickly: $(1670-32)\\times 5/9 = 910\\,^\\circ\\text{C}$, confirming the upper boundary of room-temperature **Alpha iron**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-162",
      "number": 162,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Chief Metal Ores",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q17)",
      "prompt": "What is the chief ore of tin?",
      "choices": [
        "Cassiterite",
        "Galena",
        "Bauxite",
        "Ilmenite"
      ],
      "answerIndex": 0,
      "solution": "**Cassiterite** (tin dioxide, $\\text{SnO}_2$) is the principal commercial ore from which metallic **tin** is smelted. Each distractor is the chief ore of a different major metal: **Bauxite** is the chief ore of aluminum, **Ilmenite** ($\\text{FeTiO}_3$) is the chief ore of titanium, and **Galena** ($\\text{PbS}$) is the chief ore of lead.",
      "calculatorTip": "Four high-yield board ores: **Cassiterite** = Tin; **Bauxite** = Aluminum; **Ilmenite** = Titanium; **Galena** = Lead.",
      "trap": "Do not mix up the chief ores—memorize **Cassiterite** ($\\text{SnO}_2$) = Tin and **Galena** ($\\text{PbS}$) = Lead.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-163",
      "number": 163,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Chief Metal Ores",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q18)",
      "prompt": "What is the chief ore of zinc?",
      "choices": [
        "Ilmenite",
        "Bauxite",
        "Sphalerite",
        "Cassiterite"
      ],
      "answerIndex": 2,
      "solution": "**Sphalerite** (zinc sulfide, $\\text{ZnS}$, also known as zinc blende) is the chief global ore mineral of **zinc**, accounting for the vast majority of world zinc production. **Cassiterite** ($\\text{SnO}_2$) is the chief ore of tin, **Bauxite** is the chief ore of aluminum, and **Ilmenite** ($\\text{FeTiO}_3$) is the chief ore of titanium.",
      "calculatorTip": "**Sphalerite** ($\\text{ZnS}$) = **Zinc**; Cassiterite = Tin; Bauxite = Aluminum; Ilmenite = Titanium.",
      "trap": "Lock in **Sphalerite** for zinc (remember **S**phalerite is zinc **S**ulfide, $\\text{ZnS}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-164",
      "number": 164,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Chief Metal Ores",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q19)",
      "prompt": "What is the chief ore of titanium?",
      "choices": [
        "Bauxite",
        "Sphalerite",
        "Cassiterite",
        "Ilmenite"
      ],
      "answerIndex": 3,
      "solution": "**Ilmenite** (iron titanium oxide, $\\text{FeTiO}_3$) is the chief commercial ore of **titanium** (supplying roughly $85\\text{–}90\\%$ of the world's titanium feedstock alongside rutile, $\\text{TiO}_2$). **Sphalerite** ($\\text{ZnS}$) is the chief ore of zinc, **Bauxite** is the chief ore of aluminum, and **Cassiterite** ($\\text{SnO}_2$) is the chief ore of tin.",
      "calculatorTip": "**Ilmenite** ($\\text{FeTiO}_3$) = **Titanium**; Sphalerite = Zinc; Bauxite = Aluminum; Cassiterite = Tin.",
      "trap": "Watch out for the spelling **Ilmenite** (often misprinted as 'Ilmanite' in old review sheets) and pair it directly with titanium.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-165",
      "number": 165,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Aluminum Ore Composition",
      "sourceTag": "G-Forms · GF-ESAS-23 (GF-ESAS-23-Q20)",
      "prompt": "What is the mixture of gibbsite and diaspore from which aluminum is derived?",
      "choices": [
        "Bauxite",
        "Sphalerite",
        "Galena",
        "Rutile"
      ],
      "answerIndex": 0,
      "solution": "**Bauxite** is the chief commercial ore of **aluminum**, consisting primarily of a mixture of hydrous aluminum oxide minerals—mainly **gibbsite** ($\\text{Al(OH)}_3$), **boehmite**, and **diaspore** ($\\alpha\\text{-AlO(OH)}$)—which is refined via the Bayer process to alumina ($\\text{Al}_2\\text{O}_3$) and smelted by Hall–Heroult electrolysis. **Rutile** ($\\text{TiO}_2$) is a titanium ore, **Galena** ($\\text{PbS}$) is lead ore, and **Sphalerite** ($\\text{ZnS}$) is zinc ore.",
      "calculatorTip": "Gibbsite + diaspore $\\to$ **Bauxite** $\\to$ alumina ($\\text{Al}_2\\text{O}_3$) $\\to$ **Aluminum**.",
      "trap": "Do not confuse **Bauxite** (aluminum hydroxide mixture) with **Rutile** (titanium dioxide).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-166",
      "number": 166,
      "subtopic": "Non-Ferrous Alloys & Copper",
      "category": "Concept/Twist",
      "twistType": "Copper Alloy Composition",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q01)",
      "prompt": "The term \"brass\" is very commonly used to designate any alloy primarily of:",
      "choices": [
        "Aluminum and iron",
        "Copper and zinc",
        "Copper and aluminum",
        "Zinc and nickel"
      ],
      "answerIndex": 1,
      "solution": "**Brass** designates copper-based alloys whose principal alloying element is **zinc** (**copper and zinc**, typically $5\\text{–}40\\%$ Zn), offering good ductility, corrosion resistance, and electrical conductivity for terminals and fittings. **Copper and aluminum** forms aluminum bronze (not brass), while **Aluminum and iron** and **Zinc and nickel** are neither brass nor bronze.",
      "calculatorTip": "**Brass** = **Copper + Zinc**; **Bronze** = **Copper + Tin** (or Al/Si/P for specialty bronzes).",
      "trap": "Never swap **Brass** (Cu + **Zn**) and **Bronze** (Cu + **Sn**)—remember the Z-swap trick: Bra**s**s has **Z**inc, Bron**z**e has **S**n (tin).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-167",
      "number": 167,
      "subtopic": "Extractive Metallurgy & Ores",
      "category": "Concept/Twist",
      "twistType": "Earth Crust Metal Abundance",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q02)",
      "prompt": "What is the most abundant metal in the Earth's crust?",
      "choices": [
        "Steel",
        "Copper",
        "Iron",
        "Aluminum"
      ],
      "answerIndex": 3,
      "solution": "In the Earth's crust, **aluminum** is the most abundant metallic element at about **$8.1\\%$ by mass** (third overall among all crustal elements behind oxygen at $\\approx 46.6\\%$ and silicon at $\\approx 27.7\\%$). **Iron** ranks second among crustal metals at roughly $5.0\\%$ (though iron dominates Earth's deep core); **Copper** is far rarer in the crust ($<0.01\\%$); and **Steel** is a manufactured iron–carbon alloy rather than a naturally occurring element.",
      "calculatorTip": "Most abundant metal in Earth's crust = **Aluminum** ($\\approx 8.1\\%$), beating **Iron** ($\\approx 5.0\\%$).",
      "trap": "Do not pick **Iron** or **Steel**—steel is man-made, and **Aluminum** outranks iron in the Earth's crust ($8.1\\%$ vs. $5.0\\%$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-168",
      "number": 168,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Heat Treatment Synonyms",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q04)",
      "prompt": "What is another term for tempering?",
      "choices": [
        "Annealing",
        "Drawing or toughening",
        "Spheroidizing",
        "Recrystallization"
      ],
      "answerIndex": 1,
      "solution": "In traditional metallurgy and toolmaking, **tempering** quenched steel is also called **drawing** (as in 'drawing the temper') or **toughening**, because reheating brittle martensite below $727\\,^\\circ\\text{C}$ sacrifices a small amount of hardness to dramatically boost **toughness** and relieve quench stresses. **Recrystallization** replaces cold-worked grains with new strain-free grains; **Annealing** softens bulk steel by slow furnace cooling from austenite; and **Spheroidizing** creates rounded cementite globules for machining high-carbon steels.",
      "calculatorTip": "**Tempering** = **Drawing** or **Toughening** (restores toughness to quenched martensitic steel).",
      "trap": "Do not confuse **Drawing** (traditional synonym for tempering) with wire drawing or with full **Annealing**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-169",
      "number": 169,
      "subtopic": "Physical & Thermal Properties",
      "category": "Concept/Twist",
      "twistType": "Optical Emission Mechanism",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q05)",
      "prompt": "The emission of light by a material because of its high temperature is known as what?",
      "choices": [
        "Incandescence",
        "Phosphorescence",
        "Scintillation",
        "Luminescence"
      ],
      "answerIndex": 0,
      "solution": "**Incandescence** is thermal emission of visible light driven purely by **high temperature**—such as a glowing tungsten lamp filament heated above $2{,}500\\text{ K}$ or red-hot forged steel. **Luminescence** is 'cold light' emitted from non-thermal electronic excitations (without needing high heat), and both **Phosphorescence** (delayed afterglow from trapped excited states) and **Scintillation** (light flashes triggered by ionizing radiation) are specific forms of luminescence.",
      "calculatorTip": "Light from **heat / high temperature** = **Incandescence**; 'cold light' without high heat = **Luminescence**.",
      "trap": "Remember the tungsten bulb: **Incandescent** lamps glow solely because the filament is white-hot, whereas fluorescent/LED/glow-in-the-dark devices use **Luminescence**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-170",
      "number": 170,
      "subtopic": "Heat Treatment & Surface Hardening",
      "category": "Concept/Twist",
      "twistType": "Surface vs. Bulk Heat Treatment",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q06)",
      "prompt": "All are steel surface hardening processes except one. Which one?",
      "choices": [
        "Carburizing",
        "Nitriding",
        "Annealing",
        "Flame hardening"
      ],
      "answerIndex": 2,
      "solution": "**Annealing** is a bulk softening heat treatment (austenitize and slow furnace-cool to form soft, ductile coarse pearlite)—it softens the entire steel part rather than hardening its surface. By contrast, **Carburizing** (carbon diffusion + quench), **Nitriding** (low-temperature nitrogen diffusion), and **Flame hardening** (rapid surface flame heating + quench) are all classic **steel surface hardening** methods.",
      "calculatorTip": "Surface hardeners: Carburizing, Nitriding, Flame/Induction hardening. **Annealing** = **softening** (NOT hardening!).",
      "trap": "Watch the **EXCEPT** wording—**Annealing** softens steel, which is the exact opposite of surface hardening.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-171",
      "number": 171,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "DC Magnetic Core Material",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q10)",
      "prompt": "Which material is used for DC applications such as electromagnetic cores and relays?",
      "choices": [
        "Copper",
        "Iron",
        "Steel",
        "Aluminum"
      ],
      "answerIndex": 1,
      "solution": "Commercially pure soft **iron** (such as ingot/Armco electrical iron) is the standard ferromagnetic core material for **DC** electromagnets, relay cores, and pole pieces: because steady DC does not create continuous alternating eddy-current losses, pure soft iron delivers maximum saturation flux density, high permeability, and very low coercivity/remanence so the relay drops out cleanly when de-energized. Ordinary carbon **Steel** retains more residual magnetism (higher hysteresis/coercivity), while **Copper** and **Aluminum** are non-ferromagnetic conductors used for windings or frames, not magnetic cores.",
      "calculatorTip": "**DC** electromagnets & relays $\\to$ **soft Iron** (high flux, low sticking); **AC** transformers/motors $\\to$ laminated **Silicon steel**.",
      "trap": "Do not confuse DC cores (**Iron**) with windings (**Copper**) or AC laminated cores (**Silicon steel**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-172",
      "number": 172,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Transformer Core Steel",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q11)",
      "prompt": "Which of the following is known as \"electrical steel\"?",
      "choices": [
        "Stainless steel",
        "Silicon steel",
        "Carbon steel",
        "Cast steel"
      ],
      "answerIndex": 1,
      "solution": "**Silicon steel** (soft iron alloyed with roughly $1\\text{–}4\\%$ silicon, rolled into thin insulated laminations) is universally known as **electrical steel** because silicon sharply increases electrical resistivity (cutting AC eddy-current losses) while narrowing the hysteresis loop (cutting hysteresis loss) for power-transformer, motor, and generator cores. **Stainless steel** is corrosion-resistant high-Cr steel; **Carbon steel** has higher core losses; and **Cast steel** is structural foundry steel.",
      "calculatorTip": "**Electrical steel** = **Silicon steel** ($3\\text{–}4\\%$ Si laminations for low eddy-current and hysteresis losses).",
      "trap": "Link the two transformer-core terms immediately: **Electrical steel** ALWAYS means **Silicon steel**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-173",
      "number": 173,
      "subtopic": "Non-Ferrous Alloys & Copper",
      "category": "Concept/Twist",
      "twistType": "High-Strength Copper Alloy",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q12)",
      "prompt": "What element is added to copper to increase its strength and fatigue properties?",
      "choices": [
        "Zinc",
        "Silicon",
        "Aluminum",
        "Beryllium"
      ],
      "answerIndex": 3,
      "solution": "Adding roughly $0.5\\text{–}2.0\\%$ **beryllium** to copper produces **beryllium copper** (Cu–Be), the premier precipitation-hardenable copper alloy famous for achieving the highest tensile strength, spring elasticity, and **fatigue resistance** of any copper alloy while keeping high electrical conductivity and non-sparking behavior (used in relay springs, switch blades, and electrical contacts). **Zinc** forms ductile brasses; **Silicon** forms corrosion-resistant weldable silicon bronzes; and **Aluminum** forms wear-resistant aluminum bronzes—none match beryllium copper's signature combination of ultra-high strength and fatigue resistance.",
      "calculatorTip": "**Beryllium** + Cu = **Beryllium copper** (top copper alloy for strength, spring elasticity, and **fatigue** life).",
      "trap": "Watch the keyword **fatigue properties**—that specifically points to precipitation-hardened **Beryllium** copper.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-174",
      "number": 174,
      "subtopic": "Non-Ferrous Alloys & Copper",
      "category": "Concept/Twist",
      "twistType": "Hard Copper Alloys",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q13)",
      "prompt": "What element is added to copper to make it extremely hard?",
      "choices": [
        "Zinc",
        "Lead",
        "Silicon",
        "Aluminum"
      ],
      "answerIndex": 3,
      "solution": "Among the four elements listed, **aluminum** ($\\approx 5\\text{–}11\\%$ Al, forming **aluminum bronze**) hardens copper the most dramatically—complex high-aluminum bronzes can even be quenched and tempered to very high hardness and wear resistance (used for heavy-duty gears, bearings, and forming dies). **Zinc** makes softer, ductile brasses; **Lead** is virtually insoluble and is added specifically to soften and break chips for easy machining; and **Silicon** (silicon bronze) is chosen primarily for corrosion resistance and weldability rather than extreme hardness. (Note: beryllium produces the single hardest commercial copper alloy overall, but is not among these four choices.)",
      "calculatorTip": "Among Al, Zn, Pb, Si in copper: **Aluminum** (aluminum bronze) $\\to$ hardest & wear-resistant; **Lead** $\\to$ free machining.",
      "trap": "Never pick **Lead** for hardness—lead makes copper alloys easier to machine (softer chip-breaking), not harder.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-175",
      "number": 175,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Ductility vs. Malleability",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q16)",
      "prompt": "The property of metals that allows them to be drawn into thin wires beyond their elastic limit without being ruptured is called what?",
      "choices": [
        "Ductility",
        "Hardness",
        "Malleability",
        "Elasticity"
      ],
      "answerIndex": 0,
      "solution": "**Ductility** is a metal's ability to undergo large permanent plastic stretching under **tensile** stress—such as being **drawn into thin wires** (like FCC copper and aluminum electrical conductors)—without fracturing. **Malleability** is the compressive counterpart (ability to be hammered or rolled into thin sheets without cracking); **Elasticity** is temporary spring-back within the elastic limit; and **Hardness** is resistance to surface plastic indentation.",
      "calculatorTip": "Pulled/drawn into **wires** (tension) = **Ductility**; hammered/rolled into **sheets** (compression) = **Malleability**.",
      "trap": "Keep the classic pair straight: **wires = Ductility** (tension), **sheets = Malleability** (compression).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-176",
      "number": 176,
      "subtopic": "Physical & Thermal Properties",
      "category": "Concept/Twist",
      "twistType": "Surface Interaction Forces",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q17)",
      "prompt": "Interaction between the surfaces of two closely adjacent bodies that causes them to cling together is known as what?",
      "choices": [
        "Friction",
        "Cohesion",
        "Adhesion",
        "Viscosity"
      ],
      "answerIndex": 2,
      "solution": "**Adhesion** is the attractive molecular force acting across the interface between the surfaces of **two different or separate closely adjacent bodies** (like tape sticking to metal or water clinging to glass) that causes them to cling together. **Cohesion** is internal attraction holding molecules of the **same single substance** together; **Friction** resists sideways sliding motion between contacting surfaces rather than making them cling; and **Viscosity** is a fluid's internal resistance to shear flow.",
      "calculatorTip": "**Ad**hesion = clinging between **two different/adjacent bodies** (like an adhesive); **Co**hesion = molecules of the **same** material sticking together.",
      "trap": "Do not swap **Adhesion** (between two separate surfaces/bodies) with **Cohesion** (within one body of the same substance).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-177",
      "number": 177,
      "subtopic": "Magnetic & Electrical Materials",
      "category": "Concept/Twist",
      "twistType": "Electrical Transport Property",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q18)",
      "prompt": "The property that permits the flow of current under the action of a potential difference is called what?",
      "choices": [
        "Impedance",
        "Conductance",
        "Permeance",
        "Resistance"
      ],
      "answerIndex": 1,
      "solution": "**Conductance** ($G = I/V = 1/R$, measured in siemens, $\\text{S}$) is the electrical property quantifying how readily a component or path **permits electric current to flow** under an applied voltage (directly proportional to the material's intrinsic conductivity $\\sigma$). **Resistance** ($R$) and **Impedance** ($Z$) measure opposition to DC and AC current flow respectively, while **Permeance** ($\\mathcal{P} = \\Phi/\\mathcal{F}$) is the magnetic-circuit analog permitting magnetic flux rather than electric current.",
      "calculatorTip": "**Conductance** ($G = 1/R$) permits electric current; **Permeance** ($\\mathcal{P} = 1/\\mathcal{R}$) permits magnetic flux.",
      "trap": "Do not mix up **Conductance** (electric current flow) with **Permeance** (magnetic flux flow) or **Resistance** (opposition to current).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-178",
      "number": 178,
      "subtopic": "Mechanical Properties & Testing",
      "category": "Concept/Twist",
      "twistType": "Recoverable Deformation",
      "sourceTag": "G-Forms · GF-ESAS-24 (GF-ESAS-24-Q20)",
      "prompt": "The tendency of a body to return to its original size or shape after having been deformed is called what?",
      "choices": [
        "Elastance",
        "Anelastivity",
        "Elastivity",
        "Elasticity"
      ],
      "answerIndex": 3,
      "solution": "**Elasticity** is the mechanical property by which a deformed material **springs back to its original size and shape** once the applied external load is removed (operating below the elastic limit where atomic bonds stretch without breaking or slipping permanently). **Elastance** is an electrical term equal to the reciprocal of capacitance ($1/C$, in darafs), while **Elastivity** and **Anelastivity** are non-standard look-alike distractors.",
      "calculatorTip": "Returns to original size/shape when unloaded = **Elasticity**; stays permanently bent = **Plasticity**.",
      "trap": "Do not fall for **Elastance**—in electrical engineering, elastance is $1/C$ (reciprocal capacitance), not mechanical spring-back.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Engineering Materials"
      ]
    },
    {
      "id": "gfes2-179",
      "number": 179,
      "subtopic": "PEC 2017 Scope & Purpose (Article 1.0)",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Provision Revision",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q01)",
      "prompt": "The Philippine Electrical Code (PEC) Part 1, 2017 Edition, is intended as a design specification or an instruction manual for qualified persons.\n\nI. TRUE\nII. FALSE",
      "choices": [
        "Either I or II",
        "Both I and II",
        "I only",
        "II only"
      ],
      "answerIndex": 2,
      "solution": "**I only (TRUE)** is correct under **PEC Part 1, 2017 Edition, Section 1.0.1.1(C)**. Unlike PEC 2009 (which restricted the Code to licensed electrical practitioners and stated it was not an instruction manual for non-licensed personnel), PEC 2017 Section 1.0.1.1(C) explicitly states: \"This Code is intended as a design specification or an instruction manual for qualified persons.\"\n\n- **II only (FALSE)** reflects either the older PEC 2009 wording or NEC 90.1(C) phrasing for untrained persons, not PEC 2017 Section 1.0.1.1(C).\n- **Both I and II** and **Either I or II** are logically contradictory for a single True/False statement.",
      "calculatorTip": "PEC 2017 Section 1.0.1.1(C) specifically changed PEC 2009 wording to state the Code IS intended as a design specification or instruction manual for **qualified persons**.",
      "trap": "Do not confuse NEC 90.1(C) ('not intended for untrained persons') with PEC 2017 Section 1.0.1.1(C), which explicitly says it IS intended as a design specification or instruction manual for qualified persons.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-180",
      "number": 180,
      "subtopic": "Rigid Metal Conduit (RMC) Support Spacing",
      "category": "Concept/Twist",
      "twistType": "PEC Code Threshold",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q02)",
      "prompt": "In Rigid Metal Conduit (RMC) wiring, conduits shall be supported at least every _____ mm.",
      "choices": [
        "1500",
        "1000",
        "3000",
        "2000"
      ],
      "answerIndex": 2,
      "solution": "Under **PEC Article 3.44 (Section 3.44.2.21(b), Securing and Supporting)**, Rigid Metal Conduit (RMC) shall be supported at intervals not exceeding **$3{,}000\\text{ mm}$** ($3\\text{ m}$ or $10\\text{ ft}$), in addition to being securely fastened within $900\\text{ mm}$ of each outlet box, junction box, or termination.\n\n- **1000 mm**, **1500 mm**, and **2000 mm** are shorter intervals than the general $3{,}000\\text{ mm}$ maximum spacing permitted for RMC (for comparison, Type MC cable is $1{,}800\\text{ mm}$ and PVC spacing varies by trade size).",
      "calculatorTip": "Anchor metal conduit support spacing: **RMC / IMC / EMT = $3{,}000\\text{ mm}$ ($3\\text{ m}$)** max between supports, and **$900\\text{ mm}$** from boxes.",
      "trap": "Do not mix up the $900\\text{ mm}$ termination fastening rule with the $3{,}000\\text{ mm}$ straight-run support interval.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-181",
      "number": 181,
      "subtopic": "Overcurrent Protective Device (OCPD) Sizing",
      "category": "Concept/Twist",
      "twistType": "PEC 125%/100% Rule",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q03)",
      "prompt": "Which of the following is CORRECT regarding sizing the rating of the overcurrent protective device (OCPD) of a circuit?",
      "choices": [
        "125% of the non-continuous load plus 80% of the continuous load",
        "125% of the continuous load plus 100% of the non-continuous load",
        "125% of the non-continuous load plus 100% of the continuous load",
        "125% of the continuous load plus 80% of the continuous load"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC Section 2.10.2.2(a)** (branch circuits) and **Section 2.15.1.3** (feeders), the rating of a standard overcurrent protective device shall be not less than **$125\\%$ of the continuous load plus $100\\%$ of the non-continuous load** (unless the assembly and OCPD are listed for $100\\%$ continuous operation).\n\n- **125% of the non-continuous load plus 100% of the continuous load** swaps the multipliers—only continuous loads (running $3\\text{ hours}$ or more) receive the $125\\%$ thermal margin.\n- **80% of the continuous load** options invert the factor ($1/1.25 = 0.80$) in the wrong direction, undersizing the breaker instead of upsizing it.",
      "calculatorTip": "Standard PEC OCPD & conductor formula: $I_{\\text{OCPD}} \\ge 1.25\\,I_{\\text{cont}} + 1.00\\,I_{\\text{non-cont}}$.",
      "trap": "Never swap continuous and non-continuous—the extra $+25\\%$ heat margin applies strictly to the **continuous** ($\\ge 3\\text{ h}$) load.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-182",
      "number": 182,
      "subtopic": "Equipment Grounding Purpose (Article 2.50)",
      "category": "Concept/Twist",
      "twistType": "PEC Safety Principle",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q05)",
      "prompt": "Electrical equipment must be grounded to ensure that dangerous voltage on metal parts resulting from a ground fault can be reduced to a safe value.\n\nI. TRUE\nII. FALSE",
      "choices": [
        "Both I and II",
        "Either I or II",
        "II only",
        "I only"
      ],
      "answerIndex": 3,
      "solution": "**I only (TRUE)** is correct. Under **PEC Article 2.50 (Section 2.50.1.4)** and electrical safety standards, grounding and bonding non-current-carrying metal enclosures keeps accessible metal parts near earth potential and establishes a low-impedance effective ground-fault current path back to the source so overcurrent devices trip promptly, limiting or clearing dangerous touch voltages during a ground fault.\n\n- **II only (FALSE)** contradicts the fundamental shock-protection purpose of equipment grounding.\n- **Both I and II** and **Either I or II** are self-contradictory for a single True/False statement.",
      "calculatorTip": "Equipment grounding/bonding does two jobs: (1) stabilizes voltage to ground and (2) gives fault current a low-impedance path to trip the breaker quickly.",
      "trap": "Remember that in practice a ground rod into soil alone has too much resistance to trip a breaker—it is the **equipment grounding conductor + bonding** back to the service neutral that clears the fault rapidly.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-183",
      "number": 183,
      "subtopic": "Cord-and-Plug Load Limit on 30-A Circuit",
      "category": "Computation",
      "twistType": "PEC Table 2.10.2.3(b)(2) 80% Limit",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q07)",
      "prompt": "Where receptacles are connected to a $30\\text{-A}$ branch circuit, the maximum allowable cord-and-plug-connected load shall NOT be more than _____ A.",
      "choices": [
        "34",
        "30",
        "24",
        "26"
      ],
      "answerIndex": 2,
      "solution": "Under **PEC Table 2.10.2.3(b)(2)** (Maximum Cord-and-Plug-Connected Load to Receptacle), a receptacle on a **$30\\text{-A}$ branch circuit** is limited to $80\\%$ of the circuit rating:\n$$I_{\\max} = 0.80 \\times 30\\text{ A} = 24\\text{ A}$$\n\n- **26 A** has no basis in PEC Table 2.10.2.3(b)(2).\n- **30 A** equals $100\\%$ of the circuit rating and violates the $80\\%$ maximum cord-and-plug load cap.\n- **34 A** exceeds the $30\\text{-A}$ circuit rating itself.",
      "calculatorTip": "PEC Table 2.10.2.3(b)(2) is simply **$80\\%$ of the branch rating**: $15\\text{ A} \\to 12\\text{ A}$, $20\\text{ A} \\to 16\\text{ A}$, **$30\\text{ A} \\to 24\\text{ A}$**.",
      "trap": "Do not pick 30 A just because it is a 30-A circuit—cord-and-plug loads on multi-receptacle branch circuits are capped at $80\\%$ ($24\\text{ A}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-184",
      "number": 184,
      "subtopic": "Panelboard OCPD Continuous Loading Limit",
      "category": "Concept/Twist",
      "twistType": "PEC 80% Rule",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q08)",
      "prompt": "The total continuous load on a standard overcurrent device located in a panelboard shall NOT exceed a certain percentage of its rating. What is this percentage?",
      "choices": [
        "120%",
        "90%",
        "100%",
        "80%"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Articles 2.10 / 2.15 / 4.08**, a standard overcurrent protective device mounted inside an enclosed panelboard shall not carry a continuous load exceeding **$80\\%$** of its ampere rating (the exact mathematical inverse of sizing the OCPD at $125\\%$ of continuous load, since $1/1.25 = 0.80$), unless the assembly and OCPD are specifically listed for $100\\%$ continuous operation.\n\n- **100%** applies only to specially listed $100\\%$-rated assemblies or purely non-continuous loads.\n- **90%** is not a PEC panelboard OCPD loading cap.\n- **120%** would overload the protective device above its rating.",
      "calculatorTip": "Link the two sides of the same PEC rule: sizing OCPD at **$125\\%$** of load = capping continuous load at **$80\\%$** of OCPD rating ($1 / 1.25 = 0.80$).",
      "trap": "Do not choose 100% unless the question explicitly states the panelboard and breaker assembly are listed for $100\\%$ continuous rating.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-185",
      "number": 185,
      "subtopic": "Pull Box Sizing — Straight Pulls",
      "category": "Concept/Twist",
      "twistType": "PEC Section 3.14.2.14 Multiplier",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q09)",
      "prompt": "How many times the metric designator (trade diameter) of the largest raceway shall the length of a pull box be in straight pulls?",
      "choices": [
        "10",
        "6",
        "8",
        "4"
      ],
      "answerIndex": 2,
      "solution": "Under **PEC Section 3.14.2.14(a)(1) (Straight Pulls)** (NEC 314.28(A)(1)), for conductors $22\\text{ mm}^2$ (4 AWG) and larger, the length of the pull box in a **straight pull** shall not be less than **$8$ times** the metric designator (trade diameter) of the largest raceway.\n\n- **6** times the largest raceway (plus the sum of all other raceways in the same row) is the rule for **angle or U pulls**, not straight pulls.\n- **4** and **10** are incorrect multipliers not prescribed for pull-box straight pulls.",
      "calculatorTip": "Memorize the pull-box pair: **Straight pull = $8\\times$** largest raceway; **Angle / U pull = $6\\times$** largest raceway + sum of remaining raceways in the same row.",
      "trap": "Straight pulls use **8**, while angle/U pulls use **6**—many students accidentally reverse these two numbers.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-186",
      "number": 186,
      "subtopic": "PEC Part 1 2017 Edition Basis",
      "category": "Concept/Twist",
      "twistType": "PEC Historical Reference",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q10)",
      "prompt": "The Philippine Electrical Code Part 1, 2009 Edition, was based on the National Electrical Code 2005, while the Philippine Electrical Code Part 1, 2017 Edition, was based on the National Electrical Code _____.",
      "choices": [
        "2017",
        "2008",
        "2014",
        "2011"
      ],
      "answerIndex": 0,
      "solution": "According to the PRC Board of Electrical Engineering's official **PEC Part 1, 2017 Edition** documentation (adopted via PRBEE Res. No. 18, s. 2017), **PEC Part 1 (2017)** is based on the **2017 National Electrical Code (NFPA 70-2017)** (whereas PEC Part 1, 2009 Edition, was based on NEC 2005).\n\n- **2014** was the initial working draft reference before the committee transitioned to NEC 2017 upon its release prior to final adoption.\n- **2008** and **2011** were intermediate NEC cycles skipped between PEC 2009 and PEC 2017.",
      "calculatorTip": "Match the editions cleanly: **PEC 2009 $\\leftarrow$ NEC 2005**; **PEC 2017 $\\leftarrow$ NEC 2017 (NFPA 70)**.",
      "trap": "Do not guess 2014 by assuming PEC always lags NEC by 3–4 years—PEC 2017 directly adopted the **2017** NEC edition.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-187",
      "number": 187,
      "subtopic": "Grounded Conductor Identification (Article 2.00)",
      "category": "Concept/Twist",
      "twistType": "PEC Color Coding",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q11)",
      "prompt": "Which of the following insulation colors identifies the grounded conductor of a branch circuit?",
      "choices": [
        "Yellow",
        "Green",
        "Black",
        "White"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Section 2.00.1.6 (Means of Identifying Grounded Conductors)**, an insulated **grounded conductor** (neutral) of $14\\text{ mm}^2$ (6 AWG) or smaller shall be identified by a continuous **white** or gray outer finish (or three continuous white stripes along its length on other than green insulation).\n\n- **Green** identifies the **equipment grounding conductor (EGC)**, not the grounded (neutral) conductor.\n- **Black** and **Yellow** are used for ungrounded (hot/phase) conductors.",
      "calculatorTip": "PEC conductor color split: **White/Gray = Grounded (neutral)**; **Green = Equipment Grounding (EGC)**; **Orange = High-leg delta**.",
      "trap": "Never confuse **grounded** (white neutral carrying normal return current) with **grounding** (green safety wire carrying fault current only).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-188",
      "number": 188,
      "subtopic": "PEC 2017 Article 1.1 Definitions — Ground",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Revised Definition",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q12)",
      "prompt": "\"The earth\" best defines which of the following PEC 2017 terms?",
      "choices": [
        "Ground electrode conductor",
        "Grounded",
        "Ground",
        "Bonding"
      ],
      "answerIndex": 2,
      "solution": "Under **PEC 2017 Article 1.1** (aligned with NEC 2008–2017 Article 100), **Ground** is concisely defined as **\"The earth.\"**\n\n- **Grounded** means connected (connecting) to ground or to a conductive body that extends the ground connection.\n- **Bonding** means connected to establish electrical continuity and conductivity between metal parts.\n- **Grounding electrode conductor** is the wire connecting the system grounded conductor or equipment to the grounding electrode.",
      "calculatorTip": "PEC 2017 simplified definition: **Ground = The earth** (a noun, no longer the older PEC 2009 'conducting connection' sentence).",
      "trap": "Do not pick 'Grounded'—'Grounded' is the adjective/state of being connected to earth, while **Ground** itself is defined simply as 'The earth'.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-189",
      "number": 189,
      "subtopic": "Ungrounded Electrical Systems",
      "category": "Concept/Twist",
      "twistType": "Multi-Statement Power/PEC Analysis",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q14)",
      "prompt": "Which of the following is/are disadvantage(s) of operating an ungrounded electrical system?\n\nI. Transient overvoltages cannot be controlled.\nII. Power system overvoltages are not controlled.\nIII. Destructive arcing burndowns can occur on a second fault.",
      "choices": [
        "I, II, and III",
        "II only",
        "I only",
        "I and II"
      ],
      "answerIndex": 0,
      "solution": "**I, II, and III** are all well-established engineering disadvantages of ungrounded power systems (IEEE Green Book / PEC grounding principles):\n- **I:** Intermittent restriking ground faults charge system line-to-ground capacitance and escalate **transient overvoltages** up to $6\\text{–}8\\times$ normal phase voltage.\n- **II:** Steady-state **power-system overvoltages** (from line-to-ground faults, static buildup, or transformer primary-to-secondary contact) are not stabilized relative to earth.\n- **III:** Because a first ground fault often goes uncleared, a **second ground fault** on another phase creates a phase-to-phase short circuit across two fault locations, causing severe **destructive arcing burndowns**.\n\n- Selecting only **I**, **II**, or **I and II** omits equally critical hazards of ungrounded operation.",
      "calculatorTip": "Ungrounded system trade-off: lets you keep running through a first ground fault, at the cost of **uncontrolled transient/system overvoltages** and **destructive arcing burndowns** on a second fault.",
      "trap": "Do not assume ungrounded systems prevent arcing faults—once a second ground fault occurs on another phase, the resulting phase-to-phase arcing burndown is often catastrophic.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-190",
      "number": 190,
      "subtopic": "R.A. 7920 & PEC Terminology — Electric Supply Equipment",
      "category": "Concept/Twist",
      "twistType": "Statutory Definition",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q15)",
      "prompt": "Any equipment which produces, modifies, regulates, or controls the supply of electric energy is called _____.",
      "choices": [
        "Electric supply equipment",
        "Substation",
        "Transformer",
        "Generator set"
      ],
      "answerIndex": 0,
      "solution": "Under **R.A. 7920 (New Electrical Engineering Law) Article I, Section 2(b)** and PEC terminology, **Electric supply equipment** is defined verbatim as \"any equipment which produces, modifies, regulates, or controls the supply of electric energy.\"\n\n- **Generator set** only produces electric energy.\n- **Transformer** only modifies voltage/current levels.\n- **Substation** is a facility/assemblage of equipment rather than the general statutory term covering all individual supply equipment.",
      "calculatorTip": "Keyword cluster: **produces, modifies, regulates, or controls** electric supply $\\to$ **Electric supply equipment** (R.A. 7920 Sec. 2(b)).",
      "trap": "Contrast with **Utilization equipment**, which consumes electric energy (motors, heaters, lights) rather than producing or regulating its supply.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-191",
      "number": 191,
      "subtopic": "PEC Basic Rule Categories",
      "category": "Concept/Twist",
      "twistType": "Rule Classification",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q16)",
      "prompt": "The requirement that motors must be labeled with their nameplate rating, manufacturer's name, and related markings is an example of a _____.",
      "choices": [
        "Installation rule",
        "Manufacturing rule",
        "Construction rule",
        "Wiring design rule"
      ],
      "answerIndex": 1,
      "solution": "Nameplate ratings, manufacturer identification, and factory product markings are factory-level equipment standards, so they fall under **Manufacturing rules** in the Philippine Electrical Code.\n\n- **Wiring design rules** govern sizing conductors, feeders, and overcurrent devices.\n- **Installation rules** govern how equipment and wiring are physically mounted, routed, and grounded on-site.\n- **Construction rule** is not one of the three classical PEC technical rule categories.",
      "calculatorTip": "3 PEC Rule Categories: **Manufacturing** (factory build/nameplates), **Wiring Design** (sizing amps/wires/OCPD), **Installation** (on-site mounting/routing).",
      "trap": "Any requirement describing how a motor or device is built or marked at the factory belongs to **Manufacturing rules**, not installation rules.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-192",
      "number": 192,
      "subtopic": "PEC Basic Rule Categories",
      "category": "Concept/Twist",
      "twistType": "Rule Classification",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q17)",
      "prompt": "In the PEC classification of rules, determining the proper sizing of wires falls under the _____.",
      "choices": [
        "Installation rule",
        "Construction rule",
        "Wiring rule",
        "Manufacturing rule"
      ],
      "answerIndex": 2,
      "solution": "Selecting conductor cross-sectional area based on load current, ampacity, and voltage drop is a design calculation governed by **Wiring rules** (wiring design rules).\n\n- **Installation rule** covers physical field methods (support spacing, burial depth, securing conduits).\n- **Manufacturing rule** covers factory fabrication and product markings.\n- **Construction rule** is not one of the three classical PEC rule categories.",
      "calculatorTip": "Sizing wires, fuses, breakers, or disconnects = **Wiring (design) rule**.",
      "trap": "Do not pick 'Installation rule' for ampacity sizing—sizing is done on paper during wiring design before field installation begins.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-193",
      "number": 193,
      "subtopic": "PEC Location Classifications — Wet Location",
      "category": "Concept/Twist",
      "twistType": "Article 1.1 Location Examples",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q18)",
      "prompt": "Under the PEC, a carwash area is classified as a _____.",
      "choices": [
        "Wet location",
        "Moist location",
        "Dry location",
        "Damp location"
      ],
      "answerIndex": 0,
      "solution": "Under **PEC Article 1.1 (Location, Wet)**, areas subject to saturation with water or other liquids—explicitly including **vehicle washing areas (carwashes)** and unprotected outdoor locations exposed to weather—are classified as **Wet locations**.\n\n- **Damp location** applies to areas protected from weather with only moderate moisture (canopies, roofed open porches, some basements).\n- **Dry location** is not normally subject to dampness or wetness.\n- **Moist location** is not an official PEC location classification.",
      "calculatorTip": "PEC only has THREE official moisture classes: **Dry**, **Damp**, and **Wet** ('Moist' is always a distractor!). Carwashes = **Wet**.",
      "trap": "Do not downgrade a covered carwash bay to 'Damp'—PEC explicitly names vehicle washing areas as **Wet locations** because of water spray saturation.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-194",
      "number": 194,
      "subtopic": "PEC Location Classifications — Wet Location",
      "category": "Concept/Twist",
      "twistType": "Article 1.1 Verbatim Definition",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q19)",
      "prompt": "Installations underground or in concrete slabs or masonry in direct contact with the earth are classified as a _____.",
      "choices": [
        "Wet location",
        "Moist location",
        "Dry location",
        "Damp location"
      ],
      "answerIndex": 0,
      "solution": "**PEC Article 1.1 (Location, Wet)** defines a **Wet location** verbatim as: \"Installations underground or in concrete slabs or masonry in direct contact with the earth; in locations subject to saturation with water or other liquids, such as vehicle washing areas; and in unprotected locations exposed to weather.\"\n\n- **Damp location** covers partially protected areas with moderate moisture only, not direct earth contact.\n- **Dry location** is normally free of dampness or wetness.\n- **Moist location** is not an official PEC term.",
      "calculatorTip": "Underground conduits and concrete slabs touching earth ALWAYS require **wet-location** rated conductors (such as THWN or XHHW-2).",
      "trap": "Even if a conduit buried in a concrete floor slab looks dry inside during construction, PEC legally classifies it as a **Wet location**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-195",
      "number": 195,
      "subtopic": "PEC Article 1.1 Definitions — Grounded Conductor",
      "category": "Concept/Twist",
      "twistType": "Grounded vs Grounding Distinction",
      "sourceTag": "G-Forms · GF-ESAS-25 (GF-ESAS-25-Q20)",
      "prompt": "A system or circuit conductor that is intentionally grounded is called a _____.",
      "choices": [
        "Grounding conductor",
        "Grounding equipment",
        "Grounding electrode conductor",
        "Grounded conductor"
      ],
      "answerIndex": 3,
      "solution": "**PEC Article 1.1** defines a **Grounded conductor** verbatim as \"A system or circuit conductor that is intentionally grounded\"—most commonly the white/gray **neutral** conductor that carries normal return current.\n\n- **Grounding electrode conductor** connects the grounding electrode (rod/water pipe) to the service equipment.\n- **Grounding conductor** (legacy generic term) and **Grounding equipment** refer to safety/fault-path components rather than the intentionally grounded circuit conductor.",
      "calculatorTip": "Spot the past participle **-ed**: **GroundED conductor** = intentionally grounded circuit wire (neutral); **GroundING** = safety fault-path wire.",
      "trap": "Do not confuse 'Grounded conductor' with 'Grounding conductor'—the two-letter difference (-ed vs -ing) changes neutral wire into safety ground wire.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-196",
      "number": 196,
      "subtopic": "PEC Basic Rule Categories",
      "category": "Concept/Twist",
      "twistType": "Rule Classification",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q04)",
      "prompt": "The requirement that the rating of a fuse should be at least $125\\%$ of the continuous load current is covered by _____.",
      "choices": [
        "Wiring design",
        "Installation design",
        "Manufacturing design",
        "Construction design"
      ],
      "answerIndex": 0,
      "solution": "Sizing overcurrent protective devices (fuses and circuit breakers) at $125\\%$ of continuous load current is a circuit-sizing specification covered under **Wiring design** rules.\n\n- **Installation design** pertains to field mounting, routing, and workmanship.\n- **Manufacturing design** governs factory construction and labeling of electrical apparatus.\n- **Construction design** is not one of the three classical PEC rule categories.",
      "calculatorTip": "Any percentage sizing rule ($125\\%$ continuous load, $115\\%$ motor disconnect, wire ampacity) falls under **Wiring design**.",
      "trap": "Do not let the word 'fuse' trick you into picking Manufacturing—the percentage sizing calculation for a circuit load is a **Wiring design** rule.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-197",
      "number": 197,
      "subtopic": "PEC Article 1.1 Definitions — GEC",
      "category": "Concept/Twist",
      "twistType": "Verbatim Grounding Definition",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q05)",
      "prompt": "The conductor used to connect the grounding electrode(s) to the equipment grounding conductor, to the grounded conductor, or to both, at the service equipment or at the source of a separately derived system is the _____.",
      "choices": [
        "Grounding Conductor",
        "Grounded Conductor",
        "Equipment Grounding Conductor",
        "Grounding Electrode Conductor"
      ],
      "answerIndex": 3,
      "solution": "This stem quotes the legacy **PEC 2009 / NEC 2005 Article 1.1** wording for the **Grounding Electrode Conductor (GEC)** (simplified in **PEC 2017 Article 1.1 / NEC 2008–2017 Article 100** to: \"A conductor used to connect the system grounded conductor or the equipment to a grounding electrode or to a point on the grounding electrode system\"). Under both editions, the GEC is the dedicated conductor linking the earth electrode (ground rod, metal water pipe, Ufer ground) to the grounded (neutral) conductor and/or equipment grounding bus at the service or separately derived system.\n\n- **Grounded Conductor** is the intentionally grounded circuit wire (neutral).\n- **Equipment Grounding Conductor (EGC)** connects non-current-carrying metal frames of equipment back to the service grounding bus—not directly to the earth electrode.\n- **Grounding Conductor** is an outdated generic term deleted from modern NEC/PEC definitions.",
      "calculatorTip": "Follow the endpoints: connects **grounding electrode** $\\leftrightarrow$ service bus = **Grounding Electrode Conductor (GEC)**.",
      "trap": "Do not confuse **GEC** (links service panel to earth rod) with **EGC** (green wire linking outlets/motor frames back to the panel).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-198",
      "number": 198,
      "subtopic": "PEC Article 1.1 Definitions — GFCI",
      "category": "Concept/Twist",
      "twistType": "GFCI vs GFPE Distinction",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q06)",
      "prompt": "A device intended for the protection of personnel that functions to de-energize a circuit or portion thereof within an established period of time when a current to ground exceeds some predetermined value that is less than that required to operate the overcurrent protective device of the supply circuit is a _____.",
      "choices": [
        "Ground-Fault Protection of Equipment",
        "Ground-Fault Circuit Interrupter",
        "Grounding conductor",
        "Equipment grounding conductor"
      ],
      "answerIndex": 1,
      "solution": "This is the verbatim **PEC Article 1.1** definition of a **Ground-Fault Circuit Interrupter (GFCI)**. Its hallmark phrase is **\"protection of personnel\"** (Class A GFCI trips rapidly at $4\\text{–}6\\text{ mA}$ imbalance to prevent lethal electrocution).\n\n- **Ground-Fault Protection of Equipment (GFPE)** uses much higher trip thresholds (typically $30\\text{ mA}$ to hundreds of amperes) to protect equipment from damaging line-to-ground faults, NOT to protect people from shock.\n- **Grounding conductor** and **Equipment grounding conductor** are wires, not circuit-interrupting protective devices.",
      "calculatorTip": "Instant tiebreaker: **Protection of personnel** = **GFCI** ($4\\text{–}6\\text{ mA}$); **Protection of equipment** = **GFPE**.",
      "trap": "Watch closely for the single word **personnel** vs **equipment**—GFCI and GFPE have nearly identical definitions except for who/what they protect.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-199",
      "number": 199,
      "subtopic": "PEC Location Classifications — Damp Location",
      "category": "Concept/Twist",
      "twistType": "Article 1.1 Verbatim Examples",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q07)",
      "prompt": "Locations partially protected under canopies, marquees, roofed open porches, and like locations, as well as interior locations subject to moderate degrees of moisture such as some basements, barns, and cold-storage warehouses, are classified as _____ locations.",
      "choices": [
        "Wet",
        "Dry",
        "Damp",
        "Moist"
      ],
      "answerIndex": 2,
      "solution": "**PEC Article 1.1 (Location, Damp)** explicitly lists canopies, marquees, roofed open porches, and interior spaces with moderate moisture (some basements, barns, and cold-storage warehouses) as examples of **Damp** locations—protected from direct weather saturation yet exposed to condensation or moderate humidity.\n\n- **Wet** applies to direct weather exposure, earth contact, or water saturation (e.g., carwashes).\n- **Dry** applies to areas not normally subject to dampness or wetness.\n- **Moist** is not an official PEC location class.",
      "calculatorTip": "PEC Damp keywords: **canopies, marquees, roofed open porches, basements, barns, cold-storage warehouses**.",
      "trap": "Do not pick 'Moist'—even though the prompt says 'moderate degrees of moisture', the official PEC classification word is **Damp**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-200",
      "number": 200,
      "subtopic": "PEC Location Classifications — Dry Location",
      "category": "Concept/Twist",
      "twistType": "Article 1.1 Verbatim Definition",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q08)",
      "prompt": "A location not normally subject to dampness or wetness. A location classified as _____ may be temporarily subject to dampness or wetness, as in the case of a building under construction.",
      "choices": [
        "Wet",
        "Damp",
        "Dry",
        "Moist"
      ],
      "answerIndex": 2,
      "solution": "**PEC Article 1.1 (Location, Dry)** defines a **Dry** location verbatim as one not normally subject to dampness or wetness, explicitly noting that it **may be temporarily subject to dampness or wetness**, such as a building under construction before the roof and walls are enclosed.\n\n- **Damp** and **Wet** describe ongoing operational exposure to moisture or saturation, not temporary construction rain.\n- **Moist** is not an official PEC term.",
      "calculatorTip": "Classic board favorite: **Building under construction (temporarily wet)** is still legally classified as a **Dry** location!",
      "trap": "Students often get tricked by the phrase 'temporarily subject to dampness or wetness' and pick Damp or Wet—PEC puts this exact sentence under **Dry**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-201",
      "number": 201,
      "subtopic": "Grounding Electrode Rod Sizing (Article 2.50)",
      "category": "Concept/Twist",
      "twistType": "PEC Exact Dimension",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q09)",
      "prompt": "The minimum diameter of an iron or steel rod grounding electrode is _____.",
      "choices": [
        "10 mm",
        "16 mm",
        "14 mm",
        "12 mm"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC Section 2.50.3.3(a)(5)b** (NEC 250.52(A)(5)(b)), rod electrodes of iron or steel shall be at least **$16\\text{ mm}$** ($5/8\\text{ in.}$) in diameter and not less than $2{,}400\\text{ mm}$ ($8\\text{ ft}$) in length.\n\n- **10 mm**, **12 mm**, and **14 mm** are smaller than the $16\\text{ mm}$ minimum required for iron or steel rods (note: listed nonferrous or stainless-steel rods may be as small as $13\\text{ mm}$ / $1/2\\text{ in.}$, but iron/steel must be at least $16\\text{ mm}$).",
      "calculatorTip": "Ground rod numbers: length $\\ge 2{,}400\\text{ mm}$, iron/steel diameter $\\ge 16\\text{ mm}$, listed copper/stainless diameter $\\ge 13\\text{ mm}$, max resistance $\\le 25\\,\\Omega$.",
      "trap": "Do not confuse iron/steel rods (**$16\\text{ mm}$**) with listed nonferrous/copper-clad rods ($13\\text{ mm}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-202",
      "number": 202,
      "subtopic": "PEC Basic Rule Categories",
      "category": "Concept/Twist",
      "twistType": "Rule Classification",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q10)",
      "prompt": "The requirement that generators and motors be dust-proof is covered under _____.",
      "choices": [
        "Manufacturing design",
        "Installation design",
        "Construction design",
        "Wiring design"
      ],
      "answerIndex": 0,
      "solution": "Enclosure integrity features built into machines—such as making generators and motors dust-proof—are factory equipment specifications governed by **Manufacturing design** rules in PEC rule classifications.\n\n- **Wiring design** deals with calculating wire sizes, load ampacity, and OCPD ratings.\n- **Installation design** covers how electricians mount, route, and connect wiring at the job site.\n- **Construction design** is not one of the three standard PEC rule categories.",
      "calculatorTip": "Factory machine specs (nameplates, dust-proof enclosures, terminal markings) = **Manufacturing** rule.",
      "trap": "Do not pick Installation design—the enclosure's dust-proof build is specified at the factory manufacturing level.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-203",
      "number": 203,
      "subtopic": "Equipment Grounding Conductor Identification",
      "category": "Concept/Twist",
      "twistType": "PEC Color Coding",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q11)",
      "prompt": "The equipment grounding conductor (EGC) of a branch circuit shall be identified by what color?",
      "choices": [
        "Black",
        "White",
        "Gray",
        "Green"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Section 2.50.6.10** (NEC 250.119), an insulated **equipment grounding conductor (EGC)** is identified by a continuous **green** outer finish (or green with one or more yellow stripes; bare conductors are also permitted).\n\n- **White** and **Gray** are reserved for the **grounded (neutral)** circuit conductor.\n- **Black** is used for ungrounded (hot/phase) conductors.",
      "calculatorTip": "Remember **Green = Grounding (EGC)**; **White/Gray = Grounded (Neutral)**.",
      "trap": "Do not pick White or Gray—those identify the neutral (grounded) conductor, never the equipment grounding conductor.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-204",
      "number": 204,
      "subtopic": "PEC Article 1.1 Definitions — Utilization Equipment",
      "category": "Concept/Twist",
      "twistType": "Supply vs Utilization Contrast",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q14)",
      "prompt": "This refers to energy-consuming equipment including motors, heaters, furnaces, light sources, and other devices which utilize electric energy for any purpose.",
      "choices": [
        "Processing plant",
        "Utilization equipment",
        "Industrial plant",
        "Transformer"
      ],
      "answerIndex": 1,
      "solution": "**PEC Article 1.1** (and R.A. 7920 Sec. 2(j)) defines **Utilization equipment** as equipment that utilizes (consumes) electric energy for electronic, electromechanical, chemical, heating, lighting, or similar purposes—including motors, heaters, furnaces, and luminaires.\n\n- **Transformer** is electric supply/distribution equipment that modifies voltage rather than consuming energy to perform end-use work.\n- **Industrial plant** and **Processing plant** describe entire facilities rather than individual load devices.",
      "calculatorTip": "Energy-**consuming** loads (motors, heaters, lights) = **Utilization equipment**; energy-**producing/modifying** gear = **Electric supply equipment**.",
      "trap": "Do not select Transformer—transformers transfer and step voltage rather than acting as end-use utilization loads.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-205",
      "number": 205,
      "subtopic": "Switchgear vs Switchboard Definitions",
      "category": "Concept/Twist",
      "twistType": "Apparatus Terminology",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q15)",
      "prompt": "A general term covering an assembly or assemblies of devices for the switching, controlling, and metering of electric power is _____.",
      "choices": [
        "Switchgear",
        "Switchboard",
        "Panelboard",
        "Enclosure"
      ],
      "answerIndex": 0,
      "solution": "**Switchgear** (IEEE/ANSI/PEC) is the general umbrella term covering switching and interrupting devices and their combinations with associated control, metering, protective, and regulating devices, as well as assemblies of those devices with interconnections and supporting structures.\n\n- **Switchboard** is a specific large single panel or assembly of panels accessible from front/rear and not intended to be installed in a cabinet.\n- **Panelboard** is a specific distribution panel designed to be placed inside a cabinet or cutout box accessible only from the front.\n- **Enclosure** is merely the physical housing or case surrounding electrical apparatus.",
      "calculatorTip": "Spot the phrase **\"A general term covering...\"** for switching, controlling, and metering assemblies $\\to$ **Switchgear**.",
      "trap": "Do not confuse the broad umbrella term **Switchgear** with specific low-voltage panel assemblies like **Switchboard** or **Panelboard**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-206",
      "number": 206,
      "subtopic": "PEC Primary Purpose (Section 1.0.1.1)",
      "category": "Concept/Twist",
      "twistType": "PEC Purpose Statement",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q16)",
      "prompt": "What is the primary purpose of the Philippine Electrical Code (PEC)?",
      "choices": [
        "To serve as a manual guide for aesthetic design",
        "To serve as a guide for untrained personnel",
        "To conserve electrical energy",
        "The practical safeguarding of persons and property"
      ],
      "answerIndex": 3,
      "solution": "**PEC Section 1.0.1.1(A) (Practical Safeguarding)** states verbatim: \"The purpose of this Code is the **practical safeguarding of persons and property** from hazards arising from the use of electricity.\"\n\n- **Untrained personnel** are not the intended users of the Code.\n- **Energy conservation** is governed primarily by R.A. 11285 (EEC Act), not the PEC's core safety purpose.\n- **Aesthetic/efficiency design** is explicitly excluded by Section 1.0.1.1(B): compliance makes an installation essentially free from hazard, though not necessarily efficient or convenient.",
      "calculatorTip": "Memorize the exact PEC 1.0.1.1(A) phrase: **practical safeguarding of persons and property**.",
      "trap": "Do not pick 'conserve electrical energy'—PEC is a **safety** code, not an energy-efficiency or convenience code.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-207",
      "number": 207,
      "subtopic": "Overhead Service-Drop Clearances (Article 2.30)",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Clearance Table",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q17)",
      "prompt": "Vertical clearance from ground: Service-drop conductors not exceeding $600\\text{ V}$, nominal, shall have a minimum clearance from final grade of _____ over residential property and driveways, and over commercial areas not subject to truck traffic where the voltage does not exceed $300\\text{ V}$ to ground.",
      "choices": [
        "3700 mm",
        "3100 mm",
        "5500 mm",
        "4600 mm"
      ],
      "answerIndex": 0,
      "solution": "Under **PEC 2017 Section 2.30.2.5(B)** (NEC 2017 230.24(B), $12\\text{ ft}$), overhead service-drop conductors (scope raised to $\\le 1{,}000\\text{ V}$, nominal, in PEC 2017; legacy PEC 2009 wording cited $\\le 600\\text{ V}$) passing over residential property, driveways, and non-truck commercial areas where voltage does not exceed $300\\text{ V}$ to ground require a minimum vertical clearance of **$3{,}700\\text{ mm}$** ($3.7\\text{ m}$).\n\n- **3100 mm** (legacy PEC 2009 metric rounding of $10\\text{ ft}$; **$3{,}000\\text{ mm}$** in PEC 2017) applies only to pedestrian-only sidewalks/drip loops at $\\le 150\\text{ V}$ to ground.\n- **4600 mm** (legacy rounding of $15\\text{ ft}$; **$4{,}500\\text{ mm}$** in PEC 2017) applies to those same residential driveway/commercial areas when voltage exceeds $300\\text{ V}$ to ground.\n- **5500 mm** ($18\\text{ ft}$) applies to public streets, alleys, roads, and areas subject to truck traffic.",
      "calculatorTip": "PEC 2017 clearance ladder (Section 2.30.2.5(B)): Pedestrian ($\\le 150\\text{ V}$) = **$3{,}000\\text{ mm}$**; Residential driveway ($\\le 300\\text{ V}$) = **$3{,}700\\text{ mm}$**; Over $300\\text{ V}$ = **$4{,}500\\text{ mm}$**; Public streets/trucks = **$5{,}500\\text{ mm}$** (legacy PEC 2009 reviewers often list $3{,}100\\text{ mm}$ and $4{,}600\\text{ mm}$).",
      "trap": "Check the voltage qualifier: $\\le 300\\text{ V}$ to ground over a residential driveway is **$3{,}700\\text{ mm}$**; exceeding $300\\text{ V}$ bumps it up to **$4{,}500\\text{ mm}$** in PEC 2017 (legacy $4{,}600\\text{ mm}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-208",
      "number": 208,
      "subtopic": "Enclosed Circuit Breaker Continuous Derating",
      "category": "Concept/Twist",
      "twistType": "PEC 80% Thermal Derating",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q18)",
      "prompt": "When standard circuit breakers are installed in enclosed switchboards, they are usually derated to what maximum percentage of their rating for continuous loads?",
      "choices": [
        "80 percent",
        "70 percent",
        "60 percent",
        "50 percent"
      ],
      "answerIndex": 0,
      "solution": "Because heat builds up inside an enclosed switchboard or panelboard, standard molded-case circuit breakers (unless specifically tested and listed as $100\\%$-rated assemblies) are limited to **$80\\text{ percent}$** of their continuous current rating—matching the PEC $125\\%$ continuous-load sizing requirement ($1/1.25 = 80\\%$).\n\n- **50 percent**, **60 percent**, and **70 percent** are overly restrictive and do not represent the standard PEC/UL enclosed-breaker continuous loading rule.",
      "calculatorTip": "Standard enclosed circuit breaker continuous limit = **$80\\%$** ($1/1.25$).",
      "trap": "Do not confuse the $80\\%$ enclosed-breaker continuous limit with conduit-fill bundling derating tiers ($80\\% / 70\\% / 50\\%$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-209",
      "number": 209,
      "subtopic": "PEC Permits & Inspection Certificates",
      "category": "Concept/Twist",
      "twistType": "Legal Permit Requirement",
      "sourceTag": "G-Forms · GF-ESAS-26 (GF-ESAS-26-Q19)",
      "prompt": "Before starting any installation work, alteration, repair, or extension on any electrical system, what type of permit is required under the PEC?",
      "choices": [
        "Working permit",
        "Mayor's permit",
        "Electrical permit",
        "Building permit"
      ],
      "answerIndex": 2,
      "solution": "Under **PEC Article 1.3 (Section 1.3.1.1, Electrical Permit Needed Before Work Is Started)** (Article 1.2 in PEC 2009), owners, lessors, operators, occupants, or licensed electrical practitioners must secure an **Electrical permit** from the Office of the Local Building Official (or MARINA for watercraft) before starting any electrical installation, alteration, repair, or extension.\n\n- **Building permit** covers overall civil/structural construction, not the specific electrical installation authorization.\n- **Mayor's permit** is a local business operating license.\n- **Working permit** is a site/safety work authorization, not the statutory PEC permit.",
      "calculatorTip": "Securing an **Electrical Permit** from the OBO requires **5 sets** of electrical plans signed and sealed by a **PEE**.",
      "trap": "Even if a general Building Permit exists, PEC specifically requires a dedicated **Electrical Permit** before electrical work starts.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-210",
      "number": 210,
      "subtopic": "Conductor Insulation Temperature Ratings",
      "category": "Concept/Twist",
      "twistType": "PEC Table 3.10.2.4 Rating",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q03)",
      "prompt": "What is the maximum operating temperature rating of THHN conductor insulation?",
      "choices": [
        "$60^\\circ\\text{C}$",
        "$90^\\circ\\text{C}$",
        "$75^\\circ\\text{C}$",
        "$85^\\circ\\text{C}$"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC Table 3.10.2.4 (Conductor Applications and Insulations)**, **THHN** (Thermoplastic High Heat-Resistant Nylon-coated) is rated for a maximum operating temperature of **$90^\\circ\\text{C}$** in dry and damp locations.\n\n- **$60^\\circ\\text{C}$** is the rating for Type **TW** and **UF**.\n- **$75^\\circ\\text{C}$** is the rating for Type **THW**, **THWN** (non-2), and **RHW**.\n- **$85^\\circ\\text{C}$** is not a standard PEC building-wire ampacity temperature column.",
      "calculatorTip": "Decode the letter **H**: no H (**TW**) = **$60^\\circ\\text{C}$**; single H (**THW / THWN**) = **$75^\\circ\\text{C}$**; double HH (**THHN / THWN-2 / XHHW-2**) = **$90^\\circ\\text{C}$**!",
      "trap": "Even though THHN insulation is rated **$90^\\circ\\text{C}$** (useful for starting derating), final circuit ampacity is still limited by the equipment terminal rating (typically $75^\\circ\\text{C}$).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-211",
      "number": 211,
      "subtopic": "PEC Article 1.1 Definitions — Service Cable",
      "category": "Concept/Twist",
      "twistType": "Service Terminology",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q04)",
      "prompt": "Service conductors made up in the form of a cable are called _____.",
      "choices": [
        "Service cable",
        "Service raceway",
        "Service lateral",
        "Service drop"
      ],
      "answerIndex": 0,
      "solution": "**PEC Article 1.1** defines **Service cable** verbatim as \"Service conductors made up in the form of a cable.\"\n\n- **Service raceway** is the pipe/conduit enclosing service-entrance conductors, not the cable itself.\n- **Service drop** specifically refers to overhead conductors from the utility pole to the building.\n- **Service lateral** specifically refers to underground service conductors from the utility distribution system to the service point.",
      "calculatorTip": "Service quartet: **Drop** = overhead; **Lateral** = underground; **Raceway** = enclosing pipe; **Cable** = conductors made up as a cable.",
      "trap": "Do not pick Service drop or Service lateral—those specify overhead vs underground routing, not cable construction.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-212",
      "number": 212,
      "subtopic": "PEC Article 1.1 Definitions — Raceway",
      "category": "Concept/Twist",
      "twistType": "Verbatim Wiring Definition",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q05)",
      "prompt": "An enclosed channel designed expressly for holding wires, cables, or busbars, with additional functions as permitted by the Philippine Electrical Code, is a _____.",
      "choices": [
        "Duct",
        "Raceway",
        "Tube",
        "Cable tray"
      ],
      "answerIndex": 1,
      "solution": "This is the verbatim **PEC Article 1.1** definition of a **Raceway** (which includes RMC, IMC, EMT, PVC conduit, flexible conduits, wireways, surface raceways, and busways).\n\n- **Cable tray** is an open or ventilated structural support system—it is explicitly NOT classified as a raceway under PEC.\n- **Duct** and **Tube** are generic mechanical terms rather than the official PEC Article 1.1 umbrella definition.",
      "calculatorTip": "PEC keyword: **\"An enclosed channel designed expressly for holding wires, cables, or busbars\"** $\\to$ **Raceway**.",
      "trap": "Never classify a **Cable tray** as a raceway—cable trays are wiring support systems, not enclosed raceways.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-213",
      "number": 213,
      "subtopic": "Continuous Current Limit on Standard Circuits",
      "category": "Concept/Twist",
      "twistType": "PEC 80% Continuous Cap",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q06)",
      "prompt": "The continuous current of a standard circuit must not exceed _____ of the rating of the conductor (and its overcurrent protection).",
      "choices": [
        "90 percent",
        "60 percent",
        "70 percent",
        "80 percent"
      ],
      "answerIndex": 3,
      "solution": "Because **PEC Sections 2.10.2.1 and 2.10.2.2** require branch-circuit conductors and standard overcurrent devices to be sized at not less than $125\\%$ of the continuous load, the continuous current must not exceed $1/1.25 = \\mathbf{80\\text{ percent}}$ of the circuit rating.\n\n- **60 percent** and **70 percent** are unnecessarily low (70% is a bundling derating factor for 7–9 conductors, not the continuous-load cap).\n- **90 percent** exceeds the $80\\%$ thermal margin required for standard non-100%-rated circuits.",
      "calculatorTip": "Verify quickly: $\\frac{100\\%}{125\\%} = 0.80 = \\mathbf{80\\%}$.",
      "trap": "Continuous loading (3+ hours) triggers the **$80\\%$** cap ($125\\%$ sizing), whereas non-continuous loads may use $100\\%$.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-214",
      "number": 214,
      "subtopic": "PEC Article 1.1 Definitions — Continuous Load",
      "category": "Concept/Twist",
      "twistType": "Exact Time Threshold",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q07)",
      "prompt": "Under the PEC, a load is considered a continuous load if the maximum current is expected to continue for _____.",
      "choices": [
        "5 hours or more",
        "3 hours or more",
        "4 hours or more",
        "6 hours or more"
      ],
      "answerIndex": 1,
      "solution": "**PEC Article 1.1 (Continuous Load)** defines a continuous load verbatim as \"A load where the maximum current is expected to continue for **3 hours or more**.\"\n\n- **4**, **5**, and **6 hours or more** are incorrect durations—once a load runs at maximum current for $3\\text{ hours}$ straight (such as commercial store lighting), the $125\\%$ continuous-load sizing rule applies.",
      "calculatorTip": "Memorize the exact cutoff: **Continuous load = $\\ge 3\\text{ hours}$** at maximum current.",
      "trap": "A load running for 2.5 hours is non-continuous ($100\\%$); at **3 hours or more**, it immediately triggers the $125\\%$ multiplier.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-215",
      "number": 215,
      "subtopic": "Hermetic Motor-Compressor Branch-Circuit Sizing (Article 4.40)",
      "category": "Computation",
      "twistType": "PEC 125% vs 115% Distinction",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q08)",
      "prompt": "What is the minimum branch-circuit conductor ampacity rating for a single hermetic refrigerant motor-compressor with a rated-load current of $80\\text{ A}$?",
      "choices": [
        "100 A",
        "80 A",
        "120 A",
        "92 A"
      ],
      "answerIndex": 0,
      "solution": "Under **PEC Article 4.40 (Section 4.40.4.2, Single Motor-Compressor)**, branch-circuit conductors supplying a single hermetic refrigerant motor-compressor must have an ampacity of **not less than $125\\%$** of its rated-load current (RLC) or branch-circuit selection current (BCSC), whichever is greater:\n$$I_{\\text{branch}} = 1.25 \\times 80\\text{ A} = 100\\text{ A}$$\n\n- **92 A** is $1.15 \\times 80\\text{ A}$, which is the minimum rating of the **disconnecting means** (PEC 4.40.2.2), not the branch-circuit conductor rating.\n- **80 A** ($100\\%$) omits the mandatory $125\\%$ sizing factor.\n- **120 A** ($150\\%$) uses an incorrect multiplier.",
      "calculatorTip": "Key `1.25 * 80 = 100 A` for **branch-circuit conductors** (PEC 4.40.4.2). Reserve `1.15 * 80 = 92 A` for the **disconnecting means** (PEC 4.40.2.2)!",
      "trap": "The #1 Article 4.40 trap is confusing **$125\\%$ ($100\\text{ A}$, branch circuit)** with **$115\\%$ ($92\\text{ A}$, disconnecting means)**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-216",
      "number": 216,
      "subtopic": "Grounded / Neutral Conductor Function",
      "category": "Concept/Twist",
      "twistType": "Neutral vs Ground Function",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q09)",
      "prompt": "In a line-to-ground system, the white conductor that carries current during normal operation is the _____.",
      "choices": [
        "Ground",
        "Grounding electrode",
        "Neutral",
        "Grounding conductor"
      ],
      "answerIndex": 2,
      "solution": "The white (or gray) conductor that carries normal return load current back to the source in a grounded system is the **Neutral** (grounded conductor).\n\n- **Ground** is defined by PEC 2017 as the earth.\n- **Grounding conductor** (equipment grounding conductor, green/bare) carries **zero** current during normal operation—it carries current only during a fault.\n- **Grounding electrode** is the buried rod, pipe, plate, or concrete-encased metal establishing contact with earth.",
      "calculatorTip": "Normal return current + white insulation = **Neutral**; fault current only + green/bare = **Equipment Grounding Conductor**.",
      "trap": "Never pick 'Grounding conductor' when the prompt says it carries current during **normal operation**—grounding wires must stay current-free under normal conditions.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-217",
      "number": 217,
      "subtopic": "High-Leg Delta Identification (Section 1.10.1.15)",
      "category": "Concept/Twist",
      "twistType": "PEC Color Coding",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q10)",
      "prompt": "A 4-wire delta-connected system has a high-leg phase voltage to ground that is durably indicated by a conductor of what color?",
      "choices": [
        "Black",
        "Red",
        "Brown",
        "Orange"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Section 1.10.1.15 (High-Leg Marking)** (and Sections 2.15.1.8 / 4.08.1.3), on a 4-wire delta system where the midpoint of one phase winding is grounded, the conductor having the higher voltage to ground (for example, $208\\text{ V}$ to ground on a $240/120\\text{ V}$ delta) must be durably marked with an **Orange** outer finish (or other effective means) at every termination or junction point.\n\n- **Black** and **Red** are standard ungrounded phase colors (not the high-leg identifier).\n- **Brown** is conventionally used for higher-voltage wye phase A (e.g., $480\\text{Y}/277\\text{ V}$), not the high-leg marking mandated by PEC 1.10.1.15.",
      "calculatorTip": "High-leg delta voltage to ground = $\\frac{\\sqrt{3}}{2} V_{LL}$ (e.g., $0.866 \\times 240 \\approx 208\\text{ V}$), ALWAYS marked **Orange**!",
      "trap": "Connecting a $120\\text{ V}$ lighting load to the **orange** high-leg destroys the equipment with ~$208\\text{ V}$—that is why PEC enforces orange marking.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-218",
      "number": 218,
      "subtopic": "PEC Article 1.1 Definitions — Branch Circuit",
      "category": "Concept/Twist",
      "twistType": "Circuit Hierarchy",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q11)",
      "prompt": "The circuit conductors between the final overcurrent device protecting the circuit and the outlet(s) constitute the _____.",
      "choices": [
        "Feeder",
        "Branch Circuit",
        "Service lateral",
        "Service Conductor"
      ],
      "answerIndex": 1,
      "solution": "**PEC Article 1.1** defines a **Branch Circuit** verbatim as \"The circuit conductors between the final overcurrent device protecting the circuit and the outlet(s).\"\n\n- **Feeder** consists of all circuit conductors between the service equipment (or source of a separately derived system) and the **final branch-circuit overcurrent device**.\n- **Service Conductor** runs from the service point to the service disconnecting means.\n- **Service lateral** consists of the underground conductors between the utility supply and the service point.",
      "calculatorTip": "Trace the path from utility to outlet: **Service $\\to$ Main Disconnect $\\to$ Feeder $\\to$ Final Breaker $\\to$ Branch Circuit $\\to$ Outlet**.",
      "trap": "Watch the anchor words: **after** the final overcurrent device = **Branch Circuit**; **before** the final overcurrent device = **Feeder**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-219",
      "number": 219,
      "subtopic": "Conductor Insulation Temperature Ratings",
      "category": "Concept/Twist",
      "twistType": "PEC Table 3.10.2.4 Rating",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q12)",
      "prompt": "What is the maximum operating temperature rating of a TW insulated conductor?",
      "choices": [
        "$100^\\circ\\text{C}$",
        "$90^\\circ\\text{C}$",
        "$75^\\circ\\text{C}$",
        "$60^\\circ\\text{C}$"
      ],
      "answerIndex": 3,
      "solution": "Under **PEC Table 3.10.2.4**, **TW** (Moisture-Resistant Thermoplastic—note the absence of an 'H' for heat-resistant) has a maximum operating temperature rating of **$60^\\circ\\text{C}$** for both dry and wet locations.\n\n- **$75^\\circ\\text{C}$** corresponds to single-'H' insulations like **THW** and **THWN**.\n- **$90^\\circ\\text{C}$** corresponds to double-'HH' insulations like **THHN** and **THWN-2**.\n- **$100^\\circ\\text{C}$** is not a standard PEC building-wire rating column.",
      "calculatorTip": "Count the **H** letters: `TW` (0 H's) = **$60^\\circ\\text{C}$**; `THW` (1 H) = $75^\\circ\\text{C}$; `THHN` (2 H's) = $90^\\circ\\text{C}$.",
      "trap": "The letter **W** means **wet-location moisture resistance**, NOT higher temperature—without **H**, TW stays at **$60^\\circ\\text{C}$**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-220",
      "number": 220,
      "subtopic": "PEC Electrical Plan Symbols",
      "category": "Concept/Twist",
      "twistType": "Drafting Legend Recall",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q13)",
      "prompt": "In standard Philippine electrical plan drawings, which item is represented by a continuous solid line?",
      "choices": [
        "Service entrance",
        "Intercom wiring",
        "Conduit",
        "Telephone wiring"
      ],
      "answerIndex": 2,
      "solution": "On standard PEC electrical plans, a continuous **solid line** represents a **Conduit** run concealed in the ceiling or wall (whereas concealed conduit in the floor/underground is drawn as a dashed line).\n\n- **Telephone wiring** and **Intercom wiring** use specialized auxiliary/communication line styles (commonly dash-dot or labeled lettered lines).\n- **Service entrance** is specifically labeled/marked with its service head, meter, and riser symbol rather than just a plain unlabeled solid line.",
      "calculatorTip": "PEC blueprint line convention: **Solid line** = ceiling/wall **conduit**; **Dashed line** = floor/underground conduit.",
      "trap": "Do not confuse general power **conduit** (solid line) with auxiliary low-voltage lines like telephone or intercom wiring (dashed/lettered lines).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-221",
      "number": 221,
      "subtopic": "Electrical Installation Tools",
      "category": "Concept/Twist",
      "twistType": "Field Wiring Tool",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q14)",
      "prompt": "What device is used to pull electrical wires through a conduit?",
      "choices": [
        "Puller",
        "Fish tape",
        "Wire tongs",
        "Traps"
      ],
      "answerIndex": 1,
      "solution": "A **Fish tape** (a coiled, narrow strip of spring steel, fiberglass, or nylon) is pushed through installed conduit so conductors can be tied to its looped tip and pulled back through the raceway.\n\n- **Wire tongs** are insulated hot-line tools used by utility linemen to move energized overhead conductors.\n- **Traps** are plumbing fittings, not conduit-wiring tools.\n- **Puller** is a generic mechanical term (cable pullers assist heavy feeder pulls, whereas the specific standard device routed through conduit to pull wires is a **fish tape**).",
      "calculatorTip": "Fishing conductors through conduit = **Fish tape** (steel or non-conductive fiberglass).",
      "trap": "Do not confuse **Fish tape** (inside conduit) with **Wire tongs** (overhead live-line maintenance).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-222",
      "number": 222,
      "subtopic": "Shock Protection Devices",
      "category": "Concept/Twist",
      "twistType": "GFCI vs AFCI vs CB",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q15)",
      "prompt": "What protective device is specifically designed to protect an individual against electric shock?",
      "choices": [
        "GFCI",
        "Circuit Breaker",
        "AFCI",
        "Differential Relay"
      ],
      "answerIndex": 0,
      "solution": "A **GFCI (Ground-Fault Circuit Interrupter)** continuously compares outgoing and returning current and trips within milliseconds when an imbalance as small as $4\\text{–}6\\text{ mA}$ leaks to ground (potentially through a human body), specifically protecting people from lethal electric shock.\n\n- **Circuit Breaker** protects conductors and equipment against overloads and short circuits ($15\\text{ A}+$, far above lethal human shock current).\n- **AFCI (Arc-Fault Circuit Interrupter)** detects hazardous sparking/arcing signatures to prevent **electrical fires**, not direct shock protection.\n- **Differential Relay** protects large substation transformers, generators, and buses against internal faults.",
      "calculatorTip": "Two-word exam anchor: **GFCI = People (shock, $4\\text{–}6\\text{ mA}$)**; **AFCI = Property (arcing fire)**.",
      "trap": "Never pick standard Circuit Breaker or AFCI for personnel electric shock—a $15\\text{ A}$ breaker will not trip at the $50\\text{–}100\\text{ mA}$ current that can kill a person.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-223",
      "number": 223,
      "subtopic": "PEC Article 1.1 Definitions — Transfer Switch",
      "category": "Concept/Twist",
      "twistType": "Switch Type Definitions",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q16)",
      "prompt": "An automatic or nonautomatic device for transferring one or more load conductor connections from one power source to another is a _____.",
      "choices": [
        "Isolating switch",
        "Transfer switch",
        "Bypass isolation switch",
        "General-use switch"
      ],
      "answerIndex": 1,
      "solution": "This is the verbatim **PEC Article 1.1** definition of a **Transfer switch**—used to safely switch loads between normal utility power and an alternate/emergency source (such as a standby generator) without paralleling them unintentionally.\n\n- **General-use switch** is an ampere-rated switch for general distribution/branch circuits capable of interrupting its rated current.\n- **Isolating switch** is intended solely to isolate a circuit after current has been interrupted by other means (not rated to break load current).\n- **Bypass isolation switch** is a manually operated companion device used to bypass and isolate a transfer switch during maintenance.",
      "calculatorTip": "Key action: transferring load from **one power source to another** $\\to$ **Transfer switch**.",
      "trap": "Do not select Bypass isolation switch—that device bypasses the transfer switch for servicing rather than performing the primary source-to-source transfer.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-224",
      "number": 224,
      "subtopic": "Switchgear & Relay Contact Materials",
      "category": "Concept/Twist",
      "twistType": "Electrical Materials in Apparatus",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q17)",
      "prompt": "Modern electrical switching contact surfaces are commonly made from alloys of which metal?",
      "choices": [
        "Manganin",
        "Copper",
        "Silver",
        "Aluminum"
      ],
      "answerIndex": 2,
      "solution": "Modern switching contacts in relays, contactors, and circuit breakers use **Silver** alloys (such as silver-nickel, silver-tin oxide, or silver-tungsten) because silver has the highest electrical and thermal conductivity of all metals and—crucially—its thin oxide film remains electrically conductive and decomposes under slight heat, keeping contact resistance low.\n\n- **Copper** forms an insulating oxide layer when heated in air, increasing contact resistance and causing overheating unless silver-plated or wiped heavily.\n- **Aluminum** rapidly forms a hard, highly insulating $\\text{Al}_2\\text{O}_3$ surface film unsuitable for arcing contacts.\n- **Manganin** is a high-resistivity alloy used for precision shunts and standard resistors, not low-resistance switch contacts.",
      "calculatorTip": "Why **Silver** wins for contacts: highest conductivity + **conductive oxide** (copper and aluminum form insulating oxides!).",
      "trap": "Copper is the king of bulk busbars and wires, but **Silver** alloys dominate the actual mating contact tips.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-225",
      "number": 225,
      "subtopic": "Air-Conditioning Demand Factor (Article 2.20)",
      "category": "Concept/Twist",
      "twistType": "Demand Factor vs Branch Sizing",
      "sourceTag": "G-Forms · GF-ESAS-27 (GF-ESAS-27-Q20)",
      "prompt": "Under PEC optional feeder/service load calculations, air-conditioning load is taken at a demand factor of _____.",
      "choices": [
        "100 percent",
        "80 percent",
        "125 percent",
        "150 percent"
      ],
      "answerIndex": 0,
      "solution": "Under **PEC Sections 2.20.4.3(c) and 2.20.4.4(b)** (NEC 220.82(C) / 220.83(B)), air-conditioning and cooling equipment is included at **$100\\text{ percent}$** of its nameplate rating (taking the larger of air-conditioning or space-heating load as non-coincident loads).\n\n- **125 percent** is the conductor ampacity sizing factor for a single motor/compressor branch circuit (Article 4.40), not the feeder demand factor.\n- **80 percent** and **150 percent** are not the PEC air-conditioning demand factor.",
      "calculatorTip": "Distinguish **demand factor** for AC in feeder calculations (**$100\\%$**) from **single-unit branch conductor sizing** ($125\\%$).",
      "trap": "Students often pick $125\\%$ from motor branch sizing—for **demand load**, PEC takes air-conditioning equipment at **$100\\%$**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-226",
      "number": 226,
      "subtopic": "Residential Wiring Insulation Types",
      "category": "Concept/Twist",
      "twistType": "Building Wire Materials",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q03)",
      "prompt": "Most wires used in residential house wiring are usually insulated with which of the following materials?",
      "choices": [
        "Cotton",
        "Thermoplastic",
        "Varnished cambric",
        "Asbestos"
      ],
      "answerIndex": 1,
      "solution": "Modern residential building wires (such as **TW, THW, THHN, and THWN**, where the leading **T** stands for **Thermoplastic**) are insulated with **Thermoplastic** compounds (primarily PVC, often with a nylon jacket) for moisture resistance, flame retardance, flexibility, and cost-effectiveness.\n\n- **Asbestos** is a banned carcinogenic mineral fiber once used in legacy high-heat appliance leads.\n- **Cotton** and **Varnished cambric** are obsolete cloth/tape insulations from early electrical installations.",
      "calculatorTip": "Notice the first letter of standard house wires: **T**W, **T**HW, **T**HHN, **T**HWN — **T = Thermoplastic**!",
      "trap": "Do not confuse legacy transformer/motor winding insulations (varnished cambric/cotton) with modern residential building wire (**Thermoplastic**).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-227",
      "number": 227,
      "subtopic": "Electrical & Workplace PPE (OSHS / OSHA)",
      "category": "Concept/Twist",
      "twistType": "Head Protection Standard",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q04)",
      "prompt": "Protection of workers from impact and penetration from falling and flying objects, blows, and limited electric shock and burns shall be provided where there is reasonable probability of exposure to such hazards. Which PPE provides this protection?",
      "choices": [
        "Hard Hat",
        "Toe Board",
        "Harness",
        "Belt"
      ],
      "answerIndex": 0,
      "solution": "This is the standard **OSHA 1926.100 / OSHS Rule 1080 / ANSI Z89.1** head-protection mandate fulfilled by a safety **Hard Hat** (specifically Class E electrical hard hats rated up to $20{,}000\\text{ V}$ or Class G general hard hats rated up to $2{,}200\\text{ V}$).\n\n- **Toe Board** is a guardrail barrier on scaffolding that prevents tools from falling off a platform—not worn PPE.\n- **Harness** and **Belt** are fall-arrest / positioning equipment, not head impact or electrical shock protection.",
      "calculatorTip": "ANSI Z89.1 Hard Hat classes: **Class E (Electrical, $20\\text{ kV}$)**, **Class G (General, $2.2\\text{ kV}$)**, **Class C (Conductive, no electrical protection)**.",
      "trap": "Watch the clues 'falling and flying objects' plus 'limited electric shock'—that points directly to an electrical-rated **Hard Hat**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-228",
      "number": 228,
      "subtopic": "Safety Color Code — OSHS Rule 1060",
      "category": "Concept/Twist",
      "twistType": "Blue vs Yellow Caution Trap",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q05)",
      "prompt": "Under Philippine OSHS Rule 1060 / ANSI safety color standards, what color is used to designate caution limited to warning against starting, use of, or movement of equipment which is under repair or being worked upon?",
      "choices": [
        "Yellow",
        "Orange",
        "Red",
        "Blue"
      ],
      "answerIndex": 3,
      "solution": "Under **Philippine OSHS Rule 1060** (and classic ANSI Z53.1 safety color code), **Blue** is specifically defined as the color to designate \"caution, limited to warning against the starting, the use of, or the movement of equipment which is under repair or being worked upon\" (for example, \"Out of Service\" or \"Do Not Start\" tags on panels, boilers, elevators, and switches).\n\n- **Yellow** designates general physical caution hazards (stumbling, falling, striking against, caught-in-between).\n- **Orange** highlights dangerous moving parts of machines or energized equipment exposed when guards are open.\n- **Red** designates fire-protection equipment, danger, and emergency stop controls.",
      "calculatorTip": "OSHS Rule 1060 color code: **Red** = Danger/Fire/Stop; **Yellow** = Physical caution; **Orange** = Dangerous machine parts; **Blue** = Equipment under repair (do not start!); **Purple + Yellow** = Radiation.",
      "trap": "Almost everyone guesses **Yellow** upon reading the word 'caution'—the exact clause **\"limited to warning against starting, use of, or movement of equipment under repair\"** is uniquely **Blue**!",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-229",
      "number": 229,
      "subtopic": "PEC Basic Rule Categories",
      "category": "Concept/Twist",
      "twistType": "Negative-Stem Rule Category",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q06)",
      "prompt": "Which of the following is NOT one of the three fundamental rule categories in the PEC?",
      "choices": [
        "Construction Rule",
        "Wiring Rule",
        "Manufacturing Rule",
        "Installation Rule"
      ],
      "answerIndex": 0,
      "solution": "In Philippine Electrical Code review classification, the three fundamental technical rule categories are **Wiring (Design) Rules**, **Installation Rules**, and **Manufacturing Rules**. **Construction Rule** is NOT one of the three basic PEC rule categories.\n\n- **Wiring Rule** governs conductor/OCPD sizing and circuit design.\n- **Installation Rule** governs on-site mounting, spacing, and wiring methods.\n- **Manufacturing Rule** governs factory fabrication, enclosures, and nameplates of electrical devices.",
      "calculatorTip": "Remember the PEC triad **W-I-M**: **W**iring design, **I**nstallation, **M**anufacturing — **NO Construction Rule**!",
      "trap": "Do not mistakenly eliminate 'Manufacturing Rule'—PEC includes product manufacturing/marking rules, while 'Construction Rule' is the outsider.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-230",
      "number": 230,
      "subtopic": "Workplace Safety Signage Colors",
      "category": "Concept/Twist",
      "twistType": "Safety Sign Color Meaning",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q08)",
      "prompt": "In workplace safety signage standards, yellow and black signs indicate:",
      "choices": [
        "Safe conditions",
        "Hazard or danger",
        "You must do something",
        "You must not do something"
      ],
      "answerIndex": 1,
      "solution": "Under international and Philippine OSHS safety signage standards (ISO 3864 / ANSI Z535 / OSHS Rule 1060), a **yellow background with black text/pictogram** signals a warning or caution about a **hazard or danger** (such as high voltage, electrical shock, or slippery surfaces).\n\n- **You must do something** (mandatory action, e.g., wear PPE) uses **blue** with white pictograms.\n- **You must not do something** (prohibition, e.g., no smoking) uses a **red** circle with a diagonal slash on white.\n- **Safe conditions** (exits, first aid, eyewash) use **green** with white pictograms.",
      "calculatorTip": "4 safety sign colors: **Yellow/Black** = Warning/Hazard; **Blue/White** = Mandatory (must do); **Red slash** = Prohibition (must not do); **Green/White** = Safe condition/Exit.",
      "trap": "Do not mix up **Yellow/Black** (warning of hazard) with **Blue/White** (mandatory PPE instruction).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-231",
      "number": 231,
      "subtopic": "Radiation Hazard Safety Signage",
      "category": "Concept/Twist",
      "twistType": "OSHS Rule 1060 Color Code",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q09)",
      "prompt": "What is the standard color for safety signage used to indicate the presence of radiation hazards (for example, in a hospital X-ray laboratory)?",
      "choices": [
        "Green with combination of red",
        "Blue",
        "Purple with combination of yellow",
        "Orange"
      ],
      "answerIndex": 2,
      "solution": "Under **Philippine OSHS Rule 1060**, **OSHA 1910.144**, and **ANSI Z53.1**, **Purple (magenta) in combination with yellow** is the designated safety color code for **ionizing radiation hazards** (such as X-ray rooms, nuclear medicine labs, and radioactive material storage).\n\n- **Orange** designates dangerous parts of machines or energized equipment.\n- **Blue** designates out-of-service equipment under repair.\n- **Green with combination of red** is not a standard safety hazard color pair (green denotes safety/first aid while red denotes danger/fire).",
      "calculatorTip": "Radiation trefoil symbol = **Purple (magenta) on Yellow**!",
      "trap": "Do not choose Orange or plain Yellow—ionizing radiation specifically pairs **Purple (magenta) with Yellow**.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-232",
      "number": 232,
      "subtopic": "Emergency & Standby Power Transfer",
      "category": "Concept/Twist",
      "twistType": "ATS vs UPS Transfer Time",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q10)",
      "prompt": "Electricity was suddenly disrupted by a lightning strike; after $5\\text{–}10\\text{ seconds}$, power was automatically restored by an emergency device. What device was used?",
      "choices": [
        "Automatic transfer switch",
        "Double-throw switch",
        "UPS switch",
        "Safety switch"
      ],
      "answerIndex": 0,
      "solution": "An **Automatic transfer switch (ATS)** senses utility power failure, signals the standby generator to start and reach rated voltage/frequency, and automatically transfers the load within roughly **$5\\text{–}10\\text{ seconds}$** (PEC Article 7.00 requires emergency system restoration within $10\\text{ seconds}$).\n\n- **UPS (Uninterruptible Power Supply)** keeps critical loads running seamlessly with zero or few-millisecond break using batteries—not a $5\\text{–}10\\text{ s}$ blackout.\n- **Double-throw switch** (manual transfer switch) requires a human operator to flip it rather than restoring power automatically.\n- **Safety switch** is a manual disconnecting means, not an automatic source-transfer device.",
      "calculatorTip": "Outage duration clue: **$0\\text{ ms}$ seamless** $\\to$ **UPS**; **$5\\text{–}10\\text{ s}$ automatic restoration** $\\to$ **Automatic Transfer Switch (ATS)** + generator.",
      "trap": "Do not pick UPS—a UPS prevents a noticeable outage altogether, whereas a $5\\text{–}10\\text{ s}$ delay is the classic generator startup + **ATS** transfer window.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-233",
      "number": 233,
      "subtopic": "Neutral Conductor Color Identification",
      "category": "Concept/Twist",
      "twistType": "PEC Color Coding",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q11)",
      "prompt": "What is the standard PEC insulation color of the conductor used as a neutral?",
      "choices": [
        "Green",
        "White",
        "Orange",
        "Yellow"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC Section 2.00.1.6**, the grounded **neutral** conductor is identified by a continuous **White** (or gray) insulation finish.\n\n- **Green** is reserved exclusively for the equipment grounding conductor (EGC).\n- **Orange** identifies the high-leg conductor on a 4-wire delta system.\n- **Yellow** is an ungrounded (phase) conductor color.",
      "calculatorTip": "Neutral = **White** (or gray); Grounding = **Green**; High-leg = **Orange**.",
      "trap": "Never pick Green for the neutral—green is strictly for the safety equipment grounding conductor.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-234",
      "number": 234,
      "subtopic": "Workplace Safety Terminology — PPE",
      "category": "Concept/Twist",
      "twistType": "BOSH / NFPA 70E Acronym",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q14)",
      "prompt": "In occupational and electrical safety, what does PPE stand for?",
      "choices": [
        "Personal Protective Equipment",
        "Protective Preventative Equipment",
        "People's Protective Equipment",
        "Personal Preventative Equipment"
      ],
      "answerIndex": 0,
      "solution": "**PPE** stands for **Personal Protective Equipment**—specialized gear worn by workers (such as hard hats, voltage-rated insulating gloves, arc-rated suits, safety glasses, and dielectric boots) as the last line of defense in the OSHS/BOSH Hierarchy of Controls.\n\n- **Protective Preventative**, **Personal Preventative**, and **People's Protective** are all non-standard distractors.",
      "calculatorTip": "In the BOSH Hierarchy of Controls (Elimination $\\to$ Substitution $\\to$ Engineering $\\to$ Administrative $\\to$ **PPE**), **Personal Protective Equipment** is always the final barrier.",
      "trap": "Watch the exact wording: **Personal Protective Equipment**, not 'Preventative'.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-235",
      "number": 235,
      "subtopic": "PEC Basic Rule Categories — Motor Disconnect",
      "category": "Concept/Twist",
      "twistType": "Rule Classification",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q16)",
      "prompt": "The PEC provision stating that the disconnecting means for motor circuits shall have an ampere rating of at least $115\\%$ of the full-load current rating of the motor is an example of a _____.",
      "choices": [
        "Manufacturing rule",
        "Installation rule",
        "Construction rule",
        "Wiring design rule"
      ],
      "answerIndex": 3,
      "solution": "Specifying the minimum ampere rating of a motor disconnecting means ($\\ge 115\\%$ of motor full-load current, PEC Section 4.30.9.10) is an electrical rating calculation governed by **Wiring design rules**.\n\n- **Installation rule** covers where and how the disconnect is physically mounted (e.g., within sight of the motor).\n- **Manufacturing rule** governs factory construction and nameplate markings of the switch.\n- **Construction rule** is not one of the three fundamental PEC rule categories.",
      "calculatorTip": "Percentage rating rules ($115\\%$ motor disconnect, $125\\%$ conductor ampacity) = **Wiring design rules**.",
      "trap": "Do not confuse the **rating rule** ($\\ge 115\\%$ FLA $\\to$ Wiring design) with the **location rule** (within sight of motor $\\to$ Installation).",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-236",
      "number": 236,
      "subtopic": "Type MC Cable Insulation Rating (Article 3.30)",
      "category": "Concept/Twist",
      "twistType": "PEC Section 3.30.3.9 / NEC 330.112",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q18)",
      "prompt": "Under PEC Article 3.30 (Type MC Cable), insulated conductors shall have a maximum operating temperature of not less than _____.",
      "choices": [
        "$90^\\circ\\text{C}$",
        "$60^\\circ\\text{C}$",
        "$80^\\circ\\text{C}$",
        "$75^\\circ\\text{C}$"
      ],
      "answerIndex": 0,
      "solution": "Under **PEC Article 3.30 (Section 3.30.3.9 / NEC 330.112, Insulation)**, insulated conductors in sizes **18 AWG and 16 AWG** within Type MC (Metal-Clad) cable are explicitly mandated to be Table 402.3 types having a maximum operating temperature of **not less than $90^\\circ\\text{C}$** ($194^\\circ\\text{F}$), while larger conductors ($>16\\text{ AWG}$) must be types listed in PEC Table 3.10.2.4 / NEC Table 310.104(A) (typically $90^\\circ\\text{C}$ THHN or XHHW-2 in commercial MC cable).\n\n- **$60^\\circ\\text{C}$** and **$75^\\circ\\text{C}$** fall below the $90^\\circ\\text{C}$ minimum explicitly required for 18–16 AWG MC conductors (note that equipment terminal limits may still restrict usable circuit ampacity to the $75^\\circ\\text{C}$ column).\n- **$80^\\circ\\text{C}$** is not a standard PEC conductor temperature rating.",
      "calculatorTip": "Type MC cable (Article 3.30): insulation temperature rating $\\ge \\mathbf{90^\\circ\\text{C}}$, max support interval = $1{,}800\\text{ mm}$.",
      "trap": "Do not confuse the **$75^\\circ\\text{C}$ terminal ampacity column** with the **$90^\\circ\\text{C}$ minimum conductor insulation temperature rating** required in Type MC cable.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-237",
      "number": 237,
      "subtopic": "Electrical Conductor & Filament Metals",
      "category": "Concept/Twist",
      "twistType": "Material Property Benchmark",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q19)",
      "prompt": "Which of the following metals has the highest melting point?",
      "choices": [
        "Copper",
        "Silver",
        "Gold",
        "Tungsten"
      ],
      "answerIndex": 3,
      "solution": "**Tungsten** ($\\text{W}$) has the highest melting point of all pure metals at **$3{,}422^\\circ\\text{C}$**, which is why it is used for incandescent lamp filaments and high-duty arc-resistant circuit-breaker contact tips.\n\n- **Copper** melts at $1{,}085^\\circ\\text{C}$.\n- **Gold** melts at $1{,}064^\\circ\\text{C}$.\n- **Silver** melts at $962^\\circ\\text{C}$.",
      "calculatorTip": "Rank the four melting points: **Tungsten ($3{,}422^\\circ\\text{C}$)** $\\gg$ Copper ($1{,}085^\\circ\\text{C}$) $>$ Gold ($1{,}064^\\circ\\text{C}$) $>$ Silver ($962^\\circ\\text{C}$).",
      "trap": "Silver has the highest electrical conductivity, but **Tungsten** overwhelmingly has the highest melting point.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    },
    {
      "id": "gfes2-238",
      "number": 238,
      "subtopic": "Overhead Transmission Conductors (ACSR)",
      "category": "Concept/Twist",
      "twistType": "Conductor Construction",
      "sourceTag": "G-Forms · GF-ESAS-28 (GF-ESAS-28-Q20)",
      "prompt": "The inner strand (core) of an ACSR conductor is made of _____.",
      "choices": [
        "Brass",
        "Steel",
        "Copper",
        "Lead"
      ],
      "answerIndex": 1,
      "solution": "**ACSR** stands for **Aluminum Conductor, Steel-Reinforced**. Its inner core consists of high-tensile galvanized **Steel** strand(s) to carry the mechanical tension over long transmission spans, while the outer aluminum strands carry most of the alternating current (benefiting from the skin effect and light weight).\n\n- **Copper**, **Brass**, and **Lead** are not used as the high-strength core of ACSR.",
      "calculatorTip": "Spell out **ACSR**: **A**luminum **C**onductor **S**teel-**R**einforced $\\to$ **Steel** inner core + Aluminum outer strands.",
      "trap": "Remember the division of labor inside ACSR: **Steel** inside handles mechanical tensile pull; **Aluminum** outside conducts the current.",
      "path": [
        "ESAS",
        "G-Forms Past Boards & Terms",
        "Philippine Electrical Code (PEC)"
      ]
    }
  ]
});
