/* ==========================================================================
   Complete English Translations — All 68 Tiered Cambridge & OSN Quiz Questions
   ========================================================================== */

export const QUIZZES_EN = {
  'q1-c1': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'Which pair correctly matches a physical quantity with its base SI unit?',
    options: ['Mass — gram (g)', 'Length — centimetre (cm)', 'Time — second (s)', 'Weight — kilogram (kg)'],
    hint: 'Recall the universal SI base units used in international physics laboratories.',
    explanation: 'The SI base unit of time is the second (s). Mass uses kilogram (kg), length uses metre (m), and weight uses newton (N).',
    examinerTip: 'Examiner’s Note: Students often mistake gram (g) or centimetre (cm) for SI base units. Always remember: kg, m, s, A, K.'
  },
  'q1-c2': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'How should your eye be positioned when reading a ruler or measuring cylinder to avoid parallax error?',
    options: [
      'Looking obliquely from above toward zero',
      'Looking perpendicularly (at 90°) level with the scale marking',
      'Standing as far back from the instrument as possible',
      'Closing both eyes and estimating the value'
    ],
    hint: 'Parallax error arises from an apparent shift in scale position when viewed at an angle.',
    explanation: 'Your line of sight must be perpendicular (90°) directly opposite the scale mark to prevent optical parallax shift.',
    examinerTip: 'For water in a measuring cylinder, always read the bottom of the concave meniscus at eye level.'
  },
  'q1-e1': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'A student times a falling ball four times: 1.24 s, 1.26 s, 2.15 s, and 1.25 s. What is the most appropriate mean to report under Cambridge standards?',
    context: 'Trial data: Run 1 = 1.24 s | Run 2 = 1.26 s | Run 3 = 2.15 s | Run 4 = 1.25 s',
    options: [
      '1.48 s (averaging all 4 readings)',
      '1.25 s (excluding the anomalous result 2.15 s)',
      '1.26 s (taking the middle reading)',
      '2.15 s (taking the highest reading)'
    ],
    hint: 'Check whether one trial lies far outside the tight cluster (anomalous result) before averaging.',
    explanation: '2.15 s is an anomalous outlier far from 1.24–1.26 s. Exclude it first: mean = (1.24 + 1.26 + 1.25) / 3 = 1.25 s.',
    examinerTip: 'Spotting and excluding anomalous results before computing the mean earns full marks in Cambridge Checkpoint!'
  },
  'q1-e2': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'Alya investigates whether hanging mass affects the extension of a spring. Which set of variables ensures a valid fair test?',
    options: [
      'Independent: spring type | Dependent: mass | Control: initial length',
      'Independent: hanging mass | Dependent: spring extension | Control: same spring',
      'Independent: extension | Dependent: mass | Control: ruler',
      'Independent: room temperature | Dependent: spring type | Control: mass'
    ],
    hint: 'Independent = what the experimenter changes; Dependent = what is measured as the outcome.',
    explanation: 'Alya deliberately changes the hanging mass (independent variable), measures the resulting extension (dependent variable), and keeps the same spring (control variable).',
    examinerTip: 'Memory aid: I change the Independent variable; I measure the Dependent variable; I Keep Control variables Constant.'
  },
  'q1-ch1': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'An empty digital balance reads "+0.4 g". A student weighs a coin 3 times without zeroing it and obtains 12.4 g, 12.4 g, and 12.4 g. Which scientific evaluation is most accurate?',
    context: 'The factory-certified true mass of the coin is exactly 12.0 g.',
    options: [
      'Both accurate and precise because every trial gave the same reading.',
      'Precise but inaccurate due to a +0.4 g systematic zero error.',
      'Accurate but imprecise because readings repeated.',
      'Neither precise nor accurate because the balance is broken.'
    ],
    hint: 'Distinguish repeatability among trials (precision) from closeness to the true value 12.0 g (accuracy).',
    explanation: 'All three readings agree tightly (high PRECISION), yet all sit +0.4 g off the true 12.0 g mass due to zero error (low ACCURACY). Fix by pressing Tare/Zero or subtracting 0.4 g.',
    examinerTip: 'Distinguishing accuracy vs precision under zero error is a favourite Cambridge Lower Secondary Checkpoint question.'
  },
  'q1-ch2': {
    unitLabel: 'Ch. 01 · Measurement',
    question: 'What is the best scientific strategy to measure the thickness of ONE sheet of printer paper accurately using an ordinary millimetre ruler?',
    options: [
      'Estimate 1 sheet using a magnifying glass.',
      'Measure the thickness of a tightly stacked pile of 100 sheets, then divide by 100.',
      'Measure 1 single sheet 100 separate times with the same ruler.',
      'Fold 1 sheet twice and multiply the reading by 2.'
    ],
    hint: 'A 1 mm ruler cannot resolve ~0.1 mm directly. How can you scale up the quantity so percentage uncertainty shrinks?',
    explanation: 'One sheet (~0.1 mm) is smaller than the ruler’s 1 mm resolution. Measuring 100 stacked sheets (~10 mm) and dividing by 100 divides the reading uncertainty by 100!',
    examinerTip: 'This "measure many and divide" method also applies to pendulum periods (time 10 swings, then divide by 10).'
  },
  'q1-c3': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'Which group below consists ENTIRELY of SI Base Quantities?',
    options: [
      'Length, Mass, Time, Temperature, and Electric Current',
      'Length, Area, Volume, Mass, and Time',
      'Mass, Weight, Force, Energy, and Temperature',
      'Speed, Acceleration, Density, and Pressure'
    ],
    hint: 'Recall the 7 independent SI Base Quantities not derived from any other quantities.',
    explanation: 'The 7 SI Base Quantities are Length (m), Mass (kg), Time (s), Temperature (K), Electric Current (A), Luminous Intensity (cd), and Amount of Substance (mol). Area, Volume, Weight, Force, Speed, and Density are Derived Quantities.',
    examinerTip: 'Watch out for Mass vs Weight: Mass (kg) is a Base Quantity, whereas Weight (N) is a Derived Quantity!'
  },
  'q1-c4': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'What are the official SI base units for Temperature and Electric Current respectively?',
    options: ['degree Celsius (°C) and volt (V)', 'kelvin (K) and ampere (A)', 'fahrenheit (°F) and watt (W)', 'kelvin (K) and ohm (Ω)'],
    hint: 'School labs often use °C, but the official SI thermodynamic scale starts at absolute zero.',
    explanation: 'The SI unit of Temperature is the kelvin (K), and the SI unit of Electric Current is the ampere (A).',
    examinerTip: 'Note the notation: kelvin is written "K" without a degree symbol (°).'
  },
  'q1-e3': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'A high-speed train travels at 108 km/h. What is its speed in standard SI units (m/s)?',
    context: '1 km = 1,000 m  |  1 hour = 3,600 s',
    options: ['10.8 m/s', '30 m/s', '36 m/s', '388.8 m/s'],
    hint: 'Convert km to m (× 1,000) and hours to seconds (÷ 3,600), or simply divide km/h by 3.6.',
    explanation: '108 km/h = (108 × 1,000 m) / 3,600 s = 30 m/s. Quick rule: 108 ÷ 3.6 = 30 m/s.',
    examinerTip: 'Speed is a Derived Quantity formed from Length (m) divided by Time (s).'
  },
  'q1-e4': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'Density is defined as mass divided by volume (ρ = m / V). Which base quantities compose Density, and what is its SI unit?',
    options: [
      'Mass and Length → SI unit kg/m³',
      'Mass and Time → SI unit kg/s',
      'Weight and Area → SI unit N/m²',
      'Length and Temperature → SI unit m/K'
    ],
    hint: 'Volume derives from length × width × height (m × m × m = m³).',
    explanation: 'Since volume derives from length (m³), Density (ρ = m / V) derives from Mass (kg) and Length (m), giving SI unit kg/m³.',
    examinerTip: 'Labs often quote g/cm³, but SI answers require kg/m³ (1 g/cm³ = 1,000 kg/m³).'
  },
  'q1-ch3': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'A cubical aquarium has side length 50 cm. What is its volume in standard SI units (m³)?',
    context: 'Cube volume: V = s × s × s  |  1 m = 100 cm',
    options: ['125,000 m³', '1,250 m³', '0.125 m³', '12.5 m³'],
    hint: 'Convert 50 cm to metres (0.5 m) BEFORE cubing to avoid the classic 100 vs 1,000,000 trap!',
    explanation: 'Convert first: s = 50 cm = 0.5 m. Then V = 0.5 × 0.5 × 0.5 = 0.125 m³ (equivalent to 125,000 cm³ ÷ 1,000,000).',
    examinerTip: 'Famous trap: 1 m = 100 cm, but 1 m² = 10,000 cm² and 1 m³ = 1,000,000 cm³!'
  },
  'q1-ch4': {
    unitLabel: 'Ch. 01 · Quantities & Units',
    question: 'In SI base units, Force (1 N) equals kg·m/s². Given Work/Energy (Joule) = Force × Distance, what is 1 Joule (J) expressed in SI base units?',
    context: '1 N = 1 kg·m/s²  |  Energy (J) = Force (N) × Distance (m)',
    options: ['kg·m/s', 'kg·m²/s²', 'kg·m²/s³', 'kg/m·s²'],
    hint: 'Multiply the base units of Force (kg·m/s²) by Distance (m).',
    explanation: '1 J = 1 N × 1 m = (kg·m/s²) × m = kg·m²/s². Special named units like Newton and Joule are built entirely from Mass, Length, and Time.',
    examinerTip: 'Breaking derived units down into base SI units (dimensional analysis) is an essential Olympiad & IGCSE skill!'
  },

  /* ===================== UNIT 2: GRAVITY & FORCES ===================== */
  'q2-c1': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'Which statement correctly distinguishes mass from weight?',
    options: [
      'Mass is measured in newtons, while weight is measured in kilograms.',
      'Mass is gravitational pull, while weight is the amount of matter.',
      'Mass is the amount of matter (kg), while weight is the gravitational force on an object (N).',
      'Both mass and weight change when travelling to the Moon.'
    ],
    hint: 'Remember: mass stays constant everywhere; weight depends on local gravity.',
    explanation: 'Mass measures the amount of matter in kilograms (kg) and stays constant across the universe. Weight is the gravitational force pulling on that mass in newtons (N).',
    examinerTip: 'Never write kilograms (kg) as the unit of weight on a Cambridge exam — always use N (newtons).'
  },
  'q2-c2': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A book rests stationary on a flat table. Its weight pulls downward with 15 N. What is the magnitude and direction of the normal contact force exerted by the table?',
    options: ['0 N because the book is stationary', '15 N upward (balanced forces)', '15 N downward', '30 N upward'],
    hint: 'For an object to remain at rest, opposing forces must be balanced (resultant force = 0 N).',
    explanation: 'The table pushes upward with a contact force of exactly 15 N, balancing the 15 N downward weight.',
    examinerTip: 'On force diagrams, draw both arrows identical in length to indicate balanced forces.'
  },
  'q2-e1': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'An astronaut has a mass of 75 kg on Earth. Given Mars gravitational field strength g = 3.7 N/kg, what are the astronaut’s mass and weight on Mars?',
    context: 'Formula: W = m × g',
    options: [
      'Mass = 75 kg, Weight = 277.5 N',
      'Mass = 27.75 kg, Weight = 277.5 N',
      'Mass = 75 kg, Weight = 750 N',
      'Mass = 277.5 kg, Weight = 75 N'
    ],
    hint: 'Does mass change on Mars? Then multiply mass by Mars g.',
    explanation: 'Mass stays 75 kg anywhere in space. Weight on Mars = 75 kg × 3.7 N/kg = 277.5 N.',
    examinerTip: 'Always show equation, substitution, and final unit (N) to guarantee full method marks.'
  },
  'q2-e2': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A 5 kg bowling ball and a 0.002 kg feather are dropped simultaneously from 2 m inside an Earth vacuum chamber. What is observed?',
    options: [
      'The bowling ball lands much sooner because its mass is greater.',
      'Both float in mid-air because there is no gravity in a vacuum.',
      'Both accelerate identically and hit the bottom at the exact same instant.',
      'The feather lands sooner because it is lighter.'
    ],
    hint: 'Inside a vacuum chamber on Earth, is Earth’s gravity still present? Is air resistance present?',
    explanation: 'Gravity still acts inside a vacuum! With zero air resistance, every object experiences the exact same free-fall acceleration.',
    examinerTip: 'Classic misconception: vacuum means NO AIR, never NO GRAVITY!'
  },
  'q2-ch1': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A space probe lands on mystery planet X. A newtonmeter shows a rock sample weighs 62 N there. On Earth (g = 10 N/kg), the same rock weighed 25 N. What is g on planet X?',
    context: 'Data: W_Earth = 25 N (g_Earth = 10 N/kg) | W_PlanetX = 62 N',
    options: ['15.5 N/kg', '24.8 N/kg', '4.0 N/kg', '2.5 N/kg'],
    hint: 'Step 1: Find the rock’s mass from Earth data (m = W / g). Step 2: Calculate g_X = W_X / m.',
    explanation: 'Step 1: m = 25 / 10 = 2.5 kg. Step 2: Mass remains 2.5 kg on planet X → g_X = 62 / 2.5 = 24.8 N/kg (close to Jupiter!).',
    examinerTip: 'Multi-step planetary questions always link through constant mass m!'
  },
  'q2-ch2': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A car cruises along a flat motorway at a CONSTANT speed of 80 km/h while the engine exerts 1,800 N forward thrust. What total friction + air resistance opposes its motion?',
    options: [
      '0 N because the car is moving forward',
      'Less than 1,800 N so the car keeps moving forward',
      'Exactly 1,800 N backward so forces are balanced',
      'More than 1,800 N to prevent speeding up'
    ],
    hint: 'Notice the keyword "CONSTANT speed" (neither accelerating nor decelerating).',
    explanation: 'Constant speed means zero acceleration → resultant force = 0 N (balanced forces). Thus total backward drag equals exactly 1,800 N.',
    examinerTip: 'Balanced forces do NOT only mean stationary — they also describe constant-velocity motion!'
  },
  'q2-c3': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'Which of the following is a non-contact force?',
    options: [
      'Friction between bicycle tyres and asphalt',
      'Air resistance slowing down a parachute',
      'Earth’s gravitational pull on a falling apple',
      'A hand pushing open a classroom door'
    ],
    hint: 'Non-contact forces act across empty space without physical touching.',
    explanation: 'Gravity (alongside magnetic and electrostatic forces) acts at a distance without physical contact. Friction, drag, and pushes require contact.',
    examinerTip: 'Cambridge exams frequently ask you to sort forces into Contact vs Non-Contact.'
  },
  'q2-c4': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'Which laboratory instrument measures force or weight directly in newtons (N)?',
    options: ['Beam balance', 'Newtonmeter (spring forcemeter)', 'Digital stopwatch', 'Millimetre ruler'],
    hint: 'This device uses spring extension calibrated directly in newtons.',
    explanation: 'A newtonmeter (forcemeter) measures force or weight directly in newtons (N). Balances measure mass in kilograms or grams.',
    examinerTip: 'Balance → Mass (kg); Newtonmeter → Force / Weight (N).'
  },
  'q2-e3': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A bag of apples hangs on a newtonmeter on Earth (g = 10 N/kg) and reads 3.5 N. What is the mass of the apples?',
    context: 'W = 3.5 N  |  g_Earth = 10 N/kg  |  W = m × g',
    options: ['35 kg', '3.5 kg', '0.35 kg (350 g)', '0.035 kg (35 g)'],
    hint: 'Rearrange W = m × g to m = W / g.',
    explanation: 'm = W / g = 3.5 N / 10 N/kg = 0.35 kg (350 g).',
    examinerTip: 'Quick sanity check: 100 g weighs ~1 N on Earth, so 3.5 N must be ~350 g!'
  },
  'q2-e4': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A wooden crate is pulled right by 120 N while floor friction pulls left with 45 N. What is the resultant force on the crate?',
    context: 'Rightward force = 120 N  |  Leftward friction = 45 N',
    options: ['75 N to the right (accelerating right)', '165 N to the right', '75 N to the left', '0 N (balanced)'],
    hint: 'Because the forces act in opposite directions, subtract the smaller from the larger.',
    explanation: 'Resultant = 120 N − 45 N = 75 N toward the larger force (right). Unbalanced resultant force accelerates the crate right.',
    examinerTip: 'Always state BOTH magnitude (75 N) AND direction (to the right) for full marks!'
  },
  'q2-ch3': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'A skydiver has total weight 750 N. After falling several seconds, she reaches constant terminal velocity. What is the air resistance acting on her at that moment?',
    context: 'Weight (downward) = 750 N  |  State: Terminal velocity (constant speed)',
    options: [
      '0 N because she is still falling downward',
      'Less than 750 N upward so she keeps falling',
      'Exactly 750 N upward so forces balance at constant speed',
      'Greater than 750 N upward'
    ],
    hint: 'Once falling speed stops increasing (constant), are the vertical forces balanced?',
    explanation: 'Terminal velocity occurs when upward air resistance grows equal to downward weight (750 N). Resultant force becomes 0 N, so acceleration stops and she falls at constant speed.',
    examinerTip: 'Constant velocity ALWAYS implies balanced forces (ΣF = 0), even while moving downward!'
  },
  'q2-ch4': {
    unitLabel: 'Ch. 02 · Gravity',
    question: 'Astronauts aboard the International Space Station (ISS, ~400 km altitude) float weightlessly inside the cabin. What is the best scientific explanation?',
    options: [
      'Earth’s gravity is strictly zero at 400 km altitude.',
      'Earth’s gravity is still ~90%, but the ISS and astronauts are continuously free-falling around Earth.',
      'Astronauts’ mass drops to 0 kg in outer space.',
      'The Sun’s pull cancels Earth’s gravity completely in orbit.'
    ],
    hint: 'If there were zero gravity at 400 km, what would keep the ISS curving in orbit instead of flying off into deep space?',
    explanation: 'At 400 km altitude, g is still ~8.7 N/kg (~90% of surface!). Gravity keeps the station curving around Earth; because cabin and astronauts fall together at the same rate, they appear weightless.',
    examinerTip: 'Understanding orbital free-fall separates top Challenge scholars from common “zero-gravity” myths.'
  },

  /* ===================== UNIT 3: ENERGY & SANKEY ===================== */
  'q3-c1': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'Which energy store is mainly filled when an archer pulls a bowstring tightly back before release?',
    options: ['Kinetic energy store', 'Elastic potential energy store', 'Chemical energy store', 'Nuclear energy store'],
    hint: 'The bow bends elastically, storing energy in its deformed shape.',
    explanation: 'Stretched, compressed, or bent elastic objects store energy in their elastic potential energy store.',
    examinerTip: 'Upon release, energy transfers from the elastic potential store to the arrow’s kinetic store.'
  },
  'q3-c2': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'According to the Law of Conservation of Energy, whenever energy transfers between stores...',
    options: [
      'Some energy is permanently destroyed so total energy drops.',
      'Brand-new energy is created as objects move faster.',
      'Total energy stays constant; energy cannot be created or destroyed.',
      'All energy always turns into electricity.'
    ],
    hint: 'Recall the scientific meaning of “conservation”.',
    explanation: 'Energy cannot be created or destroyed — it can only be transferred between stores or dissipated into the surroundings.',
    examinerTip: 'When asked where “lost” energy went, write: dissipated as thermal energy to the surroundings.'
  },
  'q3-e1': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'An electric kettle receives 500 J of electrical energy per second. 420 J heats the water usefully while the rest warms the kettle body and air. What is its efficiency?',
    context: 'Input = 500 J | Useful thermal (water) = 420 J',
    options: ['16%', '80%', '84%', '92%'],
    hint: 'Use Efficiency = (Useful Output / Total Input) × 100%.',
    explanation: 'Efficiency = (420 / 500) × 100% = 84%. The remaining 80 J (16%) is wasted.',
    examinerTip: 'Always divide USEFUL output (not wasted energy!) by TOTAL input.'
  },
  'q3-e2': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'What is the main sequence of energy stores/pathways as water flows down from a hydroelectric dam to spin a generator turbine?',
    options: [
      'Chemical → Thermal → Light',
      'Gravitational potential → Kinetic → Electrical pathway',
      'Elastic potential → Chemical → Sound',
      'Thermal → Gravitational potential → Nuclear'
    ],
    hint: 'Water starts high behind the dam, rushes downhill, and turns the generator.',
    explanation: 'Elevated water holds gravitational potential energy; falling water transfers it to kinetic energy, driving the turbine and transferring energy electrically.',
    examinerTip: 'Link height with gravitational potential and motion with kinetic energy.'
  },
  'q3-ch1': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'On a car engine’s Sankey diagram, the fuel input arrow is 10 cm wide (representing 400 J). If the useful kinetic arrow is 2.5 cm wide, how much energy is dissipated as heat & sound?',
    context: 'Sankey scale: 10 cm = 400 J | Useful arrow width = 2.5 cm',
    options: ['100 J', '250 J', '300 J', '375 J'],
    hint: 'Find how many joules 1 cm represents, or find the wasted arrow width (10 − 2.5 cm).',
    explanation: 'Scale: 1 cm = 40 J. Useful output = 2.5 × 40 = 100 J (25%). Wasted dissipated energy = 400 − 100 = 300 J.',
    examinerTip: 'Read Sankey questions carefully — check whether they ask for USEFUL or WASTED energy!'
  },
  'q3-ch2': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'A ball dropped from 2.0 m bounces to 1.4 m, then 1.0 m, and eventually stops. Why does bounce height shrink if energy is conserved?',
    options: [
      'The ball’s mass shrinks slightly on each impact.',
      'Some mechanical energy dissipates into thermal energy and sound in the floor and air on each bounce.',
      'Gravity grows stronger after each bounce.',
      'Conservation of Energy does not apply to bouncing balls.'
    ],
    hint: 'Think of the thud sound and slight warming at the impact point.',
    explanation: 'Total energy of the universe stays conserved, but each impact dissipates part of the ball’s kinetic energy into thermal energy and sound in the floor and air, leaving less gravitational potential energy for the next bounce.',
    examinerTip: 'Use the phrase “dissipated to the surroundings as thermal energy and sound” for full Cambridge marks.'
  },

  /* ===================== UNIT 4 / 7: SOUND WAVES ===================== */
  'q4-c1': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'Order the speed of sound waves from FASTEST to SLOWEST across different media:',
    options: ['Gas → Liquid → Solid', 'Liquid → Gas → Solid', 'Solid → Liquid → Gas', 'Vacuum → Gas → Solid'],
    hint: 'Closer particle packing passes vibrations along much faster.',
    explanation: 'Tightly packed solids transmit sound fastest (~5,000 m/s in steel), followed by liquids (~1,500 m/s), then gases (~340 m/s).',
    examinerTip: 'In a vacuum, sound speed is 0 m/s — sound cannot travel at all.'
  },
  'q4-c2': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'If a sound wave’s amplitude on an oscilloscope doubles while its frequency stays unchanged, how does the sound change?',
    options: [
      'Higher pitch, same loudness',
      'Louder sound, same pitch',
      'Quieter sound and lower pitch',
      'Sound stops completely'
    ],
    hint: 'Amplitude = wave height → loudness; Frequency = wave packing → pitch.',
    explanation: 'Amplitude controls loudness; frequency controls pitch. Doubling amplitude makes the sound louder while pitch remains unchanged.',
    examinerTip: 'Never mix them up: Amplitude → Loudness; Frequency → Pitch.'
  },
  'q4-e1': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'A research vessel sends a sonar pulse to the seabed (sound speed in seawater = 1,500 m/s). The echo returns 2.4 s later. How deep is the ocean there?',
    context: 'v_water = 1,500 m/s | round-trip time = 2.4 s',
    options: ['3,600 m', '1,800 m', '750 m', '625 m'],
    hint: '2.4 s is the ROUND-TRIP time down to the seabed AND back to the ship (2 × depth).',
    explanation: 'Total distance = 1,500 × 2.4 = 3,600 m. One-way depth d = 3,600 / 2 = 1,800 m.',
    examinerTip: 'Forgetting to divide by 2 is the #1 sonar error — always check if time is round-trip!'
  },
  'q4-e2': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'A ringing electric bell sits inside a glass bell jar. As a vacuum pump slowly removes all air, what happens?',
    options: [
      'The striker stops moving and the sound stops.',
      'The striker visibly keeps vibrating, yet the sound fades to complete silence.',
      'The bell gets louder without air blocking it.',
      'The pitch drops drastically while staying loud.'
    ],
    hint: 'Does the bell’s electricity turn off when air is pumped out? Only the medium disappears!',
    explanation: 'The bell striker keeps vibrating mechanically, but without air particles inside the vacuum there is no medium to carry sound waves to the glass and our ears.',
    examinerTip: 'The bell jar demonstration is Cambridge’s classic proof that sound requires a particle medium.'
  },
  'q4-ch1': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'On the same oscilloscope time-base, Sound P shows 2 full waves with peak height 4 squares. Sound Q shows 6 full waves with peak height 2 squares. Compare Q to P!',
    context: 'Sound P: 2 waves, height 4 | Sound Q: 6 waves, height 2',
    options: [
      'Sound Q has a higher pitch and is quieter than P.',
      'Sound Q has a lower pitch and is louder than P.',
      'Sound Q has a higher pitch and is louder than P.',
      'Sound Q has the same pitch as P but is quieter.'
    ],
    hint: 'More complete waves on screen = higher frequency (pitch); shorter peaks = smaller amplitude (quieter).',
    explanation: 'Q has 6 waves (3× higher frequency → higher pitch) and half the peak height (smaller amplitude → quieter).',
    examinerTip: 'Comparing two oscilloscope traces appears in nearly every Cambridge Stage 7 & Checkpoint paper.'
  },
  'q4-ch2': {
    unitLabel: 'Ch. 07 · Sound',
    question: 'Why do concert-hall architects line back walls with porous fabric panels and slatted wood instead of smooth bare concrete?',
    options: [
      'To double the speed of sound inside the auditorium.',
      'To absorb excess sound waves and prevent muddying echoes/reverberations.',
      'To create a vacuum near the back wall.',
      'To raise instrument frequencies for back-row listeners.'
    ],
    hint: 'Compare hard smooth surfaces (reflectors) with soft porous surfaces (absorbers).',
    explanation: 'Hard flat concrete reflects strong overlapping echoes. Soft porous materials absorb acoustic energy so music stays crisp.',
    examinerTip: 'Connect real acoustic engineering to reflection vs absorption of sound waves.'
  },

  /* ===================== UNIT 5 / 9: ELECTRICITY ===================== */
  'q5-c1': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'Which subatomic particles flow through a copper wire to form an electric current in a closed circuit?',
    options: ['Protons', 'Neutrons', 'Electrons', 'Whole copper atoms'],
    hint: 'Metals contain negatively charged particles free to move between metal ions.',
    explanation: 'Electric current in metallic conductors is a flow of free delocalised electrons pushed by a cell or battery.',
    examinerTip: 'Cambridge Stage 7 explicitly defines: “Electric current is a flow of electrons”.'
  },
  'q5-c2': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'Which instrument measures electric current, and how must it be connected in a circuit?',
    options: [
      'Newtonmeter, wired parallel to the battery',
      'Ammeter, connected in series within the circuit loop',
      'Thermometer, taped onto the lamp',
      'Barometer, placed outside the circuit'
    ],
    hint: 'Current is measured in amperes (A), and all flowing charge must pass through the meter.',
    explanation: 'An ammeter measures current in amperes (A) and must be connected in series so the full circuit current flows through it.',
    examinerTip: 'The standard Cambridge ammeter symbol is a capital A inside a circle.'
  },
  'q5-e1': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'A series loop contains 1 battery, Ammeter X, Lamp 1, Lamp 2, and Ammeter Y in sequence. If Ammeter X reads 0.6 A, what does Ammeter Y read after both lamps?',
    context: 'Single series loop: Battery → [A_X = 0.6 A] → Lamp 1 → Lamp 2 → [A_Y = ?] → Battery',
    options: [
      '0.0 A because the lamps use up all the current',
      '0.3 A because the two lamps split the current in half',
      '0.6 A because current is identical everywhere in a series circuit',
      '1.2 A because electrons accelerate through lamps'
    ],
    hint: 'Do electrons disappear as they pass through a lamp filament?',
    explanation: 'A series circuit has only one path. Electrons are conserved, so current is identical everywhere: Ammeter Y reads 0.6 A.',
    examinerTip: 'World #1 electricity misconception: current is NOT used up — energy is transferred to the lamps!'
  },
  'q5-e2': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'Starting with 1 battery and 1 bright lamp (0.8 A) in series, you add 2 more identical lamps in series. What happens to brightness and ammeter reading?',
    options: [
      'All three lamps glow dimmer equally and the ammeter drops below 0.8 A.',
      'The first lamp stays bright while the third is dimmest.',
      'All lamps glow brighter and current rises above 0.8 A.',
      'Ammeter stays at 0.8 A while lamps go out.'
    ],
    hint: 'Adding components in series increases total circuit resistance.',
    explanation: 'More series lamps mean greater total resistance, reducing current (< 0.8 A) so all three identical lamps glow equally dimmer.',
    examinerTip: 'Conversely, adding more cells (properly aligned + to −) increases current and brightness.'
  },
  'q5-ch1': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'A student tests 4 mystery rods in a series circuit: K (0.5 A), L (0.0 A), M (0.45 A), N (0.0 A). Rod M is a dark grey non-metal pencil lead. What is M and why does it conduct?',
    context: 'Ammeter readings: K = 0.5 A | L = 0.0 A | M = 0.45 A | N = 0.0 A',
    options: [
      'M is special plastic absorbing electricity from the air.',
      'M is graphite (carbon), a non-metal conductor containing free electrons.',
      'M is glass that melts under battery current.',
      'The ammeter is faulty because non-metals can never conduct.'
    ],
    hint: 'Which carbon allotrope in pencil lead is the famous non-metal electrical conductor?',
    explanation: 'Pencil lead is graphite (carbon). Its layered structure contains delocalised free electrons that conduct electricity!',
    examinerTip: 'Graphite is Cambridge’s favourite example of a conducting non-metal.'
  },
  'q5-ch2': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'Two identical 1.5 V cells are placed in series inside a torch, but one cell is inserted BACKWARDS (+ touching +). What happens when switched on?',
    options: [
      'The lamp shines twice as brightly (3.0 V).',
      'The lamp glows normally (1.5 V) with reversed electron flow.',
      'The lamp stays dark (0 V) because the opposing cells cancel out.',
      'The lamp flashes rapidly.'
    ],
    hint: 'If two people push equally hard from opposite sides, what is the net push?',
    explanation: 'Opposing 1.5 V cells cancel out (1.5 V − 1.5 V = 0 V), producing zero net current so the lamp stays off.',
    examinerTip: 'In circuit diagrams, always connect long line (+) to short thick line (−) of the next cell!'
  },

  /* ===================== UNIT 6 / 10: EARTH IN SPACE ===================== */
  'q6-c1': {
    unitLabel: 'Ch. 10 · Space',
    question: 'What is the alignment of the Sun, Earth, and Moon during a Solar Eclipse?',
    options: [
      'Sun — Earth — Moon',
      'Sun — Moon — Earth',
      'Earth — Sun — Moon',
      'Moon at 90° to the Sun–Earth line'
    ],
    hint: 'Which body blocks sunlight from reaching Earth?',
    explanation: 'During a Solar Eclipse, the Moon moves directly between the Sun and Earth (Sun — Moon — Earth), casting its shadow onto Earth.',
    examinerTip: 'Mnemonic: S–M–E = Solar Eclipse; S–E–M = Lunar Eclipse.'
  },
  'q6-c2': {
    unitLabel: 'Ch. 10 · Space',
    question: 'Which fundamental force pulled interstellar clouds of dust and gas (nebulae) together to form the Sun and planets?',
    options: ['Magnetic force', 'Air friction', 'Gravity', 'Elastic spring force'],
    hint: 'The universal attractive force acting between all objects with mass.',
    explanation: 'Gravity pulled nebular gas and dust inward into a spinning disc, clumping matter into the Sun and planets.',
    examinerTip: 'Gravity also holds every planet in orbit today.'
  },
  'q6-e1': {
    unitLabel: 'Ch. 10 · Space',
    question: 'During a Solar Eclipse, City A lies inside the Moon’s UMBRA while City B lies in the PENUMBRA. What do observers in each city witness?',
    options: [
      'City A sees a Total Solar Eclipse; City B sees a Partial Solar Eclipse.',
      'City A sees a Lunar Eclipse; City B sees a Full Moon.',
      'City A sees the full Sun; City B turns completely dark.',
      'Both cities witness a Total Solar Eclipse.'
    ],
    hint: 'Umbra is total central shadow; Penumbra is partial outer shadow.',
    explanation: 'In the Umbra, direct sunlight is completely blocked (Total Solar Eclipse). In the Penumbra, only part of the Sun is covered (Partial Eclipse).',
    examinerTip: 'Light travelling in straight lines creates sharp umbra and penumbra shadow zones.'
  },
  'q6-e2': {
    unitLabel: 'Ch. 10 · Space',
    question: 'In December, the Southern Hemisphere (Australia) tilts toward the Sun. What seasons occur in Europe (North) and Australia (South) respectively?',
    options: [
      'Europe: Summer | Australia: Summer',
      'Europe: Winter | Australia: Summer',
      'Europe: Summer | Australia: Winter',
      'Europe: Spring | Australia: Autumn'
    ],
    hint: 'The hemisphere tilted TOWARD the Sun receives more direct rays and longer daylight.',
    explanation: 'In December, the South tilts toward the Sun (Summer in Australia) while the North tilts away (Winter in Europe).',
    examinerTip: 'The Northern and Southern Hemispheres always experience opposite seasons!'
  },
  'q6-ch1': {
    unitLabel: 'Ch. 10 · Space',
    question: 'Astronomers observe that all eight planets orbit the Sun in the same direction (anticlockwise from north) within nearly the same flat plane. What does this evidence best support?',
    options: [
      'Planets were rogue stars captured randomly one by one.',
      'The entire Solar System formed from a single spinning disc of dust and gas.',
      'Gravity only works east and west.',
      'All planets share identical mass and diameter.'
    ],
    hint: 'Picture spinning pizza dough — all material flattens into one plane rotating in the same direction.',
    explanation: 'Shared orbital plane and direction is key empirical evidence for the nebular model: all planets inherited rotation from one spinning protoplanetary disc.',
    examinerTip: 'Cambridge 7ESs.02 tests linking observational evidence directly to Solar System formation theory.'
  },
  'q6-ch2': {
    unitLabel: 'Ch. 10 · Space',
    question: 'The Moon orbits Earth every ~29.5 days, producing New and Full Moons monthly. Why don’t Solar and Lunar Eclipses happen every single month?',
    options: [
      'The Sun sometimes hides behind Jupiter.',
      'The Moon’s orbital plane is tilted ~5° to Earth’s orbit, so shadows usually pass slightly above or below.',
      'The speed of light changes with the seasons.',
      'The Moon stops reflecting sunlight in certain months.'
    ],
    hint: 'Think in 3D! Is the Moon’s orbit perfectly flat with Earth’s orbital plane?',
    explanation: 'Because the Moon’s orbit tilts ~5° relative to the ecliptic, shadows miss Earth/Moon on most New and Full Moons; eclipses occur only near orbital nodes.',
    examinerTip: '3D orbital inclination reasoning is the hallmark of Challenge-level astronomy!'
  },

  /* ===================== BAB 04: THERMAL ===================== */
  'q7-c1': {
    unitLabel: 'Ch. 04 · Thermal Physics',
    question: 'What primary physical principle makes a liquid-in-glass (mercury or alcohol) thermometer work?',
    options: [
      'Liquid colour change when heated',
      'Thermal volume expansion of the liquid as temperature rises',
      'Evaporation of liquid into gas inside the bore',
      'Freezing of mercury at room temperature'
    ],
    hint: 'Why does the liquid column climb up the narrow capillary tube when warmed?',
    explanation: 'Liquid thermometers rely on linear thermal expansion: warming expands the liquid volume steadily up the calibrated scale.',
    examinerTip: 'Directly inspired by OSN Semi Final IPA 2025 #3!'
  },
  'q7-e1': {
    unitLabel: 'Ch. 04 · Thermal Physics',
    question: '2 kg of liquid (specific heat capacity 2,000 J/kg°C) is heated by an 800 W electric heater. How many minutes does it take to warm from 25 °C to 61 °C?',
    context: 'm = 2 kg | c = 2,000 J/kg°C | P = 800 W | ΔT = 36 °C',
    options: ['1.5 minutes', '3 minutes', '90 minutes', '180 minutes'],
    hint: 'Compute Q = m·c·ΔT, divide by power P (800 J/s) to get seconds, then convert to MINUTES!',
    explanation: 'Q = 2 × 2,000 × 36 = 144,000 J. Time t = 144,000 / 800 = 180 s = 3 minutes! (Ref. OSN Final 2025 #23).',
    examinerTip: 'Watch the final requested unit: 180 is SECONDS, whereas the question asks for MINUTES!'
  },
  'q7-ch1': {
    unitLabel: 'Ch. 04 · Thermal Physics',
    question: 'A bimetallic strip bonds metal X (α = 0.000019 /°C) on top and metal Y (α = 0.000011 /°C) underneath. When heated strongly, which way does it curve?',
    options: [
      'Downward (toward metal Y with the smaller α)',
      'Upward (toward metal X with the larger α)',
      'Stays straight because both expand equally',
      'Shrinks evenly toward the centre'
    ],
    hint: 'Metal X (top, larger α) expands MORE and must occupy the longer outer arc.',
    explanation: 'Since α_X > α_Y, top strip X becomes longer than bottom strip Y, bending the strip DOWNWARD toward smaller-α metal Y.',
    examinerTip: 'OSN bimetallic rule: Heated → bends toward SMALLER α; Cooled → bends toward LARGER α!'
  },
  'q7-osn1': {
    unitLabel: 'Ch. 04 · Thermal Physics',
    question: 'A custom thermometer (°A) reads 5 °A at melting ice (0 °R) and 50 °A at 50 °R. What does it read at the boiling point of water (80 °R)?',
    context: 'Ice point: 0 °R = 5 °A | Ref: 50 °R = 50 °A | Boiling: 80 °R = ? °A',
    options: ['77 °A', '80 °A', '85 °A', '95 °A'],
    hint: 'Find the slope: a 50 °R rise corresponds to (50 − 5) = 45 °A.',
    explanation: 'Slope = 45 / 50 = 0.9 °A/°R. At 80 °R: T_A = 5 + (0.9 × 80) = 77 °A.',
    examinerTip: 'Always use linear ΔT ratios from the lower fixed point — works for every custom thermometer!'
  },

  /* ===================== BAB 05: KINEMATICS ===================== */
  'q8-c1': {
    unitLabel: 'Ch. 05 · Kinematics',
    question: 'On a velocity–time (v–t) graph, what physical quantity is represented by the AREA beneath the curve?',
    options: ['Acceleration', 'Mass', 'Displacement / distance travelled', 'Surface friction'],
    hint: 'Check the product of axis units: vertical (m/s) × horizontal (s).',
    explanation: '(m/s) × s = metres (m), representing displacement. Meanwhile the gradient represents acceleration (m/s²).',
    examinerTip: 'Area under a v–t curve is the fastest way to solve Cambridge & OSN motion-graph problems!'
  },
  'q8-e1': {
    unitLabel: 'Ch. 05 · Kinematics',
    question: 'A 1,200 kg car accelerates uniformly at 2.5 m/s² along a straight road. What resultant force acts on the car?',
    context: 'Newton’s Second Law: ΣF = m × a',
    options: ['480 N', '1,202.5 N', '3,000 N', '4,800 N'],
    hint: 'Multiply mass (kg) by acceleration (m/s²).',
    explanation: 'ΣF = 1,200 kg × 2.5 m/s² = 3,000 N in the direction of acceleration.',
    examinerTip: 'Always convert mass into kilograms before applying ΣF = m × a.'
  },
  'q8-ch1': {
    unitLabel: 'Ch. 05 · Kinematics',
    question: 'A vendor pushes a stationary cart forward with force X newtons. According to Newton’s Third Law (action–reaction), which statement is true?',
    options: [
      'The cart pushes back on the vendor with exactly X newtons, and whether the cart moves depends on wheel–ground friction.',
      'The cart’s reaction force must be smaller than X so the cart can move forward.',
      'Action and reaction cancel on the cart so it can never move.',
      'The cart instantly moves at constant velocity for any X.'
    ],
    hint: 'Action–reaction pairs are equal, opposite, and act on TWO DIFFERENT BODIES!',
    explanation: 'The cart always pushes back on the vendor with exactly X newtons. Motion of the cart depends solely on forces acting ON the cart itself (push X vs static ground friction).',
    examinerTip: 'Action–reaction pairs NEVER cancel out because they act on separate objects!'
  },
  'q8-osn1': {
    unitLabel: 'Ch. 05 · Kinematics',
    question: 'Two ants S₁ and S₂ are 28 cm apart on a line (S₁ ahead of S₂) walking in the same direction at 0.06 m/s and 0.08 m/s. How many cm does S₁ travel before S₂ overtakes it?',
    context: 'Δs₀ = 28 cm | v₁ = 6 cm/s | v₂ = 8 cm/s',
    options: ['16 cm', '21 cm', '84 cm', '112 cm'],
    hint: 'Catch-up time t = 28 / (8 − 6) = 14 s. Multiply by S₁’s speed!',
    explanation: 'Relative speed = 2 cm/s → t = 14 s. S₁ travels 6 × 14 = 84 cm.',
    examinerTip: 'Read carefully! S₁ travels 84 cm while S₂ travels 84 + 28 = 112 cm!'
  },

  /* ===================== BAB 06: FLUIDS ===================== */
  'q9-c1': {
    unitLabel: 'Ch. 06 · Static Fluids',
    question: 'A 4 kg block (weight 40 N) rests on a table with base contact area 0.02 m². What pressure does it exert on the table?',
    context: 'P = F / A | F = 40 N | A = 0.02 m²',
    options: ['0.8 Pa', '200 Pa', '2,000 Pa', '8,000 Pa'],
    hint: 'Divide weight (40 N) by contact area in m² (0.02 m²).',
    explanation: 'P = 40 / 0.02 = 2,000 N/m² = 2,000 Pa.',
    examinerTip: 'Smaller contact area (like a sharp blade) produces higher pressure for the same force.'
  },
  'q9-e1': {
    unitLabel: 'Ch. 06 · Static Fluids',
    question: 'Four solid samples have densities: S1 = 1,000, S2 = 900, S3 = 850, and S4 = 800 kg/m³. Which samples SINK in oil (0.8 g/cm³) yet FLOAT in water (1.0 g/cm³)?',
    context: '0.8 g/cm³ = 800 kg/m³  |  1.0 g/cm³ = 1,000 kg/m³',
    options: ['Samples S1 and S2', 'Samples S2 and S3', 'Samples S3 and S4', 'Sample S1 only'],
    hint: 'Sink in oil requires ρ > 800 kg/m³; float in water requires ρ < 1,000 kg/m³.',
    explanation: 'We need 800 < ρ < 1,000 kg/m³, satisfied strictly by S2 (900) and S3 (850). (Ref. OSN Final 2025 #21).',
    examinerTip: 'Check strict inequalities carefully: 1,000 is neutrally suspended in water and 800 in oil!'
  },
  'q9-ch1': {
    unitLabel: 'Ch. 06 · Static Fluids',
    question: 'An iceberg of density 900 kg/m³ floats in seawater of density 1,000 kg/m³. What percentage of the iceberg’s volume EMERGES above the waterline?',
    options: ['10%', '20%', '80%', '90%'],
    hint: 'Find submerged fraction = (ρ_ice / ρ_water) × 100%, then subtract from 100%.',
    explanation: 'Submerged = 900 / 1,000 = 90%. Emerged tip above water = 100% − 90% = 10% (“tip of the iceberg”!).',
    examinerTip: 'Always check whether the prompt asks for SUBMERGED or EMERGED percentage!'
  },
  'q9-osn1': {
    unitLabel: 'Ch. 06 · Static Fluids',
    question: 'A 40 cm × 80 cm aquarium holds water (1 g/cm³). When an object floats in it, the water level rises by 2 mm. What is the object’s mass?',
    context: 'Base area = 40 × 80 cm² | Δh = 2 mm = 0.2 cm',
    options: ['0.32 kg', '0.64 kg', '1.28 kg', '6.40 kg'],
    hint: 'For floating bodies, weight = upthrust → object mass = mass of displaced water (ρ_water × A × Δh).',
    explanation: 'V_sub = 40 × 80 × 0.2 = 640 cm³ → m = 1 g/cm³ × 640 cm³ = 640 g = 0.64 kg.',
    examinerTip: 'Direct mass = ρ_water · V_displaced bypasses OSN distractors effortlessly!'
  },

  /* ===================== BAB 08: OPTICS ===================== */
  'q10-c1': {
    unitLabel: 'Ch. 08 · Optics',
    question: 'Inside water or glass, rainbow dispersion shows that red light bends less than violet light. This means inside water...',
    options: [
      'Red light travels faster than violet light',
      'Violet light travels faster than red light',
      'All colours travel at the exact same speed in water',
      'Light stops propagating inside water'
    ],
    hint: 'Refractive index n = c / v — smaller bending (smaller n) implies higher wave speed v!',
    explanation: 'Red has the smallest refractive index in water, so red light travels faster than orange, yellow, green, blue, indigo, and violet (Ref. OSN-K 2025 #28).',
    examinerTip: 'In vacuum all colours travel at c, but in glass/water v_red > v_violet!'
  },
  'q10-e1': {
    unitLabel: 'Ch. 08 · Optics',
    question: 'In a myopic (short-sighted) eye, distant images focus _____ the retina and are corrected using _____ spectacle lenses.',
    options: [
      'in front of; convex (converging)',
      'in front of; concave (diverging)',
      'behind; convex (converging)',
      'behind; concave (diverging)'
    ],
    hint: 'A myopic eye bends light too strongly, focusing rays too early.',
    explanation: 'In myopia, images focus IN FRONT of the retina → a CONCAVE (diverging / negative) lens spreads rays slightly so they reach the retina sharply.',
    examinerTip: 'Pairings: Myopia = In front + Diverging (−); Hypermetropia = Behind + Converging (+).'
  },
  'q10-ch1': {
    unitLabel: 'Ch. 08 · Optics',
    question: 'Two plane mirrors at angle θ form 11 images. If θ is increased by 10°, how does the number of images change?',
    options: ['Decreases by 3 images', 'Decreases by 6 images', 'Increases by 3 images', 'Stays at 11 images'],
    hint: 'Solve n = (360° / θ) − 1 = 11 for θ first.',
    explanation: '360°/θ = 12 → θ = 30°. New angle = 40° → new images = 360°/40° − 1 = 8 → decreases by 3 images.',
    examinerTip: 'Wider mirror angle always produces fewer reflected images.'
  },
  'q10-osn1': {
    unitLabel: 'Ch. 08 · Optics',
    question: 'An object 60 cm in front of a concave lens forms a virtual image 15 cm in front of it. If moved to 30 cm in front of the same lens, where does the new image form?',
    context: 'Concave lens: virtual image in front has negative s′ (−)',
    options: ['12 cm in front of the lens', '12 cm behind the lens', '7.5 cm behind the lens', '7.5 cm in front of the lens'],
    hint: 'Find f from 1/f = 1/60 − 1/15 = −3/60 → f = −20 cm, then solve 1/s′ = 1/(−20) − 1/30.',
    explanation: 'f = −20 cm. At s = 30 cm: 1/s′ = −1/20 − 1/30 = −5/60 → s′ = −12 cm (virtual, 12 cm in front of the lens).',
    examinerTip: 'Sanity check: a diverging lens ALWAYS creates a virtual image in front of the lens, closer than |f|!'
  },

  /* ===================== CROSS-UNIT LEVEL IV · OSN ===================== */
  'q11-osn1': {
    unitLabel: 'Ch. 07 · Waves & Sound',
    question: 'One factory machine emits sound at 80 dB. If 100 identical machines run simultaneously at the same distance, what is the combined sound level?',
    context: 'TI_n = TI₁ + 10 · log(n)',
    options: ['82 dB', '90 dB', '100 dB', '8,000 dB'],
    hint: 'Recall log₁₀(100) = 2!',
    explanation: 'TI = 80 + 10·log(100) = 80 + 20 = 100 dB.',
    examinerTip: 'Every 10× increase in identical sound sources adds exactly +10 dB.'
  },
  'q12-osn1': {
    unitLabel: 'Ch. 09 · Electricity',
    question: 'Two charged particles separated by distance R attract with Coulomb force F. If moved apart to 3R with charges unchanged, what does the force become?',
    options: ['1/3 F', '3 F', '1/9 F', '9 F'],
    hint: 'Coulomb’s Law obeys the inverse-square law (F ∝ 1/r²).',
    explanation: 'F₂ / F₁ = (R / 3R)² = 1/9 → F₂ = (1/9) F.',
    examinerTip: 'The exact same inverse-square scaling governs Newton’s Law of Universal Gravitation!'
  },
  'q13-osn1': {
    unitLabel: 'Ch. 10 · Electromagnetism',
    question: 'A 400-turn coil experiences a magnetic flux increase from 0.6 Wb to 1.0 Wb in 0.2 s. What average EMF is induced?',
    context: 'Faraday’s Law: ε = N · (ΔΦ / Δt)',
    options: ['200 V', '400 V', '800 V', '1,000 V'],
    hint: 'ΔΦ = 1.0 − 0.6 = 0.4 Wb.',
    explanation: 'ε = 400 × (0.4 / 0.2) = 400 × 2 = 800 V.',
    examinerTip: 'Faster flux change (smaller Δt) generates a larger induced EMF!'
  },
  'q14-osn1': {
    unitLabel: 'Ch. 03 · Energy',
    question: 'A 240 g ball is released from rest at 3.5 m above the floor (g = 10 m/s²). At height 2.0 m, what is the ratio of kinetic to gravitational potential energy (KE / GPE)?',
    options: ['7 / 4', '4 / 3', '3 / 4', '3 / 7'],
    hint: 'KE = mg(3.5 − 2.0). Divide directly by GPE = mg(2.0)!',
    explanation: 'KE / GPE = (3.5 − 2.0) / 2.0 = 1.5 / 2.0 = 3/4. The 240 g mass cancels out cleanly!',
    examinerTip: 'In Olympiad physics, always simplify ratios algebraically before plugging in numbers!'
  },

  /* ===================== CH. 11: BIOLOGY — CELLS & CLASSIFICATION ===================== */
  'q15-c1': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Which three structures are found in plant cells but ABSENT from animal cells?',
    options: [
      'Cell membrane, cytoplasm, and nucleus',
      'Cellulose cell wall, chloroplasts, and a large permanent vacuole',
      'Mitochondria, ribosomes, and cell membrane',
      'Nucleus, cell wall, and mitochondria'
    ],
    hint: 'Think of the structures unique to plants for rigidity, photosynthesis, and cell turgor.',
    explanation: 'Plant cells possess a cellulose cell wall, chloroplasts, and a large permanent central vacuole not present in animal cells.',
    examinerTip: 'Both animal and plant cells share cell membrane, cytoplasm, nucleus, ribosomes, and mitochondria!'
  },
  'q15-c2': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Which organelle is the site of aerobic respiration releasing energy (ATP), and why are cardiac heart muscle cells packed with so many of them?',
    options: [
      'Vacuole; because muscle cells store large volumes of water',
      'Mitochondria; because heart muscle cells contract nonstop and demand huge amounts of energy',
      'Chloroplasts; because heart cells photosynthesise inside the chest',
      'Cell wall; because muscles must stay rigid like wood'
    ],
    hint: 'Known as the “powerhouse of the cell” — where glucose and oxygen release ATP energy!',
    explanation: 'Mitochondria carry out aerobic respiration to release ATP energy from glucose. Metabolically active cells such as heart muscle, nerve, and sperm cells contain hundreds to thousands of mitochondria.',
    examinerTip: 'In Cambridge mark schemes, write “releases energy”, NEVER “creates/makes energy”!'
  },
  'q15-c3': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Which scientific name for the tiger is formatted CORRECTLY under Carl Linnaeus’s Binomial Nomenclature?',
    options: [
      'panthera Tigris',
      'Panthera tigris (italicised or underlined separately)',
      'PANTHERA TIGRIS',
      'Panthera Tigris (upright without underlining)'
    ],
    hint: 'First word = Genus (Capitalised); second word = species epithet (all lowercase); italicised or underlined separately.',
    explanation: 'Binomial Nomenclature capitalises the Genus (Panthera), uses lowercase for the species epithet (tigris), and formats both in italics (or underlined separately when handwritten).',
    examinerTip: 'When handwriting on exams, underline Genus and species with TWO SEPARATE lines!'
  },
  'q15-e1': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'An onion cell is viewed under a microscope with a 10× eyepiece and 40× objective lens. If its photomicrograph image measures 48 mm long, what is the actual cell length in micrometres (μm)?',
    context: 'Cambridge equation: I = A × M  |  1 mm = 1,000 μm',
    options: ['12 μm', '120 μm', '480 μm', '1,200 μm'],
    hint: 'Total magnification M = 10 × 40 = 400×. Convert 48 mm to 48,000 μm before dividing by 400.',
    explanation: 'M_total = 10 × 40 = 400×. Image size I = 48 mm = 48,000 μm. Actual size A = I / M = 48,000 / 400 = 120 μm (0.12 mm).',
    examinerTip: 'On Cambridge papers, convert mm to μm (× 1,000) upfront to prevent decimal-place slips!'
  },
  'q15-e2': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Which specialised cell structure-to-function adaptation is MOST ACCURATE?',
    options: [
      'Root hair cells contain packed chloroplasts to photosynthesise underground.',
      'Mature red blood cells lack a nucleus and have a biconcave disc shape to pack more haemoglobin and maximise surface area for O₂ diffusion.',
      'Nerve cells (neurons) are short spheres without axons to slow down impulses.',
      'Leaf palisade cells lack chloroplasts altogether.'
    ],
    hint: 'Remember the core Cambridge rule: “Structure matches Function” — underground root hair cells receive no sunlight!',
    explanation: 'Mature red blood cells (erythrocytes) lack a nucleus to maximise haemoglobin space and adopt a biconcave disc shape for a huge surface-area-to-volume ratio for rapid oxygen diffusion.',
    examinerTip: 'Root hair cells have NO chloroplasts (they live in dark soil) and feature a long projection to maximise water & mineral absorption!'
  },
  'q15-e3': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Levels of organisation progress from Cell → Tissue → Organ → Organ System → Organism. Which pair correctly gives a Plant Tissue followed by a Plant Organ?',
    options: [
      'Tissue: Leaf | Organ: Chloroplast',
      'Tissue: Palisade mesophyll (group of similar cells) | Organ: Leaf (multiple tissues working together)',
      'Tissue: Whole mango tree | Organ: Cell membrane',
      'Tissue: Root | Organ: Root hair cell'
    ],
    hint: 'Tissue = group of similar cells with one function; Organ = several different tissues working together.',
    explanation: 'Palisade mesophyll is a tissue (similar photosynthetic cells), whereas a Leaf is an organ composed of multiple distinct tissues (epidermis, palisade, spongy mesophyll, xylem, and phloem).',
    examinerTip: 'Never confuse an Organelle (a tiny structure inside a cell, like a chloroplast) with an Organ (like a leaf or heart)!'
  },
  'q15-ch1': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'A 4.00 g potato cylinder is soaked in a concentrated (hypertonic) sucrose solution for 1 hour and re-weighed. What happens to its mass and cellular state?',
    context: 'Water concentration inside potato vacuoles is higher than in the surrounding concentrated sucrose solution.',
    options: [
      'Mass increases and cells become turgid as water enters by osmosis.',
      'Mass decreases and cells become flaccid/plasmolysed as water leaves the cells by osmosis.',
      'Mass stays 4.00 g because sucrose crosses the membrane freely.',
      'Mass decreases because potato cells photosynthesise in sugar water.'
    ],
    hint: 'Osmosis always moves WATER molecules from higher water potential (dilute) to lower water potential (concentrated).',
    explanation: 'Water leaves the potato vacuoles into the hypertonic sucrose solution across partially permeable membranes by osmosis. Mass drops and membranes pull away from cell walls (plasmolysis).',
    examinerTip: 'Explicitly state “water molecules move across a partially permeable membrane” for full Cambridge marks!'
  },
  'q15-ch2': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'A student places pure distilled water (0% salt, hypotonic) onto human red blood cells and onion epidermal cells. Why do the red blood cells burst (lysis) while the onion cells stay firm and intact (turgid)?',
    options: [
      'Water can only enter animal cells, not plant cells.',
      'Plant cells have a strong cellulose cell wall resisting inward turgor pressure, whereas animal cells only have a flexible cell membrane.',
      'Red blood cells lack cytoplasm so they tear easily.',
      'Onion chloroplasts evaporate the excess water out.'
    ],
    hint: 'Compare the outermost protective layer of a plant cell vs an animal cell during inward osmosis!',
    explanation: 'In hypotonic pure water, osmosis drives water into both cells. Plant cells are braced by a rigid cellulose cell wall (becoming turgid without bursting), while animal cells lack a wall and swell until their membrane bursts (lysis).',
    examinerTip: 'This is why hospital IV saline drips use isotonic 0.9% NaCl rather than pure water!'
  },
  'q15-ch3': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'In a potato osmosis practical, mass changes are: 0.0 M (+14%), 0.2 M (+5%), 0.4 M (−3%), and 0.6 M (−12%). What is the estimated ISOTONIC sucrose concentration matching potato cell sap?',
    context: 'Isotonic point occurs where percentage mass change (Δm) = 0% (zero net osmosis).',
    options: ['0.0 M (pure water)', 'Around 0.32 M (between 0.2 M and 0.4 M)', '0.60 M', 'Greater than 1.0 M'],
    hint: 'Identify between which two concentrations the mass change crosses from positive (+5%) to negative (−3%)!',
    explanation: 'Since mass change switches from +5% (at 0.2 M) to −3% (at 0.4 M), the curve crosses 0% change near 0.32–0.33 M — the exact isotonic point where inward and outward water rates balance.',
    examinerTip: 'Reading the X-axis intercept (0% mass change) on a potato osmosis graph is a signature Cambridge Checkpoint & IGCSE question!'
  },
  'q15-osn1': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'A unicellular prokaryotic microorganism thrives in 95 °C hot springs and hypersaline volcanic lakes. Under modern taxonomy, this extremophile belongs to...',
    options: ['Photosynthetic Protista', 'Saprophytic Fungi', 'Archaebacteria (Archaea)', 'Non-vascular Bryophyta'],
    hint: 'Ancient prokaryotes lacking peptidoglycan cell walls adapted to extreme environments.',
    explanation: 'Archaebacteria (Archaea) are unicellular prokaryotes adapted to extreme heat (thermoacidophiles), high salt (halophiles), or anaerobic methane habitats (methanogens).',
    examinerTip: 'Distinguish Eubacteria (peptidoglycan wall, common habitats) from Archaebacteria (no peptidoglycan, extremophiles).'
  },
  'q15-osn2': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Why are mushrooms and moulds placed in Kingdom Fungi rather than Kingdom Plantae even though both have cell walls and stay rooted in soil?',
    options: [
      'Because fungi are prokaryotic cells without a nucleus.',
      'Because fungi lack chlorophyll (heterotrophic saprotrophs) and have cell walls made of CHITIN rather than cellulose.',
      'Because fungi cannot reproduce with spores.',
      'Because fungi only grow underwater.'
    ],
    hint: 'Compare cell wall composition (cellulose vs chitin) and nutrition mode (autotrophic vs heterotrophic)!',
    explanation: 'Fungi are eukaryotic yet lack chlorophyll (feeding heterotrophically via extracellular digestion and absorption), grow as hyphae/mycelium, and build cell walls from CHITIN rather than cellulose.',
    examinerTip: 'Memorise cell walls across kingdoms: Plantae = Cellulose; Fungi = Chitin; Eubacteria = Peptidoglycan; Animalia = None!'
  },
  'q15-osn3': {
    unitLabel: 'Ch. 11 · Cells & Classification (Biology)',
    question: 'Consider three feline species: (1) Felis catus, (2) Felis silvestris, and (3) Panthera leo (lion). Which taxonomic conclusion is GUARANTEED to be true?',
    options: [
      'Felis catus is more closely related to Panthera leo than to Felis silvestris.',
      'Felis catus and Felis silvestris share the same Genus (Felis), so they automatically belong to the same Family, Order, Class, Phylum, and Kingdom.',
      'All three species belong to different Kingdoms.',
      'Felis catus and Felis silvestris must be the exact same species.'
    ],
    hint: 'The first word in a binomial name is the GENUS. If two organisms share a Genus, what about every higher rank above Genus?',
    explanation: 'Felis catus and Felis silvestris both belong to Genus Felis, making them closer relatives than Panthera leo — and sharing a Genus guarantees sharing every higher taxonomic rank above it (Family Felidae → Order Carnivora → Class Mammalia → Phylum Chordata → Kingdom Animalia).',
    examinerTip: 'Taxonomic hierarchy mnemonic: K – P – C – O – F – G – S (“King Philip Came Over For Good Soup”)!'
  },

  /* ===================== CH. 12: BIOLOGY — PHOTOSYNTHESIS & TRANSPORT ===================== */
  'q16-c1': {
    unitLabel: 'Ch. 12 · Photosynthesis (Biology)',
    question: 'Which balanced chemical equation correctly represents photosynthesis in green plants?',
    options: [
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (with light & chlorophyll)',
      '6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O',
      'C₆H₁₂O₆ + 6H₂O → 6CO₂ + 6O₂'
    ],
    hint: 'Plants absorb carbon dioxide and water using light energy to synthesise glucose and release oxygen.',
    explanation: 'Photosynthesis: 6CO₂ + 6H₂O —(light & chlorophyll)→ C₆H₁₂O₆ + 6O₂. Option A is aerobic respiration!',
    examinerTip: 'Photosynthesis is ENDOTHERMIC because it absorbs light energy into glucose chemical bonds.'
  },
  'q16-e1': {
    unitLabel: 'Ch. 12 · Photosynthesis (Biology)',
    question: 'Which comparison between Xylem and Phloem vessels in a dicot stem is CORRECT?',
    options: [
      'Xylem carries sucrose two ways; Phloem carries water one way upward.',
      'Xylem carries water and minerals one way from roots to leaves (transpiration); Phloem carries sucrose both ways (translocation).',
      'Both consist of dead lignified hollow tubes.',
      'Both only transport substances downward from leaves to roots.'
    ],
    hint: 'Xylem carries water upward from roots; Phloem carries food (sucrose) throughout the plant.',
    explanation: 'Dead lignified xylem transports water and mineral ions upward in the transpiration stream. Living phloem sieve tubes transport sucrose in both directions (translocation).',
    examinerTip: 'Cambridge mnemonic: Phloem = Food (Ph-F); Xylem = Water (one-way up).'
  },
  'q16-ch1': {
    unitLabel: 'Ch. 12 · Photosynthesis (Biology)',
    question: 'On a photosynthesis rate vs light intensity graph (at 25 °C and 0.04% CO₂), the curve rises steeply at first then levels off into a flat plateau even as light increases further. What best explains the plateau?',
    context: 'At high light intensity, adding stronger lamps produces no extra oxygen bubbles per minute.',
    options: [
      'Leaf chlorophyll has been completely used up.',
      'Light is no longer the limiting factor; another factor such as CO₂ concentration or temperature is now limiting the rate.',
      'The plant has stopped absorbing water from the beaker.',
      'Photosynthesis reverses into respiration under bright light.'
    ],
    hint: 'When increasing one factor stops raising the rate, a DIFFERENT factor is holding the process back.',
    explanation: 'Once the graph levels off, light is abundant and no longer limiting. The rate is now capped by another limiting factor such as low CO₂ concentration (0.04%) or temperature.',
    examinerTip: 'Interpreting plateau sections of limiting-factor curves is a core Cambridge Checkpoint & IGCSE skill!'
  },
  'q16-osn1': {
    unitLabel: 'Ch. 12 · Photosynthesis (Biology)',
    question: 'In a dicot leaf cross-section, which tissue consists of tightly packed columnar cells directly beneath the upper epidermis containing the HIGHEST chloroplast density for maximum photosynthesis?',
    options: [
      'Lower epidermis and waxy cuticle',
      'Palisade mesophyll tissue',
      'Spongy mesophyll with wide air spaces',
      'Root pith and cortex'
    ],
    hint: 'Tall column-shaped cells positioned at the sunlit top of the leaf.',
    explanation: 'Palisade mesophyll cells sit tightly packed beneath the transparent upper epidermis and are packed with chloroplasts as the main site of photosynthesis. Spongy mesophyll below aids CO₂ gas diffusion from stomata.',
    examinerTip: 'Leaf layers top to bottom: Cuticle → Upper Epidermis → Palisade Mesophyll → Spongy Mesophyll → Lower Epidermis (Stomata).'
  },

  /* ===================== CH. 13: BIOLOGY — HUMAN ORGAN SYSTEMS ===================== */
  'q17-c1': {
    unitLabel: 'Ch. 13 · Human Systems (Biology)',
    question: 'Which pairing of digestive enzyme, substrate, and end products is CORRECT?',
    options: [
      'Amylase breaks down protein into amino acids',
      'Lipase breaks down fats (lipids) into fatty acids and glycerol',
      'Protease breaks down starch into maltose',
      'Amylase breaks down lipids into glucose'
    ],
    hint: 'Lipid = fat → digested by the enzyme sharing the same root word!',
    explanation: 'Lipase digests lipids into fatty acids + glycerol. Amylase digests starch into maltose/glucose; Protease digests proteins into amino acids.',
    examinerTip: 'Cambridge food tests: Starch = Iodine (blue-black); Glucose = Benedict’s (brick-red); Protein = Biuret (purple); Lipid = Ethanol (cloudy emulsion).'
  },
  'q17-e1': {
    unitLabel: 'Ch. 13 · Human Systems (Biology)',
    question: 'Why is the muscular wall of the human heart’s LEFT ventricle much thicker than that of the RIGHT ventricle?',
    options: [
      'The left ventricle holds three times more blood.',
      'The left ventricle must pump blood at high pressure to the entire body (systemic circuit), while the right ventricle pumps only to the nearby lungs.',
      'The left ventricle receives low-pressure deoxygenated blood from the vena cava.',
      'The right ventricle does not contract during a heartbeat.'
    ],
    hint: 'Compare the distance pumped from the right ventricle (nearby lungs) vs the left ventricle (whole body).',
    explanation: 'The left ventricle generates high pressure to drive oxygenated blood through the aorta around the entire body. The right ventricle pumps only to the nearby lungs at gentler pressure to protect delicate alveolar capillaries.',
    examinerTip: 'On textbook heart diagrams, the heart’s LEFT side always appears on the viewer’s RIGHT!'
  },
  'q17-ch1': {
    unitLabel: 'Ch. 13 · Human Systems (Biology)',
    question: 'Stomach pepsin works optimally at pH 2 and 37 °C. What happens to its rate of protein digestion if the solution is heated to 75 °C, and why?',
    options: [
      'The rate doubles because particle kinetic energy rises.',
      'The rate drops to zero because the enzyme denatures — its active site permanently changes shape so the substrate no longer fits.',
      'The enzyme dies like a bacterium from lack of oxygen.',
      'Pepsin transforms into amylase at high temperatures.'
    ],
    hint: 'Enzymes are protein catalysts (not living cells!). What term describes irreversible active-site deformation from excessive heat?',
    explanation: 'At 75 °C, bonds maintaining the enzyme’s 3D structure break, permanently altering the active site (DENATURATION). The substrate no longer fits the lock-and-key site and catalysis stops.',
    examinerTip: 'Cambridge trap: NEVER write that an enzyme “dies” — always write “the enzyme is denatured”!'
  },
  'q17-osn1': {
    unitLabel: 'Ch. 13 · Human Systems (Biology)',
    question: 'When a patient’s urine sample is heated with Benedict’s reagent, it turns brick-red. Which kidney nephron process is most likely impaired?',
    context: 'In a healthy kidney, 100% of filtered glucose is reabsorbed back into the bloodstream.',
    options: [
      'Glomerular filtration failed to filter red blood cells',
      'Selective reabsorption of glucose in the proximal convoluted tubule (PCT) is compromised',
      'Urea secretion in the collecting duct has stopped',
      'The urinary bladder is synthesising excess glucose'
    ],
    hint: 'Brick-red Benedict’s result detects GLUCOSE in urine (glucosuria). Where in the nephron should glucose be reabsorbed?',
    explanation: 'Brick-red Benedict’s test confirms glucose in urine. Normally glucose enters glomerular filtrate and is 100% selectively reabsorbed at the Proximal Convoluted Tubule (PCT); its presence signals PCT dysfunction or hyperglycaemia (diabetes).',
    examinerTip: 'Three nephron stages: Glomerulus = Filtration; PCT = Selective Reabsorption; DCT = Secretion/Augmentation!'
  },

  /* ===================== CH. 14: BIOLOGY — MOVEMENT, NERVOUS & REPRODUCTION ===================== */
  'q23-c1': {
    unitLabel: 'Ch. 14 · Movement, Nervous & Reproduction (Biology)',
    question: 'When you bend your forearm upward (elbow flexion), how do the antagonistic biceps and triceps muscles act?',
    options: [
      'Biceps contracts (shortens) while triceps relaxes (lengthens)',
      'Biceps relaxes while triceps contracts',
      'Both biceps and triceps push the forearm bone upward together',
      'Both muscles completely relax'
    ],
    hint: 'Muscles can only pull (contract), never push. Which muscle on the front of the upper arm pulls the forearm up?',
    explanation: 'During flexion, the biceps contracts to pull the radius bone upward while the triceps on the back relaxes and stretches. During extension (straightening), the triceps contracts and the biceps relaxes.',
    examinerTip: 'In Cambridge exams, always state the action of BOTH muscles in an antagonistic pair: one contracts, the other relaxes!'
  },
  'q23-c2': {
    unitLabel: 'Ch. 14 · Movement, Nervous & Reproduction (Biology)',
    question: 'A joint that permits back-and-forth movement in a single plane like a door (found at the elbow and knee) is called a...',
    options: [
      'Ball-and-socket joint',
      'Hinge joint',
      'Pivot joint',
      'Fixed (immovable) joint'
    ],
    hint: 'Contrast one-plane elbow/knee movement with all-direction shoulder/hip rotation.',
    explanation: 'Elbows and knees use hinge joints allowing flexion and extension in one plane, whereas shoulders and hips use ball-and-socket joints for 360° movement.',
    examinerTip: 'Know the 3 key movable joints: Hinge (elbow/knee), Ball-and-socket (shoulder/hip), Pivot (neck).'
  },
  'q23-e1': {
    unitLabel: 'Ch. 14 · Movement, Nervous & Reproduction (Biology)',
    question: 'What is the CORRECT sequence of an electrical impulse along a spinal reflex arc when a finger accidentally touches a hot pan?',
    options: [
      'Receptor → Motor neuron → Brain → Sensory neuron → Effector',
      'Receptor → Sensory neuron → Relay neuron (Spinal cord) → Motor neuron → Effector',
      'Effector → Sensory neuron → Spinal cord → Receptor',
      'Receptor → Endocrine gland → Bloodstream → Muscle'
    ],
    hint: 'Signals enter from the skin receptor via a SENSORY neuron, cross a spinal cord RELAY neuron, and exit via a MOTOR neuron.',
    explanation: 'A spinal reflex arc follows: Stimulus → Receptor (skin) → Sensory neuron → Relay neuron in Spinal Cord → Motor neuron → Effector (arm muscle pulling back).',
    examinerTip: 'Quick mnemonic: R – S – R – M – E (Receptor, Sensory, Relay, Motor, Effector)!'
  },
  'q23-ch1': {
    unitLabel: 'Ch. 14 · Movement, Nervous & Reproduction (Biology)',
    question: 'Where does fertilisation (fusion of haploid sperm n = 23 and ovum n = 23 into a diploid zygote 2n = 46) normally occur, and what is the primary role of the placenta?',
    options: [
      'In the uterus; the placenta directly mixes maternal and foetal blood',
      'In the oviduct (Fallopian tube); the placenta exchanges O₂, glucose, and CO₂/urea by diffusion without mixing maternal and foetal blood',
      'In the ovary; the placenta produces sperm cells',
      'In the cervix; the placenta pumps air directly into foetal lungs'
    ],
    hint: 'After ovulation, the egg meets sperm in the tube leading from the ovary before implanting in the uterus lining.',
    explanation: 'Fertilisation occurs in the oviduct (Fallopian tube), and the embryo implants into the uterus lining. The placenta transfers oxygen, nutrients, and wastes across thin membranes by diffusion without directly mixing maternal and foetal blood.',
    examinerTip: 'Classic Cambridge trap: mother’s blood and foetal blood NEVER mix directly inside the placenta!'
  },
  'q23-osn1': {
    unitLabel: 'Ch. 14 · Movement, Nervous & Reproduction (Biology)',
    question: 'A spinal reflex pathway from finger receptor → spinal cord → biceps measures 1.6 m with myelinated conduction speed 80 m/s and total synaptic delay 0.015 s. What is the total reflex response time, and why do nerves outperform adrenaline for pulling away from fire?',
    context: 't_total = (d / v_impulse) + t_synapse',
    options: [
      '0.035 s; electrical nerve impulses are far faster and locally targeted compared with slower blood-borne hormones',
      '0.200 s; hormones always travel faster than electrical nerve signals',
      '0.020 s; synapses cause zero time delay',
      '0.500 s; reflexes must wait for insulin from the pancreas'
    ],
    hint: 'Calculate t_conduction = 1.6 / 80 s first, then add t_synapse = 0.015 s!',
    explanation: 't_conduction = 1.6 / 80 = 0.020 s; t_total = 0.020 + 0.015 = 0.035 s (35 ms!). Nervous control sends ultra-rapid electrical impulses to exact muscles, whereas hormones travel more slowly in blood with broad, longer-lasting effects.',
    examinerTip: 'Compare Nerves vs Hormones on 3 axes: Speed (Fast vs Slower), Medium (Electrical/neurons vs Chemical/blood), Duration (Short vs Long-lasting)!'
  },

  /* ===================== CH. 15: BIOLOGY — GENETICS & ECOSYSTEMS ===================== */
  'q18-c1': {
    unitLabel: 'Ch. 15 · Genetics & Ecosystems (Biology)',
    question: 'In pea plants, round seed allele (B) is completely dominant over wrinkled seed allele (b). What phenotype does a heterozygous (Bb) plant express?',
    options: [
      'Completely wrinkled seeds',
      'Round seeds because dominant allele B masks recessive allele b',
      'Half-round, half-wrinkled on each single seed',
      'No seeds are produced at all'
    ],
    hint: 'A dominant allele (capital letter) is expressed in both homozygous dominant (BB) and heterozygous (Bb) genotypes.',
    explanation: 'A heterozygous Bb plant carries one dominant B allele and one recessive b allele; under complete dominance its expressed phenotype is ROUND seeds.',
    examinerTip: 'Distinguish Genotype (allele code: BB, Bb, bb) from Phenotype (observable trait: round, wrinkled).'
  },
  'q18-e1': {
    unitLabel: 'Ch. 15 · Genetics & Ecosystems (Biology)',
    question: 'Two heterozygous purple-flowered pea plants (Uu × Uu, where U = purple dominant, u = white recessive) are crossed. What is the probability of an offspring having WHITE flowers (uu)?',
    context: 'Monohybrid cross: Uu × Uu → draw a 2×2 Punnett square.',
    options: ['0%', '25% (1 in 4)', '50% (2 in 4)', '75% (3 in 4)'],
    hint: 'The 2×2 Punnett square for Uu × Uu produces UU, Uu, Uu, uu.',
    explanation: 'Out of 4 equally likely outcomes (1 UU : 2 Uu : 1 uu), only 1 (uu) gives white flowers → probability = 1/4 = 25% (3 : 1 phenotype ratio).',
    examinerTip: 'Memorise the classic heterozygous monohybrid ratios: 1 : 2 : 1 genotype, 3 : 1 phenotype!'
  },
  'q18-ch1': {
    unitLabel: 'Ch. 15 · Genetics & Ecosystems (Biology)',
    question: 'In a grassland ecosystem, producers (grass) capture 25,000 kJ/m²/yr of light energy. Applying the 10% trophic transfer rule, how much energy reaches the tertiary consumer (eagle) in: Grass → Grasshopper → Frog → Eagle?',
    context: 'Level 1: Grass (25,000 kJ) → Level 2: Grasshopper → Level 3: Frog → Level 4: Eagle',
    options: ['2,500 kJ', '250 kJ', '25 kJ', '2.5 kJ'],
    hint: 'Each step up a trophic level passes roughly 10% (× 0.1) onward; 90% is lost via respiration heat and undigested waste.',
    explanation: 'Grass = 25,000 kJ → Grasshopper (10%) = 2,500 kJ → Frog (10%) = 250 kJ → Eagle (10%) = 25 kJ!',
    examinerTip: 'This steep energy loss explains why food chains rarely exceed 4–5 trophic levels!'
  },
  'q18-osn1': {
    unitLabel: 'Ch. 15 · Genetics & Ecosystems (Biology)',
    question: 'In Stanley Miller & Harold Urey’s classic 1953 experiment simulating early Earth’s atmosphere with CH₄, NH₃, H₂, and water vapour subjected to electric sparks, what crucial organic compounds were synthesised?',
    options: [
      'Living bacterial cells dividing immediately',
      'Amino acids (protein building blocks) formed abiotically',
      'High concentrations of free oxygen gas (O₂)',
      'Chlorophyll and plant cellulose'
    ],
    hint: 'The Urey–Miller experiment tested the Oparin–Haldane chemical evolution hypothesis.',
    explanation: 'Electrical discharges (simulating early lightning) through reducing gases CH₄, NH₃, H₂, and H₂O abiotically produced amino acids, demonstrating organic monomers could arise from inorganic precursors (Ref. OSN-K IPA 2025 #1).',
    examinerTip: 'Early Earth’s simulated atmosphere in Urey–Miller contained NO free oxygen (O₂)!'
  },

  /* ===================== CH. 16: CHEMISTRY — MATTER & SEPARATION ===================== */
  'q19-c1': {
    unitLabel: 'Ch. 16 · Matter & Separation (Chemistry)',
    question: 'Which sequence lists an ELEMENT, a COMPOUND, and a MIXTURE in that exact order?',
    options: [
      'Water (H₂O) — Oxygen (O₂) — Table salt (NaCl)',
      'Iron (Fe) — Carbon dioxide (CO₂) — Air',
      'Air — Iron (Fe) — Seawater',
      'Sugar (C₁₂H₂₂O₁₁) — Gold (Au) — Carbon dioxide (CO₂)'
    ],
    hint: 'Element = 1 atom type; Compound = ≥2 elements chemically bonded in fixed ratio; Mixture = physically combined.',
    explanation: 'Iron (Fe) is an element, CO₂ is a chemically bonded compound, and air is a physical mixture of gases (N₂, O₂, Ar, CO₂).',
    examinerTip: 'Air and seawater are MIXTURES, not compounds — their composition can vary and they separate physically!'
  },
  'q19-e1': {
    unitLabel: 'Ch. 16 · Matter & Separation (Chemistry)',
    question: 'Which separation technique recovers PURE WATER from seawater, and in fractional form separates ethanol (b.p. 78 °C) from water (100 °C)?',
    options: [
      'Filtration through filter paper',
      'Distillation (simple & fractional distillation)',
      'Simple decanting',
      'Magnetic separation'
    ],
    hint: 'Relies on boiling-point differences followed by condensing vapour back into liquid.',
    explanation: 'Simple distillation collects pure solvent (water) from dissolved salt; fractional distillation separates miscible liquids with different boiling points such as ethanol (78 °C) and water (100 °C).',
    examinerTip: 'To collect only the SALT, use evaporation/crystallisation; to collect the WATER, you need distillation!'
  },
  'q19-ch1': {
    unitLabel: 'Ch. 16 · Matter & Separation (Chemistry)',
    question: 'In paper chromatography of marker ink, the solvent front climbs 8.0 cm from the pencil baseline while a blue pigment spot travels 6.0 cm. What is its R_f value, and why MUST the baseline be drawn in PENCIL?',
    context: 'R_f = distance travelled by spot / distance travelled by solvent front',
    options: [
      'R_f = 1.33; pencil speeds up solvent climb',
      'R_f = 0.75; graphite pencil is insoluble in the solvent so it will not dissolve and smear the chromatogram',
      'R_f = 0.25; pen ink is invisible on filter paper',
      'R_f = 0.75; graphite reacts chemically with blue ink'
    ],
    hint: 'R_f always lies between 0 and 1. What would happen if the baseline were drawn with ink pen?',
    explanation: 'R_f = 6.0 cm / 8.0 cm = 0.75 (dimensionless). A pencil baseline is used because graphite is insoluble in the solvent and stays put instead of running up the paper.',
    examinerTip: '“Why draw the chromatography baseline in pencil?” is one of the most frequent Cambridge chemistry exam questions!'
  },
  'q19-osn1': {
    unitLabel: 'Ch. 16 · Matter & Separation (Chemistry)',
    question: 'Pure ice is heated steadily at 1 atm while its temperature is logged every minute. From minute 3 to minute 7 the temperature stays flat at 0 °C despite continuous flame heating. What is the particle-level explanation?',
    options: [
      'The Bunsen burner stopped transferring thermal energy between minutes 3 and 7.',
      'Incoming heat energy is used entirely to overcome intermolecular attractions (latent heat) rather than raising average particle kinetic energy.',
      'Ice particles stop vibrating while melting.',
      'Heat energy converts into extra water mass instead of temperature.'
    ],
    hint: 'Temperature measures average kinetic energy; melting increases potential energy by loosening intermolecular bonds.',
    explanation: 'During a phase change at 0 °C, absorbed thermal energy breaks down the rigid lattice forces between water molecules (raising internal potential energy while average kinetic energy—and thus temperature—remains constant).',
    examinerTip: 'Pure substances show sharp flat melting/boiling plateaus; mixtures melt across a broad temperature range!'
  },

  /* ===================== CH. 17: CHEMISTRY — ATOMS, PERIODIC TABLE & BONDING ===================== */
  'q20-c1': {
    unitLabel: 'Ch. 17 · Atomic Structure (Chemistry)',
    question: 'A neutral sodium atom is written ²³₁₁Na (atomic number Z = 11, mass number A = 23). How many protons, neutrons, and electrons does it contain?',
    options: [
      '11 protons, 23 neutrons, 11 electrons',
      '11 protons, 12 neutrons, 11 electrons',
      '12 protons, 11 neutrons, 12 electrons',
      '23 protons, 11 neutrons, 11 electrons'
    ],
    hint: 'Protons = Z; Electrons (neutral) = Z; Neutrons = A − Z.',
    explanation: 'Z = 11 gives 11 protons and 11 electrons. Neutrons = A − Z = 23 − 11 = 12.',
    examinerTip: 'Mass number A (top) equals total PROTONS + NEUTRONS inside the nucleus (nucleons).'
  },
  'q20-e1': {
    unitLabel: 'Ch. 17 · Atomic Structure (Chemistry)',
    question: 'Element X has atomic number 17 (electron configuration 2 . 8 . 7). Where does X sit in the Periodic Table, and what ion does it readily form?',
    context: 'Occupied shells = Period  |  Outer valence electrons = Group',
    options: [
      'Period 3, Group VII (17 / Halogens); gains 1 electron to form X⁻',
      'Period 2, Group VII; loses 7 electrons to form X⁷⁺',
      'Period 3, Group I (Alkali Metals); loses 1 electron to form X⁺',
      'Period 7, Group III; unreactive like noble gases'
    ],
    hint: 'Count occupied shells (2, 8, 7 → 3 shells) and check how many electrons complete the outer octet (8).',
    explanation: '2.8.7 has 3 shells (Period 3) and 7 valence electrons (Group 17 / Halogens — Chlorine, Cl). Gaining 1 electron achieves a full 2.8.8 octet, forming Cl⁻.',
    examinerTip: 'Metals (1–3 valence e⁻) tend to LOSE electrons (+); Non-metals (5–7 valence e⁻) tend to GAIN electrons (−).'
  },
  'q20-ch1': {
    unitLabel: 'Ch. 17 · Atomic Structure (Chemistry)',
    question: 'Why does solid table salt (NaCl, an ionic crystal) have a very high melting point (801 °C) and conduct electricity ONLY when molten or dissolved in water, never as a solid?',
    options: [
      'Because NaCl consists of tiny volatile covalent molecules.',
      'Because strong electrostatic forces lock Na⁺ and Cl⁻ ions in a rigid giant lattice when solid, but ions become free to move and carry charge when molten or aqueous.',
      'Because water creates brand-new free electrons inside salt.',
      'Because sodium reverts into pure metal in water.'
    ],
    hint: 'Electrical conduction requires mobile charged particles (free ions or electrons)!',
    explanation: 'Strong electrostatic attraction between oppositely charged Na⁺ and Cl⁻ ions requires huge energy to break (high m.p.). Solid ions are fixed in place; molten or dissolved ions move freely to conduct current.',
    examinerTip: 'Contrast with simple covalent molecules (H₂O, CO₂, CH₄): weak intermolecular forces → low boiling points & non-conductors!'
  },
  'q20-osn1': {
    unitLabel: 'Ch. 17 · Atomic Structure (Chemistry)',
    question: 'Consider four species: ¹⁶₈O²⁻, ²⁰₁₀Ne, ²³₁₁Na⁺, and ²⁷₁₃Al³⁺. What fundamental property do ALL FOUR share?',
    context: 'Negative charge (−) means gained electrons; positive charge (+) means lost electrons.',
    options: [
      'All four have the exact same number of protons',
      'All four have identical neutron counts',
      'All four have the exact same electron configuration (10 electrons: 2 . 8) — they are isoelectronic',
      'All four are isotopes of the same element'
    ],
    hint: 'Count electrons for each: O²⁻ = 8 + 2; Ne = 10; Na⁺ = 11 − 1; Al³⁺ = 13 − 3!',
    explanation: 'O²⁻ (10 e⁻), Ne (10 e⁻), Na⁺ (10 e⁻), and Al³⁺ (10 e⁻) all share the stable 2.8 neon electron shell — they are ISOELECTRONIC species!',
    examinerTip: 'Isotopes = same protons, different neutrons; Isobars = same mass number; Isoelectronic = same electron count!'
  },

  /* ===================== CH. 18: CHEMISTRY — ACIDS, BASES & pH ===================== */
  'q21-c1': {
    unitLabel: 'Ch. 18 · Acids, Bases & pH (Chemistry)',
    question: 'A glass-cleaner solution turns Universal Indicator deep purple (pH 12) and turns red litmus paper blue. This solution is...',
    options: ['A strong acid', 'Neutral', 'A strong alkali (base)', 'A weak acid'],
    hint: 'pH scale: < 7 Acidic (red–yellow), 7 Neutral (green), > 7 Alkaline (blue–purple).',
    explanation: 'pH 12 (far above 7), purple universal indicator, and red → blue litmus all identify a strong alkali.',
    examinerTip: 'Litmus check: Acids turn blue litmus RED; Alkalis turn red litmus BLUE.'
  },
  'q21-e1': {
    unitLabel: 'Ch. 18 · Acids, Bases & pH (Chemistry)',
    question: 'When sulfuric acid (H₂SO₄) is neutralised by magnesium oxide (MgO), which salt and by-product are formed?',
    context: 'Acid + Base → Salt + Water',
    options: [
      'Magnesium chloride (MgCl₂) + Water',
      'Magnesium sulfate (MgSO₄) + Water (H₂O)',
      'Magnesium nitrate + Hydrogen gas',
      'Sodium sulfate + Carbon dioxide'
    ],
    hint: 'Hydrochloric → chloride; Sulfuric → sulfate; Nitric → nitrate!',
    explanation: 'H₂SO₄ + MgO → MgSO₄ (magnesium sulfate) + H₂O (water). The salt’s first name comes from the metal (magnesium) and second name from the acid (sulfate).',
    examinerTip: 'Cambridge salt-naming rule: HCl → Chloride, H₂SO₄ → Sulfate, HNO₃ → Nitrate!'
  },
  'q21-ch1': {
    unitLabel: 'Ch. 18 · Acids, Bases & pH (Chemistry)',
    question: 'Two tubes react with dilute HCl. Tube A (magnesium ribbon) releases a gas giving a “squeaky pop” with a lit splint. Tube B (chalk CaCO₃) releases a gas turning limewater milky. Identify gases A and B:',
    options: [
      'Tube A: Oxygen (O₂) | Tube B: Hydrogen (H₂)',
      'Tube A: Hydrogen (H₂) | Tube B: Carbon dioxide (CO₂)',
      'Tube A: Carbon dioxide (CO₂) | Tube B: Oxygen (O₂)',
      'Tube A: Nitrogen (N₂) | Tube B: Chlorine (Cl₂)'
    ],
    hint: 'Acid + Metal → Salt + H₂; Acid + Carbonate → Salt + Water + CO₂.',
    explanation: 'Mg + HCl liberates Hydrogen (H₂, squeaky pop test). CaCO₃ + HCl liberates Carbon dioxide (CO₂, turns limewater Ca(OH)₂ cloudy white).',
    examinerTip: 'Three classic Cambridge gas tests: H₂ = lit splint squeaky pop; O₂ = relights glowing splint; CO₂ = milky limewater!'
  },
  'q21-osn1': {
    unitLabel: 'Ch. 18 · Acids, Bases & pH (Chemistry)',
    question: 'The pH scale is base-10 logarithmic. If Solution P has pH = 2 and Solution Q has pH = 5, how does the hydrogen ion concentration [H⁺] in P compare with Q?',
    context: 'Each 1-unit drop in pH increases [H⁺] concentration by a factor of 10.',
    options: ['3 times higher', '30 times higher', '100 times higher', '1,000 times higher (10³×)'],
    hint: 'Difference ΔpH = 5 − 2 = 3 units → multiply by 10 three times (10³)!',
    explanation: 'Since pH = −log₁₀[H⁺], a 3-unit pH difference means Solution P (pH 2) has 10³ = 1,000 times greater [H⁺] concentration than Solution Q (pH 5)!',
    examinerTip: 'Never fall for 3× — pH steps are powers of 10 (10³ = 1,000×)!'
  },

  /* ===================== CH. 19: CHEMISTRY — REACTIVITY SERIES & CORROSION ===================== */
  'q24-c1': {
    unitLabel: 'Ch. 19 · Reactivity Series (Chemistry)',
    question: 'Which list correctly orders metals from MOST REACTIVE down to LEAST REACTIVE in the Reactivity Series?',
    options: [
      'Gold (Au) > Copper (Cu) > Iron (Fe) > Magnesium (Mg)',
      'Potassium (K) > Magnesium (Mg) > Zinc (Zn) > Iron (Fe) > Copper (Cu)',
      'Copper (Cu) > Zinc (Zn) > Potassium (K) > Gold (Au)',
      'Iron (Fe) > Potassium (K) > Copper (Cu) > Magnesium (Mg)'
    ],
    hint: 'Group 1 alkali metals like Potassium (K) react vigorously with cold water, whereas Copper (Cu) and Gold (Au) sit at the bottom.',
    explanation: 'Standard Cambridge Reactivity Series: K > Na > Ca > Mg > Al > [C] > Zn > Fe > [H] > Cu > Ag > Au.',
    examinerTip: 'Memorise both non-metal benchmarks: Carbon [C] sits between Al and Zn; Hydrogen [H] sits between Fe and Cu!'
  },
  'q24-c2': {
    unitLabel: 'Ch. 19 · Reactivity Series (Chemistry)',
    question: 'Which two substances MUST BOTH be present simultaneously for an iron (Fe) nail to rust?',
    options: [
      'Water alone (even with zero oxygen)',
      'Oxygen gas alone (in completely dry air)',
      'Water (H₂O) AND Oxygen (O₂) together',
      'Nitrogen gas and carbon dioxide'
    ],
    hint: 'Why does an iron nail sealed in boiled oxygen-free water under a layer of oil NOT rust?',
    explanation: 'Rust is hydrated iron(III) oxide (Fe₂O₃·xH₂O), requiring BOTH water and oxygen simultaneously (salt NaCl speeds up rusting!).',
    examinerTip: 'Classic 3-tube rusting test: Dry air (CaCl₂) = no rust; Boiled water + oil = no rust; Water + air = RUSTS!'
  },
  'q24-e1': {
    unitLabel: 'Ch. 19 · Reactivity Series (Chemistry)',
    question: 'A clean iron nail (Fe) is placed into blue copper(II) sulfate solution (CuSO₄). What changes occur and why?',
    context: 'Reactivity Series: Mg > Zn > Fe > Cu > Ag',
    options: [
      'No change at all because copper is more reactive than iron.',
      'The blue solution fades to pale green (FeSO₄) and reddish-brown solid Copper (Cu) coats the iron nail.',
      'The solution turns purple and pure oxygen gas bubbles out.',
      'The iron nail vanishes into carbon dioxide gas.'
    ],
    hint: 'Check Fe vs Cu on the series: the higher metal displaces the lower metal’s ions from solution!',
    explanation: 'Because Iron (Fe) outranks Copper (Cu), Fe displaces Cu²⁺ ions: Fe(s) + CuSO₄(aq) → FeSO₄(aq, pale green) + Cu(s, red-brown) + heat!',
    examinerTip: 'Conversely, dipping a Copper wire into FeSO₄ solution produces zero reaction!'
  },
  'q24-ch1': {
    unitLabel: 'Ch. 19 · Reactivity Series (Chemistry)',
    question: 'Aluminium (Al) is far more abundant in Earth’s crust than Iron (Fe), yet extracting Aluminium from bauxite ore (Al₂O₃) costs far more than extracting Iron from haematite (Fe₂O₃). What is the key chemical reason?',
    options: [
      'Aluminium sits ABOVE Carbon in the Reactivity Series, so carbon cannot reduce its oxide and expensive molten Electrolysis is required.',
      'Iron requires no heating at all to extract from ore.',
      'Aluminium is found uncombined as nuggets on the seabed.',
      'Carbon can only react with noble metals like Gold.'
    ],
    hint: 'Compare Aluminium (Al) and Iron (Fe) against the position of Carbon [C] in the Reactivity Series!',
    explanation: 'Iron sits BELOW Carbon and can be cheaply reduced by coke/carbon in a blast furnace (2Fe₂O₃ + 3C → 4Fe + 3CO₂). Aluminium sits ABOVE Carbon, so its Al–O bonds are too strong and require electricity-intensive molten electrolysis!',
    examinerTip: 'Cambridge extraction rule: Above C → Electrolysis; Below C → Carbon reduction; Bottom (Au/Pt) → Found native!'
  },
  'q24-osn1': {
    unitLabel: 'Ch. 19 · Reactivity Series (Chemistry)',
    question: 'Galvanised steel (iron coated with Zinc, Zn) remains protected from rust even when deeply scratched to expose iron (Fe). Why does the SAME NOT happen to a scratched tin-plated food can (Sn, below Fe)?',
    context: 'Reactivity order: Mg > Zn > Fe > Sn > Cu',
    options: [
      'Zinc (Zn) is more reactive than Iron so Zinc corrodes sacrificially first, whereas Tin (Sn) is less reactive so the exposed Iron corrodes even faster!',
      'Tin melts at room temperature.',
      'Zinc fuses with iron to form stainless gold.',
      'Scratches on tin cans self-seal with oxygen.'
    ],
    hint: 'Compare Zn > Fe > Sn: which metal loses electrons (oxidises) more readily when both contact moist air?',
    explanation: 'Because Zn > Fe, when galvanised steel is scratched, Zinc preferentially oxidises to protect the exposed iron (sacrificial protection). Because Fe > Sn, scratching tin plate makes Iron the more reactive metal so iron rusts rapidly!',
    examinerTip: 'This exact principle explains why steel ship hulls bolt on Magnesium (Mg) or Zinc (Zn) sacrificial anode blocks!'
  },

  /* ===================== CH. 20: CHEMISTRY — REACTIONS & RATE ===================== */
  'q22-c1': {
    unitLabel: 'Ch. 20 · Reactions & Rate (Chemistry)',
    question: 'When ammonium nitrate powder dissolves in water inside a beaker, the thermometer drops sharply from 26 °C to 14 °C and the glass feels cold. This process is...',
    options: [
      'Exothermic, releasing heat to the surroundings',
      'Endothermic, absorbing thermal energy from the water and surroundings',
      'Complete combustion',
      'A physical change involving zero energy transfer'
    ],
    hint: 'Why does the thermometer drop and the beaker feel COLD? Heat is drawn OUT of the water INTO the process!',
    explanation: 'An ENDOTHERMIC process absorbs thermal energy from the surroundings, lowering thermometer temperature (the principle behind instant sports cold packs).',
    examinerTip: 'EXothermic = heat EXits (temp rises); ENdothermic = heat ENters (temp falls)!'
  },
  'q22-e1': {
    unitLabel: 'Ch. 20 · Reactions & Rate (Chemistry)',
    question: 'A student reacts 5.0 g marble chips (CaCO₃) with 50.0 g HCl in an OPEN conical flask on a digital balance. At the end the balance reads 52.8 g (down by 2.2 g). Was Lavoisier’s Law of Conservation of Mass broken?',
    context: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)',
    options: [
      'Yes, some calcium atoms were destroyed into energy.',
      'No; total mass stays 55.0 g because the missing 2.2 g escaped as CO₂ gas from the open flask.',
      'Yes, Conservation of Mass only applies to solids.',
      'No; the digital balance must have lost calibration.'
    ],
    hint: 'Check the state symbols of the products — is one product a GAS (g)?',
    explanation: 'Conservation of Mass holds strictly! The scale dropped by 2.2 g purely because gaseous CO₂ escaped into the room. Sealing the flask with a balloon keeps the total reading at exactly 55.0 g.',
    examinerTip: 'Conversely, burning magnesium ribbon in an open crucible GAINS mass on the scale because it bonds with O₂ from air!'
  },
  'q22-ch1': {
    unitLabel: 'Ch. 20 · Reactions & Rate (Chemistry)',
    question: 'Which stoichiometric coefficients (a, b, c) balance the iron rusting equation:  a Fe  +  b O₂  →  c Fe₂O₃ ?',
    context: 'Every element must have identical atom counts on left (reactants) and right (products).',
    options: ['a = 2, b = 3, c = 1', 'a = 4, b = 3, c = 2', 'a = 2, b = 2, c = 1', 'a = 3, b = 2, c = 2'],
    hint: 'Balance oxygen first (LCM of 2 and 3 is 6), then count iron atoms!',
    explanation: 'Choose c = 2 (6 O atoms) → b = 3 O₂ (3×2 = 6 O atoms). Right side now has 2×2 = 4 Fe atoms → a = 4. Balanced: 4Fe + 3O₂ → 2Fe₂O₃.',
    examinerTip: 'Golden balancing rule: ONLY adjust front coefficients — NEVER alter chemical subscripts!'
  },
  'q22-osn1': {
    unitLabel: 'Ch. 20 · Reactions & Rate (Chemistry)',
    question: 'Two trials react the SAME mass (2.0 g) of CaCO₃ with excess HCl of identical volume, concentration, and temperature (25 °C). Trial I uses large lumps; Trial II uses fine powder. How do their CO₂ volume-vs-time graphs compare?',
    options: [
      'Trial II has a steeper initial gradient (faster) AND produces twice the total CO₂ volume.',
      'Trial II has a steeper initial gradient (finishes sooner), yet reaches the EXACT SAME final CO₂ volume as Trial I.',
      'Trial I is faster because large lumps are heavier.',
      'Both graphs have identical gradients and finishing times.'
    ],
    hint: 'Larger surface area boosts successful collision frequency, but did the limiting reactant mass (2.0 g CaCO₃) change?',
    explanation: 'Fine powder exposes far greater surface area → higher frequency of successful collisions → steeper initial slope and shorter completion time. Since both trials start with the same 2.0 g limiting CaCO₃, both plateau at the EXACT SAME total CO₂ volume!',
    examinerTip: 'Surface area, temperature, and catalysts change RATE (initial slope); limiting reactant mass governs TOTAL PRODUCT yield!'
  }
};
