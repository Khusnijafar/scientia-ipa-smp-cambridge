/* ==========================================================================
   Complete English Curriculum Translations — All 10 Units (Cambridge Stage 7–9)
   ========================================================================== */

export const CURRICULUM_EN = {
  measurement: {
    number: 'Ch. 01',
    gradeLabel: 'Grade 7 · Stage 7',
    osnDomain: 'Measurement & Matter',
    shortTitle: 'Quantities, SI Units & Measurement',
    title: 'Base Quantities, Derived Quantities, SI Units & Measurement',
    plateCaption: 'Classic metrology instruments: brass vernier caliper, standard reference masses, and precision chronometer.',
    summary: 'Master the 7 SI Base Quantities, Derived Quantities, standard metric prefixes, vernier caliper & micrometer readings, parallax error, and fair scientific testing.',
    overview: 'The foundation of all lower-secondary physics and Science Olympiad preparation: mastering the 7 SI Base Quantities, dimensional unit analysis, 2D/3D metric conversions, and scientific measurement accuracy.',
    objectives: [
      'State the 7 SI Base Quantities together with their standard symbols, units, and measuring instruments.',
      'Distinguish Base Quantities from Derived Quantities and express derived units in terms of base units.',
      'Convert SI units fluently using metric prefixes (kilo-, centi-, milli-, micro-) and distinguish standard vs non-standard units.',
      'Differentiate accuracy from precision and eliminate parallax error and zero error during readings.',
      'Identify independent, dependent, and control variables to design a valid Cambridge fair test.'
    ],
    concepts: [
      {
        index: 'Concept 1.1',
        title: '7 SI Base Quantities & Standard Units',
        body: 'Base quantities are fundamental physical quantities whose units are defined independently under the International System (SI).',
        bullets: [
          '<strong>Length (l):</strong> metre (m) — <strong>Mass (m):</strong> kilogram (kg) — <strong>Time (t):</strong> second (s).',
          '<strong>Temperature (T):</strong> kelvin (K) — <strong>Electric Current (I):</strong> ampere (A).',
          '<strong>Luminous Intensity:</strong> candela (cd) — <strong>Amount of Substance (n):</strong> mole (mol).'
        ]
      },
      {
        index: 'Concept 1.2',
        title: 'Derived Quantities & Unit Analysis',
        body: 'Derived quantities are formed by multiplying or dividing base quantities — frequently tested in OSN dimensional checks.',
        bullets: [
          '<strong>Area (m²), Volume (m³), Speed (m/s), Density (kg/m³).</strong>',
          '<strong>Force (N = kg·m/s²), Energy (J = kg·m²/s²), Power (W = kg·m²/s³).</strong>'
        ]
      }
    ],
    formula: {
      title: 'SI Unit Conversions & Density',
      variables: [
        { symbol: 'ρ (rho)', desc: 'Density (kg/m³) — 1 g/cm³ = 1,000 kg/m³' },
        { symbol: 'T (K)', desc: 'SI Kelvin temperature: T(K) = t(°C) + 273' },
        { symbol: '1 m³', desc: '1,000 litres (dm³) = 1,000,000 cm³' }
      ],
      example: 'OSN Example: Power (Watt) derives from length, mass, and time base units (kg·m²/s³).'
    },
    diagramTitle: 'Fig. 1.1 — Eliminating Parallax Error',
    misconception: {
      myth: '“Repeated readings that are identical (consistent) must be accurate.”',
      truth: 'Consistent readings mean high <strong>precision</strong>, not necessarily high <strong>accuracy</strong> if the instrument carries a <em>zero error</em>.'
    },
    curiosity: {
      title: '1 Metre Is Defined by the Speed of Light!',
      body: 'Since 1983, one metre has been defined as the distance light travels in a vacuum in 1/299,792,458 of a second — a universal constant that never expands or wears down.'
    }
  },

  gravity: {
    number: 'Ch. 02',
    gradeLabel: 'Grade 7 · Stage 7',
    osnDomain: 'Mechanics & Forces',
    shortTitle: 'Forces, Gravity & Mass',
    title: 'Forces, Gravity, Weight & Mass',
    plateCaption: 'Earth–Moon gravitational interaction, precision brass balance, and vacuum free-fall demonstration.',
    summary: 'Distinguish Mass (kg) from Weight (N), explore planetary gravitational field strength (g), vacuum free fall, air resistance, and balanced vs unbalanced forces.',
    overview: 'Master contact vs non-contact forces, reading a newtonmeter, applying W = m × g across planets, air resistance & terminal velocity, and analysing resultant forces.',
    objectives: [
      'Distinguish mass (kg, amount of matter) from weight (N, gravitational pull on an object).',
      'Calculate an object’s weight on different planets using W = m × g.',
      'Explain the effect of air resistance and why all objects fall equally fast in a vacuum.',
      'Draw clear force arrows representing balanced (ΣF = 0) and unbalanced forces.'
    ],
    concepts: [
      {
        index: 'Concept 2.1',
        title: 'Mass (kg) vs Weight (N)',
        body: 'Mass stays identical everywhere in the universe, whereas weight changes with local gravitational field strength g.',
        bullets: [
          '<strong>Mass (m):</strong> amount of matter measured in kilograms (kg).',
          '<strong>Weight (W):</strong> gravitational force W = m × g measured in newtons (N).'
        ]
      },
      {
        index: 'Concept 2.2',
        title: 'Balanced Forces & Universal Gravitation',
        body: 'Balanced forces (ΣF = 0) keep a stationary object at rest or a moving object travelling at constant velocity.',
        bullets: [
          '<strong>OSN Insight:</strong> Gravitational attraction follows the inverse-square law (F ∝ 1/r²). Tripling the separation reduces the force to 1/9!'
        ]
      }
    ],
    formula: {
      title: 'Weight & Inverse-Square Gravitation',
      variables: [
        { symbol: 'W', desc: 'Weight in newtons (N)' },
        { symbol: 'm', desc: 'Mass in kilograms (kg)' },
        { symbol: 'g', desc: 'Gravitational field strength (Earth ≈ 9.8–10 N/kg; Moon ≈ 1.6 N/kg)' }
      ],
      example: 'OSN Semi Final 2025 Example: Tripling planetary separation reduces gravitational attraction to 1/9 of its original value.'
    },
    diagramTitle: 'Fig. 2.1 — Balanced Forces Diagram',
    misconception: {
      myth: '“There is zero gravity aboard the ISS, which is why astronauts float.”',
      truth: 'Earth’s gravity at the ISS altitude is still ~90%! Astronauts feel weightless because they are in continuous free fall around Earth.'
    },
    curiosity: {
      title: 'The Apollo 15 Hammer & Feather Drop (1971)',
      body: 'Astronaut David Scott dropped a hammer and a falcon feather simultaneously on the airless Moon — both hit the lunar surface at the exact same instant.'
    }
  },

  energy: {
    number: 'Ch. 03',
    gradeLabel: 'Grade 7 · Stage 7',
    osnDomain: 'Work & Energy',
    shortTitle: 'Energy, Work & Sankey Diagrams',
    title: 'Energy Stores, Transfers, Conservation & Efficiency',
    plateCaption: 'Cross-system energy transformations: solar radiation, wind turbines, Newton’s cradle, and filament lamps.',
    summary: 'Master the Cambridge 8 Energy Stores model, Mechanical Energy Conservation (KE + GPE), Sankey Diagrams, Efficiency, and Work–Power calculations for SMP & OSN.',
    overview: 'Bridging the Cambridge Stage 7 energy-stores model with quantitative mechanical energy (GPE = mgh, KE = ½mv²) and KE/GPE free-fall ratios frequently tested in OSN Finals.',
    objectives: [
      'Name the 8 primary energy stores and 4 energy transfer pathways in the Cambridge framework.',
      'Apply the Law of Conservation of Energy and compute efficiency from Sankey diagrams.',
      'Calculate Work Done (W = F × s), GPE (mgh), KE (½mv²), and Power (P = E / t).',
      'Analyse KE/GPE ratios during frictionless free fall (OSN Final problem style).'
    ],
    concepts: [
      {
        index: 'Concept 3.1',
        title: '8 Energy Stores & Sankey Diagrams',
        body: 'Energy is stored as Chemical, Kinetic, Gravitational Potential, Elastic Potential, Thermal, Electrostatic, Magnetic, or Nuclear.',
        bullets: [
          '<strong>Sankey Diagrams:</strong> arrow width is strictly proportional to total input, useful output, and wasted/dissipated energy.',
          '<strong>Efficiency:</strong> η = (E_useful / E_total) × 100%.'
        ]
      },
      {
        index: 'Concept 3.2',
        title: 'Conservation of Mechanical Energy (OSN Focus)',
        body: 'In frictionless free fall, every joule of lost gravitational potential energy becomes kinetic energy.',
        bullets: [
          '<strong>GPE = m · g · h</strong> and <strong>KE = ½ · m · v²</strong>.',
          '<strong>OSN Shortcut:</strong> Dropped from height h₀, at height h the ratio is <strong>KE / GPE = (h₀ − h) / h</strong> (independent of mass!).'
        ]
      }
    ],
    formula: {
      title: 'Mechanical Energy, Work & Efficiency',
      variables: [
        { symbol: 'Ep, Ek', desc: 'Gravitational potential & kinetic energy in joules (J)' },
        { symbol: 'W = F·s', desc: 'Mechanical work done (J) = Force (N) × parallel displacement (m)' },
        { symbol: 'P = E/t', desc: 'Power in watts (W = J/s)' }
      ],
      example: 'OSN Final 2025 Example: A ball dropped from 3.5 m reaches height 2.0 m → KE/GPE = (3.5 − 2.0) / 2.0 = 3/4!'
    },
    diagramTitle: 'Fig. 3.1 — LED Lamp Sankey Diagram (100 J)',
    misconception: {
      myth: '“Energy gets used up and disappears when a moving object stops.”',
      truth: 'Energy is never destroyed; mechanical energy dissipates into the surroundings as thermal energy and sound.'
    },
    curiosity: {
      title: 'Your Resting Body Radiates Like a 100-Watt Bulb!',
      body: 'Even sitting calmly at your desk, human metabolism releases roughly 100 joules of thermal energy every second (100 W).'
    }
  },

  thermal: {
    number: 'Ch. 04',
    gradeLabel: 'Grade 7 · Stage 7–8',
    osnDomain: 'Thermal Physics & Heat',
    shortTitle: 'Temperature, Expansion & Heat',
    title: 'Temperature Scales, Thermal Expansion, Heat & Black’s Principle',
    plateCaption: 'Thermometry, bimetallic expansion strips, and thermal equilibrium calorimetry (Black’s Principle).',
    summary: 'Core Grade 7 & OSN topic: custom thermometer conversions (°C/°R/°F/K/°X), linear & bimetallic expansion, specific & latent heat, and Black’s calorimetry.',
    overview: 'Thermal Physics appears at every single OSN SMP 2025 stage (Regency, Provincial, Semi Final, and Final)! Distinguish temperature from thermal energy, calibrate custom scales, predict bimetallic bending, and solve mixture equilibrium equations.',
    objectives: [
      'Convert temperatures across Celsius, Réaumur, Fahrenheit, Kelvin, and custom linear scales (°X).',
      'Explain linear, area, and volume thermal expansion (including expanding holes in plates and bimetallic strips).',
      'Calculate sensible heat (Q = m·c·ΔT) and latent heat during phase changes (Q = m·L).',
      'Apply Black’s Principle (Q_lost = Q_gained) to find final equilibrium temperature or unknown specific heat capacity.'
    ],
    concepts: [
      {
        index: 'Concept 4.1',
        title: 'Thermometer Ratios & Custom Scales',
        body: 'All linear thermometers share fixed proportions between the lower ice point and upper steam point at 1 atm.',
        bullets: [
          '<strong>Standard Ratio:</strong> C : R : (F − 32) : (K − 273) = <strong>5 : 4 : 9 : 5</strong>.',
          '<strong>Custom Thermometer (°A):</strong> (T_A − T_ice) / (T_steam − T_ice) = T_C / 100.'
        ]
      },
      {
        index: 'Concept 4.2',
        title: 'Thermal Expansion & Bimetallic Strips',
        body: 'Heating increases particle vibration amplitude so average spacing grows — including any hole cut inside a metal ring!',
        bullets: [
          '<strong>Linear Expansion:</strong> ΔL = L₀ · α · ΔT.',
          '<strong>Bimetallic Strip:</strong> bonded metals bend toward the <strong>smaller-α</strong> metal when heated, and toward the larger-α metal when cooled.'
        ]
      },
      {
        index: 'Concept 4.3',
        title: 'Sensible Heat, Latent Heat & Electric Heaters',
        body: 'Heat is thermal energy transferred from a hotter body to a cooler body until thermal equilibrium is reached.',
        bullets: [
          '<strong>Temperature change:</strong> Q = m · c · ΔT (water c = 4,200 J/kg°C = 4.2 kJ/kg°C).',
          '<strong>Phase change (constant temperature!):</strong> Q = m · L (melting ice stays at 0 °C until all ice turns liquid).',
          '<strong>Electric heater:</strong> Q = P · t = m · c · ΔT.'
        ]
      },
      {
        index: 'Concept 4.4',
        title: 'Black’s Principle & Thermal Equilibrium',
        body: 'In an insulated calorimeter, heat lost by the hotter object exactly equals heat absorbed by the cooler object.',
        bullets: [
          '<strong>Q_lost = Q_gained</strong> → m₁·c₁·(T₁ − T_eq) = m₂·c₂·(T_eq − T₂).',
          'Mixing 500 g water at 0 °C with 500 g ice at 0 °C at 1 atm has ΔT = 0 → zero heat flow → masses stay unchanged!'
        ]
      }
    ],
    formula: {
      title: 'Heat Transfer & Black’s Principle',
      variables: [
        { symbol: 'Q', desc: 'Thermal energy transferred in joules (J) or kilojoules (kJ)' },
        { symbol: 'c', desc: 'Specific heat capacity (J/kg°C); water = 4,200 J/kg°C' },
        { symbol: 'α', desc: 'Linear thermal expansion coefficient (/°C); ΔL = L₀·α·ΔT' }
      ],
      example: 'OSN Final 2025: 1.8 kg water at 25 °C mixed with 2.8 kg metal at 165 °C reaches 60 °C → c_metal = [1.8×4.2×35] / [2.8×105] = 0.90 kJ/kg°C.'
    },
    diagramTitle: 'Fig. 4.1 — Heating Curve of Water (Ice to Steam)',
    misconception: {
      myth: '“At midnight, a steel pole has a lower temperature than a wooden pole because it feels colder.”',
      truth: 'Both share the <strong>exact same ambient temperature</strong>! Steel feels colder because it is a <strong>good thermal conductor</strong>, drawing heat from your hand much faster (OSN-K 2025!).'
    },
    curiosity: {
      title: 'Why Does a Hole in a Metal Ring Grow Larger When Heated?',
      body: 'Many expect the hole to shrink as metal expands. In fact, every dimension scales up uniformly like zooming into a photograph — both the outer ring AND the inner hole expand!'
    }
  },

  kinematics: {
    number: 'Ch. 05',
    gradeLabel: 'Grade 8 · Stage 8',
    osnDomain: 'Kinematics & Dynamics',
    shortTitle: 'Kinematics & Newton’s Laws',
    title: 'Kinematics, Motion Graphs & Newton’s Laws I–III',
    plateCaption: 'Uniform velocity, constant acceleration, velocity–time area analysis, and Newtonian force dynamics.',
    summary: 'Master uniform motion, uniform acceleration, distance–time & velocity–time graphs, chase problems, vertical motion, frictionless inclines, and Newton’s Laws I–III.',
    overview: 'In Grade 8 (Cambridge Stage 8) and OSN Physics, motion turns quantitative: interpreting gradients and areas under v–t graphs, solving catch-up problems, and applying ΣF = m·a on flat and inclined planes.',
    objectives: [
      'Calculate average speed, distance, time, and solve uniform-velocity chase/overtaking problems.',
      'Interpret distance–time (s–t) and velocity–time (v–t) graphs, including displacement as the area under a v–t curve.',
      'Apply uniform acceleration equations (v = v₀ + a·t, s = v₀·t + ½·a·t², v² = v₀² + 2·a·s) to vertical motion and inclines.',
      'Apply Newton’s First (inertia), Second (ΣF = m·a), and Third (action–reaction) Laws including static vs kinetic friction.'
    ],
    concepts: [
      {
        index: 'Concept 5.1',
        title: 'Uniform Velocity & Relative Chase Motion',
        body: 'In uniform straight-line motion, velocity remains constant so displacement s = v × t.',
        bullets: [
          '<strong>Chase Problems (OSN-P 2025):</strong> A faster follower catches a leader in time <strong>t = Δs₀ / (v_back − v_front)</strong>.',
          '<strong>s–t Graph:</strong> the slope (gradient) represents velocity.'
        ]
      },
      {
        index: 'Concept 5.2',
        title: 'Uniform Acceleration & Velocity–Time Graphs',
        body: 'A constant resultant force produces constant acceleration (a = Δv / t).',
        bullets: [
          '<strong>Gradient of v–t graph</strong> = Acceleration (a).',
          '<strong>Area under v–t graph</strong> = Displacement (s) — the golden shortcut for OSN graph questions!',
          '<strong>3 Core Equations:</strong> v = v₀ + at; s = v₀t + ½at²; v² = v₀² + 2as.'
        ]
      },
      {
        index: 'Concept 5.3',
        title: 'Newton’s First, Second & Third Laws',
        body: 'Isaac Newton’s three laws unify classical mechanics.',
        bullets: [
          '<strong>First Law (Inertia):</strong> When ΣF = 0, objects stay at rest or maintain constant velocity.',
          '<strong>Second Law:</strong> Acceleration is proportional to resultant force and inversely proportional to mass: <strong>ΣF = m · a</strong>.',
          '<strong>Third Law (Action–Reaction):</strong> Equal and opposite forces act on <strong>two distinct bodies</strong> (they never cancel on the same body!).'
        ]
      },
      {
        index: 'Concept 5.4',
        title: 'Frictionless Inclines & Static Friction',
        body: 'On a smooth slope at angle θ, only the parallel component of weight accelerates the object.',
        bullets: [
          '<strong>Smooth slope acceleration:</strong> a = g · sin θ (independent of mass!).',
          '<strong>Static Friction:</strong> while a pushed block stays stationary, static friction <em>exactly equals</em> the applied push (never larger!).'
        ]
      }
    ],
    formula: {
      title: 'Kinematics Equations & Newton’s Second Law',
      variables: [
        { symbol: 'a', desc: 'Acceleration (m/s²); smooth incline: a = g·sin θ' },
        { symbol: 's', desc: 'Displacement (m) = area enclosed beneath the v–t graph' },
        { symbol: 'ΣF', desc: 'Total resultant force acting on the object (N)' }
      ],
      example: 'OSN-P 2025: 0.3 kg block pulled 0.8 N + 0.4 N right and 0.6 N left → ΣF = 0.6 N → a = 2 m/s² → at s = 4 m, v = √(2×2×4) = 4 m/s!'
    },
    diagramTitle: 'Fig. 5.1 — Area Under v–t Graph = Displacement (s)',
    misconception: {
      myth: '“When you push a heavy wardrobe and it doesn’t move, friction must be greater than your push.”',
      truth: 'Incorrect! Because it stays at rest (ΣF = 0), static friction is <strong>exactly equal</strong> in magnitude to your push (OSN Semi Final 2025 #6!).'
    },
    curiosity: {
      title: 'Why Do You Lurch Forward When a Bus Brakes Suddenly?',
      body: 'No mysterious force pushes you forward — your body simply keeps moving at its previous velocity (Newton’s First Law / Inertia) while the bus floor stops beneath you!'
    }
  },

  fluids: {
    number: 'Ch. 06',
    gradeLabel: 'Grade 8 · Stage 8',
    osnDomain: 'Pressure & Static Fluids',
    shortTitle: 'Pressure & Static Fluids',
    title: 'Solid Pressure, Hydrostatic Pressure & Archimedes’ Principle',
    plateCaption: 'Fluid depth pressure, U-tube manometers, and Archimedes upward buoyant force on floating objects.',
    summary: 'Master solid pressure (P = F/A), hydrostatic pressure & U-tubes (P = ρgh), Pascal’s principle, Archimedes upthrust, and floating submerged fractions.',
    overview: 'How does a 200,000-tonne steel cruise ship float while a tiny steel nail sinks instantly? Cambridge Stage 8 & OSN Static Fluids unpacks liquid depth pressure, U-tube equilibria, and buoyant block dynamics featured in OSN Final 2025.',
    objectives: [
      'Calculate solid pressure (P = F / A) and explain real-world contact-area engineering (knives, tractor tyres, nails).',
      'Calculate hydrostatic liquid pressure (P_h = ρ · g · h) and solve U-tube fluid equilibrium problems.',
      'Apply Archimedes’ Principle (F_a = ρ_f · g · V_sub) to predict floating, neutral suspension, and sinking.',
      'Compute submerged/emerged floating fractions and upward acceleration of released buoyant blocks.'
    ],
    concepts: [
      {
        index: 'Concept 6.1',
        title: 'Solid Pressure & Hydrostatic Pressure',
        body: 'Pressure is normal force acting per unit surface area (1 Pa = 1 N/m²).',
        bullets: [
          '<strong>Solid Pressure:</strong> P = F / A — smaller contact area produces larger pressure.',
          '<strong>Hydrostatic Pressure:</strong> P_h = ρ · g · h — depends only on fluid density and <strong>vertical depth h</strong>, never container shape!'
        ]
      },
      {
        index: 'Concept 6.2',
        title: 'U-Tube Manometers & Pascal’s Principle',
        body: 'Points at the same horizontal level within a continuous static fluid experience identical total pressure.',
        bullets: [
          '<strong>Two-liquid U-tube:</strong> ρ₁ · h₁ = ρ₂ · h₂.',
          '<strong>Pascal’s Hydraulic Press:</strong> F₁ / A₁ = F₂ / A₂.'
        ]
      },
      {
        index: 'Concept 6.3',
        title: 'Archimedes’ Principle & Upthrust (Buoyancy)',
        body: 'Any object immersed partially or fully in a fluid receives an upward buoyant force equal to the weight of fluid displaced.',
        bullets: [
          '<strong>Upthrust Formula:</strong> F_a = ρ_fluid · g · V_submerged.',
          '<strong>Floating Equilibrium:</strong> F_a = W → <strong>V_sub / V_total = ρ_object / ρ_fluid</strong>!',
          '<strong>Emerged percentage above surface:</strong> (1 − ρ_object / ρ_fluid) × 100%.'
        ]
      },
      {
        index: 'Concept 6.4',
        title: 'OSN Patterns: Aquarium Rise & Tethered Blocks',
        body: 'Two signature OSN 2025 Archimedes problem archetypes:',
        bullets: [
          '<strong>Water-level rise in tank:</strong> V_sub = tank base area × Δh → floating mass = ρ_water × V_sub.',
          '<strong>Block released from tank floor:</strong> upward acceleration a = (F_a − W) / m = [(ρ_f − ρ_b) / ρ_b] · g!'
        ]
      }
    ],
    formula: {
      title: 'Hydrostatic Pressure & Archimedes Upthrust',
      variables: [
        { symbol: 'P', desc: 'Pressure in pascals (Pa = N/m²)' },
        { symbol: 'ρ_f', desc: 'Fluid density (water = 1,000 kg/m³ = 1 g/cm³)' },
        { symbol: 'V_celup', desc: 'Submerged volume beneath the fluid surface (m³)' }
      ],
      example: 'OSN Final 2025: 96 g block of volume 120 cm³ (ρ = 0.8 g/cm³) floats in water (1.0 g/cm³) → 80% submerged, 20% above water!'
    },
    diagramTitle: 'Fig. 6.1 — Archimedes Upthrust on a Floating Block',
    misconception: {
      myth: '“Steel ships float because their engines push upward or seawater is denser than steel.”',
      truth: 'Steel ships float because their hollow air-filled hulls make the ship’s <strong>average overall density</strong> lower than seawater!'
    },
    curiosity: {
      title: 'Archimedes’ Legendary “Eureka!” in Syracuse',
      body: 'King Hiero II asked Archimedes to verify whether his crown was pure gold without melting it. Watching bathwater overflow gave Archimedes the key to displaced volume and buoyancy!'
    }
  },

  sound: {
    number: 'Ch. 07',
    gradeLabel: 'Grade 8 · Stage 7–9',
    osnDomain: 'Oscillations, Waves & Sound',
    shortTitle: 'Oscillations, Waves & Sound',
    title: 'Harmonic Oscillations, Waves, Sound & Doppler Effect',
    plateCaption: 'Vibrating brass tuning fork radiating longitudinal acoustic compressions and rarefactions in air.',
    summary: 'From longitudinal sound waves, amplitude–frequency & echoes (Stage 7) to pendulum periods, wave phase differences, decibel intensity levels, and the OSN Doppler Effect.',
    overview: 'Oscillations, Waves & Sound accounts for a major share of OSN IPA SMP 2025 problems! Beyond sound particles and oscilloscope traces, master v = λ·f, pendulum period, decibel intensity addition, and Doppler shifts.',
    objectives: [
      'Explain longitudinal sound propagation through media (solid > liquid > gas; cannot travel through a vacuum).',
      'Relate wave amplitude to loudness (dB) and frequency (Hz) to pitch on oscilloscope traces.',
      'Calculate wave speed (v = λ·f), echo/sonar distance, and simple pendulum period T = 2π√(L/g).',
      'Compute combined decibel levels for n identical sources and apply the Doppler Effect for moving sources/observers.'
    ],
    concepts: [
      {
        index: 'Concept 7.1',
        title: 'Simple Harmonic Motion (Pendulum & Spring — OSN)',
        body: 'Back-and-forth vibration about equilibrium is described by period (T) and frequency (f = 1/T).',
        bullets: [
          '<strong>Simple Pendulum:</strong> T = 2π√(L/g) — period depends only on length L & gravity g (NOT bob mass!).',
          '<strong>SHM Displacement:</strong> y = A · sin(ωt ± φ₀), where ω = 2πf = 2π/T.'
        ]
      },
      {
        index: 'Concept 7.2',
        title: 'Travelling Waves, Phase Difference & Sound',
        body: 'Waves carry energy at speed v = λ × f = λ / T without net transport of medium particles.',
        bullets: [
          '<strong>Phase difference π rad (180°):</strong> spacing = ½ λ; one complete cycle (2π rad) = 1 λ.',
          '<strong>Echo & Sonar:</strong> d = (v × t) / 2 (round-trip path).',
          '<strong>Sound Level (dB):</strong> TI_n = TI₁ + 10·log(n) — 100 machines at 80 dB produce 80 + 20 = 100 dB!'
        ]
      }
    ],
    formula: {
      title: 'Waves, Pendulum, Decibels & Doppler Effect',
      variables: [
        { symbol: 'λ, f', desc: 'Wavelength (m) and frequency (Hz)' },
        { symbol: 'd = vt/2', desc: 'Echo reflector distance / sonar depth (m)' },
        { symbol: 'f_p', desc: 'Doppler Effect: f_p = f_s · (v ± v_p) / (v ∓ v_s)' }
      ],
      example: 'OSN-P 2025: 1 machine = 80 dB → 100 identical machines produce TI = 80 + 10·log(100) = 100 dB!'
    },
    diagramTitle: 'Fig. 7.1 — Compressions, Rarefactions & Oscilloscope Trace',
    misconception: {
      myth: '“If 1 machine makes 80 dB, then 100 identical machines make 8,000 dB.”',
      truth: 'The decibel scale is <strong>logarithmic</strong>! Multiplying sources by 10 adds only +10 dB; 100× (10²) adds +20 dB → 100 dB.'
    },
    curiosity: {
      title: 'Blue Whale Songs Carry Over 800 Kilometres',
      body: 'Because seawater is far denser than air (sound speed ~1,500 m/s), low-frequency blue whale calls travel across entire ocean basins.'
    }
  },

  optics: {
    number: 'Ch. 08',
    gradeLabel: 'Grade 8 · Stage 8',
    osnDomain: 'Light & Geometrical Optics',
    shortTitle: 'Light, Mirrors & Lenses',
    title: 'Light, Reflection, Refraction, Mirrors, Lenses & Optical Instruments',
    plateCaption: 'Prism dispersion, converging mirror principal rays, thin convex/concave lenses, and optical instruments.',
    summary: 'High-yield Grade 8 & OSN chapter: angled plane mirrors, thin-lens/mirror equation (1/f = 1/s + 1/s′), refractive index & dispersion, eye defects, and magnifying glasses.',
    overview: 'Nearly a quarter of OSN SMP 2025 Physics problems come from Optics! Master angled plane mirrors, principal ray diagrams, combined lens–mirror systems, spectacle power (dioptres), and magnifiers.',
    objectives: [
      'Calculate the number of images between two plane mirrors at angle θ using n = (360°/θ) − 1.',
      'Determine image position, magnification, and nature for curved mirrors and thin lenses via 1/f = 1/s + 1/s′.',
      'Explain refraction (n = c/v) and white-light dispersion (red travels fastest in water/glass).',
      'Compute corrective lens power for myopia/hypermetropia (P = 100/f cm) and magnifier magnification (Sn/f and Sn/f + 1).'
    ],
    concepts: [
      {
        index: 'Concept 8.1',
        title: 'Plane-Mirror Reflection & Light Refraction',
        body: 'Light travels fastest in vacuum (c = 3 × 10⁸ m/s) and slows down inside media of refractive index n > 1.',
        bullets: [
          '<strong>Two mirrors at angle θ:</strong> number of images n = (360° / θ) − 1.',
          '<strong>Refractive Index & Dispersion:</strong> v = c / n. In glass or water, <strong>red</strong> bends least (faster) while <strong>violet</strong> bends most (slower).'
        ]
      },
      {
        index: 'Concept 8.2',
        title: 'Curved Mirror & Thin Lens Equation',
        body: 'One universal Gaussian formula governs both curved mirrors and thin lenses under consistent sign conventions:',
        bullets: [
          '<strong>1/f = 1/s + 1/s′</strong> and Magnification <strong>M = |s′ / s|</strong>.',
          '<strong>Converging (+f):</strong> Concave Mirror & Convex Lens.',
          '<strong>Diverging (−f):</strong> Convex Mirror & Concave Lens (images always virtual, upright, diminished, s′ < 0!).'
        ]
      },
      {
        index: 'Concept 8.3',
        title: 'Vision Defects (Myopia & Hypermetropia)',
        body: 'Refractive eye defects occur when the eye’s lens fails to focus sharply onto the retina.',
        bullets: [
          '<strong>Myopia (Short-sightedness):</strong> image focuses <em>in front of</em> retina → corrected with <strong>diverging (−)</strong> lenses, P = −100 / PR(cm).',
          '<strong>Hypermetropia (Long-sightedness):</strong> image focuses <em>behind</em> retina → corrected with <strong>converging (+)</strong> lenses, P = 100/Sn − 100/PP.'
        ]
      },
      {
        index: 'Concept 8.4',
        title: 'Magnifying Glass & Compound Optical Systems (OSN)',
        body: 'In multi-element systems (lens + mirror), the image from element 1 serves directly as the OBJECT for element 2.',
        bullets: [
          '<strong>Relaxed eye magnifier:</strong> M = Sn / f.',
          '<strong>Maximum accommodation magnifier:</strong> M = (Sn / f) + 1.'
        ]
      }
    ],
    formula: {
      title: 'Gaussian Optics, Vision Correction & Magnifier',
      variables: [
        { symbol: 'f', desc: 'Focal length (+ converging, − diverging)' },
        { symbol: 's, s′', desc: 'Object & image distances (+ real, − virtual)' },
        { symbol: 'n = c/v', desc: 'Medium refractive index; c = 3 × 10⁸ m/s' }
      ],
      example: 'OSN-K 2025: Hypermetropic near point 50 cm (normal 30 cm) requires lens power P = 100/30 − 100/50 = +1.33 Dioptres!'
    },
    diagramTitle: 'Fig. 8.1 — Convex (Converging) Lens Ray Diagram',
    misconception: {
      myth: '“A concave (converging) mirror always produces a real, inverted image.”',
      truth: 'When an object sits closer than the focal point (s < f), a concave mirror forms a <strong>virtual, upright, magnified</strong> image (dentist & makeup mirrors!).'
    },
    curiosity: {
      title: 'Why Is Red Always at the Top of a Primary Rainbow?',
      body: 'Inside raindrops, red light refracts slightly less than violet due to a lower refractive index, exiting at ~42° above violet’s ~40°!'
    }
  },

  electricity: {
    number: 'Ch. 09',
    gradeLabel: 'Grade 9 · Stage 7 & 9',
    osnDomain: 'Electrostatics & Circuits',
    shortTitle: 'Electrostatics, Circuits & Power',
    title: 'Electrostatics (Coulomb), Series–Parallel Circuits, Ohm’s Law & Power',
    plateCaption: 'Vintage glass filament bulb, closed copper wiring, brass terminals, and precision ammeter.',
    summary: 'Complete journey from electron flow & series circuits (Stage 7) to Coulomb’s Law, electric fields, Ohm’s Law (V = I·R), parallel networks, kWh billing, and capacitors (Stage 9 & OSN).',
    overview: 'Unites Cambridge Stage 7 series circuit foundations with Grade 9 & OSN Electricity: charging by friction, inverse-square Coulomb force, equivalent resistance, cell internal resistance, kWh costs, and capacitor energy.',
    objectives: [
      'Explain electron transfer in static electricity and calculate Coulomb force (F = k·q₁q₂ / r²) and zero-field points.',
      'Apply Ohm’s Law (V = I·R) and compute total resistance for series and parallel circuits.',
      'Analyse circuits containing EMF and internal resistance (I = E / (R + r_total)).',
      'Calculate electrical power (P = V·I = V²/R), kWh energy costs, and capacitor stored energy (E = ½Q²/C).'
    ],
    concepts: [
      {
        index: 'Concept 9.1',
        title: 'Electrostatics, Coulomb’s Law & Electric Field',
        body: 'Rubbing a plastic ruler with wool transfers <strong>electrons from wool to plastic</strong>, charging plastic negative (−) and wool positive (+).',
        bullets: [
          '<strong>Coulomb’s Law:</strong> F = k · q₁ · q₂ / r² (k = 9 × 10⁹ N·m²/C²). Tripling distance shrinks force to 1/9!',
          '<strong>Zero-Field Point (like charges):</strong> lies between them closer to the smaller charge: x / (d − x) = √(q₁ / q₂).'
        ]
      },
      {
        index: 'Concept 9.2',
        title: 'Ohm’s Law, Series–Parallel & Internal Resistance',
        body: 'Electric current is a flow of free electrons proportional to voltage and inversely proportional to total resistance.',
        bullets: [
          '<strong>Series Circuit:</strong> identical current everywhere; R_s = R₁ + R₂ + ...',
          '<strong>Parallel Circuit:</strong> identical voltage across branches; 1/R_p = 1/R₁ + 1/R₂ + ...',
          '<strong>n identical cells in parallel:</strong> EMF stays E while internal resistance drops to r_total = r / n!'
        ]
      },
      {
        index: 'Concept 9.3',
        title: 'Electrical Power, Non-Nominal Lamps & kWh Tariff',
        body: 'Household electrical energy consumption is billed in kilowatt-hours (kWh).',
        bullets: [
          '<strong>Power:</strong> P = V · I = I² · R = V² / R.',
          '<strong>Lamp run at different voltage V_new:</strong> P_new = (V_new / V_rated)² × P_rated.',
          '<strong>Energy (kWh):</strong> Power (kW) × Time (hours).'
        ]
      },
      {
        index: 'Concept 9.4',
        title: 'Capacitors (OSN Enrichment)',
        body: 'Capacitors store electrostatic charge Q and electrical potential energy between parallel plates.',
        bullets: [
          '<strong>Capacitance:</strong> C = Q / V (unit Farad, F; 1 μF = 10⁻⁶ F).',
          '<strong>Stored Energy:</strong> E = ½ · C · V² = ½ · Q² / C.'
        ]
      }
    ],
    formula: {
      title: 'Ohm’s Law, Coulomb, Power & Capacitors',
      variables: [
        { symbol: 'V, I, R', desc: 'Potential difference (V), Current (A), Resistance (Ω)' },
        { symbol: 'E_cap', desc: 'Capacitor energy: E = ½·Q²/C (joules)' },
        { symbol: '1 kWh', desc: '1,000 W × 3,600 s = 3.6 × 10⁶ joules' }
      ],
      example: 'OSN Final 2025: A 10 μF capacitor holding 200 μC stores E = (200×10⁻⁶)² / (2 × 10×10⁻⁶) = 0.002 J!'
    },
    diagramTitle: 'Fig. 9.1 — Standard Cambridge Circuit Symbols',
    misconception: {
      myth: '“Current gets used up after passing a lamp, and rubbing plastic transfers positive protons.”',
      truth: 'Series current is conserved everywhere; in solids only <strong>electrons (−)</strong> move (protons remain bound inside nuclei!).'
    },
    curiosity: {
      title: 'Electrons Drift Slower Than a Garden Snail!',
      body: 'Electrons crawl through copper wires at ~0.1 mm/s, yet the electric field signal propagates along the wire at nearly the speed of light.'
    }
  },

  space: {
    number: 'Ch. 10',
    gradeLabel: 'Grade 9 · Stage 7–9',
    osnDomain: 'Electromagnetism & Astronomy',
    shortTitle: 'Magnetism, Induction & Space',
    title: 'Electromagnetism, Faraday Induction, Earth Science & Astronomy',
    plateCaption: 'Celestial observatory: Blood Moon eclipse, planetary orbits, magnetic fields, and electromagnetic induction.',
    summary: 'Combines Magnetism & Induction (Wire fields, Lorentz force, Faraday EMF, Generators, Transformers) with Earth & Space (Earth layers, Megathrust, Orbits, & Blood Moon).',
    overview: 'Capping Grade 9 Cambridge & OSN Physics: how electricity creates magnetism (Oersted & Lorentz), how magnetism generates electricity (Faraday, Generators, Transformers), and Earth–Space phenomena (Earth’s structure, Megathrust zones, Asteroid Belt, and Blood Moon eclipses).',
    objectives: [
      'Determine magnetic field direction around current-carrying wires (right-hand rule) and compute Lorentz force (F = B·I·L).',
      'Calculate Faraday induced EMF (ε = N·ΔΦ/Δt) and analyse AC transformer efficiency (η = (Vs·Is)/(Vp·Ip)).',
      'Order Earth’s internal layers and explain tectonic earthquakes & megathrust subduction zones.',
      'Explain Earth’s rotation vs revolution, the asteroid belt (Mars–Jupiter), Jupiter’s H₂ atmosphere, and Blood Moon eclipses.'
    ],
    concepts: [
      {
        index: 'Concept 10.1',
        title: 'Wire Magnetic Fields & Lorentz Force (OSN)',
        body: 'Electric current in a conductor generates a circular magnetic field (Right-Hand Grip Rule: thumb = current I, fingers = field B).',
        bullets: [
          '<strong>Long straight wire field:</strong> B = μ₀·I / (2π·a), where μ₀ = 4π × 10⁻⁷ T·m/A.',
          '<strong>Lorentz Force:</strong> F = B · I · L (parallel currents in the same direction attract; opposite directions repel).'
        ]
      },
      {
        index: 'Concept 10.2',
        title: 'Faraday Induction, Generators & Transformers',
        body: 'Changing magnetic flux through a coil induces an electromotive force — powering generators worldwide!',
        bullets: [
          '<strong>Faraday’s Law:</strong> ε = −N · (ΔΦ / Δt) and rotating generator ε_max = N · B · A · ω.',
          '<strong>Transformers:</strong> Vp/Vs = Np/Ns; efficiency <strong>η = (Vs · Is) / (Vp · Ip)</strong>.'
        ]
      },
      {
        index: 'Concept 10.3',
        title: 'Earth’s Internal Structure & Megathrust (Earth Science)',
        body: 'Earth comprises concentric layers driven dynamically by mantle convection currents.',
        bullets: [
          '<strong>Layers:</strong> Lithosphere (crust + rigid upper mantle) → Asthenosphere → Mesosphere / Lower mantle → Outer core (liquid) → Inner core (solid).',
          '<strong>Megathrust:</strong> shallow, vast subduction interface where an oceanic plate plunges beneath a continental plate — source of major tectonic quakes.'
        ]
      },
      {
        index: 'Concept 10.4',
        title: 'Solar System, Earth’s Orbit & Blood Moon',
        body: 'Planetary mechanics, the asteroid belt between Mars and Jupiter, and eclipse optics.',
        bullets: [
          '<strong>Effects of Earth’s Revolution (365.25 days + 23.5° tilt):</strong> seasons, annual apparent solar path, changing constellations, and shifting day/night lengths.',
          '<strong>Blood Moon (OSN Final 2025):</strong> during a Total Lunar Eclipse, Earth’s atmosphere refracts sunlight and transmits long red-orange light onto the Moon!'
        ]
      }
    ],
    formula: {
      title: 'Faraday EMF, Transformers & Magnetic Fields',
      variables: [
        { symbol: 'N, ΔΦ', desc: 'Number of coil turns & magnetic flux change (Weber, Wb)' },
        { symbol: 'η', desc: 'Transformer efficiency (fraction or percentage)' },
        { symbol: 'μ₀', desc: 'Permeability of free space = 4π × 10⁻⁷ T·m/A' }
      ],
      example: 'OSN-K 2025: 400-turn coil with flux rising from 0.6 Wb to 1.0 Wb in 0.2 s → ε = 400 × (0.4 / 0.2) = 800 V!'
    },
    diagramTitle: 'Fig. 10.1 — Solar & Lunar Eclipse Geometry (Umbra/Penumbra)',
    misconception: {
      myth: '“During a Total Lunar Eclipse, the Moon disappears into pitch darkness.”',
      truth: 'Earth’s atmosphere acts like a giant refractive lens, bending red-orange sunlight into the umbra so the Moon glows copper-red (<em>Blood Moon</em>)!'
    },
    curiosity: {
      title: 'The 400 × 400 Cosmic Coincidence & 2025 Blood Moon',
      body: 'The Sun’s diameter is ~400× larger than the Moon’s and it lies ~400× farther away. On 7–8 September 2025, Indonesia witnessed a spectacular Total Blood Moon Lunar Eclipse!'
    }
  }
};
