// =========================================================================
// topic_electives.js — Elective Part: E2 Atomic World & E3 Energy and Use of Energy
// Separated cleanly from Compulsory Sections A–E
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.e2_atomic = {
  id: 'e2_atomic',
  code: 'Elective 2',
  part: 'elective',
  order: 6,
  title: 'E2 · Atomic World',
  subtitle: 'Step into quantum physics: photons, atomic energy levels, matter waves, and seeing at the nanoscale.',
  palette: {
    light: { bg: '#fdf2f8', border: '#fbcfe8', icon: '#db2777', bar: '#ec4899' },
    dark:  { bg: 'rgba(219, 39, 119, 0.2)', border: 'rgba(244, 114, 182, 0.35)', icon: '#f9a8d4', bar: '#ec4899' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <circle cx="12" cy="12" r="2.5"/>
    <circle cx="12" cy="12" r="6.5" stroke-dasharray="3 2"/>
    <circle cx="12" cy="12" r="10"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Einstein\'s photoelectric equation', formula: '$hf = \\phi + E_{K(\\max)} = \\phi + eV_s$', mustMemorize: true, notes: 'Emission occurs ONLY if $f \\ge f_0$ ($\\phi = hf_0$). Increasing intensity increases photocurrent, not $E_{K(\\max)}$.' },
    { concept: 'Stopping potential graph ($V_s\\text{–}f$)', formula: '$V_s = \\dfrac{h}{e}f - \\dfrac{\\phi}{e}$', mustMemorize: true, notes: 'Slope $= \\frac{h}{e}$ (same for all metals); $x$-intercept $= f_0$; $y$-intercept $= -\\frac{\\phi}{e}$.' },
    { concept: 'Bohr\'s hydrogen energy levels', formula: '$E_n = -\\dfrac{13.6}{n^2}\\text{ eV} \\quad|\\quad \\Delta E = E_{\\text{high}} - E_{\\text{low}} = hf = \\dfrac{hc}{\\lambda}$', mustMemorize: true, notes: 'Ionisation energy from ground state ($n=1$) is $13.6\\text{ eV}$. Number of emission lines from level $n$ is $\\frac{n(n-1)}{2}$.' },
    { concept: 'de Broglie wavelength', formula: '$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2meV}}$', mustMemorize: true, notes: 'Explains electron diffraction and wave–particle duality of matter.' },
    { concept: 'Rayleigh criterion & TEM', formula: '$\\theta \\approx \\dfrac{1.22\\lambda}{d}$', mustMemorize: true, notes: 'Accelerated electrons have a much shorter $\\lambda$ than visible light, giving TEM much higher resolving power.' }
  ],
  recallCards: [
    { id: 'e2-r1', prompt: 'State Einstein\'s photoelectric equation relating $hf$, work function $\\phi$, and $E_{K(\\max)}$.', sub: 'Use hf, φ, KE_max', answer: '$hf = \\phi + E_{K(\\max)}$', accepted: ['hf=φ+ke_max', 'hf=phi+kemax', 'hf=φ+ek_max', 'ke_max=hf-φ', 'kemax=hf-phi'], note: '$E_{K(\\max)} = eV_s$ where $V_s$ is the stopping potential.' },
    { id: 'e2-r2', prompt: 'State the energy (in eV) of the $n$-th orbit in Bohr\'s model of the hydrogen atom.', sub: 'Use -13.6 and n', answer: '$E_n = -\\dfrac{13.6}{n^2}\\text{ eV}$', accepted: ['en=-13.6/n^2', '-13.6/n^2', '-13.6/n²', 'e_n=-13.6/n^2'], note: 'Ground state ($n = 1$) has $E_1 = -13.6\\text{ eV}$.' },
    { id: 'e2-r3', prompt: 'State the de Broglie wavelength formula for a particle of mass $m$ moving at speed $v$.', sub: 'Use h, m, v', answer: '$\\lambda = \\dfrac{h}{mv}$', accepted: ['λ=h/mv', 'h/mv', 'λ=h/p', 'h/p'], note: 'Higher accelerating voltage increases electron speed $v$ and shortens $\\lambda$.' },
    { id: 'e2-r4', prompt: 'What does the slope of a stopping potential ($V_s$) against frequency ($f$) graph equal?', sub: 'In terms of h and e', answer: '$\\dfrac{h}{e}$', accepted: ['h/e'], note: 'Since $V_s = \\frac{h}{e}f - \\frac{\\phi}{e}$, the slope is universal for all metals.' }
  ],
  standardQuestions: [
    {
      id: 'e2-s1', cat: 'E2 · Photoelectric Intensity',
      prompt: 'Monochromatic light above the threshold frequency strikes a clean metal plate, ejecting photoelectrons. If the INTENSITY of the light is doubled at the same frequency, what happens?',
      sub: 'Elective 2 · Atomic World',
      options: ['The rate of emission of photoelectrons doubles, while their maximum kinetic energy remains unchanged', 'Both the maximum kinetic energy and the emission rate double', 'The stopping potential doubles', 'The work function of the metal halves'],
      ans: 0,
      exp: 'Higher intensity at fixed $f$ means more photons per second (higher photocurrent), while each photon still carries $hf$, leaving $E_{K(\\max)} = hf - \\phi$ unchanged.'
    },
    {
      id: 'e2-s2', cat: 'E2 · Hydrogen Emission Spectrum',
      prompt: 'An electron in a hydrogen atom drops from $n = 3$ ($-1.51\\text{ eV}$) to $n = 2$ ($-3.40\\text{ eV}$). What is the energy of the emitted photon?',
      sub: 'Elective 2 · Atomic World',
      options: ['$1.89\\text{ eV}$', '$4.91\\text{ eV}$', '$12.09\\text{ eV}$', '$10.20\\text{ eV}$'],
      ans: 0,
      exp: '$\\Delta E = E_3 - E_2 = (-1.51) - (-3.40) = 1.89\\text{ eV}$.'
    },
    {
      id: 'e2-s3', cat: 'E2 · Threshold Frequency',
      prompt: 'A metal has a work function of $2.0\\text{ eV}$. If light of photon energy $1.8\\text{ eV}$ shines on it with very high intensity, how many photoelectrons are emitted?',
      sub: 'Elective 2 · Atomic World',
      options: ['Zero (no photoelectrons are emitted)', 'Many low-energy photoelectrons are emitted', 'Photoelectrons are emitted after a short time delay', 'Photoelectrons are emitted with $0.2\\text{ eV}$ kinetic energy'],
      ans: 0,
      exp: 'Since $hf < \\phi$ ($1.8\\text{ eV} < 2.0\\text{ eV}$), no electrons can escape regardless of light intensity or exposure time.'
    },
    {
      id: 'e2-s4', cat: 'E2 · de Broglie Wavelength',
      prompt: 'If an electron\'s kinetic energy is quadrupled ($4\\times$), what happens to its de Broglie wavelength $\\lambda$?',
      sub: 'Elective 2 · Atomic World',
      options: ['It becomes half of its original value', 'It becomes one-quarter of its original value', 'It doubles', 'It quadruples'],
      ans: 0,
      exp: '$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mE_K}}$. Quadrupling $E_K$ doubles momentum $p$, halving $\\lambda$.'
    }
  ],
  extendedQuestions: [
    {
      id: 'e2-x1', exclusive: true, cat: 'E2 · Stopping Potential Graph',
      prompt: 'On a graph of stopping potential $V_s$ ($y$-axis) against frequency $f$ ($x$-axis) for a photoelectric experiment, what do the slope and the $y$-intercept represent?',
      sub: 'Extended Practice Bank · Elective 2',
      options: ['Slope $= \\dfrac{h}{e}$; $y$-intercept $= -\\dfrac{\\phi}{e}$', 'Slope $= h$; $y$-intercept $= -\\phi$', 'Slope $= \\dfrac{e}{h}$; $y$-intercept $= \\dfrac{\\phi}{e}$', 'Slope $= hf$; $y$-intercept $= f_0$'],
      ans: 0,
      exp: 'From $eV_s = hf - \\phi$, dividing by $e$ gives $V_s = \\frac{h}{e}f - \\frac{\\phi}{e}$.'
    },
    {
      id: 'e2-x2', exclusive: true, cat: 'E2 · Resolving Power & TEM',
      prompt: 'Why can a transmission electron microscope (TEM) resolve much finer details than a conventional optical microscope?',
      sub: 'Extended Practice Bank · Elective 2',
      options: ['Accelerated electrons have a much shorter de Broglie wavelength than visible light, reducing diffraction limits', 'Electrons travel faster than the speed of light in vacuum', 'Electrons are uncharged so they do not interact with the sample', 'Glass lenses focus electrons better than light'],
      ans: 0,
      exp: 'By Rayleigh\'s criterion ($\\theta \\approx \\frac{1.22\\lambda}{d}$), a much smaller wavelength $\\lambda$ dramatically improves resolving power.'
    },
    {
      id: 'e2-x3', exclusive: true, cat: 'E2 · Hydrogen Line Transitions',
      prompt: 'How many distinct emission spectral lines can be produced when a large collection of hydrogen atoms are excited to the $n = 4$ energy level?',
      sub: 'Extended Practice Bank · Elective 2',
      options: ['$6$', '$4$', '$3$', '$12$'],
      ans: 0,
      exp: 'Number of downward transitions $= \\frac{n(n-1)}{2} = \\frac{4(3)}{2} = 6$ ($4\\to 3, 4\\to 2, 4\\to 1, 3\\to 2, 3\\to 1, 2\\to 1$).'
    },
    {
      id: 'e2-x4', exclusive: true, cat: 'E2 · Excitation by Electron Collision',
      prompt: 'An electron with kinetic energy $12.5\\text{ eV}$ collides with a ground-state hydrogen atom ($E_1 = -13.6\\text{ eV}$, $E_2 = -3.40\\text{ eV}$, $E_3 = -1.51\\text{ eV}$). What is the maximum energy level the hydrogen atom can be excited to?',
      sub: 'Extended Practice Bank · Elective 2',
      options: ['$n = 3$ (leaving the scattered electron with $0.41\\text{ eV}$)', '$n = 2$ (only exact energy matches can excite atoms)', '$n = 4$', 'No excitation can occur'],
      ans: 0,
      exp: 'Unlike photons, colliding electrons can transfer part of their kinetic energy. $E_3 - E_1 = 12.09\\text{ eV} < 12.5\\text{ eV}$, so excitation to $n = 3$ is possible.'
    }
  ]
};

