// =========================================================================
// topic_heat.js — Section A: Heat and Gases (HKDSE Physics 2026/2027 Syllabus)
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.heat = {
  id: 'heat',
  code: 'Unit 1',
  order: 1,
  title: 'Heat and Gases',
  subtitle: 'See how temperature, heat transfer, phase changes, and gas laws connect to the motion of molecules.',
  palette: {
    light: { bg: '#fff7ed', border: '#fed7aa', icon: '#ea580c', bar: '#f97316' },
    dark:  { bg: 'rgba(234, 88, 12, 0.2)', border: 'rgba(251, 146, 60, 0.35)', icon: '#fdba74', bar: '#f97316' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <path stroke-linecap="round" stroke-linejoin="round" d="M14 14.76V3.5a2 2 0 10-4 0v11.26a4 4 0 104 0z"/>
    <path stroke-linecap="round" d="M12 17.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Kelvin temperature scale', formula: '$T\\text{ (K)} = T\\text{ }(^{\\circ}\\text{C}) + 273.15$', mustMemorize: true, notes: 'Absolute zero ($0\\text{ K}$) is the temperature at which the average molecular KE of an ideal gas is zero.' },
    { concept: 'Heating & cooling (A1)', formula: '$E = mc\\Delta T = C\\Delta T$', notes: 'Specific heat capacity of water $c = 4200\\text{ J kg}^{-1}\\text{ }^{\\circ}\\text{C}^{-1}$. High $c$ moderates coastal climates.' },
    { concept: 'Change of state (A2)', formula: '$E = l\\Delta m$', notes: 'At constant temperature, latent heat changes molecular PE only; average molecular KE remains unchanged.' },
    { concept: 'Power & energy balance', formula: '$E = Pt = mc\\Delta T + ml$', mustMemorize: true, notes: 'Use an unheated control funnel when measuring $l_f$ of ice to subtract heat absorbed from surroundings.' },
    { concept: 'Heat transfer processes', formula: '$\\text{Conduction, Convection, Radiation}$', notes: 'Dull black surfaces are best absorbers & emitters; shiny silvery surfaces are best reflectors.' },
    { concept: 'Ideal gas equation (A3)', formula: '$pV = nRT \\quad\\text{and}\\quad \\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$', notes: '$T$ MUST be in Kelvin (K). $R = 8.31\\text{ J mol}^{-1}\\text{ K}^{-1}$.' },
    { concept: 'Kinetic theory equation (A4)', formula: '$pV = \\dfrac{1}{3} N m \\overline{c^2}$', notes: 'Relates macroscopic gas pressure $p$ to molecular mass $m$ and mean square speed $\\overline{c^2}$.' },
    { concept: 'Average molecular KE (A5)', formula: '$E_K = \\dfrac{3RT}{2N_A} = \\dfrac{3}{2} kT$', notes: 'Depends ONLY on Kelvin temperature $T$, independent of molar mass or type of gas.' },
    { concept: 'Root-mean-square speed', formula: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$', mustMemorize: true, notes: 'At the same temperature, lighter gas molecules (smaller molar mass $M$) have a higher $c_{\\text{rms}}$.' },
    { concept: 'Internal energy of ideal gas', formula: '$U = \\dfrac{3}{2} nRT = \\dfrac{3}{2} pV$', mustMemorize: true, notes: 'Negligible intermolecular forces mean molecular PE $= 0$, so $U$ equals total molecular KE.' }
  ],
  recallCards: [
    { id: 'h-r1', prompt: 'State the formula for heat energy transferred during a temperature change $\\Delta T$ of mass $m$.', sub: 'Use E (or Q), m, c, ΔT', answer: '$E = mc\\Delta T$', accepted: ['e=mcdt', 'q=mcdt', 'q=mcδt', 'e=mcδt', 'mcdt', 'mcδt', 'mcΔt'], note: 'Specific heat capacity $c$ has unit $\\text{J kg}^{-1}\\text{ }^{\\circ}\\text{C}^{-1}$.' },
    { id: 'h-r2', prompt: 'State the equation of state for an ideal gas.', sub: 'Use p, V, n, R, T', answer: '$pV = nRT$', accepted: ['pv=nrt', 'p*v=n*r*t'], note: '$p$ in Pa, $V$ in $\\text{m}^3$, $n$ in mol, $R = 8.31\\text{ J mol}^{-1}\\text{ K}^{-1}$, $T$ in K.' },
    { id: 'h-r3', prompt: 'During boiling of pure water at $100\\text{ }^{\\circ}\\text{C}$, which form of molecular energy increases?', sub: 'kinetic energy or potential energy', answer: 'Molecular potential energy', accepted: ['potential energy', 'pe', 'molecular potential energy', 'molecular pe'], note: 'Temperature stays constant, so average molecular KE is unchanged; latent heat increases molecular PE.' },
    { id: 'h-r4', prompt: 'State the SI unit of specific latent heat of fusion.', sub: 'Standard SI unit', answer: '$\\text{J kg}^{-1}$', accepted: ['j kg^-1', 'j kg⁻¹', 'j/kg', 'joule per kilogram'], note: 'From $l = E / m$, the SI unit is $\\text{J kg}^{-1}$.' },
    { id: 'h-r5', prompt: 'Which surface colour and finish is the best emitter of infrared radiation?', sub: 'Two words', answer: 'Dull black', accepted: ['dull black', 'matte black', 'black dull'], note: 'Dull black surfaces are both the best absorbers and best emitters of radiation.' },
    { id: 'h-r6', prompt: 'State the formula for the average kinetic energy of one ideal gas molecule in terms of $k$ and $T$.', sub: 'Use 3/2, k, T', answer: '$E_K = \\frac{3}{2} kT$', accepted: ['3/2 kt', '(3/2)kt', '1.5kt', '3/2kt', 'ek=3/2kt', 'ke=3/2kt', '3rt/2na'], note: 'Average molecular KE depends only on Kelvin temperature $T$.' }
  ],
  standardQuestions: [
    {
      id: 'h-s1', cat: 'Change of State',
      prompt: 'When a solid melts at its melting point, which statements are correct? (1) Its internal energy increases. (2) The average kinetic energy of its molecules increases. (3) The average potential energy of its molecules increases.',
      sub: 'Section A · Heat and Gases',
      options: ['(1) and (3) only', '(1) and (2) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'Temperature remains constant during melting, so average molecular KE stays constant. Energy absorbed increases molecular PE, hence total internal energy (KE + PE) increases.'
    },
    {
      id: 'h-s2', cat: 'Specific Heat Capacity',
      prompt: 'Two metal blocks X and Y of equal mass are heated by identical heaters for the same time. X has a smaller temperature rise than Y. Assuming no heat loss, what can be concluded?',
      sub: 'Section A · Heat and Gases',
      options: ['X has a larger specific heat capacity than Y', 'Y has a larger specific heat capacity than X', 'X has a smaller heat capacity than Y', 'X absorbs less energy than Y'],
      ans: 0,
      exp: 'From $E = mc\\Delta T$ with equal $E$ and $m$, a smaller $\\Delta T$ implies a larger specific heat capacity $c$.'
    },
    {
      id: 'h-s3', cat: 'Heat Transfer',
      prompt: 'Why is the heating element of an electric kettle placed near the bottom rather than the top?',
      sub: 'Section A · Heat and Gases',
      options: ['Hot water expands, becomes less dense, and rises to set up a convection current', 'Water is a good conductor of heat in the upward direction', 'Radiation travels faster upwards than downwards', 'Cold water is less dense and rises to the top'],
      ans: 0,
      exp: 'Water is a poor conductor of heat. Heating from the bottom causes warmer, less dense water to rise and cooler, denser water to sink, forming a convection current.'
    },
    {
      id: 'h-s4', cat: 'Latent Heat Experiment',
      prompt: 'In an experiment to measure the specific latent heat of fusion of ice using an immersion heater, why is an identical control set-up with an unpowered heater used?',
      sub: 'Section A · Heat and Gases',
      options: ['To measure and subtract the mass of ice melted by heat from the surroundings', 'To double the rate of melting so the experiment finishes faster', 'To keep the room temperature constant', 'To prevent water from evaporating'],
      ans: 0,
      exp: 'The control funnel collects water melted solely by heat from the room; subtracting this mass gives the mass melted purely by the electrical heater.'
    },
    {
      id: 'h-s5', cat: 'Ideal Gas Law',
      prompt: 'A fixed mass of an ideal gas at $27\\text{ }^{\\circ}\\text{C}$ and $100\\text{ kPa}$ is heated at constant volume until its pressure becomes $200\\text{ kPa}$. What is its new temperature?',
      sub: 'Section A · Heat and Gases',
      options: ['$327\\text{ }^{\\circ}\\text{C}$ ($600\\text{ K}$)', '$54\\text{ }^{\\circ}\\text{C}$ ($327\\text{ K}$)', '$127\\text{ }^{\\circ}\\text{C}$ ($400\\text{ K}$)', '$600\\text{ }^{\\circ}\\text{C}$ ($873\\text{ K}$)'],
      ans: 0,
      exp: 'Convert to Kelvin first: $T_1 = 27 + 273 = 300\\text{ K}$. At constant volume, $p \\propto T$, so doubling $p$ doubles $T$ to $600\\text{ K} = 327\\text{ }^{\\circ}\\text{C}$.'
    },
    {
      id: 'h-s6', cat: 'Kinetic Theory',
      prompt: 'Which of the following is NOT an assumption of the kinetic theory of an ideal gas?',
      sub: 'Section A · Heat and Gases',
      options: ['Intermolecular forces between gas molecules are strong at room temperature', 'The volume of the gas molecules is negligible compared to the container volume', 'Collisions between molecules and container walls are perfectly elastic', 'The duration of a collision is negligible compared to the time between collisions'],
      ans: 0,
      exp: 'Kinetic theory assumes negligible intermolecular forces except during elastic collisions.'
    },
    {
      id: 'h-s7', cat: 'Mixing Liquids',
      prompt: '$0.5\\text{ kg}$ of water at $80\\text{ }^{\\circ}\\text{C}$ is mixed with $0.5\\text{ kg}$ of water at $20\\text{ }^{\\circ}\\text{C}$ in an insulated cup. What is the final equilibrium temperature?',
      sub: 'Section A · Heat and Gases',
      options: ['$50\\text{ }^{\\circ}\\text{C}$', '$40\\text{ }^{\\circ}\\text{C}$', '$60\\text{ }^{\\circ}\\text{C}$', '$30\\text{ }^{\\circ}\\text{C}$'],
      ans: 0,
      exp: 'Heat lost $=$ heat gained: $0.5c(80 - T) = 0.5c(T - 20) \\Rightarrow T = 50\\text{ }^{\\circ}\\text{C}$.'
    },
    {
      id: 'h-s8', cat: 'Evaporation vs Boiling',
      prompt: 'Which statements correctly compare evaporation and boiling? (1) Evaporation occurs at any temperature below the boiling point. (2) Boiling occurs throughout the liquid while evaporation occurs only at the surface. (3) Both processes cause cooling if no external heat is supplied.',
      sub: 'Section A · Heat and Gases',
      options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'],
      ans: 0,
      exp: 'All three statements are correct. Both require latent heat of vaporization, which cools the remaining liquid if unheated.'
    }
  ],
  extendedQuestions: [
    {
      id: 'h-x1', exclusive: true, cat: 'Kinetic Theory · Molecular Speed',
      prompt: 'A sealed container holds a mixture of helium (molar mass $4\\text{ g}$) and oxygen (molar mass $32\\text{ g}$) in thermal equilibrium. Which statements are correct? (1) Helium and oxygen molecules have the same average kinetic energy. (2) Helium molecules have a higher $c_{\\text{rms}}$ than oxygen molecules. (3) The partial pressures of helium and oxygen must be equal.',
      sub: 'Extended Practice Bank',
      options: ['(1) and (2) only', '(1) and (3) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'At the same temperature, $E_K = \\frac{3}{2}kT$ is identical for both gases. Lighter He has a higher $c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$. Partial pressure depends on moles $n$, which need not be equal.'
    },
    {
      id: 'h-x2', exclusive: true, cat: 'Ideal Gas · Connected Vessels',
      prompt: 'Two identical rigid vessels X and Y are connected by a narrow valve. X contains an ideal gas at $300\\text{ kPa}$ and $300\\text{ K}$; Y is evacuated. The valve is opened and equilibrium is reached at $300\\text{ K}$. What is the final pressure?',
      sub: 'Extended Practice Bank',
      options: ['$150\\text{ kPa}$', '$300\\text{ kPa}$', '$100\\text{ kPa}$', '$600\\text{ kPa}$'],
      ans: 0,
      exp: 'Total volume doubles from $V$ to $2V$ at constant $T$ and $n$. By $p_1V_1 = p_2V_2$, $p_2 = \\frac{300}{2} = 150\\text{ kPa}$.'
    },
    {
      id: 'h-x3', exclusive: true, cat: 'Internal Energy of Ideal Gas',
      prompt: 'Evaluate the two statements below: (1st) When an ideal gas is compressed isothermally, its internal energy remains unchanged. (2nd) The internal energy of a fixed mass of ideal gas depends only on its absolute temperature.',
      sub: 'Extended Practice Bank',
      options: ['Both are true and the 2nd correctly explains the 1st', 'Both are true, but the 2nd does not explain the 1st', 'The 1st statement is false, but the 2nd statement is true', 'Both statements are false'],
      ans: 0,
      exp: 'For an ideal gas, $U = \\frac{3}{2}nRT$. Constant $T$ (isothermal) and fixed $n$ keep $U$ constant.'
    },
    {
      id: 'h-x4', exclusive: true, cat: 'Latent Heat Calculation Trap',
      prompt: '$100\\text{ g}$ of steam at $100\\text{ }^{\\circ}\\text{C}$ is mixed with $100\\text{ g}$ of ice at $0\\text{ }^{\\circ}\\text{C}$ in a perfectly insulated container ($c = 4200\\text{ J kg}^{-1}\\text{ }^{\\circ}\\text{C}^{-1}$, $l_f = 3.34 \\times 10^5\\text{ J kg}^{-1}$, $l_v = 2.26 \\times 10^6\\text{ J kg}^{-1}$). What is the final state?',
      sub: 'Extended Practice Bank',
      options: ['A mixture of water and steam at $100\\text{ }^{\\circ}\\text{C}$', 'Water only at $50\\text{ }^{\\circ}\\text{C}$', 'Water only at $100\\text{ }^{\\circ}\\text{C}$', 'A mixture of ice and water at $0\\text{ }^{\\circ}\\text{C}$'],
      ans: 0,
      exp: 'Energy needed to melt ice and heat it to $100\\text{ }^{\\circ}\\text{C} = 0.1(3.34\\times 10^5) + 0.1(4200)(100) = 75.4\\text{ kJ}$. Condensing all steam would release $226\\text{ kJ}$, so only part condenses.'
    },
    {
      id: 'h-x5', exclusive: true, cat: 'Experimental Error Analysis',
      prompt: 'In an experiment to measure the specific heat capacity of an aluminium block using an immersion heater, heat is lost to the surroundings. How does this affect the measured value of $c$?',
      sub: 'Extended Practice Bank',
      options: ['The measured value is larger than the actual value because $\\Delta T$ is smaller than expected', 'The measured value is smaller than the actual value because $\\Delta T$ is larger than expected', 'The measured value is unaffected because power $P$ is constant', 'The measured value is smaller because electrical energy is underestimated'],
      ans: 0,
      exp: 'From $c_{\\text{measured}} = \\frac{Pt}{m\\Delta T}$, heat loss makes $\\Delta T$ smaller, which makes the calculated $c$ artificially larger.'
    },
    {
      id: 'h-x6', exclusive: true, cat: 'Kinetic Theory · Pressure Explanation',
      prompt: 'A fixed mass of ideal gas is heated at constant volume. Using kinetic theory, which statements explain why the pressure increases? (1) Molecules move faster and hit the walls more frequently. (2) Each collision with the wall involves a larger change in momentum. (3) The number of molecules per unit volume increases.',
      sub: 'Extended Practice Bank',
      options: ['(1) and (2) only', '(1) and (3) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'At constant $V$ and fixed $N$, number density $N/V$ stays constant. Higher $T$ increases molecular speed, raising both collision frequency and momentum change per collision.'
    },
    {
      id: 'h-x7', exclusive: true, cat: 'p–T Graph Interpretation',
      prompt: 'Two fixed masses of ideal gas A and B are heated separately at constant volume. On a $p\\text{–}T$ (Kelvin) graph, line A has a steeper slope than line B. What can be concluded?',
      sub: 'Extended Practice Bank',
      options: ['$\\dfrac{n_A}{V_A} > \\dfrac{n_B}{V_B}$', 'Gas A must have a larger volume than gas B', 'Gas A must have a larger molar mass than gas B', 'Gas A has a higher average molecular kinetic energy at $300\\text{ K}$'],
      ans: 0,
      exp: 'From $p = \\left(\\frac{nR}{V}\\right)T$, the slope of a $p\\text{–}T$ graph is $\\frac{nR}{V}$. A steeper slope means a larger ratio $\\frac{n}{V}$.'
    },
    {
      id: 'h-x8', exclusive: true, cat: 'Vacuum Flask Design',
      prompt: 'Which feature of a vacuum flask primarily reduces heat transfer by radiation?',
      sub: 'Extended Practice Bank',
      options: ['Silvery glass walls facing the vacuum', 'The vacuum between the double glass walls', 'The plastic stopper at the top', 'The cork support at the base'],
      ans: 0,
      exp: 'Vacuum eliminates conduction and convection, while silvery surfaces are poor emitters and good reflectors of infrared radiation.'
    }
  ]
};
