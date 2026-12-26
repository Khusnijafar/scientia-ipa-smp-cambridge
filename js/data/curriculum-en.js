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
      equation: 'ρ = m / V   |   1 km/h = 1/3.6 m/s',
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
      equation: 'Q = m·c·ΔT   |   Q_lost = Q_gained',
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
      equation: 'P = ρ · g · h   |   F_b = ρ_f · g · V_sub',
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
  },

  /* ===================== BIOLOGY (4 CHAPTERS) ===================== */
  'bio-cells': {
    number: 'Ch. 11',
    gradeLabel: 'Grade 7 · Stage 7',
    osnDomain: 'Cell Biology & Taxonomy',
    shortTitle: 'Cells, Organelles & Classification',
    title: 'Animal & Plant Cells, Microscopy, Osmosis & Five-Kingdom Taxonomy',
    plateCaption: 'Antique brass compound microscope alongside cross-sections of a chloroplast-rich plant cell and an animal cell.',
    summary: 'Master animal vs plant cell organelles, compound microscope magnification, diffusion & osmosis (turgidity vs plasmolysis), and Five-Kingdom Linnaean classification.',
    overview: 'Cells are the structural and functional building blocks of life. Across Cambridge Stage 7 and OSN IPA 2025, master prokaryotic vs eukaryotic structure, organelle roles, osmotic water transport, and binomial classification.',
    objectives: [
      'Compare animal and plant cell structures (cell wall, chloroplasts, large permanent vacuole) and state each organelle’s function.',
      'Distinguish prokaryotic cells (Bacteria / Archaebacteria) from eukaryotic cells (plants, animals, fungi, protists).',
      'Analyse diffusion and osmosis across partially permeable membranes under hypotonic, isotonic, and hypertonic solutions.',
      'Classify organisms across the 5 Kingdoms and apply Linnaean Binomial Nomenclature.'
    ],
    concepts: [
      {
        index: 'Concept 11.1',
        title: 'Animal vs Plant Cells & Organelles',
        body: 'All cells contain a cell membrane, cytoplasm, and DNA, while plant cells carry three extra specialised structures.',
        bullets: [
          '<strong>Nucleus:</strong> controls cell activity & stores DNA. <strong>Mitochondria:</strong> site of aerobic respiration releasing ATP.',
          '<strong>Plant-only structures:</strong> <em>Cellulose cell wall</em> (rigidity), <em>Chloroplasts</em> (photosynthesis), and <em>Large permanent vacuole</em> (turgor).'
        ]
      },
      {
        index: 'Concept 11.2',
        title: 'Diffusion & Osmosis (Membrane Transport)',
        body: 'Passive transport moves substances down their concentration gradient without expending cellular ATP.',
        bullets: [
          '<strong>Diffusion:</strong> net spreading of solute/gas particles from high to low concentration (e.g. O₂ entering blood in alveoli).',
          '<strong>Osmosis:</strong> net movement of <em>water</em> from dilute (hypotonic) to concentrated (hypertonic) solutions across a partially permeable membrane — causing plant <em>turgidity</em> or <em>plasmolysis</em>!'
        ]
      },
      {
        index: 'Concept 11.3',
        title: 'Microscopy & Total Magnification',
        body: 'Compound light microscopes magnify specimens through two converging lenses (eyepiece and objective).',
        bullets: [
          '<strong>Total Magnification:</strong> M_total = M_eyepiece × M_objective (e.g. 10× × 40× = 400×).',
          '<strong>Cambridge Magnification Triangle:</strong> Actual Size = Image Size / Magnification (I = A × M).'
        ]
      },
      {
        index: 'Concept 11.4',
        title: 'Taxonomy, 5 Kingdoms & Archaebacteria (OSN 2025)',
        body: 'Carl Linnaeus established binomial scientific naming (Genus + species, italicised).',
        bullets: [
          '<strong>Taxonomic Rank:</strong> Kingdom → Phylum → Class → Order → Family → Genus → Species.',
          '<strong>Archaebacteria (OSN-K 2025 #4):</strong> unicellular prokaryotes thriving in extreme environments (hot springs, salt lakes, acidic vents).'
        ]
      }
    ],
    formula: {
      title: 'Microscope Magnification & Size Calculation',
      equation: 'M_total = M_eyepiece × M_objective  |  I = A × M',
      variables: [
        { symbol: 'I', desc: 'Image size measured on drawing or micrograph (mm or μm)' },
        { symbol: 'A', desc: 'Actual specimen size (1 mm = 1,000 μm)' },
        { symbol: 'M', desc: 'Total magnification factor (dimensionless)' }
      ],
      example: 'Cambridge Example: A cell appears 40 mm wide under 400× magnification → actual size A = 40 / 400 = 0.1 mm = 100 μm!'
    },
    diagramTitle: 'Fig. 11.1 — Plant Cell vs Animal Cell Architecture',
    misconception: {
      myth: '“Plant cells only perform photosynthesis and do not carry out cellular respiration.”',
      truth: 'Incorrect! Plant cells contain <strong>both chloroplasts and mitochondria</strong> — they photosynthesise in light but <strong>respire 24 hours a day</strong> to stay alive!'
    },
    curiosity: {
      title: 'An Ostrich Egg Yolk Is a Single Cell Visible to the Naked Eye!',
      body: 'While typical human cells measure 10–30 μm across, an ostrich egg yolk is one giant single cell roughly 15 cm wide!'
    }
  },

  'bio-plants': {
    number: 'Ch. 12',
    gradeLabel: 'Grade 8 · Stage 8–9',
    osnDomain: 'Plant Physiology',
    shortTitle: 'Photosynthesis & Plant Transport',
    title: 'Leaf Structure, Photosynthesis, Limiting Factors, Xylem–Phloem & Respiration',
    plateCaption: 'Palisade leaf anatomy, gas-exchange stomata, xylem–phloem vascular bundles, and cellular energy flow.',
    summary: 'Explore leaf cross-section adaptations, photosynthesis equations, starch tests, limiting-factor graphs, xylem transpiration vs phloem translocation, and cellular respiration.',
    overview: 'Photosynthesis captures solar energy for Earth’s entire biosphere. Connect palisade leaf anatomy (OSN-K 2025 #7) to limiting-factor curves, mineral transport, and aerobic respiration.',
    objectives: [
      'Link leaf layers (cuticle, palisade mesophyll, spongy mesophyll, stomata) to efficient photosynthesis.',
      'Write word and symbol equations for photosynthesis and interpret 3 limiting factors (light, CO₂, temperature).',
      'Distinguish Xylem (one-way water & mineral transpiration) from Phloem (two-way sucrose translocation).',
      'Compare aerobic respiration (high ATP yield) with anaerobic respiration / fermentation.'
    ],
    concepts: [
      {
        index: 'Concept 12.1',
        title: 'Leaf Adaptation & Palisade Mesophyll (OSN-K 2025 #7)',
        body: 'Broad, thin leaves maximise sunlight interception while keeping gas diffusion paths short.',
        bullets: [
          '<strong>Palisade Layer:</strong> tightly packed upright cells packed with <strong>chloroplasts</strong> beneath the upper epidermis → primary site of photosynthesis.',
          '<strong>Stomata & Guard Cells:</strong> microscopic pores controlling CO₂ entry, O₂ exit, and water vapour transpiration.'
        ]
      },
      {
        index: 'Concept 12.2',
        title: 'Photosynthesis Equation & Starch Iodine Test',
        body: 'Chlorophyll absorbs light energy to convert CO₂ and water into glucose (stored as starch) and oxygen.',
        bullets: [
          '<strong>6CO₂ + 6H₂O —(light & chlorophyll)→ C₆H₁₂O₆ + 6O₂.</strong>',
          '<strong>Iodine Test:</strong> decolourised leaves containing starch turn <strong>blue-black</strong>.'
        ]
      },
      {
        index: 'Concept 12.3',
        title: 'Xylem (Transpiration) vs Phloem (Translocation)',
        body: 'Vascular plants rely on two specialised transport tubes.',
        bullets: [
          '<strong>Xylem (dead lignin-walled tubes):</strong> carries <em>water & mineral ions</em> upward only via transpiration pull.',
          '<strong>Phloem (living sieve tubes):</strong> transports <em>dissolved sugars</em> in both directions to roots, fruits, and growing tips.'
        ]
      },
      {
        index: 'Concept 12.4',
        title: 'Limiting Factors & Cellular Respiration',
        body: 'The overall rate of photosynthesis is capped by whichever factor is in shortest supply.',
        bullets: [
          '<strong>Excessive heat (> 45 °C):</strong> photosynthetic enzymes <strong>denature</strong>, causing the rate to crash sharply to zero!',
          '<strong>Aerobic Respiration (Mitochondria):</strong> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP).'
        ]
      }
    ],
    formula: {
      title: 'Photosynthesis vs Aerobic Respiration',
      variables: [
        { symbol: '→ Right', desc: 'Photosynthesis in Chloroplasts (endothermic — absorbs light)' },
        { symbol: '← Left', desc: 'Aerobic Respiration in Mitochondria (exothermic — releases ATP)' },
        { symbol: 'Mg²⁺ & NO₃⁻', desc: 'Magnesium builds chlorophyll; Nitrates build amino acids & proteins' }
      ],
      example: 'Cambridge Example: When light intensity keeps rising yet O₂ rate plateaus flat, CO₂ concentration or temperature has become the limiting factor!'
    },
    diagramTitle: 'Fig. 12.1 — Limiting Factors Graph for Photosynthesis',
    misconception: {
      myth: '“Trees gain most of their dry woody mass from soil absorbed through roots.”',
      truth: 'Over 90% of a tree’s dry mass is assembled from airborne <strong>carbon dioxide (CO₂)</strong> and water converted into cellulose during photosynthesis!'
    },
    curiosity: {
      title: 'Over Half of Earth’s Oxygen Comes From the Ocean!',
      body: 'Microscopic photosynthetic phytoplankton drifting in sunlit ocean waters generate more than 50% of the oxygen we breathe every day.'
    }
  },

  'bio-human': {
    number: 'Ch. 13',
    gradeLabel: 'Grade 8 · Stage 8',
    osnDomain: 'Human Physiology',
    shortTitle: 'Human Organ Systems',
    title: 'Digestive Enzymes, Double Circulation, Gas Exchange & Kidney Excretion',
    plateCaption: 'Four-chambered double circulatory heart, alveolar capillary exchange, and pH-specific digestive enzymes.',
    summary: 'Master digestive enzymes (amylase, pepsin, lipase), food tests, double circulation (heart & blood vessels), alveolar gas diffusion, and kidney nephron filtration.',
    overview: 'Human organ systems collaborate seamlessly to maintain homeostasis. Learn enzyme lock-and-key specificity, pulmonary vs systemic blood loops, breathing mechanics, and nephron urine formation.',
    objectives: [
      'State the substrates, products, and optimum pH of Amylase, Protease (Pepsin), Lipase, and bile.',
      'Trace human double circulation through all 4 heart chambers and compare arteries, veins, and capillaries.',
      'Explain diaphragm mechanics during inhalation/exhalation and alveolar adaptations for rapid gas exchange.',
      'Sequence the 3 stages of urine formation in a nephron (filtration, selective reabsorption, secretion).'
    ],
    concepts: [
      {
        index: 'Concept 13.1',
        title: 'Digestive Enzymes & Cambridge Food Tests',
        body: 'Enzymes act as specific biological catalysts (<em>Lock & Key</em>) with narrow optimum pH and temperature windows.',
        bullets: [
          '<strong>Amylase (mouth/pancreas, pH ~7):</strong> Starch → Maltose. <strong>Pepsin (stomach, pH ~2):</strong> Protein → Peptides. <strong>Lipase (small intestine, pH ~8):</strong> Lipids → Fatty acids + Glycerol.',
          '<strong>Food Tests:</strong> Starch (Iodine → blue-black), Reducing Sugar (Benedict’s + heat → brick-red), Protein (Biuret → purple).'
        ]
      },
      {
        index: 'Concept 13.2',
        title: 'Double Circulation & The Four-Chambered Heart',
        body: 'Humans use a closed double circulatory system where blood passes through the heart twice per full body circuit.',
        bullets: [
          '<strong>Pulmonary Loop:</strong> Right ventricle → Pulmonary artery (deoxygenated!) → Lungs → Pulmonary vein (oxygenated!) → Left atrium.',
          '<strong>Left Ventricle has the thickest muscular wall</strong> to pump high-pressure blood all around the body via the Aorta.'
        ]
      },
      {
        index: 'Concept 13.3',
        title: 'Ventilation & Alveolar Gas Exchange',
        body: 'During inhalation, the diaphragm contracts and flattens → thorax volume increases → lung pressure drops → air rushes in!',
        bullets: [
          '<strong>Alveoli Adaptations:</strong> hundreds of millions (huge surface area), one-cell-thick moist walls, and rich capillary blood supply.'
        ]
      },
      {
        index: 'Concept 13.4',
        title: 'Excretion & Kidney Nephrons',
        body: 'Kidneys filter urea, excess salts, and water to regulate body fluid balance.',
        bullets: [
          '<strong>1. Ultrafiltration (Glomerulus):</strong> filters small solutes into primary filtrate.',
          '<strong>2. Selective Reabsorption (Proximal Tubule):</strong> reclaims 100% of useful glucose & amino acids.',
          '<strong>3. Secretion / Concentration (Distal Tubule & Collecting Duct):</strong> produces final urine.'
        ]
      }
    ],
    formula: {
      title: 'Cardiac Output & Respiratory Volume',
      variables: [
        { symbol: 'CO', desc: 'Cardiac Output — blood volume pumped per minute (mL/min)' },
        { symbol: 'HR', desc: 'Heart Rate — beats per minute (resting ≈ 70 BPM)' },
        { symbol: 'SV', desc: 'Stroke Volume — blood ejected per heartbeat (≈ 70 mL)' }
      ],
      example: 'At rest (70 BPM × 70 mL), your heart pumps ~4.9 litres of blood every minute — rising up to 4× during intense exercise!'
    },
    diagramTitle: 'Fig. 13.1 — Optimum pH Curves: Pepsin (Stomach) vs Amylase',
    misconception: {
      myth: '“All arteries carry oxygenated blood and all veins carry deoxygenated blood.”',
      truth: 'Key Cambridge exception: the <strong>Pulmonary Artery</strong> carries deoxygenated blood to the lungs, while the <strong>Pulmonary Vein</strong> returns oxygenated blood to the heart!'
    },
    curiosity: {
      title: 'Your Lungs’ Internal Surface Area Equals a Tennis Court!',
      body: 'Flattened out, the 300–500 million alveoli inside your lungs span ~70 m², allowing instant oxygen diffusion into haemoglobin.'
    }
  },

  'bio-nervous': {
    number: 'Ch. 14',
    gradeLabel: 'Grade 8–9 · Stage 8–9',
    osnDomain: 'Movement, Nervous & Reproduction',
    shortTitle: 'Movement, Nervous System & Reproduction',
    title: 'Skeleton, Antagonistic Muscles, Nervous System, Reflex Arc & Human Reproduction',
    plateCaption: 'Hinge elbow joint with antagonistic biceps–triceps pair, spinal reflex arc pathway, and human reproductive cycle.',
    summary: 'Master joints & antagonistic muscles (biceps–triceps), neurons & the spinal reflex arc, endocrine hormones, and human reproduction, fertilisation & the menstrual cycle.',
    overview: 'How does your hand yank back from a hot pan in a split second before you even feel pain, then flex your arm with precision? Unite skeletal antagonistic mechanics, rapid nervous vs hormonal coordination, and human reproduction.',
    objectives: [
      'Compare joint types (hinge, ball-and-socket, pivot) and explain antagonistic biceps–triceps action during elbow flexion and extension.',
      'Trace neuron structure and contrast voluntary brain pathways with rapid involuntary spinal reflex arcs.',
      'Compare nervous coordination (fast, short-lived electrical impulses) with endocrine hormonal control (chemical blood signals, longer-lasting).',
      'Describe human reproductive organs, fertilisation in the oviduct, placenta transport, and menstrual cycle hormones.'
    ],
    concepts: [
      {
        index: 'Concept 14.1',
        title: 'Skeleton, Joints & Antagonistic Muscles (Biceps–Triceps)',
        body: 'Skeletal muscles attach to bones via <em>tendons</em> and always work in <strong>antagonistic pairs</strong> because muscles can only pull (contract) — never push!',
        bullets: [
          '<strong>Flexion (bending elbow):</strong> <strong>biceps contracts</strong> (shortens & bulges) while <strong>triceps relaxes</strong> (lengthens). <strong>Extension (straightening arm):</strong> triceps contracts while biceps relaxes!',
          '<strong>Synovial Joints:</strong> <em>Hinge</em> (elbow, knee — 1 plane), <em>Ball-and-Socket</em> (shoulder, hip — all directions), <em>Pivot</em> (neck rotation).'
        ]
      },
      {
        index: 'Concept 14.2',
        title: 'Neurons, Synapses & The Reflex Arc',
        body: 'Electrical impulses travel one way along <em>dendrites → cell body → axon</em> (myelin sheath accelerates conduction) and cross <em>synaptic gaps</em> via chemical neurotransmitters.',
        bullets: [
          '<strong>Voluntary Action:</strong> Stimulus → Receptor → Sensory Neuron → <strong>Brain</strong> → Motor Neuron → Effector (muscle/gland).',
          '<strong>Reflex Arc (Involuntary):</strong> Stimulus → Receptor → Sensory Neuron → <strong>Relay Neuron in Spinal Cord</strong> → Motor Neuron → Effector (instant self-protection!).'
        ]
      },
      {
        index: 'Concept 14.3',
        title: 'Endocrine Hormones vs The Nervous System',
        body: 'Alongside fast nerve impulses, endocrine glands secrete chemical <strong>hormones</strong> directly into the bloodstream to reach target organs.',
        bullets: [
          '<strong>Nerves vs Hormones:</strong> Nervous signals are <em>very rapid, localised & brief</em>; hormonal signals travel <em>more slowly</em> in blood with <em>widespread, longer-lasting</em> effects.',
          '<strong>Key Hormones:</strong> <em>Insulin</em> (pancreas — lowers blood glucose), <em>Adrenaline</em> (adrenal — fight-or-flight heart surge), <em>Growth Hormone</em> (pituitary).'
        ]
      },
      {
        index: 'Concept 14.4',
        title: 'Human Reproduction, Fertilisation & Menstrual Cycle',
        body: 'Sexual reproduction fuses a haploid sperm cell (n = 23) and ovum (n = 23) during <strong>fertilisation in the oviduct (Fallopian tube)</strong> to form a diploid zygote (2n = 46).',
        bullets: [
          '<strong>Placenta & Umbilical Cord:</strong> transfers O₂, glucose, and antibodies from mother to foetus and removes CO₂ and urea — maternal and foetal blood <em>never mix directly</em>.',
          '<strong>Menstrual Cycle (~28 days):</strong> FSH matures an egg follicle; <em>Oestrogen</em> thickens the uterus lining; an <strong>LH surge triggers ovulation (~day 14)</strong>; <em>Progesterone</em> maintains the lining.'
        ]
      }
    ],
    formula: {
      title: 'Nerve Impulse Speed & Gamete Chromosomes',
      equation: 'v_impulse = d / t   |   Gamete (n = 23) + Gamete (n = 23) → Zygote (2n = 46)',
      variables: [
        { symbol: 'v_impulse', desc: 'Conduction speed along myelinated axons (≈ 80–120 m/s)' },
        { symbol: 't_reflex', desc: 'Spinal reflex latency (≈ 0.03–0.05 s) vs conscious reaction (≈ 0.25 s)' },
        { symbol: '2n = 46', desc: 'Human diploid chromosome number (23 pairs) in body cells & zygote' }
      ],
      example: 'OSN Example: Across a 1.6 m reflex arc at 80 m/s conduction speed, electrical travel time is just 1.6 / 80 = 0.02 seconds!'
    },
    diagramTitle: 'Fig. 14.1 — Spinal Reflex Arc Pathway',
    misconception: {
      myth: '“The biceps pushes the forearm down to straighten the arm, and reflexes still wait for a conscious brain decision.”',
      truth: 'Muscles can <strong>only pull (contract)</strong>, never push — your arm straightens because the <strong>triceps contracts</strong>! And spinal reflexes route straight through a <strong>relay neuron in the spinal cord</strong> before conscious pain reaches the brain.'
    },
    curiosity: {
      title: 'Your Nerve Impulses Outrun a Formula 1 Car!',
      body: 'Thick myelinated motor axons fire electrical signals at up to 120 metres per second (~432 km/h) — yanking your fingers off a hot pan before you even realise it hurts!'
    }
  },

  'bio-genetics': {
    number: 'Ch. 15',
    gradeLabel: 'Grade 9 · Stage 9',
    osnDomain: 'Genetics & Ecology',
    shortTitle: 'Mendelian Genetics & Ecology',
    title: 'DNA, Mendelian Inheritance, Natural Selection, Ecosystems & Biotechnology',
    plateCaption: 'DNA double helix, Mendelian Punnett inheritance, natural selection, and the 10% ecological energy pyramid.',
    summary: 'Master DNA & chromosomes, monohybrid & dihybrid Punnett squares, natural selection & biodiversity (OSN 2025), 10% trophic energy pyramids, and biotechnology.',
    overview: 'Why do inherited traits follow predictable mathematical ratios? Unite Grade 9 Cambridge Genetics & Ecology with real OSN IPA 2025 concepts: biodiversity levels, peppered-moth selection, biotic–abiotic interactions, and biotechnology.',
    objectives: [
      'Relate chromosomes, DNA, genes, dominant/recessive alleles, genotype, and phenotype.',
      'Predict F₁ and F₂ genotype and phenotype ratios in monohybrid and dihybrid crosses using Punnett squares.',
      'Analyse trophic energy transfer (10% rule), biotic–abiotic interactions, and the 3 levels of biodiversity.',
      'Distinguish conventional fermentation biotechnology from modern genetic engineering (recombinant insulin).'
    ],
    concepts: [
      {
        index: 'Concept 15.1',
        title: 'Genes, Alleles & Mendelian Punnett Squares',
        body: 'Each gene carries two alleles: homozygous dominant (AA), heterozygous (Aa), or homozygous recessive (aa).',
        bullets: [
          '<strong>Monohybrid (Aa × Aa):</strong> Genotype ratio <strong>1 AA : 2 Aa : 1 aa</strong> → Complete dominance Phenotype ratio <strong>3 : 1</strong>.',
          '<strong>Dihybrid (AaBb × AaBb):</strong> Classic Mendelian Phenotype ratio = <strong>9 : 3 : 3 : 1</strong>.'
        ]
      },
      {
        index: 'Concept 15.2',
        title: 'Natural Selection & Biodiversity (OSN-K 2025)',
        body: 'Individuals carrying traits better suited to their habitat survive and pass those advantageous alleles to offspring.',
        bullets: [
          '<strong>3 Biodiversity Levels (OSN-K 2025 #3):</strong> <em>Genetic</em> (pest-resistant maize varieties), <em>Species</em> (200 bird species), and <em>Ecosystem</em> (forest, river, marsh).',
          '<strong>Natural Selection (OSN-K 2025 #5):</strong> dark peppered moths survived better on soot-darkened bark against visual predators.'
        ]
      },
      {
        index: 'Concept 15.3',
        title: 'Ecosystem Energy Flow & The 10% Rule',
        body: 'Energy flows one way from Sun → Producers → Primary Consumers → Secondary Consumers → Apex Predators.',
        bullets: [
          '<strong>10% Rule (Lindeman):</strong> only ~10% of stored energy passes to the next trophic level; ~90% dissipates via respiration & movement.',
          '<strong>Biotic–Abiotic Interaction (OSN-K 2025 #2):</strong> grass (biotic) absorbing soil water & minerals (abiotic) for photosynthesis.'
        ]
      },
      {
        index: 'Concept 15.4',
        title: 'Conventional vs Modern Biotechnology',
        body: 'Harnessing living organisms and biological processes to manufacture useful products.',
        bullets: [
          '<strong>Conventional:</strong> <em>Rhizopus oryzae</em> (tempeh), <em>Saccharomyces cerevisiae</em> (bread), <em>Lactobacillus bulgaricus</em> (yoghurt).',
          '<strong>Modern:</strong> recombinant DNA inserting human insulin genes into <em>E. coli</em> bacterial plasmids.'
        ]
      }
    ],
    formula: {
      title: 'Mendelian Ratios & 10% Energy Pyramid',
      equation: 'F₂ Mono = 3 : 1  |  Dihybrid = 9 : 3 : 3 : 1  |  E_n = E₀ × (0.1)ⁿ',
      variables: [
        { symbol: 'AA / Aa / aa', desc: 'Homozygous dominant, Heterozygous, Homozygous recessive' },
        { symbol: 'E_n', desc: 'Available energy at trophic level n (kJ)' },
        { symbol: '2ⁿ', desc: 'Distinct gamete types from n heterozygous gene pairs' }
      ],
      example: 'Ecology Example: If producers capture 10,000 kJ, secondary consumers receive only 10,000 × 10% × 10% = 100 kJ!'
    },
    diagramTitle: 'Fig. 15.1 — Trophic Energy Pyramid (10% Rule)',
    misconception: {
      myth: '“A dominant allele is always the most common and healthiest trait in a population.”',
      truth: 'Dominant strictly means the allele <strong>masks the recessive allele</strong> in a heterozygote (Aa) — polydactyly (6 fingers) is dominant yet very rare!'
    },
    curiosity: {
      title: 'Your Body’s DNA Stretches Across the Solar System!',
      body: 'Unspooled end-to-end, the DNA inside your ~37 trillion cells spans tens of billions of kilometres — reaching Pluto and back!'
    }
  },

  /* ===================== CHEMISTRY (5 CHAPTERS) ===================== */
  'chem-matter': {
    number: 'Ch. 16',
    gradeLabel: 'Grade 7 · Stage 7',
    osnDomain: 'Matter & Separation',
    shortTitle: 'States of Matter & Separation',
    title: 'Particle Theory, Elements–Compounds–Mixtures & Separation Techniques',
    plateCaption: 'Solid–liquid–gas particle arrangements, classic glass distillation alembic, and paper chromatography.',
    summary: 'Master kinetic particle theory, physical vs chemical changes, elements–compounds–mixtures, and 5 separation techniques (filtration, crystallisation, distillation, sublimation, chromatography).',
    overview: 'Why does perfume diffuse rapidly across a classroom while an iron bar holds its shape? Cambridge Stage 7 Chemistry starts with the Particle Model and teaches precision separation methods used in real labs.',
    objectives: [
      'Describe particle arrangement, spacing, and motion in solids, liquids, and gases and during state changes.',
      'Distinguish Elements, Compounds, and Mixtures with examples and chemical formulae.',
      'Select the best separation method: filtration, crystallisation, simple/fractional distillation, sublimation, or paper chromatography.',
      'Calculate retention factor (R_f) values in paper chromatography to identify pure dyes vs mixtures.'
    ],
    concepts: [
      {
        index: 'Concept 16.1',
        title: 'Kinetic Particle Theory (Solid · Liquid · Gas)',
        body: 'All matter consists of tiny moving particles whose kinetic energy rises with temperature.',
        bullets: [
          '<strong>Solid:</strong> tightly packed in regular rows, vibrating in fixed positions → fixed shape & volume.',
          '<strong>Liquid:</strong> close together yet randomly arranged, sliding past each other → fixed volume, takes container shape.',
          '<strong>Gas:</strong> far apart, darting rapidly in all directions → easily compressed to fill any container.'
        ]
      },
      {
        index: 'Concept 16.2',
        title: 'Elements, Compounds & Mixtures',
        body: 'Classifying matter by atom types and chemical bonding.',
        bullets: [
          '<strong>Element:</strong> 1 type of atom only (Fe, O₂, Au). <strong>Compound:</strong> ≥ 2 elements chemically bonded in fixed ratios (H₂O, NaCl) with brand-new properties!',
          '<strong>Mixture:</strong> physically combined with no new bonds; variable ratios and easily separated physically.'
        ]
      },
      {
        index: 'Concept 16.3',
        title: 'Laboratory Separation Techniques (Cambridge)',
        body: 'Choose the right apparatus based on physical property differences (particle size, boiling point, solubility).',
        bullets: [
          '<strong>Filtration:</strong> removes insoluble solids (sand + water). <strong>Crystallisation:</strong> recovers dissolved solids (salt from brine).',
          '<strong>Distillation:</strong> separates liquids by <em>boiling-point differences</em> (ethanol 78 °C & water 100 °C). <strong>Sublimation:</strong> purifies iodine/camphor.'
        ]
      },
      {
        index: 'Concept 16.4',
        title: 'Paper Chromatography & R_f Value',
        body: 'Separates dissolved inks/dyes based on differing solubilities in the mobile solvent phase vs paper stationary phase.',
        bullets: [
          '<strong>R_f = distance travelled by dye / distance travelled by solvent front</strong> (always between 0 and 1!).',
          'A pure substance yields exactly <strong>1 spot</strong>; a mixture separates into 2 or more distinct spots.'
        ]
      }
    ],
    formula: {
      title: 'Chromatography Retention Factor (R_f)',
      equation: 'R_f = d_spot / d_solvent   (0 < R_f < 1)',
      variables: [
        { symbol: 'd_spot', desc: 'Distance from pencil baseline to centre of dye spot (cm)' },
        { symbol: 'd_solvent', desc: 'Distance from pencil baseline to solvent front (cm)' },
        { symbol: 'Pencil line', desc: 'Always draw baseline in graphite pencil (insoluble in water/solvent!)' }
      ],
      example: 'Cambridge Example: A blue spot travels 4.5 cm while the solvent front reaches 9.0 cm → R_f = 4.5 / 9.0 = 0.50!'
    },
    diagramTitle: 'Fig. 16.1 — Solid, Liquid & Gas Particle Arrangement',
    misconception: {
      myth: '“When ice melts into liquid water, the individual water particles themselves melt and grow larger.”',
      truth: 'Water molecules (H₂O) themselves <strong>never melt or change size</strong> — heating simply supplies kinetic energy to overcome rigid attractions so molecules slide past each other!'
    },
    curiosity: {
      title: 'Why Must Chromatography Baselines Be Drawn in Pencil?',
      body: 'Ink from a pen would dissolve and travel up the paper with the solvent, ruining your test. Graphite pencil is completely insoluble and stays anchored!'
    }
  },

  'chem-atoms': {
    number: 'Ch. 17',
    gradeLabel: 'Grade 8–9 · Stage 8–9',
    osnDomain: 'Atomic Structure & Bonding',
    shortTitle: 'Atoms, Periodic Table & Bonding',
    title: 'Atomic Structure (p⁺, n⁰, e⁻), Electron Shells, Periodic Table & Bonding',
    plateCaption: 'Bohr electron shell model (2, 8, 8) orbiting a proton–neutron nucleus alongside ionic crystal geometry.',
    summary: 'Master subatomic particles (protons, neutrons, electrons), atomic & mass numbers, electron shells (elements 1–20), Periodic Table groups & periods, and ionic vs covalent bonding.',
    overview: 'Why does sodium fizz violently in water while neon stays utterly inert? The secret lies in outer-shell valence electrons! Unlock the Periodic Table and chemical bonding the Cambridge way.',
    objectives: [
      'Calculate protons, electrons, and neutrons in atoms and ions from Atomic Number (Z) and Mass Number (A).',
      'Write electronic configurations (2, 8, 8 rule) for elements 1–20 and identify their Periodic Table Group & Period.',
      'Explain key trends across Group 1 (Alkali Metals), Group 7 (Halogens), and Group 0 (Noble Gases).',
      'Distinguish Ionic Bonding (electron transfer between metal & non-metal) from Covalent Bonding (electron sharing).'
    ],
    concepts: [
      {
        index: 'Concept 17.1',
        title: 'Protons, Neutrons & Electrons (Nuclear Notation)',
        body: 'The tiny central nucleus holds positive protons (+) and neutral neutrons (0), orbited by negative electrons (−).',
        bullets: [
          '<strong>Atomic Number (Z)</strong> = number of Protons (= Electrons in a neutral atom).',
          '<strong>Mass Number (A)</strong> = Protons + Neutrons → hence <strong>Neutrons = A − Z</strong>!',
          '<strong>Isotopes:</strong> atoms of the same element (same Z) with different neutron counts (e.g. Carbon-12 & Carbon-14).'
        ]
      },
      {
        index: 'Concept 17.2',
        title: 'Electron Shells & The Periodic Table',
        body: 'For elements Z = 1 to 20, electron shells fill sequentially up to <strong>2, 8, 8, 2</strong>.',
        bullets: [
          '<strong>Number of occupied shells</strong> = <strong>Period</strong> (horizontal row).',
          '<strong>Outer valence electrons</strong> = <strong>Group</strong> (vertical column) — governing chemical reactivity! E.g. Sodium (Z=11 → 2, 8, 1) → Period 3, Group 1.'
        ]
      },
      {
        index: 'Concept 17.3',
        title: 'Ionic Bonding (Metal + Non-Metal)',
        body: 'Atoms react to achieve full, Noble-Gas-like outer electron shells (octet 8 / duplet 2).',
        bullets: [
          '<strong>Electron Transfer:</strong> Metals lose electrons → positive <em>Cations (+)</em>; Non-metals gain electrons → negative <em>Anions (−)</em>.',
          'Example NaCl: Na (2,8,1) gives 1 e⁻ → Na⁺ (2,8); Cl (2,8,7) gains 1 e⁻ → Cl⁻ (2,8,8) → strong electrostatic bond!'
        ]
      },
      {
        index: 'Concept 17.4',
        title: 'Covalent Bonding (Non-Metal + Non-Metal)',
        body: 'Two non-metal atoms achieve full outer shells by <strong>sharing pairs of electrons</strong>.',
        bullets: [
          'Examples: <strong>H₂O</strong> (2 single bonds), <strong>CO₂</strong> (double bonds O=C=O), <strong>CH₄</strong> (methane), and <strong>N₂</strong> (triple bond).'
        ]
      }
    ],
    formula: {
      title: 'Atomic Notation, Neutrons & Shell Rules',
      equation: 'p⁺ = Z  |  n⁰ = A − Z  |  Shells: 2 · 8 · 8 · 2',
      variables: [
        { symbol: 'Z', desc: 'Atomic Number — element identity (proton count)' },
        { symbol: 'A', desc: 'Mass Number — total protons + neutrons in nucleus' },
        { symbol: 'Ion X⁺ / X⁻', desc: 'Cation (+) loses electrons; Anion (−) gains electrons' }
      ],
      example: 'Cambridge Example: Chlorine-35 (Z = 17, A = 35) has 17 protons, 18 neutrons (35−17), shells 2, 8, 7 → Group 7, Period 3!'
    },
    diagramTitle: 'Fig. 17.1 — Bohr Electron Shells of Sodium (₁₁Na: 2, 8, 1)',
    misconception: {
      myth: '“When an atom forms a positive ion (e.g. Na⁺), it gains an extra proton.”',
      truth: 'Protons inside the nucleus NEVER change during chemical reactions! Na⁺ forms when Sodium <strong>loses 1 negative electron (−)</strong>, leaving a +1 net charge.'
    },
    curiosity: {
      title: '99.999999999999% of Every Atom Is Empty Space!',
      body: 'If an atomic nucleus were scaled up to a marble at the centre of a football pitch, its outermost electrons would orbit out beyond the stadium stands!'
    }
  },

  'chem-acids': {
    number: 'Ch. 18',
    gradeLabel: 'Grade 7–8 · Stage 7–8',
    osnDomain: 'Acids, Alkalis & Salts',
    shortTitle: 'Acids, Alkalis & pH Scale',
    title: 'Acids, Alkalis, Universal Indicators, pH Scale & Neutralisation',
    plateCaption: 'Universal indicator pH 1–14 colour spectrum in glass Erlenmeyer flasks alongside a neutralisation burette.',
    summary: 'Master acids (H⁺ ions) vs alkalis (OH⁻ ions), litmus & universal indicators (pH 0–14), neutralisation forming salt + water, and real-world antacids & soil chemistry.',
    overview: 'From tart lemon juice to alkaline soap and stomach antacids, acid–base chemistry surrounds us daily. Master the logarithmic pH scale, salt naming rules, and acid reactions with metals and carbonates.',
    objectives: [
      'Identify acids (pH < 7, H⁺ ions, turn blue litmus red) and alkalis (pH > 7, OH⁻ ions, turn red litmus blue).',
      'Interpret Universal Indicator colours (red → yellow → green pH 7 → blue → purple) and natural indicators (red cabbage).',
      'Write balanced neutralisation equations: Acid + Alkali → Salt + Water (e.g. HCl + NaOH → NaCl + H₂O).',
      'Explain everyday neutralisation: antacids (Mg(OH)₂), agricultural liming of acidic soil, and alkaline toothpaste.'
    ],
    concepts: [
      {
        index: 'Concept 18.1',
        title: 'The pH Scale (0–14) & Universal Indicator',
        body: 'The pH scale measures acidity or alkalinity based on hydrogen ion (H⁺) concentration.',
        bullets: [
          '<strong>pH 0–3 (Red/Orange):</strong> Strong Acid (stomach HCl, battery H₂SO₄). <strong>pH 4–6 (Yellow):</strong> Weak Acid (vinegar, citrus).',
          '<strong>pH 7 (Green):</strong> Neutral (pure water, NaCl solution).',
          '<strong>pH 8–11 (Blue):</strong> Weak Alkali (baking soda, soap). <strong>pH 12–14 (Purple):</strong> Strong Alkali (NaOH, drain cleaner).'
        ]
      },
      {
        index: 'Concept 18.2',
        title: 'Litmus Paper & Natural Indicators',
        body: 'Litmus tells acid vs alkali, whereas Universal Indicator reveals exact <em>strength</em> along pH 0–14.',
        bullets: [
          '<strong>Quick Litmus Rule:</strong> Acid turns litmus <strong>Red</strong>; Alkali/Base turns litmus <strong>Blue</strong>!',
          '<strong>Red Cabbage Extract:</strong> turns pink-red in acids, violet in neutral water, and green/yellow in alkalis.'
        ]
      },
      {
        index: 'Concept 18.3',
        title: 'Neutralisation & Naming Salts (Cambridge)',
        body: 'Mixing exact amounts of acid and alkali combines H⁺ and OH⁻ ions into neutral water (H₂O)!',
        bullets: [
          '<strong>Hydrochloric acid (HCl)</strong> → forms <strong>Chloride</strong> salts (NaCl).',
          '<strong>Sulfuric acid (H₂SO₄)</strong> → <strong>Sulfate</strong> salts (MgSO₄). <strong>Nitric acid (HNO₃)</strong> → <strong>Nitrate</strong> salts (KNO₃).'
        ]
      },
      {
        index: 'Concept 18.4',
        title: 'Acid + Metal & Acid + Carbonate Gas Tests',
        body: 'Two signature Cambridge practical reactions producing distinct gases:',
        bullets: [
          '<strong>Acid + Metal → Salt + Hydrogen (H₂):</strong> lighted splint produces a <em>squeaky pop</em>!',
          '<strong>Acid + Carbonate → Salt + Water + CO₂:</strong> turns clear <em>limewater</em> milky cloudy!'
        ]
      }
    ],
    formula: {
      title: 'Core Neutralisation & Ionic Equation',
      variables: [
        { symbol: 'H⁺', desc: 'Hydrogen ions making solutions acidic (pH < 7)' },
        { symbol: 'OH⁻', desc: 'Hydroxide ions making solutions alkaline (pH > 7)' },
        { symbol: 'ΔpH = 1', desc: 'Each 1-unit drop in pH means 10× higher acidity!' }
      ],
      example: 'Cambridge Example: Excess stomach acid (HCl) neutralised by milk of magnesia: 2HCl + Mg(OH)₂ → MgCl₂ + 2H₂O!'
    },
    diagramTitle: 'Fig. 18.1 — Universal Indicator Colour Spectrum (pH 1–14)',
    misconception: {
      myth: '“Only strong acids are corrosive and hazardous, whereas strong alkalis like NaOH are harmless.”',
      truth: 'Strong alkalis (pH 13–14 such as sodium hydroxide) are <strong>just as corrosive and dangerous</strong> to skin and eyes as strong acids!'
    },
    curiosity: {
      title: 'Hydrangea Flowers Act as Living Soil pH Indicators!',
      body: 'Hydrangea shrubs bloom bright <strong>blue</strong> in acidic soils (pH < 6) and shift to <strong>pink</strong> when grown in alkaline soils (pH > 7)!'
    }
  },

  'chem-reactivity': {
    number: 'Ch. 19',
    gradeLabel: 'Grade 8–9 · Stage 8–9',
    osnDomain: 'Reactivity Series & Corrosion',
    shortTitle: 'Reactivity Series & Corrosion',
    title: 'Metal Reactivity Series, Displacement Reactions, Ore Extraction & Rust Prevention',
    plateCaption: 'Metal reactivity ladder from Potassium to Gold, copper(II) sulfate displacement, and corrosion protection.',
    summary: 'Master the Metal Reactivity Series (K to Au), displacement reactions, ore extraction (electrolysis vs carbon reduction), and iron rusting & sacrificial protection.',
    overview: 'Why do sunken gold coins gleam for centuries while iron nails rust away and potassium ignites on cold water? Cambridge Stage 8–9 unveils the Metal Reactivity Series, displacement predictions, ore extraction, and rust prevention.',
    objectives: [
      'Order the Metal Reactivity Series (K–Na–Ca–Mg–Al–[C]–Zn–Fe–[H]–Cu–Ag–Au) from reactions with cold water, steam, and dilute acid.',
      'Predict whether a displacement reaction will occur between a solid metal and an aqueous metal salt solution.',
      'Select ore extraction methods: electrolysis (above Carbon) vs carbon reduction in a blast furnace (below Carbon).',
      'State the two essential conditions for iron rusting (water + oxygen) and explain barrier methods, galvanising, and sacrificial protection.'
    ],
    concepts: [
      {
        index: 'Concept 19.1',
        title: 'The Metal Reactivity Series',
        body: 'Metals are ranked by how readily they lose electrons to form positive ions — higher metals react far more vigorously!',
        bullets: [
          '<strong>Cambridge Order:</strong> <strong>K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; [Carbon] &gt; Zn &gt; Fe &gt; [Hydrogen] &gt; Cu &gt; Ag &gt; Au</strong>.',
          '<strong>Reaction Patterns:</strong> K, Na, Ca react rapidly with <em>cold water</em>; Mg–Fe fizz with <em>dilute acid</em> producing H₂ gas; Cu, Ag, Au (below H) show <strong>no reaction</strong> with dilute acid!'
        ]
      },
      {
        index: 'Concept 19.2',
        title: 'Displacement Reactions',
        body: 'A <strong>more reactive metal</strong> always displaces a <strong>less reactive metal</strong> from its aqueous salt solution or metal oxide.',
        bullets: [
          '<strong>Reaction Occurs:</strong> <strong>Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</strong> — blue solution fades to pale green as reddish-brown copper deposits on the iron!',
          '<strong>No Reaction:</strong> Cu + ZnSO₄ → <em>No reaction</em> because Copper sits below Zinc in the reactivity series.'
        ]
      },
      {
        index: 'Concept 19.3',
        title: 'Extracting Metals From Ores (Electrolysis vs Carbon)',
        body: '<strong>Carbon [C]</strong> sits between Aluminium and Zinc, dividing industrial extraction into two main routes.',
        bullets: [
          '<strong>Above Carbon (K, Na, Ca, Mg, Al):</strong> oxide bonds are too strong → extracted via energy-intensive molten <strong>Electrolysis</strong>.',
          '<strong>Below Carbon (Zn, Fe, Cu):</strong> heated with coke/carbon in a blast furnace (<em>2Fe₂O₃ + 3C → 4Fe + 3CO₂</em>). Gold (Au) occurs <em>native (uncombined)</em> in nature!'
        ]
      },
      {
        index: 'Concept 19.4',
        title: 'Rusting of Iron (Corrosion) & Galvanising',
        body: 'Rust is flaky brown hydrated iron(III) oxide that forms <strong>only when BOTH Water (H₂O) AND Oxygen (O₂) are present</strong> (accelerated by salt & acid rain).',
        bullets: [
          '<strong>Barrier Methods:</strong> painting, oiling/greasing, plastic coating, or alloying into <em>stainless steel</em>.',
          '<strong>Galvanising & Sacrificial Protection:</strong> coating iron with <strong>Zinc (Zn)</strong> or bolting Magnesium blocks onto ship hulls — because Zn/Mg is more reactive, it <em>corrodes preferentially</em> even if scratched!'
        ]
      }
    ],
    formula: {
      title: 'Displacement Rule & Rusting Equation',
      equation: 'A + BX → AX + B  (if A > B)   |   4Fe + 3O₂ + xH₂O → 2Fe₂O₃·xH₂O',
      variables: [
        { symbol: 'A > B', desc: 'Metal A ranks higher than Metal B in the Reactivity Series' },
        { symbol: 'CuSO₄(aq)', desc: 'Blue copper(II) sulfate solution — fades as Cu²⁺ ions are displaced' },
        { symbol: 'Galvanising', desc: 'Zinc (Zn) coating provides both barrier and sacrificial protection' }
      ],
      example: 'Cambridge Example: Dipping Magnesium ribbon into blue CuSO₄ → Mg > Cu, so Mg + CuSO₄ → MgSO₄ (colourless) + Cu (red-brown solid) + heat!'
    },
    diagramTitle: 'Fig. 19.1 — Metal Reactivity Ladder & Extraction Methods',
    misconception: {
      myth: '“Iron can still rust underwater without dissolved oxygen, and a scratch in galvanised zinc makes the iron underneath rust immediately.”',
      truth: 'Rusting strictly requires <strong>both water AND oxygen</strong> (boiled water sealed under oil prevents rusting!). And if galvanised steel is scratched, <strong>Zinc (Zn) is more reactive than Iron (Fe)</strong> so Zn oxidises sacrificially first, protecting the exposed iron!'
    },
    curiosity: {
      title: 'Why Do Shipwreck Gold Coins Stay Shiny for Millennia?',
      body: 'Gold (Au) sits at the bottom of the Reactivity Series and refuses to react with seawater or oxygen — the polar opposite of Potassium (K), which erupts in a lilac flame the instant it touches cold water!'
    }
  },

  'chem-reactions': {
    number: 'Ch. 20',
    gradeLabel: 'Grade 9 · Stage 8–9',
    osnDomain: 'Reactions & Kinetics',
    shortTitle: 'Chemical Reactions & Rates',
    title: 'Conservation of Mass, Balancing Equations, Energy Changes & Reaction Rates',
    plateCaption: 'Mass conservation, collision theory particles, activation energy profiles, and laboratory catalysts.',
    summary: 'Master Lavoisier’s Law of Conservation of Mass, balancing chemical equations, exothermic vs endothermic reactions, collision theory & 4 rate factors, and food additives.',
    overview: 'In every chemical reaction, atoms are never created or destroyed — only rearranged into new bonds! Master equation balancing, temperature energy profiles, and controlling reaction speeds via Collision Theory.',
    objectives: [
      'Apply Conservation of Mass (Lavoisier) to predict reactant or product masses in closed and open vessels.',
      'Balance chemical symbol equations using coefficients without ever altering chemical subscripts.',
      'Distinguish Exothermic reactions (release heat, temperature rises) from Endothermic reactions (absorb heat, temperature drops).',
      'Explain all 4 factors affecting reaction rate (temperature, concentration, surface area, catalyst) via Collision Theory.'
    ],
    concepts: [
      {
        index: 'Concept 20.1',
        title: 'Law of Conservation of Mass (Lavoisier)',
        body: 'Total mass of reactants entering a reaction always equals total mass of products formed.',
        bullets: [
          '<strong>Why does mass seem to drop in an open flask?</strong> A gaseous product (e.g. CO₂) escaped into the air!',
          '<strong>Why does burning magnesium gain mass?</strong> Magnesium atoms chemically bonded with airborne <em>Oxygen (O₂)</em> to form MgO!'
        ]
      },
      {
        index: 'Concept 20.2',
        title: 'Balancing Symbol Equations',
        body: 'Every element must have the exact same atom count on both sides of the reaction arrow.',
        bullets: [
          '<strong>Golden Rule:</strong> adjust only <strong>big coefficients</strong> in front of formulae — NEVER alter small subscripts!',
          'Examples: <strong>2Mg + O₂ → 2MgO</strong> | <strong>CH₄ + 2O₂ → CO₂ + 2H₂O</strong>.'
        ]
      },
      {
        index: 'Concept 20.3',
        title: 'Exothermic vs Endothermic Reactions',
        body: 'Breaking bonds absorbs energy; forming new bonds releases energy.',
        bullets: [
          '<strong>Exothermic (heat exits):</strong> transfers thermal energy to surroundings → thermometer <strong>RISES</strong> (combustion, neutralisation, respiration).',
          '<strong>Endothermic (heat enters):</strong> absorbs energy from surroundings → thermometer <strong>DROPS</strong> (photosynthesis, thermal decomposition, instant cold packs).'
        ]
      },
      {
        index: 'Concept 20.4',
        title: 'Collision Theory & 4 Factors Affecting Rate',
        body: 'Particles react only when they collide with at least the minimum Activation Energy (E_a).',
        bullets: [
          '<strong>Higher Temperature:</strong> faster particles → more frequent AND more energetic collisions.',
          '<strong>Higher Concentration / Powdered Solid (larger Surface Area):</strong> sharper collision frequency.',
          '<strong>Catalyst:</strong> offers an alternative reaction pathway with <em>lower activation energy</em> without being used up!'
        ]
      }
    ],
    formula: {
      title: 'Conservation of Mass & Mean Rate of Reaction',
      equation: 'Σm_reactants = Σm_products   |   Rate = ΔProduct / Δt',
      variables: [
        { symbol: 'Rate', desc: 'Mean rate (cm³/s for gas volume or g/s for mass loss)' },
        { symbol: 'E_a', desc: 'Minimum activation energy needed for a successful collision' },
        { symbol: 'Catalyst', desc: 'Lowers E_a without changing final total product yield' }
      ],
      example: 'Cambridge Example: If 60 cm³ of H₂ gas forms in 30 s, mean reaction rate = 60 / 30 = 2.0 cm³/s!'
    },
    diagramTitle: 'Fig. 20.1 — Rate Curve: Fine Powder (Fast) vs Large Lumps (Slow)',
    misconception: {
      myth: '“Adding a catalyst or heating a reaction creates a larger total volume of product gas.”',
      truth: 'Catalysts and higher temperatures only <strong>reach the finish line faster</strong> — the final total product yield stays identical unless you add more limiting reactant!'
    },
    curiosity: {
      title: 'Catalase Enzyme in Your Liver Breaks Down 40 Million Molecules Every Second!',
      body: 'This biological catalyst converts toxic hydrogen peroxide (H₂O₂) into harmless water and oxygen millions of times faster than an uncatalysed reaction!'
    }
  }
};