window.PHYSICS_TOPICS.e3_energy = {
  id: 'e3_energy',
  code: 'Elective 3',
  part: 'elective',
  order: 7,
  title: 'E3 · Energy and Use of Energy',
  subtitle: 'Apply physics to everyday energy—lighting, building insulation, heat pumps, electric vehicles, and renewables.',
  palette: {
    light: { bg: '#f0fdf4', border: '#bbf7d0', icon: '#059669', bar: '#10b981' },
    dark:  { bg: 'rgba(5, 150, 105, 0.2)', border: 'rgba(52, 211, 153, 0.35)', icon: '#6ee7b7', bar: '#10b981' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Luminous flux, Efficacy & Illuminance', formula: '$\\text{Efficacy} = \\dfrac{\\Phi}{P} \\quad|\\quad E = \\dfrac{\\Phi\\cos\\theta}{4\\pi r^2}$', mustMemorize: true, notes: 'Efficacy in $\\text{lm W}^{-1}$; illuminance $E$ in lux ($\\text{lx} = \\text{lm m}^{-2}$).' },
    { concept: 'Thermal transmittance ($U$-value)', formula: '$\\dfrac{P}{A} = U(T_{\\text{out}} - T_{\\text{in}})$', mustMemorize: true, notes: 'Lower $U$-value means better insulation (less heat conducted per $\\text{m}^2$ per $^{\\circ}\\text{C}$). Double-glazed windows lower $U$.' },
    { concept: 'Coefficient of Performance (COP)', formula: '$\\text{COP}_{\\text{cooling}} = \\dfrac{Q_C}{W} \\quad|\\quad Q_H = Q_C + W$', mustMemorize: true, notes: 'An air-conditioner transfers heat $Q_C$ from cold indoors to warm outdoors using electrical work $W$.' },
    { concept: 'Wind turbine power', formula: '$P_{\\text{wind}} = \\dfrac{1}{2}\\rho A v^3$', mustMemorize: true, notes: 'Available wind power scales with the CUBE of wind speed $v^3$ and swept area $A = \\pi r^2$.' },
    { concept: 'Solar cells & Nuclear binding energy', formula: '$P_{\\text{solar}} = \\eta I A \\quad|\\quad \\text{BE per nucleon} = \\dfrac{\\Delta m c^2}{A}$', notes: 'Electric vehicles have much higher energy efficiency ($\sim 80\\%$) than petrol engines ($\sim 25\\%$) and allow regenerative braking.' }
  ],
  recallCards: [
    { id: 'e3-r1', prompt: 'State the maximum theoretical power formula for wind passing through swept area $A$ at speed $v$.', sub: 'Use ρ, A, v', answer: '$P = \\dfrac{1}{2}\\rho A v^3$', accepted: ['p=1/2 ρav^3', '1/2 ρav^3', '0.5ρav^3', '0.5*rho*a*v^3', '1/2ρav³'], note: 'Doubling wind speed increases available power by $2^3 = 8$ times.' },
    { id: 'e3-r2', prompt: 'State the rate of conductive heat transfer per unit area across a wall of thermal transmittance $U$.', sub: 'Use P/A, U, ΔT', answer: '$\\dfrac{P}{A} = U\\Delta T$', accepted: ['p/a=uΔt', 'p/a=udt', 'uΔt', 'udt'], note: 'SI unit of $U$-value is $\\text{W m}^{-2}\\text{ K}^{-1}$ (or $\\text{W m}^{-2}\\text{ }^{\\circ}\\text{C}^{-1}$).' },
    { id: 'e3-r3', prompt: 'State the illuminance $E$ at distance $r$ directly beneath a point source of luminous flux $\\Phi$.', sub: 'Use Φ, π, r', answer: '$E = \\dfrac{\\Phi}{4\\pi r^2}$', accepted: ['e=φ/(4πr^2)', 'φ/(4πr^2)', 'phi/(4pir^2)'], note: 'Follows the inverse-square law ($E \\propto 1/r^2$).' },
    { id: 'e3-r4', prompt: 'State the cooling Coefficient of Performance ($\\text{COP}$) of an air-conditioner removing heat $Q_C$ using work $W$.', sub: 'Use Q_C and W', answer: '$\\text{COP} = \\dfrac{Q_C}{W}$', accepted: ['cop=qc/w', 'qc/w', 'q_c/w'], note: 'Because heat is pumped rather than created, $\\text{COP}$ is typically greater than $1$.' }
  ],
  standardQuestions: [
    {
      id: 'e3-s1', cat: 'E3 · Wind Power Scaling',
      prompt: 'If the wind speed passing through a wind turbine doubles from $5\\text{ m s}^{-1}$ to $10\\text{ m s}^{-1}$, by what factor does the maximum available wind power increase?',
      sub: 'Elective 3 · Energy & Use of Energy',
      options: ['$8$ times', '$4$ times', '$2$ times', '$16$ times'],
      ans: 0,
      exp: 'Since $P = \\frac{1}{2}\\rho A v^3$, doubling $v$ increases $P$ by $2^3 = 8$ times.'
    },
    {
      id: 'e3-s2', cat: 'E3 · Lighting Efficacy',
      prompt: 'A $10\\text{ W}$ LED lamp produces a luminous flux of $900\\text{ lm}$. What is its efficacy?',
      sub: 'Elective 3 · Energy & Use of Energy',
      options: ['$90\\text{ lm W}^{-1}$', '$9000\\text{ lm W}^{-1}$', '$0.011\\text{ lm W}^{-1}$', '$9\\text{ lm W}^{-1}$'],
      ans: 0,
      exp: 'Efficacy $= \\frac{\\Phi}{P} = \\frac{900}{10} = 90\\text{ lm W}^{-1}$.'
    },
    {
      id: 'e3-s3', cat: 'E3 · Building Insulation & U-value',
      prompt: 'Double-glazed windows reduce heat gain into an air-conditioned room primarily because:',
      sub: 'Elective 3 · Energy & Use of Energy',
      options: ['Trapped air between the glass panes is a poor thermal conductor, lowering the overall $U$-value', 'Glass reflects $100\\%$ of visible sunlight', 'The air gap increases convection currents between the panes', 'Double glazing increases the OTTV of the building'],
      ans: 0,
      exp: 'A thin trapped air layer suppresses convection and has very low thermal conductivity, reducing overall $U$-value.'
    },
    {
      id: 'e3-s4', cat: 'E3 · Electric Vehicles',
      prompt: 'Which statements explain why electric vehicles (EVs) have higher overall energy efficiency than petrol vehicles? (1) Electric motors convert electrical energy to mechanical work at much higher efficiency than internal combustion engines. (2) Regenerative braking recovers kinetic energy during deceleration. (3) EVs produce zero heat when moving.',
      sub: 'Elective 3 · Energy & Use of Energy',
      options: ['(1) and (2) only', '(1) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'Electric motors achieve $\\sim 80\\text{–}90\\%$ efficiency (vs $\\sim 25\\%$ for petrol engines) and use regenerative braking to recharge the battery.'
    }
  ],
  extendedQuestions: [
    {
      id: 'e3-x1', exclusive: true, cat: 'E3 · Heat Pump COP',
      prompt: 'An air-conditioner extracts $2400\\text{ J}$ of heat from a room while consuming $800\\text{ J}$ of electrical energy. What is its cooling COP, and how much heat is rejected outdoors?',
      sub: 'Extended Practice Bank · Elective 3',
      options: ['$\\text{COP} = 3.0$; heat rejected outdoors $= 3200\\text{ J}$', '$\\text{COP} = 3.0$; heat rejected outdoors $= 1600\\text{ J}$', '$\\text{COP} = 4.0$; heat rejected outdoors $= 3200\\text{ J}$', '$\\text{COP} = 0.33$; heat rejected outdoors $= 2400\\text{ J}$'],
      ans: 0,
      exp: '$\\text{COP} = \\frac{Q_C}{W} = \\frac{2400}{800} = 3.0$. By energy conservation, $Q_H = Q_C + W = 3200\\text{ J}$.'
    },
    {
      id: 'e3-x2', exclusive: true, cat: 'E3 · Inverse Square Law',
      prompt: 'A point light source of luminous flux $1256\\text{ lm}$ hangs $2.0\\text{ m}$ directly above a horizontal desk. What is the illuminance directly beneath the lamp?',
      sub: 'Extended Practice Bank · Elective 3',
      options: ['$25\\text{ lx}$', '$100\\text{ lx}$', '$50\\text{ lx}$', '$12.5\\text{ lx}$'],
      ans: 0,
      exp: '$E = \\frac{\\Phi}{4\\pi r^2} = \\frac{1256}{4\\pi(2.0)^2} \\approx 25\\text{ lx}$.'
    },
    {
      id: 'e3-x3', exclusive: true, cat: 'E3 · Conduction Heat Gain',
      prompt: 'A glass window of area $3.0\\text{ m}^2$ has a $U$-value of $5.0\\text{ W m}^{-2}\\text{ K}^{-1}$. If the outdoor temperature is $34\\text{ }^{\\circ}\\text{C}$ and indoor temperature is $24\\text{ }^{\\circ}\\text{C}$, what is the rate of heat conduction through the window?',
      sub: 'Extended Practice Bank · Elective 3',
      options: ['$150\\text{ W}$', '$15\\text{ W}$', '$50\\text{ W}$', '$1.5\\text{ kW}$'],
      ans: 0,
      exp: '$P = UA\\Delta T = 5.0 \\times 3.0 \\times (34 - 24) = 150\\text{ W}$.'
    },
    {
      id: 'e3-x4', exclusive: true, cat: 'E3 · Tilted Illumination',
      prompt: 'A lamp of luminous flux $1000\\text{ lm}$ is $2.0\\text{ m}$ away from a small surface whose normal makes an angle of $60^{\\circ}$ with the incoming light rays. What is the illuminance on the surface?',
      sub: 'Extended Practice Bank · Elective 3',
      options: ['$9.95\\text{ lx}$', '$19.9\\text{ lx}$', '$17.2\\text{ lx}$', '$39.8\\text{ lx}$'],
      ans: 0,
      exp: '$E = \\frac{\\Phi\\cos\\theta}{4\\pi r^2} = \\frac{1000\\cos 60^{\\circ}}{4\\pi(2.0)^2} = \\frac{500}{16\\pi} \\approx 9.95\\text{ lx}$.'
    }
  ]
};
