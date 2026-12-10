// =========================================================================
// topic_waves.js — Section C: Wave Motion (WA1–WA6 Past-Paper Bank + KaTeX)
// Covers: Wave Propagation, Wave Phenomena, Reflection & Refraction,
//         Lenses, Wave Nature of Light, and Sound (HKCE / HKAL / HKDSE)
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.waves = {
  id: 'waves',
  code: 'Unit 3',
  order: 3,
  title: 'Wave Motion',
  subtitle: 'Discover how waves travel, bend, reflect, and interfere—across water waves, lenses, light, and sound.',
  palette: {
    light: { bg: '#ecfeff', border: '#a5f3fc', icon: '#0891b2', bar: '#06b6d4' },
    dark:  { bg: 'rgba(8, 145, 178, 0.2)', border: 'rgba(34, 211, 238, 0.35)', icon: '#67e8f9', bar: '#06b6d4' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <path stroke-linecap="round" stroke-linejoin="round" d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Wave equation', formula: '$v = f\\lambda \\quad|\\quad f = \\dfrac{1}{T}$', mustMemorize: true, notes: 'Frequency $f$ depends ONLY on the source; speed $v$ depends ONLY on the medium.' },
    { concept: 'Stationary waves', formula: '$\\text{Adjacent nodes} = \\dfrac{\\lambda}{2} \\quad|\\quad A_{\\text{antinode}} = 2A_{\\text{travelling}}$', mustMemorize: true, notes: 'Particles between two adjacent nodes vibrate in phase; particles in adjacent loops are in antiphase.' },
    { concept: 'Snell\'s law & Refractive index', formula: '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\quad|\\quad n = \\dfrac{c}{v} = \\dfrac{\\lambda_0}{\\lambda}$', mustMemorize: true, notes: 'Light bends towards the normal when entering an optically denser medium (larger $n$).' },
    { concept: 'Total internal reflection (TIR)', formula: '$\\sin C = \\dfrac{n_2}{n_1} \\quad (\\text{or } \\sin C = \\dfrac{1}{n} \\text{ into air})$', mustMemorize: true, notes: 'Requires: (1) travelling from optically denser to less dense medium, AND (2) $i > C$.' },
    { concept: 'Single lens equation (C3)', formula: '$\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f} \\quad|\\quad m = \\dfrac{h_i}{h_o} = \\left|\\dfrac{v}{u}\\right|$', notes: 'Real-is-positive: convex $f > 0$, concave $f < 0$, real image $v > 0$, virtual image $v < 0$.' },
    { concept: 'Young\'s double-slit (C1)', formula: '$\\Delta y = \\dfrac{\\lambda D}{a}$', notes: 'Valid when $D \\gg a$. Path difference $\\Delta = n\\lambda$ (bright), $(n + \\frac{1}{2})\\lambda$ (dark) for in-phase sources.' },
    { concept: 'Diffraction grating (C2)', formula: '$d\\sin\\theta = n\\lambda \\quad\\text{where}\\quad d = \\dfrac{1}{N}$', notes: 'Maximum order $n_{\\max} = \\lfloor d/\\lambda \\rfloor$. White light gives white central max; violet deviates least.' },
    { concept: 'Sound, Ultrasound & Echoes', formula: '$d = \\dfrac{1}{2}vt \\quad|\\quad \\text{Audible: } 20\\text{ Hz} - 20\\text{ kHz}$', mustMemorize: true, notes: 'Sound is longitudinal and cannot travel in vacuum. Speed: solid $>$ liquid $>$ gas.' }
  ],
  recallCards: [
    { id: 'w-r1', prompt: 'State the single lens equation using the real-is-positive sign convention.', sub: 'Use u, v, f', answer: '$\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}$', accepted: ['1/u+1/v=1/f', '1/f=1/u+1/v'], note: 'For a concave lens, $f < 0$ and $v < 0$ always (virtual, erect, diminished).' },
    { id: 'w-r2', prompt: 'State the diffraction grating equation.', sub: 'Use d, θ, n, λ', answer: '$d\\sin\\theta = n\\lambda$', accepted: ['d sinθ = nλ', 'dsinθ=nλ', 'd sin theta = n lambda', 'dsin(theta)=nlambda'], note: '$d$ is the grating spacing ($1 / \\text{lines per metre}$).' },
    { id: 'w-r3', prompt: 'State the fringe separation formula $\\Delta y$ in Young\'s double-slit interference.', sub: 'Use λ, D, a', answer: '$\\Delta y = \\dfrac{\\lambda D}{a}$', accepted: ['Δy=λd/a', 'dy=λd/a', 'λd/a', 'lambda d / a'], note: 'Independent of slit width and distance between source and slits.' },
    { id: 'w-r4', prompt: 'What is the distance between two adjacent nodes in a stationary wave?', sub: 'In terms of λ', answer: '$\\dfrac{\\lambda}{2}$', accepted: ['λ/2', '0.5λ', 'lambda/2', 'half a wavelength'], note: 'Each loop of a stationary wave has length $\\frac{\\lambda}{2}$.' },
    { id: 'w-r5', prompt: 'When light passes from glass into air, what happens to its frequency?', sub: 'Increases, decreases, or unchanged?', answer: 'Unchanged', accepted: ['unchanged', 'remains unchanged', 'stays the same', 'constant'], note: 'Frequency depends solely on the source; speed and wavelength both increase.' },
    { id: 'w-r6', prompt: 'State the two conditions required for total internal reflection (TIR) to occur.', sub: 'Medium direction and angle', answer: 'Denser to less dense medium, and $i > C$', accepted: ['denser to less dense and i>c', 'optically denser to less dense and angle of incidence greater than critical angle', 'i>c and denser to less dense'], note: 'Both conditions must be satisfied simultaneously.' }
  ],
  // 16 Standard Past-Paper MCQs (covering WA1–WA6)
  standardQuestions: [
    {
      id: 'w-s1', cat: 'WA1 · Wave Speed & Frequency (HKCE 1999)',
      prompt: 'A cork in water vibrates up and down $4$ times in $2\\text{ s}$ when a wave passes through it. The distance between two successive crests of the wave is $10\\text{ cm}$. Find the speed of the water wave.',
      sub: 'Section C · Wave Propagation',
      options: ['$0.2\\text{ m s}^{-1}$', '$0.05\\text{ m s}^{-1}$', '$0.1\\text{ m s}^{-1}$', '$0.4\\text{ m s}^{-1}$'],
      ans: 0,
      exp: 'Frequency $f = \\frac{4}{2} = 2\\text{ Hz}$ and $\\lambda = 10\\text{ cm} = 0.1\\text{ m}$. By $v = f\\lambda$, $v = 2 \\times 0.1 = 0.2\\text{ m s}^{-1}$.'
    },
    {
      id: 'w-s2', cat: 'WA1 · Meaning of Frequency (HKCE 2000)',
      prompt: 'Which of the following statements correctly describe(s) the meaning of the frequency of a wave? (1) The time taken for the wave to make one complete vibration. (2) The distance travelled by the wave in one second. (3) The number of waves produced in one second.',
      sub: 'Section C · Wave Propagation',
      options: ['(3) only', '(1) only', '(1) and (2) only', '(2) and (3) only'],
      ans: 0,
      exp: '(1) defines period $T$, (2) defines wave speed $v$, and (3) defines frequency $f$.'
    },
    {
      id: 'w-s3', cat: 'WA1 · Tsunami Travel Time (HKCE 2006)',
      prompt: 'An undersea earthquake produces water waves having wavelength about $100\\text{ m}$ and frequency about $2\\text{ Hz}$. What is the approximate time taken for these waves to travel across a distance of $1500\\text{ km}$?',
      sub: 'Section C · Wave Propagation',
      options: ['$2\\text{ hours}$', '$1\\text{ hour}$', '$3\\text{ hours}$', '$4\\text{ hours}$'],
      ans: 0,
      exp: 'Wave speed $v = f\\lambda = 2 \\times 100 = 200\\text{ m s}^{-1}$. Time $t = \\frac{1500 \\times 10^3}{200} = 7500\\text{ s} \\approx 2.08\\text{ hours}$.'
    },
    {
      id: 'w-s4', cat: 'WA2 · Refraction of Water Waves (HKCE 2000)',
      prompt: 'A water wave of frequency $30\\text{ Hz}$ travels in a deep region of water. When the wave enters a shallow region, its wavelength is reduced to one-third of its original value. Find the frequency of the water wave in the shallow region.',
      sub: 'Section C · Wave Phenomena',
      options: ['$30\\text{ Hz}$', '$10\\text{ Hz}$', '$60\\text{ Hz}$', '$90\\text{ Hz}$'],
      ans: 0,
      exp: 'Frequency is determined solely by the wave source and remains unchanged during refraction ($30\\text{ Hz}$).'
    },
    {
      id: 'w-s5', cat: 'WA2 · Diffraction Through a Gap (HKCE 1988)',
      prompt: 'In a ripple tank of uniform depth, when plane water waves pass through a narrow gap in a barrier, what happens to their frequency and wavelength?',
      sub: 'Section C · Wave Phenomena',
      options: ['Frequency remains unchanged; wavelength remains unchanged', 'Frequency increases; wavelength decreases', 'Frequency decreases; wavelength increases', 'Frequency decreases; wavelength remains unchanged'],
      ans: 0,
      exp: 'No change in source means constant $f$; uniform depth (same medium) means constant $v$, so $\\lambda = v/f$ is unchanged.'
    },
    {
      id: 'w-s6', cat: 'WA2 · Stationary Wave Speed (HKDSE 2016)',
      prompt: 'A surfer reaches a crest of a water wave. The crests are $20\\text{ m}$ apart and the surfer descends vertically by $4\\text{ m}$ from a crest to a trough in $2\\text{ s}$. What is the speed of the wave?',
      sub: 'Section C · Wave Phenomena',
      options: ['$5\\text{ m s}^{-1}$', '$1\\text{ m s}^{-1}$', '$2\\text{ m s}^{-1}$', '$10\\text{ m s}^{-1}$'],
      ans: 0,
      exp: 'Crest to trough is half a cycle, so $\\frac{1}{2}T = 2\\text{ s} \\Rightarrow T = 4\\text{ s}$. Wave speed $v = \\frac{\\lambda}{T} = \\frac{20}{4} = 5\\text{ m s}^{-1}$.'
    },
    {
      id: 'w-s7', cat: 'WA3 · Plane Mirror Image (HKCE 2004)',
      prompt: 'Eric stands $1\\text{ m}$ in front of a vertical plane mirror. Martha stands $2\\text{ m}$ behind Eric. Find the distance between Eric and the image of Martha formed by the mirror.',
      sub: 'Section C · Reflection & Refraction',
      options: ['$4\\text{ m}$', '$2\\text{ m}$', '$3\\text{ m}$', '$6\\text{ m}$'],
      ans: 0,
      exp: 'Martha is $1 + 2 = 3\\text{ m}$ in front of the mirror, so her image is $3\\text{ m}$ behind the mirror. Distance from Eric to Martha\'s image $= 1 + 3 = 4\\text{ m}$.'
    },
    {
      id: 'w-s8', cat: 'WA3 · Conditions for TIR (HKCE 2008)',
      prompt: 'Which of the following statements about total internal reflection is/are correct? (1) The angle of incidence is less than the critical angle. (2) Both reflected and refracted rays appear. (3) The ray is travelling from an optically denser medium to an optically less dense medium.',
      sub: 'Section C · Reflection & Refraction',
      options: ['(3) only', '(1) only', '(1) and (2) only', '(2) and (3) only'],
      ans: 0,
      exp: 'TIR requires $i > C$, produces no refracted ray, and occurs only when light travels from an optically denser to a less dense medium.'
    },
    {
      id: 'w-s9', cat: 'WA3 · Dispersion in a Prism (HKDSE 2016)',
      prompt: 'A beam of white light is separated into different colours after entering a glass prism because lights of different colours:',
      sub: 'Section C · Reflection & Refraction',
      options: ['travel at different speeds in glass', 'are diffracted to different extents by the prism', 'undergo total internal reflection at different angles inside the prism', 'travel at different speeds in vacuum'],
      ans: 0,
      exp: 'Different colours travel at different speeds in glass (different refractive indices $n$), causing different degrees of refraction.'
    },
    {
      id: 'w-s10', cat: 'WA4 · Covering Half a Lens (HKCE 1980)',
      prompt: 'A convex lens forms a sharp image of a bright object on a screen. What is the effect of covering the top half of the lens with an opaque card?',
      sub: 'Section C · Lenses',
      options: ['The whole image remains visible, but becomes dimmer', 'The top half of the image is removed', 'The bottom half of the image is removed', 'The image becomes smaller'],
      ans: 0,
      exp: 'Rays from every point on the object pass through both halves of the lens; covering half simply halves the light intensity reaching the screen.'
    },
    {
      id: 'w-s11', cat: 'WA4 · Concave Lens Properties (HKCE 2011)',
      prompt: 'An object is placed in front of a concave lens. Which of the following descriptions about the image formed by the lens is INCORRECT?',
      sub: 'Section C · Lenses',
      options: ['It will be formed at infinity if the object is placed at the focus of the lens', 'It is always virtual', 'It is always diminished', 'It is always between the object and the lens'],
      ans: 0,
      exp: 'For a concave lens, even when $u = f$, $\\frac{1}{-f} = \\frac{1}{f} + \\frac{1}{v} \\Rightarrow v = -\\frac{f}{2}$ (virtual image halfway between lens and focus, never at infinity).'
    },
    {
      id: 'w-s12', cat: 'WA4 · Magnifying Glass (HKCE 1983)',
      prompt: 'An object is placed $20\\text{ cm}$ in front of a converging lens of focal length $30\\text{ cm}$. Which statements about its image are correct? (1) The image is real. (2) The image is magnified. (3) The image is erect.',
      sub: 'Section C · Lenses',
      options: ['(2) and (3) only', '(2) only', '(1) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'Since $u < f$ ($20\\text{ cm} < 30\\text{ cm}$), the convex lens acts as a magnifying glass forming a virtual, erect, magnified image.'
    },
    {
      id: 'w-s13', cat: 'WA5 · EM Spectrum Order (HKCE 2005)',
      prompt: 'Which of the following lists five electromagnetic waves in order of DECREASING wavelength?',
      sub: 'Section C · Wave Nature of Light',
      options: ['Microwaves, infra-red, visible light, ultra-violet, X-rays', 'Microwaves, ultra-violet, visible light, infra-red, X-rays', 'X-rays, infra-red, visible light, ultra-violet, microwaves', 'X-rays, ultra-violet, visible light, infra-red, microwaves'],
      ans: 0,
      exp: 'From longest to shortest wavelength: Radio $\\to$ Microwaves $\\to$ Infra-red $\\to$ Visible $\\to$ Ultra-violet $\\to$ X-rays $\\to$ Gamma rays.'
    },
    {
      id: 'w-s14', cat: 'WA5 · Proving Light is an EM Wave (HKDSE Practice)',
      prompt: 'Which of the following phenomena demonstrates that light is an electromagnetic wave?',
      sub: 'Section C · Wave Nature of Light',
      options: ['Light can travel from the Sun to the Earth', 'Light carries energy', 'Light reflects when it meets a polished metal surface', 'Light bends when it travels across a boundary from one medium into another'],
      ans: 0,
      exp: 'Space between the Sun and the Earth is a vacuum; travelling through vacuum distinguishes electromagnetic waves from mechanical waves.'
    },
    {
      id: 'w-s15', cat: 'WA6 · Ultrasound Properties (HKDSE 2012)',
      prompt: 'Which of the following statements about ultrasound is INCORRECT?',
      sub: 'Section C · Sound',
      options: ['In air, the speed of ultrasound is faster than the speed of audible sound', 'Ultrasound is a longitudinal wave', 'The frequency of ultrasound is greater than $20\\,000\\text{ Hz}$', 'In air, the diffraction effect of ultrasound is less prominent than that of audible sound'],
      ans: 0,
      exp: 'Speed of sound depends only on the medium (and temperature), so ultrasound and audible sound travel at the SAME speed in air.'
    },
    {
      id: 'w-s16', cat: 'WA6 · Conclusive Evidence for Wave Nature (HKDSE 2020)',
      prompt: 'Which of the following phenomena provides conclusive evidence that sound is a wave? (1) Reflection of sound from a wall. (2) Refraction of sound at a boundary. (3) Interference of sound.',
      sub: 'Section C · Sound',
      options: ['(3) only', '(2) only', '(1) and (2) only', '(1) and (3) only'],
      ans: 0,
      exp: 'Particles can also reflect and bend, whereas interference (and diffraction) are uniquely wave phenomena.'
    }
  ],
  // 24 Extended Past-Paper MCQs (Harder HKDSE / HKAL / HKCE — Flashcards & Extended Quiz)
  extendedQuestions: [
    {
      id: 'w-x1', exclusive: true, cat: 'WA1 · Insufficient Data Trap (HKCE 2002)',
      prompt: 'A wave source generates waves of frequency $50\\text{ Hz}$. How long does it take for the waves to travel $100\\text{ m}$?',
      sub: 'Extended Past-Paper Bank · WA1',
      options: ['It cannot be determined as insufficient information is given', '$0.5\\text{ s}$', '$2\\text{ s}$', '$5000\\text{ s}$'],
      ans: 0,
      exp: 'To find $t = d/v$, we need wave speed $v = f\\lambda$. Since wavelength $\\lambda$ (or $v$) is unknown, $t$ cannot be determined.'
    },
    {
      id: 'w-x2', exclusive: true, cat: 'WA1 · Longitudinal Wave Energy (HKAL 2000)',
      prompt: 'In a displacement–position graph of a longitudinal wave travelling to the right (taking right as positive), particle P is at zero displacement where the graph has a NEGATIVE slope. Which statements about P are correct? (1) P is a centre of compression. (2) P has the greatest kinetic energy. (3) P is moving towards the right.',
      sub: 'Extended Past-Paper Bank · WA1',
      options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'],
      ans: 0,
      exp: 'Negative slope at $s = 0$ means particles on the left shift right and on the right shift left (compression). At equilibrium, speed & KE are maximum. Shifting the wave right gives P positive displacement next, so P moves right.'
    },
    {
      id: 'w-x3', exclusive: true, cat: 'WA1 · Wave Propagation Speed (HKDSE 2013)',
      prompt: 'A continuous transverse wave of wavelength $24\\text{ cm}$ travels along the $x$-direction. At $t = 0$, particle P is at a crest. At $t = 1.5\\text{ s}$, particle P passes the equilibrium position for the SECOND time. Find the wave speed.',
      sub: 'Extended Past-Paper Bank · WA1',
      options: ['$12\\text{ cm s}^{-1}$', '$20\\text{ cm s}^{-1}$', '$6\\text{ cm s}^{-1}$', '$4\\text{ cm s}^{-1}$'],
      ans: 0,
      exp: 'From crest to 2nd equilibrium crossing is $\\frac{3}{4}T = 1.5\\text{ s} \\Rightarrow T = 2.0\\text{ s}$. Wave speed $v = \\frac{\\lambda}{T} = \\frac{24}{2.0} = 12\\text{ cm s}^{-1}$.'
    },
    {
      id: 'w-x4', exclusive: true, cat: 'WA1 · Longitudinal Wave Speed (HKDSE 2020)',
      prompt: 'Particles $a$ to $k$ are equally spaced by $2\\text{ cm}$ at equilibrium. A longitudinal wave of frequency $5\\text{ Hz}$ travels to the right such that $a$ and $i$ are adjacent centres of compression, and the maximum displacement of any particle from equilibrium is $2.4\\text{ cm}$. What are the amplitude and speed of the wave?',
      sub: 'Extended Past-Paper Bank · WA1',
      options: ['Amplitude $= 2.4\\text{ cm}$; speed $= 80\\text{ cm s}^{-1}$', 'Amplitude $= 3.6\\text{ cm}$; speed $= 40\\text{ cm s}^{-1}$', 'Amplitude $= 3.6\\text{ cm}$; speed $= 80\\text{ cm s}^{-1}$', 'Amplitude $= 2.4\\text{ cm}$; speed $= 40\\text{ cm s}^{-1}$'],
      ans: 0,
      exp: 'Separation between $a$ and $i$ is $8 \\times 2\\text{ cm} = 16\\text{ cm} = \\lambda$. Speed $v = f\\lambda = 5 \\times 16 = 80\\text{ cm s}^{-1}$.'
    },
    {
      id: 'w-x5', exclusive: true, cat: 'WA2 · Stationary Wave Travelling Components (HKDSE Sample)',
      prompt: 'A string XY of length $45\\text{ cm}$ is fixed at both ends. Two identical sinusoidal waves travel in opposite directions to form a stationary wave with $3$ loops (3 antinodes). An antinode P has maximum displacement $2\\text{ mm}$. Find the amplitude and wavelength of EACH travelling wave.',
      sub: 'Extended Past-Paper Bank · WA2',
      options: ['Amplitude $= 1\\text{ mm}$; wavelength $= 30\\text{ cm}$', 'Amplitude $= 1\\text{ mm}$; wavelength $= 15\\text{ cm}$', 'Amplitude $= 2\\text{ mm}$; wavelength $= 30\\text{ cm}$', 'Amplitude $= 2\\text{ mm}$; wavelength $= 15\\text{ cm}$'],
      ans: 0,
      exp: 'Each travelling wave has half the antinode amplitude: $2/2 = 1\\text{ mm}$. Three loops $= \\frac{3}{2}\\lambda = 45\\text{ cm} \\Rightarrow \\lambda = 30\\text{ cm}$.'
    },
    {
      id: 'w-x6', exclusive: true, cat: 'WA2 · Principle of Superposition (HKAL 2012)',
      prompt: 'The principle of superposition can be applied to two overlapping waves of the same nature: (1) only if they have the same frequency; (2) only if they have the same amplitude; (3) only if they travel in the same direction.',
      sub: 'Extended Past-Paper Bank · WA2',
      options: ['None of the above conditions is necessary', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'],
      ans: 0,
      exp: 'Superposition applies to ANY two overlapping waves of the same nature regardless of frequency, amplitude, or direction.'
    },
    {
      id: 'w-x7', exclusive: true, cat: 'WA2 · Direction Change of Waves (HKDSE 2017)',
      prompt: 'In which of the following situations MUST the direction of travel of a wave change? (1) When reflected by a barrier. (2) When entering from one medium to another. (3) When travelling through a gap smaller than its wavelength.',
      sub: 'Extended Past-Paper Bank · WA2',
      options: ['(1) and (3) only', '(1) and (2) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'Reflection and diffraction through a narrow gap always change direction. During refraction, a wave incident normally ($i = 0^{\\circ}$) does NOT change direction.'
    },
    {
      id: 'w-x8', exclusive: true, cat: 'WA2 · Path Difference & Doubling λ (HKCE 2004)',
      prompt: 'Two coherent dippers $S_1$ and $S_2$ produce identical waves of wavelength $\\lambda$. At point P, $S_1P - S_2P = \\lambda$. Which statements are correct? (1) Constructive interference occurs at P. (2) A crest is always formed at P. (3) If the wavelength is doubled to $2\\lambda$, destructive interference occurs at P.',
      sub: 'Extended Past-Paper Bank · WA2',
      options: ['(1) and (3) only', '(1) only', '(2) only', '(2) and (3) only'],
      ans: 0,
      exp: 'At $\\Delta = 1\\lambda$, constructive interference occurs (both crests and troughs form alternately, so (2) is false). Doubling $\\lambda$ makes $\\Delta = \\frac{1}{2}(2\\lambda)$, giving destructive interference.'
    },
    {
      id: 'w-x9', exclusive: true, cat: 'WA3 · Critical Angle Circular Patch (HKCE 1980)',
      prompt: 'A point light source is placed at the bottom of a liquid of refractive index $1.25$. Rays leave the liquid surface through a circular patch of diameter $24\\text{ cm}$. What is the depth of the source below the surface?',
      sub: 'Extended Past-Paper Bank · WA3',
      options: ['$9\\text{ cm}$', '$15\\text{ cm}$', '$16\\text{ cm}$', '$18\\text{ cm}$'],
      ans: 0,
      exp: '$\\sin C = \\frac{1}{1.25} = 0.8 \\Rightarrow C = 53.13^{\\circ}$. Radius $r = 12\\text{ cm}$. From $\\tan C = \\frac{r}{d}$, $d = \\frac{12}{\\tan 53.13^{\\circ}} = 9\\text{ cm}$.'
    },
    {
      id: 'w-x10', exclusive: true, cat: 'WA3 · Moving Plane Mirror (HKCE 1980)',
      prompt: 'A fixed object is placed in front of a plane mirror. If the mirror is moved $0.10\\text{ m}$ away from the fixed object, how far does the image move?',
      sub: 'Extended Past-Paper Bank · WA3',
      options: ['$0.20\\text{ m}$', '$0.05\\text{ m}$', '$0.10\\text{ m}$', '$0.40\\text{ m}$'],
      ans: 0,
      exp: 'Both object distance and image distance from the mirror increase by $0.10\\text{ m}$, so the total distance between the fixed object and its image increases by $0.20\\text{ m}$.'
    },
    {
      id: 'w-x11', exclusive: true, cat: 'WA3 · Speed of Light & Critical Angle (HKAL 1994)',
      prompt: 'The speed of light in a transparent material is $1.6 \\times 10^8\\text{ m s}^{-1}$ ($c = 3.0 \\times 10^8\\text{ m s}^{-1}$). Find the critical angle of this material in air.',
      sub: 'Extended Past-Paper Bank · WA3',
      options: ['$32.2^{\\circ}$', '$28.1^{\\circ}$', '$41.8^{\\circ}$', '$48.0^{\\circ}$'],
      ans: 0,
      exp: '$n = \\frac{3.0\\times 10^8}{1.6\\times 10^8} = 1.875$. $\\sin C = \\frac{1}{1.875} = 0.5333 \\Rightarrow C = 32.2^{\\circ}$.'
    },
    {
      id: 'w-x12', exclusive: true, cat: 'WA3 · Parallel-Sided Glass Sheet (HKDSE 2016)',
      prompt: 'A parallel-sided glass sheet separates water ($n = 1.33$) from air ($n = 1.00$). A light ray in water is incident at angle $\\theta$ on the glass and finally emerges along the glass–air interface ($90^{\\circ}$). Find $\\theta$.',
      sub: 'Extended Past-Paper Bank · WA3',
      options: ['$48.8^{\\circ}$', '$41.2^{\\circ}$', '$53.1^{\\circ}$', 'It depends on the refractive index of glass'],
      ans: 0,
      exp: 'Across parallel boundaries, $n_{\\text{water}}\\sin\\theta = n_{\\text{glass}}\\sin r = n_{\\text{air}}\\sin 90^{\\circ}$. Thus $1.33\\sin\\theta = 1 \\Rightarrow \\theta = 48.8^{\\circ}$ (independent of $n_{\\text{glass}}$!).'
    },
    {
      id: 'w-x13', exclusive: true, cat: 'WA4 · Lens Replacement Trap (HKDSE 2017)',
      prompt: 'When an object is placed $30\\text{ cm}$ in front of a concave lens, an image is formed $20\\text{ cm}$ away from the lens. If the concave lens is replaced by a CONVEX lens of the SAME focal length at the same position, describe the new image.',
      sub: 'Extended Past-Paper Bank · WA4',
      options: ['Virtual, at image distance $60\\text{ cm}$', 'Real, at image distance $60\\text{ cm}$', 'Real, at image distance $20\\text{ cm}$', 'Virtual, at image distance $20\\text{ cm}$'],
      ans: 0,
      exp: 'Concave: $\\frac{1}{f} = \\frac{1}{30} + \\frac{1}{-20} = -\\frac{1}{60} \\Rightarrow f = -60\\text{ cm}$. Convex with $f = +60\\text{ cm}$: $\\frac{1}{60} = \\frac{1}{30} + \\frac{1}{v} \\Rightarrow v = -60\\text{ cm}$ (virtual).'
    },
    {
      id: 'w-x14', exclusive: true, cat: 'WA4 · Virtual Image Lens Identification (HKDSE 2018)',
      prompt: 'An object placed $25.0\\text{ cm}$ in front of a lens forms a virtual image at a distance of $11.1\\text{ cm}$ from the lens. Identify the lens and its focal length.',
      sub: 'Extended Past-Paper Bank · WA4',
      options: ['Concave lens of focal length $20\\text{ cm}$', 'Concave lens of focal length $7.7\\text{ cm}$', 'Convex lens of focal length $7.7\\text{ cm}$', 'Convex lens of focal length $20\\text{ cm}$'],
      ans: 0,
      exp: 'Virtual image means $v = -11.1\\text{ cm}$. $\\frac{1}{f} = \\frac{1}{25.0} + \\frac{1}{-11.1} = -0.050 \\Rightarrow f = -20\\text{ cm}$ (concave).'
    },
    {
      id: 'w-x15', exclusive: true, cat: 'WA4 · Real vs Virtual Focal Length (HKAL 2013)',
      prompt: 'An object is placed $12\\text{ cm}$ in front of a converging lens and an image is formed $24\\text{ cm}$ from the lens. Find the focal length if the image is (1) real, and (2) virtual.',
      sub: 'Extended Past-Paper Bank · WA4',
      options: ['Real: $8\\text{ cm}$ | Virtual: $24\\text{ cm}$', 'Real: $24\\text{ cm}$ | Virtual: $8\\text{ cm}$', 'Real: $12\\text{ cm}$ | Virtual: $8\\text{ cm}$', 'Real: $8\\text{ cm}$ | Virtual: $12\\text{ cm}$'],
      ans: 0,
      exp: 'Real ($v = +24$): $\\frac{1}{f} = \\frac{1}{12} + \\frac{1}{24} \\Rightarrow f = 8\\text{ cm}$. Virtual ($v = -24$): $\\frac{1}{f} = \\frac{1}{12} - \\frac{1}{24} \\Rightarrow f = 24\\text{ cm}$.'
    },
    {
      id: 'w-x16', exclusive: true, cat: 'WA4 · Moving Object & Image Speed (HKDSE 2016)',
      prompt: 'An object moves at constant speed towards a convex lens of focal length $10\\text{ cm}$. At the moment it is $100\\text{ cm}$ from the lens, how is its image moving?',
      sub: 'Extended Past-Paper Bank · WA4',
      options: ['Away from the lens, slower than the object', 'Away from the lens, faster than the object', 'Towards the lens, faster than the object', 'Towards the lens, slower than the object'],
      ans: 0,
      exp: 'Since $u > 2f$ ($100 > 20\\text{ cm}$), the real image moves in the same direction as the object (away from the lens) and is diminished ($m < 1$), so it moves slower.'
    },
    {
      id: 'w-x17', exclusive: true, cat: 'WA5 · Double-Slit Scaling (HKDSE Practice)',
      prompt: 'In Young\'s double-slit experiment with $\\lambda = 600\\text{ nm}$, the fringe separation is $5\\text{ mm}$. If the slit separation $a$ is halved and $\\lambda = 450\\text{ nm}$ is used instead, what is the new fringe separation?',
      sub: 'Extended Past-Paper Bank · WA5',
      options: ['$7.5\\text{ mm}$', '$1.9\\text{ mm}$', '$3.3\\text{ mm}$', '$13.3\\text{ mm}$'],
      ans: 0,
      exp: '$\\Delta y = \\frac{\\lambda D}{a}$. Halving $a$ multiplies $\\Delta y$ by $2$, and changing $\\lambda$ multiplies by $\\frac{450}{600} = 0.75$: $5 \\times 2 \\times 0.75 = 7.5\\text{ mm}$.'
    },
    {
      id: 'w-x18', exclusive: true, cat: 'WA5 · Coinciding Grating Orders (HKDSE 2020)',
      prompt: 'A light beam consisting of wavelengths $\\lambda_1$ and $\\lambda_2$ is incident normally on a diffraction grating. The 3rd-order maximum of $\\lambda_1$ coincides with the 4th-order maximum of $\\lambda_2$. If $\\lambda_1 = 680\\text{ nm}$, find $\\lambda_2$.',
      sub: 'Extended Past-Paper Bank · WA5',
      options: ['$510\\text{ nm}$', '$680\\text{ nm}$', '$907\\text{ nm}$', 'Cannot be determined without grating spacing'],
      ans: 0,
      exp: 'At the same angle $\\theta$, $d\\sin\\theta = 3\\lambda_1 = 4\\lambda_2 \\Rightarrow \\lambda_2 = \\frac{3}{4}(680) = 510\\text{ nm}$.'
    },
    {
      id: 'w-x19', exclusive: true, cat: 'WA5 · Grating Maximum Order (HKAL 2007)',
      prompt: 'Monochromatic light falls normally on a diffraction grating. The 3rd-order maxima are found at $45^{\\circ}$ from the central line. What is the HIGHEST order of diffracted maximum observable?',
      sub: 'Extended Past-Paper Bank · WA5',
      options: ['4th order', '3rd order', '5th order', '6th order'],
      ans: 0,
      exp: '$d\\sin 45^{\\circ} = 3\\lambda \\Rightarrow \\frac{d}{\\lambda} = \\frac{3}{\\sin 45^{\\circ}} = 4.24$. Since $n \\le d/\\lambda$, the highest order is $4$.'
    },
    {
      id: 'w-x20', exclusive: true, cat: 'WA5 · Laser Speed Gun (HKCE 2010)',
      prompt: 'A stationary laser speed gun emits a pulse to an approaching car and receives the reflection after $3.6 \\times 10^{-7}\\text{ s}$. After $0.2\\text{ s}$, a second pulse returns after $3.1 \\times 10^{-7}\\text{ s}$ ($c = 3.0 \\times 10^8\\text{ m s}^{-1}$). Estimate the speed of the car.',
      sub: 'Extended Past-Paper Bank · WA5',
      options: ['$37.5\\text{ m s}^{-1}$', '$15.0\\text{ m s}^{-1}$', '$20.1\\text{ m s}^{-1}$', '$40.2\\text{ m s}^{-1}$'],
      ans: 0,
      exp: '$d_1 = \\frac{1}{2}(3\\times 10^8)(3.6\\times 10^{-7}) = 54\\text{ m}$; $d_2 = \\frac{1}{2}(3\\times 10^8)(3.1\\times 10^{-7}) = 46.5\\text{ m}$. Speed $= \\frac{54 - 46.5}{0.2} = 37.5\\text{ m s}^{-1}$.'
    },
    {
      id: 'w-x21', exclusive: true, cat: 'WA6 · Rising Balloon Echo (HKDSE 2015)',
      prompt: 'A balloon rises steadily at $20\\text{ m s}^{-1}$. At altitude $H$, it sends a sound signal downwards and receives the echo $5\\text{ s}$ later (speed of sound $= 340\\text{ m s}^{-1}$). Estimate $H$.',
      sub: 'Extended Past-Paper Bank · WA6',
      options: ['$800\\text{ m}$', '$850\\text{ m}$', '$750\\text{ m}$', '$1600\\text{ m}$'],
      ans: 0,
      exp: 'In $5\\text{ s}$, sound travels $340 \\times 5 = 1700\\text{ m}$, which equals $H + (H + 20\\times 5) = 2H + 100 \\Rightarrow H = 800\\text{ m}$.'
    },
    {
      id: 'w-x22', exclusive: true, cat: 'WA6 · Anti-Phase Sound Interference (HKDSE 2014)',
      prompt: 'Two loudspeakers $S_1$ and $S_2$ emit sound waves of wavelength $10\\text{ cm}$ in ANTI-PHASE. Point O is equidistant from $S_1$ and $S_2$, while point P is $2.8\\text{ m}$ from $S_1$ and $3.0\\text{ m}$ from $S_2$. What interference occurs at O and P?',
      sub: 'Extended Past-Paper Bank · WA6',
      options: ['O: destructive | P: destructive', 'O: destructive | P: constructive', 'O: constructive | P: constructive', 'O: constructive | P: destructive'],
      ans: 0,
      exp: 'At O, $\\Delta = 0$; at P, $\\Delta = 3.0 - 2.8 = 0.2\\text{ m} = 2\\lambda$. Because the sources are in ANTI-PHASE, integral multiples of $\\lambda$ produce DESTRUCTIVE interference at both O and P.'
    },
    {
      id: 'w-x23', exclusive: true, cat: 'WA6 · Sound Refraction Water to Air (HKCE 2010)',
      prompt: 'Sound travels faster in water than in air. When a sound wave travels obliquely from water into air, which statement(s) is/are correct? (1) Its wavelength increases. (2) Its frequency remains unchanged. (3) It bends away from the normal.',
      sub: 'Extended Past-Paper Bank · WA6',
      options: ['(2) only', '(1) only', '(1) and (3) only', '(2) and (3) only'],
      ans: 0,
      exp: 'Entering air slows the sound down, so wavelength DECREASES and the wave bends TOWARDS the normal. Only frequency remains unchanged.'
    },
    {
      id: 'w-x24', exclusive: true, cat: 'WA6 · Echo Between Two Cliffs (HKDSE 2013 / Sup.)',
      prompt: 'Mary stands between two vertical cliffs A and B. She claps her hands once and hears the first echo after $1.2\\text{ s}$ and the second echo after $1.8\\text{ s}$ (speed of sound $= 320\\text{ m s}^{-1}$). What is the distance between cliffs A and B?',
      sub: 'Extended Past-Paper Bank · WA6',
      options: ['$480\\text{ m}$', '$192\\text{ m}$', '$288\\text{ m}$', '$960\\text{ m}$'],
      ans: 0,
      exp: '$d_A = \\frac{1}{2}(320)(1.2) = 192\\text{ m}$; $d_B = \\frac{1}{2}(320)(1.8) = 288\\text{ m}$. Total distance $= 192 + 288 = 480\\text{ m}$.'
    }
  ]
};
