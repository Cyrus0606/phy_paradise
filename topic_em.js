// =========================================================================
// topic_em.js — Section D: Electricity and Magnetism (HKDSE Physics 2026/2027)
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.em = {
  id: 'em',
  code: 'Unit 4',
  order: 4,
  title: 'Electricity and Magnetism',
  subtitle: 'Understand electric charges, circuits, magnetic fields, and how changing magnetic flux generates electricity.',
  palette: {
    light: { bg: '#fefce8', border: '#fde047', icon: '#ca8a04', bar: '#eab308' },
    dark:  { bg: 'rgba(202, 138, 4, 0.2)', border: 'rgba(250, 204, 21, 0.35)', icon: '#fde047', bar: '#eab308' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <path stroke-linecap="round" stroke-linejoin="round" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Coulomb\'s law & point-charge field (D1–D2)', formula: '$F = \\dfrac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2} \\quad|\\quad E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$', notes: 'Between parallel plates separated by $d$: $E = \\frac{V}{d}$ (D3).' },
    { concept: 'Ohm\'s law, Charge & Resistivity (D4)', formula: '$V = IR \\quad|\\quad Q = It \\quad|\\quad R = \\dfrac{\\rho l}{A}$', mustMemorize: true, notes: '$V = IR$ and $Q = It$ are essential to know by heart. Doubling length at constant volume quadruples $R$.' },
    { concept: 'Resistors in series & parallel (D5–D6)', formula: '$R = R_1 + R_2 \\quad|\\quad \\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$', notes: 'Adding any resistor in parallel always lowers equivalent resistance.' },
    { concept: 'Internal resistance & Power (D7)', formula: '$\\varepsilon = V + Ir \\quad|\\quad P = IV = I^2 R = \\dfrac{V^2}{R}$', notes: 'On a $V\\text{–}I$ graph of a cell, $y$-intercept $= \\varepsilon$ and slope $= -r$. $1\\text{ kW h} = 3.6\\text{ MJ}$.' },
    { concept: 'Magnetic force (D8–D9)', formula: '$F = BQv\\sin\\theta \\quad|\\quad F = BIl\\sin\\theta$', notes: 'Direction by Fleming\'s Left-Hand Rule (conventional current).' },
    { concept: 'Magnetic fields (D10–D11)', formula: '$B = \\dfrac{\\mu_0 I}{2\\pi r} \\quad|\\quad B = \\dfrac{\\mu_0 NI}{l}$', notes: 'Parallel wires carrying currents in the SAME direction attract; opposite directions repel.' },
    { concept: 'Faraday\'s law & Lenz\'s law (D12)', formula: '$\\varepsilon = -N\\dfrac{\\Delta\\Phi}{\\Delta t} \\quad|\\quad \\Phi = BA\\cos\\theta$', notes: 'Induced current always opposes the change in magnetic flux producing it.' },
    { concept: 'A.C. & Transformers (D13–D14)', formula: '$V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}} \\quad|\\quad \\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} \\quad|\\quad P_{\\text{loss}} = I^2 R$', notes: 'High-voltage transmission reduces $I$, sharply cutting cable heat loss $I^2 R$.' }
  ],
  recallCards: [
    { id: 'e-r1', prompt: 'State the formula for uniform electric field strength $E$ between two parallel plates separated by $d$ at p.d. $V$.', sub: 'Use E, V, d', answer: '$E = \\dfrac{V}{d}$', accepted: ['e=v/d', 'v/d'], note: 'Units: $\\text{V m}^{-1}$ or $\\text{N C}^{-1}$.' },
    { id: 'e-r2', prompt: 'Which wire (Live, Neutral, or Earth) must switches and fuses be connected to?', sub: 'One word', answer: 'Live wire', accepted: ['live', 'live wire'], note: 'Isolates the appliance from high potential when switched off or when the fuse blows.' },
    { id: 'e-r3', prompt: 'State the formula for the magnetic force on a straight wire of length $l$ carrying current $I$ perpendicular to field $B$.', sub: 'Use F, B, I, l', answer: '$F = BIl$', accepted: ['f=bil', 'bil'], note: 'Direction is given by Fleming\'s Left-Hand Rule.' },
    { id: 'e-r4', prompt: 'State the relationship between peak voltage $V_0$ and r.m.s. voltage $V_{\\text{rms}}$ for sinusoidal a.c.', sub: 'Use V0 and √2', answer: '$V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}$', accepted: ['v_rms=v0/sqrt(2)', 'vrms=v0/√2', 'v0/√2', 'v0/sqrt(2)'], note: 'For $220\\text{ V}$ r.m.s. mains, peak voltage $V_0 \\approx 311\\text{ V}$.' },
    { id: 'e-r5', prompt: 'State the energy equivalent of $1\\text{ kW h}$ in megajoules (MJ).', sub: 'Number + MJ', answer: '$3.6\\text{ MJ}$', accepted: ['3.6 mj', '3.6', '3.6e6 j'], note: '$1\\text{ kW h} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}$.' }
  ],
  standardQuestions: [
    {
      id: 'e-s1', cat: 'Resistivity',
      prompt: 'A cylindrical metal wire has resistance $R$. It is melted and recast into a wire of twice the original length with the same volume. What is its new resistance?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['$4R$', '$2R$', '$0.5R$', '$8R$'],
      ans: 0,
      exp: 'Constant volume means doubling $l$ halves $A$. From $R = \\frac{\\rho l}{A}$, $R_{\\text{new}} = \\frac{\\rho(2l)}{A/2} = 4R$.'
    },
    {
      id: 'e-s2', cat: 'Domestic Electricity',
      prompt: 'An electric kettle is rated "$220\\text{ V}, 2200\\text{ W}$". Which fuse rating is most suitable for its plug?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['$13\\text{ A}$', '$5\\text{ A}$', '$10\\text{ A}$', '$3\\text{ A}$'],
      ans: 0,
      exp: 'Normal current $I = \\frac{P}{V} = \\frac{2200}{220} = 10\\text{ A}$. The fuse rating should be slightly higher than normal current ($13\\text{ A}$).'
    },
    {
      id: 'e-s3', cat: 'Circuit Analysis',
      prompt: 'Three identical bulbs are connected in parallel to an ideal battery (zero internal resistance). If one bulb burns out, what happens to the brightness of the remaining two bulbs?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['Remains unchanged', 'Increases', 'Decreases', 'Both go out'],
      ans: 0,
      exp: 'With $r = 0$, each parallel branch still receives the full battery e.m.f. $\\varepsilon$, so power in the remaining bulbs is unchanged.'
    },
    {
      id: 'e-s4', cat: 'Magnetic Force on Currents',
      prompt: 'Two long parallel straight wires carry steady currents in the SAME direction. What magnetic force acts between them?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['They attract each other', 'They repel each other', 'No magnetic force acts between them', 'They experience a torque only'],
      ans: 0,
      exp: 'Applying the right-hand grip rule and Fleming\'s left-hand rule shows parallel currents in the same direction attract.'
    },
    {
      id: 'e-s5', cat: 'Electromagnetic Induction',
      prompt: 'A bar magnet is dropped N-pole first through a vertical copper ring. Looking from above, what is the direction of the induced current as the N-pole approaches the ring?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['Anticlockwise (to create an upper N-pole that repels the approaching magnet)', 'Clockwise (to create an upper S-pole that attracts the magnet)', 'Zero current until the magnet passes the centre', 'Alternating rapidly'],
      ans: 0,
      exp: 'By Lenz\'s law, the ring opposes the approaching N-pole by generating an N-pole on its top face (anticlockwise current viewed from above).'
    },
    {
      id: 'e-s6', cat: 'Transformers',
      prompt: 'An ideal transformer has $200$ turns on the primary coil and $1000$ turns on the secondary coil. If a $12\\text{ V}$ d.c. battery is connected to the primary coil, what is the steady secondary voltage?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['$0\\text{ V}$', '$60\\text{ V}$', '$2.4\\text{ V}$', '$12\\text{ V}$'],
      ans: 0,
      exp: 'Transformers require a CHANGING magnetic flux (a.c.). Steady d.c. gives $\\frac{\\Delta\\Phi}{\\Delta t} = 0$, so secondary voltage is $0\\text{ V}$.'
    },
    {
      id: 'e-s7', cat: 'Power Transmission',
      prompt: 'Why is electrical power transmitted over long distances at very high voltages?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['To reduce transmission current $I$, thereby reducing resistive power loss $I^2R$ in the cables', 'To increase the resistance of the transmission cables', 'To ensure the electricity arrives faster at the substation', 'To eliminate the need for transformers'],
      ans: 0,
      exp: 'For fixed power $P = VI$, stepping up $V$ reduces $I$, and cable heat loss $P_{\\text{loss}} = I^2R$ drops by the square of the step-up factor.'
    },
    {
      id: 'e-s8', cat: 'Electrostatics · Induction',
      prompt: 'A positively charged rod is brought near an isolated neutral metal sphere (without touching). The far side is briefly earthed, then the earth is removed, and finally the rod is taken away. What charge remains on the sphere?',
      sub: 'Section D · Electricity and Magnetism',
      options: ['Negative charge', 'Positive charge', 'Neutral (no net charge)', 'Alternating charge'],
      ans: 0,
      exp: 'Electrons flow from Earth onto the sphere to neutralise the induced positive charge on the far side, leaving a net negative charge.'
    }
  ],
  extendedQuestions: [
    {
      id: 'e-x1', exclusive: true, cat: 'Internal Resistance Trap',
      prompt: 'Three identical bulbs are connected in parallel to a battery that HAS non-negligible internal resistance $r$. If one bulb burns out, what happens to the brightness of the remaining two bulbs?',
      sub: 'Extended Practice Bank',
      options: ['They become brighter because total current drops, reducing the voltage drop $Ir$ across internal resistance', 'They remain equally bright', 'They become dimmer because less current leaves the battery', 'They go out'],
      ans: 0,
      exp: 'Removing a parallel branch increases $R_{\\text{ext}}$, lowering main current $I$. Terminal p.d. $V = \\varepsilon - Ir$ increases, making the remaining bulbs brighter.'
    },
    {
      id: 'e-x2', exclusive: true, cat: 'Charged Particle in Magnetic Field',
      prompt: 'An electron enters a uniform magnetic field perpendicularly with speed $v$ and moves in a circular path of radius $r$. If the speed is doubled to $2v$, what happens to $r$ and the period $T$?',
      sub: 'Extended Practice Bank',
      options: ['Radius doubles to $2r$; period $T$ remains unchanged', 'Radius doubles to $2r$; period halves to $T/2$', 'Radius quadruples to $4r$; period doubles to $2T$', 'Both radius and period remain unchanged'],
      ans: 0,
      exp: '$r = \\frac{mv}{Bq} \\propto v$ (doubles). Period $T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{Bq}$ is independent of $v$.'
    },
    {
      id: 'e-x3', exclusive: true, cat: 'Transformer Losses',
      prompt: 'Why is the soft-iron core of a practical transformer made of thin insulated laminations rather than a solid block of iron?',
      sub: 'Extended Practice Bank',
      options: ['To increase electrical resistance across the core and reduce eddy current heating losses', 'To reduce flux leakage between the primary and secondary coils', 'To prevent the core from becoming permanently magnetised', 'To reduce the resistance of the copper coils'],
      ans: 0,
      exp: 'Insulated laminations break up eddy current paths, greatly reducing $I^2R$ heating losses in the iron core.'
    },
    {
      id: 'e-x4', exclusive: true, cat: 'Motional e.m.f.',
      prompt: 'A straight metal rod of length $0.50\\text{ m}$ moves at $4.0\\text{ m s}^{-1}$ perpendicular to a uniform $0.30\\text{ T}$ magnetic field. What is the induced e.m.f. across its ends?',
      sub: 'Extended Practice Bank',
      options: ['$0.60\\text{ V}$', '$1.20\\text{ V}$', '$0.15\\text{ V}$', '$6.0\\text{ V}$'],
      ans: 0,
      exp: 'Motional e.m.f. $\\varepsilon = Blv = 0.30 \\times 0.50 \\times 4.0 = 0.60\\text{ V}$.'
    },
    {
      id: 'e-x5', exclusive: true, cat: 'Power Transmission Calculation',
      prompt: 'Power of $100\\text{ kW}$ is transmitted through cables of total resistance $2.0\\text{ }\\Omega$ at $10\\text{ kV}$ r.m.s. What percentage of the transmitted power is lost as heat in the cables?',
      sub: 'Extended Practice Bank',
      options: ['$0.2\\%$', '$2.0\\%$', '$0.02\\%$', '$5.0\\%$'],
      ans: 0,
      exp: '$I = \\frac{100\\,000}{10\\,000} = 10\\text{ A}$. $P_{\\text{loss}} = 10^2(2.0) = 200\\text{ W}$. Percentage $= \\frac{200}{100\\,000} \\times 100\\% = 0.2\\%$.'
    },
    {
      id: 'e-x6', exclusive: true, cat: 'Ammeter & Voltmeter Loading',
      prompt: 'When measuring a VERY HIGH resistance ($\\sim 100\\text{ k}\\Omega$) using a low-resistance ammeter and a voltmeter ($\\sim 200\\text{ k}\\Omega$), which connection is more accurate?',
      sub: 'Extended Practice Bank',
      options: ['Connect the ammeter in series with the resistor, and the voltmeter across BOTH the ammeter and the resistor', 'Connect the voltmeter directly across the resistor only', 'Both connections give identical readings', 'Remove the ammeter and read voltage only'],
      ans: 0,
      exp: 'For high $R$, the p.d. across the low-resistance ammeter is negligible, whereas placing the voltmeter directly across $R$ draws substantial parallel current.'
    },
    {
      id: 'e-x7', exclusive: true, cat: 'A.C. Generator Frequency',
      prompt: 'If the rotation frequency of a simple a.c. generator coil is DOUBLED, what happens to the peak e.m.f. $\\varepsilon_0$ and the frequency $f$ of the output voltage?',
      sub: 'Extended Practice Bank',
      options: ['Both peak e.m.f. $\\varepsilon_0$ and frequency $f$ double', 'Frequency $f$ doubles, but peak e.m.f. $\\varepsilon_0$ remains unchanged', 'Peak e.m.f. quadruples and frequency doubles', 'Both remain unchanged'],
      ans: 0,
      exp: '$\\varepsilon_0 = NBA\\omega = 2\\pi f NBA$, so doubling $f$ doubles both the frequency and the peak e.m.f.'
    },
    {
      id: 'e-x8', exclusive: true, cat: 'Electrostatic Equipotential',
      prompt: 'A charge $+2.0\\text{ }\\mu\\text{C}$ is moved from point A (potential $+50\\text{ V}$) to point B (potential $+150\\text{ V}$). How much work is done by an external agent against the electric field?',
      sub: 'Extended Practice Bank',
      options: ['$2.0 \\times 10^{-4}\\text{ J}$', '$3.0 \\times 10^{-4}\\text{ J}$', '$1.0 \\times 10^{-4}\\text{ J}$', '$0\\text{ J}$'],
      ans: 0,
      exp: '$W = q\\Delta V = (2.0 \\times 10^{-6})(150 - 50) = 2.0 \\times 10^{-4}\\text{ J}$.'
    }
  ]
};
