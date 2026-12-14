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
  }
};
