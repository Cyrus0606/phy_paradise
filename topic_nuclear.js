// =========================================================================
// topic_nuclear.js — Section E: Radioactivity and Nuclear Energy (Compulsory)
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.nuclear = {
  id: 'nuclear',
  code: 'Unit 5',
  part: 'compulsory',
  order: 5,
  title: 'Radioactivity and Nuclear Energy',
  subtitle: 'Explore atomic nuclei, radioactive decay, half-life, and the energy released in fission and fusion.',
  palette: {
    light: { bg: '#faf5ff', border: '#e9d5ff', icon: '#7c3aed', bar: '#8b5cf6' },
    dark:  { bg: 'rgba(124, 58, 237, 0.2)', border: 'rgba(167, 139, 250, 0.35)', icon: '#c4b5fd', bar: '#8b5cf6' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <circle cx="12" cy="12" r="2.2" fill="currentColor"/>
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)"/>
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Alpha ($\\alpha$), Beta ($\\beta$), Gamma ($\\gamma$)', formula: '$\\alpha: {}^4_2\\text{He} \\quad|\\quad \\beta: {}^0_{-1}\\text{e} \\quad|\\quad \\gamma: \\text{EM wave}$', mustMemorize: true, notes: 'Ionising power: $\\alpha > \\beta > \\gamma$. Penetrating power: $\\gamma > \\beta > \\alpha$. Stopped by paper ($\\alpha$), few mm Al ($\\beta$), thick lead ($\\gamma$).' },
    { concept: 'Radioactive decay law (E1–E2)', formula: '$N = N_0 e^{-kt} \\quad|\\quad t_{1/2} = \\dfrac{\\ln 2}{k} \\quad|\\quad A = kN$', notes: 'Decay is random and spontaneous — unaffected by temperature, pressure, or chemical state.' },
    { concept: 'Rutherford scattering & Atomic model', formula: '$^A_Z\\text{X} \\quad (A = Z + N)$', mustMemorize: true, notes: 'Most $\\alpha$ particles pass straight through gold foil (empty space); rare large-angle deflections prove a tiny dense positive nucleus.' },
    { concept: 'Mass–energy equivalence (E3)', formula: '$\\Delta E = \\Delta m c^2 \\quad|\\quad 1\\text{ u} \\approx 931\\text{ MeV}$', notes: 'Energy is released in fission/fusion when total mass of products is less than total mass of reactants.' },
    { concept: 'Nuclear Fission & Fusion', formula: '$^{235}_{92}\\text{U} + {}^1_0\\text{n} \\to \\text{fragments} + \\text{neutrons} + \\Delta E$', notes: 'Fission splits heavy nuclei (chain reaction); fusion joins light nuclei at extreme temperatures ($\\sim 10^8\\text{ K}$).' },
    { concept: 'Radiation safety & units', formula: '$1\\text{ Bq} = 1\\text{ decay s}^{-1} \\quad|\\quad \\text{Dose in Sv}$', mustMemorize: true, notes: 'Handle sources with long forceps, point away from body, store in lead-lined boxes, and minimise exposure time.' }
  ],
  recallCards: [
    { id: 'n-r1', prompt: 'State the relationship between half-life $t_{1/2}$ and decay constant $k$.', sub: 'Use ln 2 and k', answer: '$t_{1/2} = \\dfrac{\\ln 2}{k}$', accepted: ['t1/2=ln2/k', 'ln2/k', 'ln(2)/k', '0.693/k'], note: '$\\ln 2 \\approx 0.693$.' },
    { id: 'n-r2', prompt: 'Which type of nuclear radiation is NOT deflected by electric or magnetic fields?', sub: 'alpha, beta, or gamma', answer: 'Gamma ($\\gamma$) radiation', accepted: ['gamma', 'gamma radiation', 'gamma ray', 'γ'], note: 'Gamma rays are uncharged electromagnetic waves.' },
    { id: 'n-r3', prompt: 'State Einstein\'s mass–energy equivalence equation.', sub: 'Use ΔE, Δm, c', answer: '$\\Delta E = \\Delta m c^2$', accepted: ['Δe=Δmc^2', 'de=dmc^2', 'e=mc^2', 'e=mc²', 'Δe=Δmc²'], note: '$1\\text{ u} = 1.661 \\times 10^{-27}\\text{ kg} \\approx 931\\text{ MeV}$.' },
    { id: 'n-r4', prompt: 'State the equation relating activity $A$, decay constant $k$, and number of undecayed nuclei $N$.', sub: 'Use A, k, N', answer: '$A = kN$', accepted: ['a=kn', 'kn'], note: 'Activity $A$ is measured in becquerels ($\\text{Bq}$).' },
    { id: 'n-r5', prompt: 'Which type of nuclear radiation has the strongest ionising power?', sub: 'alpha, beta, or gamma', answer: 'Alpha ($\\alpha$) radiation', accepted: ['alpha', 'alpha radiation', 'alpha particles', 'α'], note: 'Alpha particles carry $+2e$ charge and move relatively slowly, causing dense ionisation.' }
  ],
  standardQuestions: [
    {
      id: 'n-s1', cat: 'Nuclear Decay Equations',
      prompt: 'A nucleus $^{238}_{92}\\text{U}$ decays by emitting one alpha particle followed by two beta particles. What are the mass number and atomic number of the resulting nucleus?',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['Mass number $234$, atomic number $92$', 'Mass number $234$, atomic number $90$', 'Mass number $236$, atomic number $92$', 'Mass number $234$, atomic number $88$'],
      ans: 0,
      exp: 'One $\\alpha$ reduces $A$ by $4$ ($\\to 234$) and $Z$ by $2$ ($\\to 90$). Two $\\beta^-$ decays leave $A$ unchanged and increase $Z$ by $2$ ($\\to 92$).'
    },
    {
      id: 'n-s2', cat: 'Half-Life & Background Count',
      prompt: 'A GM counter records $180\\text{ counts min}^{-1}$ near a source, and $20\\text{ counts min}^{-1}$ when the source is removed. If the half-life is $4\\text{ hours}$, what will the counter read after $8\\text{ hours}$?',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['$60\\text{ counts min}^{-1}$', '$45\\text{ counts min}^{-1}$', '$40\\text{ counts min}^{-1}$', '$50\\text{ counts min}^{-1}$'],
      ans: 0,
      exp: 'Initial corrected rate $= 180 - 20 = 160$. After $2$ half-lives: $160 / 4 = 40$. Add background back: $40 + 20 = 60\\text{ counts min}^{-1}$.'
    },
    {
      id: 'n-s3', cat: 'Radiation Properties',
      prompt: 'Which statements about alpha, beta, and gamma radiation are correct? (1) Alpha particles have the strongest ionising power. (2) Beta particles are deflected more strongly than alpha particles in the same magnetic field. (3) Heating a radioactive sample increases its decay rate.',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['(1) and (2) only', '(1) and (3) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'Alpha has highest charge ($+2e$) and lowest speed (strongest ionisation). Beta has a much larger $q/m$ ratio (deflects more). Decay is spontaneous and unaffected by temperature.'
    },
    {
      id: 'n-s4', cat: 'Rutherford Scattering',
      prompt: 'In Rutherford\'s gold foil experiment, most alpha particles passed straight through with little or no deflection. What did this prove?',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['Most of an atom is empty space', 'Electrons orbit in fixed energy levels', 'The nucleus is negatively charged', 'Gold atoms contain neutrons'],
      ans: 0,
      exp: 'Unobstructed passage of almost all $\\alpha$ particles showed the atom is mostly empty space, with a tiny dense positive nucleus.'
    },
    {
      id: 'n-s5', cat: 'Absorbers & Penetration',
      prompt: 'A radioactive source is placed $2\\text{ cm}$ in front of a GM tube. Inserting a sheet of paper halves the count rate; inserting a $5\\text{ mm}$ aluminium plate reduces it to the background level. What radiations does the source emit?',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['Alpha and beta only', 'Alpha and gamma only', 'Beta and gamma only', 'Alpha, beta, and gamma'],
      ans: 0,
      exp: 'Paper blocks $\\alpha$ (causing a drop), while $5\\text{ mm}$ Al blocks $\\beta$ completely down to background (so no $\\gamma$ is present).'
    },
    {
      id: 'n-s6', cat: 'Isotopes',
      prompt: 'Two atoms are isotopes of the same element. Which statement about their nuclei is correct?',
      sub: 'Section E · Radioactivity & Nuclear Energy',
      options: ['They have the same number of protons ($Z$) but different numbers of neutrons ($N$)', 'They have the same mass number ($A$) but different atomic numbers ($Z$)', 'They have the same number of neutrons ($N$) but different numbers of protons ($Z$)', 'They have identical nuclear masses and identical half-lives'],
      ans: 0,
      exp: 'Isotopes share the same proton number $Z$ (same chemical properties) but differ in neutron number $N$ (and mass number $A$).'
    }
  ],
  extendedQuestions: [
    {
      id: 'n-x1', exclusive: true, cat: 'Binding Energy & Mass Defect',
      prompt: 'In a nuclear fission reaction, the total mass of the products is $0.20\\text{ u}$ LESS than the total mass of the reactants ($1\\text{ u} \\approx 931\\text{ MeV}$). How much energy is released?',
      sub: 'Extended Practice Bank',
      options: ['$186.2\\text{ MeV}$', '$4655\\text{ MeV}$', '$93.1\\text{ MeV}$', '$1.86\\text{ MeV}$'],
      ans: 0,
      exp: '$\\Delta E = 0.20 \\times 931\\text{ MeV} = 186.2\\text{ MeV}$.'
    },
    {
      id: 'n-x2', exclusive: true, cat: 'Nuclear Reactor Components',
      prompt: 'In a pressurised water nuclear reactor, what are the roles of the MODERATOR and the CONTROL RODS?',
      sub: 'Extended Practice Bank',
      options: ['Moderator slows down fast neutrons; control rods absorb excess neutrons to regulate the chain reaction', 'Moderator absorbs neutrons; control rods speed up neutrons', 'Moderator cools the turbine; control rods generate electricity', 'Both moderator and control rods reflect gamma rays'],
      ans: 0,
      exp: 'U-235 undergoes fission much more readily with slow neutrons (slowed by the moderator); boron/cadmium control rods absorb neutrons.'
    },
    {
      id: 'n-x3', exclusive: true, cat: 'Decay Constant & Activity',
      prompt: 'A radioactive sample contains $4.0 \\times 10^{16}$ undecayed nuclei and has a decay constant $k = 2.5 \\times 10^{-5}\\text{ s}^{-1}$. What is its initial activity?',
      sub: 'Extended Practice Bank',
      options: ['$1.0 \\times 10^{12}\\text{ Bq}$', '$1.6 \\times 10^{21}\\text{ Bq}$', '$6.25 \\times 10^{-22}\\text{ Bq}$', '$1.0 \\times 10^{10}\\text{ Bq}$'],
      ans: 0,
      exp: '$A = kN = (2.5 \\times 10^{-5})(4.0 \\times 10^{16}) = 1.0 \\times 10^{12}\\text{ Bq}$.'
    },
    {
      id: 'n-x4', exclusive: true, cat: 'Nuclear Fusion Conditions',
      prompt: 'Why is an extremely high temperature ($\\sim 10^8\\text{ K}$) required to sustain nuclear fusion of hydrogen isotopes?',
      sub: 'Extended Practice Bank',
      options: ['To give the positively charged nuclei enough kinetic energy to overcome their mutual electrostatic repulsion', 'To ionise the neutrons so they attract each other', 'To slow down the nuclei so they stay together longer', 'To reduce the mass defect of the reaction'],
      ans: 0,
      exp: 'Positively charged nuclei repel via Coulomb force; extreme thermal KE allows them to approach within the short range of the strong nuclear force.'
    },
    {
      id: 'n-x5', exclusive: true, cat: 'Deflection in Magnetic Field',
      prompt: 'A narrow beam containing $\\alpha$, $\\beta^-$, and $\\gamma$ radiations enters a uniform magnetic field directed into the page. Which statement correctly describes their deflections?',
      sub: 'Extended Practice Bank',
      options: ['$\\alpha$ deflects upwards, $\\beta^-$ deflects downwards with a smaller radius of curvature, and $\\gamma$ is undeflected', '$\\alpha$ deflects downwards, $\\beta^-$ deflects upwards with a larger radius, and $\\gamma$ is undeflected', 'Both $\\alpha$ and $\\beta^-$ deflect upwards while $\\gamma$ deflects downwards', '$\\alpha$ and $\\beta^-$ have the same radius of curvature in opposite directions'],
      ans: 0,
      exp: 'By Fleming\'s left-hand rule, positive $\\alpha$ deflects up and negative $\\beta^-$ deflects down. Because $r = \\frac{mv}{Bq}$, $\\beta^-$ has much smaller mass and bends more sharply.'
    },
    {
      id: 'n-x6', exclusive: true, cat: 'Carbon-14 Dating Limit',
      prompt: 'Why is carbon-14 (half-life $5730\\text{ years}$) unsuitable for dating a rock sample that is $50\\text{ million years}$ old?',
      sub: 'Extended Practice Bank',
      options: ['Rocks do not contain organic carbon, and after $50\\text{ million years}$ virtually no C-14 remains detectable', 'Carbon-14 decays too slowly to measure any change', 'Carbon-14 only emits gamma radiation', 'Rocks absorb carbon-14 from underground water'],
      ans: 0,
      exp: 'C-14 dating only works for once-living organic material up to $\\sim 50\\,000\\text{ years}$ old.'
    }
  ]
};
