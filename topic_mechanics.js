// =========================================================================
// topic_mechanics.js — Section B: Force and Motion (HKDSE Physics 2026/2027)
// =========================================================================
window.PHYSICS_TOPICS = window.PHYSICS_TOPICS || {};

window.PHYSICS_TOPICS.mechanics = {
  id: 'mechanics',
  code: 'Unit 2',
  order: 2,
  title: 'Force and Motion',
  subtitle: 'From motion graphs to planetary orbits—learn how forces, energy, and momentum govern the way objects move.',
  palette: {
    light: { bg: '#eff6ff', border: '#bfdbfe', icon: '#2563eb', bar: '#3b82f6' },
    dark:  { bg: 'rgba(37, 99, 235, 0.2)', border: 'rgba(96, 165, 250, 0.35)', icon: '#93c5fd', bar: '#3b82f6' }
  },
  iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
    <circle cx="12" cy="12" r="9"/>
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3.5 3.5"/>
  </svg>`,
  conceptSheet: [
    { concept: 'Uniformly accelerated motion', formula: '$v = u + at \\quad|\\quad s = ut + \\dfrac{1}{2}at^2 \\quad|\\quad v^2 = u^2 + 2as$', notes: 'Valid ONLY for constant acceleration $a$. Also remember $s = \\frac{1}{2}(u+v)t$ (not on formula sheet).' },
    { concept: 'Motion graphs', formula: '$v = \\text{slope}(s\\text{–}t) \\quad|\\quad a = \\text{slope}(v\\text{–}t) \\quad|\\quad \\Delta s = \\text{area}(v\\text{–}t)$', mustMemorize: true, notes: 'Area under an $a\\text{–}t$ graph gives change in velocity $\\Delta v$.' },
    { concept: 'Newton\'s Second Law (B1)', formula: '$F = m\\dfrac{\\Delta v}{\\Delta t} = \\dfrac{\\Delta p}{\\Delta t}$', notes: 'Impulse $= F\\Delta t = m(v - u) = \\text{area under } F\\text{–}t \\text{ graph}$.' },
    { concept: 'Moment of a force (B2)', formula: '$\\text{moment} = F \\times d_{\\perp}$', notes: 'Static equilibrium requires BOTH $\\sum F = 0$ and $\\sum M = 0$.' },
    { concept: 'Work, Energy & Power (B3–B5)', formula: '$W = Fs\\cos\\theta \\quad|\\quad E_P = mgh \\quad|\\quad E_K = \\dfrac{1}{2}mv^2 \\quad|\\quad P = Fv$', notes: '$W = Fs\\cos\\theta$ is not on the formula sheet. Mechanical energy is conserved if no non-conservative work.' },
    { concept: 'Conservation of momentum', formula: '$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$', mustMemorize: true, notes: 'Conserved when net external force is zero. Elastic collisions also conserve total $E_K$.' },
    { concept: 'Projectile motion', formula: '$x = (u\\cos\\theta)t \\quad|\\quad y = (u\\sin\\theta)t - \\dfrac{1}{2}gt^2$', mustMemorize: true, notes: 'Horizontal ($a_x = 0$) and vertical ($a_y = -g$) motions are independent.' },
    { concept: 'Circular motion (B6)', formula: '$a = \\dfrac{v^2}{r} = \\omega^2 r \\quad|\\quad F_c = \\dfrac{mv^2}{r}$', notes: 'Centripetal force is the net radial inward force, NOT a separate physical force.' },
    { concept: 'Universal gravitation (B7)', formula: '$F = \\dfrac{Gm_1 m_2}{r^2} \\quad|\\quad g = \\dfrac{GM}{r^2} \\quad|\\quad v_{\\text{orbit}} = \\sqrt{\\dfrac{GM}{r}}$', notes: 'For circular orbit, gravitational pull supplies centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$.' }
  ],
  recallCards: [
    { id: 'm-r1', prompt: 'What does the area under a velocity–time ($v\\text{–}t$) graph represent?', sub: 'One or two words', answer: 'Displacement ($\\Delta s$)', accepted: ['displacement', 'change in displacement'], note: 'Area above the time axis is positive displacement; area below is negative displacement.' },
    { id: 'm-r2', prompt: 'State the formula for centripetal acceleration in terms of speed $v$ and radius $r$.', sub: 'Use a, v, r', answer: '$a = \\dfrac{v^2}{r}$', accepted: ['a=v^2/r', 'a=v²/r', 'v^2/r', 'v²/r'], note: 'Also equals $\\omega^2 r$, always directed toward the centre of the circular path.' },
    { id: 'm-r3', prompt: 'State the two conditions required for a rigid body to be in static equilibrium.', sub: 'Net force and net moment', answer: '$\\sum F = 0$ and $\\sum M = 0$', accepted: ['net force = 0 and net moment = 0', 'sum of forces = 0 and sum of moments = 0', 'f=0 and m=0'], note: 'Both translational equilibrium and rotational equilibrium must hold.' },
    { id: 'm-r4', prompt: 'What physical quantity is represented by the area under a Force–Time ($F\\text{–}t$) graph?', sub: 'One word or phrase', answer: 'Impulse ($\\Delta p$)', accepted: ['impulse', 'change in momentum'], note: 'Impulse $= F\\Delta t = \\Delta p = mv - mu$ (unit: $\\text{N s}$ or $\\text{kg m s}^{-1}$).' },
    { id: 'm-r5', prompt: 'State the orbital speed formula for a satellite at distance $r$ from a planet of mass $M$.', sub: 'Use G, M, r', answer: '$v = \\sqrt{\\dfrac{GM}{r}}$', accepted: ['v=sqrt(gm/r)', 'sqrt(gm/r)', 'v=√(gm/r)', '√(gm/r)'], note: 'Derived from $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$.' }
  ],
  standardQuestions: [
    {
      id: 'm-s1', cat: 'Newton\'s Third Law',
      prompt: 'A book rests on a horizontal table. Which force forms an action–reaction pair with the weight of the book?',
      sub: 'Section B · Force and Motion',
      options: ['The upward gravitational pull of the book on the Earth', 'The normal reaction exerted by the table on the book', 'The downward contact force of the book on the table', 'The friction between the book and the table'],
      ans: 0,
      exp: 'Action–reaction pairs must be of the same nature and act on two different bodies. Weight is Earth\'s gravity on the book; its reaction is the book\'s gravity on Earth.'
    },
    {
      id: 'm-s2', cat: 'Kinematics · Free Fall',
      prompt: 'A ball is thrown vertically upwards with speed $20\\text{ m s}^{-1}$ ($g = 9.81\\text{ m s}^{-2}$). At the highest point of its flight, what are its velocity and acceleration?',
      sub: 'Section B · Force and Motion',
      options: ['Velocity $= 0$; Acceleration $= 9.81\\text{ m s}^{-2}$ downwards', 'Velocity $= 0$; Acceleration $= 0$', 'Velocity $= 9.81\\text{ m s}^{-1}$; Acceleration $= 0$', 'Velocity $= 0$; Acceleration $= 9.81\\text{ m s}^{-2}$ upwards'],
      ans: 0,
      exp: 'At the highest point, instantaneous velocity is momentarily $0$, but gravity still acts so acceleration remains $9.81\\text{ m s}^{-2}$ downwards.'
    },
    {
      id: 'm-s3', cat: 'Apparent Weight in a Lift',
      prompt: 'A person stands on a weighing scale inside a lift that is moving downwards and decelerating. How does the scale reading $R$ compare with the person\'s actual weight $W$?',
      sub: 'Section B · Force and Motion',
      options: ['$R > W$', '$R = W$', '$R < W$', '$R = 0$'],
      ans: 0,
      exp: 'Moving downwards and decelerating means the acceleration is UPWARDS. From $R - W = ma$, $R = W + ma > W$.'
    },
    {
      id: 'm-s4', cat: 'Work and Energy',
      prompt: 'A $2\\text{ kg}$ block slides down a rough inclined plane of vertical height $5\\text{ m}$ from rest and reaches the bottom at $8\\text{ m s}^{-1}$ ($g = 9.81\\text{ m s}^{-2}$). How much energy is lost against friction?',
      sub: 'Section B · Force and Motion',
      options: ['$34.1\\text{ J}$', '$64.0\\text{ J}$', '$98.1\\text{ J}$', '$16.0\\text{ J}$'],
      ans: 0,
      exp: 'Initial $E_P = mgh = 2(9.81)(5) = 98.1\\text{ J}$. Final $E_K = \\frac{1}{2}(2)(8^2) = 64.0\\text{ J}$. Energy lost $= 98.1 - 64.0 = 34.1\\text{ J}$.'
    },
    {
      id: 'm-s5', cat: 'Momentum & Safety',
      prompt: 'How do car airbags reduce the injury to a driver during a collision?',
      sub: 'Section B · Force and Motion',
      options: ['They lengthen the time of impact, reducing the average impact force for the same change in momentum', 'They reduce the driver\'s total change in momentum during the crash', 'They eliminate the impulse acting on the driver', 'They increase the deceleration of the driver'],
      ans: 0,
      exp: 'Change in momentum $\\Delta p$ is fixed. Increasing impact time $\\Delta t$ lowers the average force $F = \\frac{\\Delta p}{\\Delta t}$.'
    },
    {
      id: 'm-s6', cat: 'Projectile Motion',
      prompt: 'Ball A is dropped from rest from a cliff at the exact instant Ball B is launched horizontally from the same height. Neglecting air resistance, which ball hits the flat ground first?',
      sub: 'Section B · Force and Motion',
      options: ['Both hit the ground at the same time', 'Ball A hits first because its path is shorter', 'Ball B hits first because it has greater speed', 'It depends on their masses'],
      ans: 0,
      exp: 'Horizontal and vertical motions are independent. Both have $u_y = 0$, same drop $h$, and same $a_y = g$, so they land simultaneously.'
    },
    {
      id: 'm-s7', cat: 'Circular Motion',
      prompt: 'A car travels at constant speed around a flat horizontal circular track. Which statement is correct?',
      sub: 'Section B · Force and Motion',
      options: ['Its velocity is changing and the centripetal force is provided by static friction towards the centre', 'Its acceleration is zero because its speed is constant', 'The net force on the car points radially outwards', 'The car is in equilibrium'],
      ans: 0,
      exp: 'Direction of velocity changes continuously, so acceleration is non-zero (directed inward) and provided by sideways friction.'
    },
    {
      id: 'm-s8', cat: 'Gravitation',
      prompt: 'A satellite orbits Earth at radius $r$. If it is moved to a higher circular orbit of radius $4r$, what happens to its orbital speed $v$?',
      sub: 'Section B · Force and Motion',
      options: ['It becomes half of its original speed', 'It becomes one-quarter of its original speed', 'It doubles', 'It remains unchanged'],
      ans: 0,
      exp: 'From $v = \\sqrt{\\frac{GM}{r}}$, increasing $r$ by a factor of $4$ changes $v$ by $\\frac{1}{\\sqrt{4}} = \\frac{1}{2}$.'
    }
  ],
  extendedQuestions: [
    {
      id: 'm-x1', exclusive: true, cat: 'Collisions · Elastic vs Inelastic',
      prompt: 'Two trolleys collide head-on on a frictionless track and stick together after impact. Which statements are correct? (1) Total linear momentum is conserved. (2) Total kinetic energy is conserved. (3) The impact force on trolley A has the same magnitude as that on trolley B.',
      sub: 'Extended Practice Bank',
      options: ['(1) and (3) only', '(1) and (2) only', '(2) and (3) only', '(1), (2) and (3)'],
      ans: 0,
      exp: 'With no external horizontal force, momentum is conserved and forces are equal and opposite (Newton\'s 3rd Law). Sticking together is completely inelastic, so $E_K$ is NOT conserved.'
    },
    {
      id: 'm-x2', exclusive: true, cat: 'Banked Road Circular Motion',
      prompt: 'A car rounds a frictionless banked curve of radius $r$ tilted at angle $\\theta$ to the horizontal without skidding. What is the ideal speed $v$?',
      sub: 'Extended Practice Bank',
      options: ['$v = \\sqrt{rg\\tan\\theta}$', '$v = \\sqrt{rg\\sin\\theta}$', '$v = \\sqrt{rg\\cos\\theta}$', '$v = \\sqrt{\\dfrac{rg}{\\tan\\theta}}$'],
      ans: 0,
      exp: 'Resolving normal reaction $N$: $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^2}{r}$. Dividing gives $\\tan\\theta = \\frac{v^2}{rg} \\Rightarrow v = \\sqrt{rg\\tan\\theta}$.'
    },
    {
      id: 'm-x3', exclusive: true, cat: 'Projectile · Maximum Range',
      prompt: 'A projectile is launched from level ground with speed $u$ at angle $\\theta$ above the horizontal (neglecting air resistance). Which statements are correct? (1) The speed at the highest point is $u\\cos\\theta$. (2) Horizontal range is maximum when $\\theta = 45^{\\circ}$. (3) Time of flight depends only on $u\\sin\\theta$ and $g$.',
      sub: 'Extended Practice Bank',
      options: ['(1), (2) and (3)', '(1) and (2) only', '(1) and (3) only', '(2) and (3) only'],
      ans: 0,
      exp: 'At peak, $v_y = 0$ leaving $v_x = u\\cos\\theta$. Time of flight $T = \\frac{2u\\sin\\theta}{g}$, and range $R = \\frac{u^2\\sin 2\\theta}{g}$ is maximised at $\\theta = 45^{\\circ}$.'
    },
    {
      id: 'm-x4', exclusive: true, cat: 'Moments & Centre of Gravity',
      prompt: 'A uniform $4\\text{ m}$ plank of weight $200\\text{ N}$ rests horizontally on two supports A and B at $x = 0\\text{ m}$ and $x = 3\\text{ m}$. A $100\\text{ N}$ box is placed at the overhanging end $x = 4\\text{ m}$. What is the upward force at support B?',
      sub: 'Extended Practice Bank',
      options: ['$267\\text{ N}$', '$200\\text{ N}$', '$150\\text{ N}$', '$300\\text{ N}$'],
      ans: 0,
      exp: 'Taking moments about A ($x = 0$): $R_B(3) = 200(2) + 100(4) = 800\\text{ N m} \\Rightarrow R_B = \\frac{800}{3} \\approx 267\\text{ N}$.'
    },
    {
      id: 'm-x5', exclusive: true, cat: 'Gravitation · Planet Surface g',
      prompt: 'Planet P has twice the mass and twice the radius of Earth. What is the gravitational field strength on the surface of Planet P in terms of Earth\'s $g$?',
      sub: 'Extended Practice Bank',
      options: ['$0.5g$', '$1.0g$', '$2.0g$', '$0.25g$'],
      ans: 0,
      exp: '$g = \\frac{GM}{R^2}$. Replacing $M \\to 2M$ and $R \\to 2R$ gives $g_P = \\frac{G(2M)}{(2R)^2} = 0.5g$.'
    },
    {
      id: 'm-x6', exclusive: true, cat: 'Power on an Incline',
      prompt: 'A $1000\\text{ kg}$ car climbs a slope inclined at $30^{\\circ}$ at a steady speed of $10\\text{ m s}^{-1}$ against a constant resistive force of $500\\text{ N}$ ($g = 9.81\\text{ m s}^{-2}$). What is the useful output power?',
      sub: 'Extended Practice Bank',
      options: ['$54.05\\text{ kW}$', '$49.05\\text{ kW}$', '$5.00\\text{ kW}$', '$103.1\\text{ kW}$'],
      ans: 0,
      exp: '$F = mg\\sin 30^{\\circ} + f = 1000(9.81)(0.5) + 500 = 5405\\text{ N}$. Power $P = Fv = 5405(10) = 54.05\\text{ kW}$.'
    },
    {
      id: 'm-x7', exclusive: true, cat: 'Connected Pulley System',
      prompt: 'Blocks of mass $3\\text{ kg}$ and $2\\text{ kg}$ are connected by a light inextensible string over a smooth pulley and released from rest ($g = 9.81\\text{ m s}^{-2}$). What is the tension in the string?',
      sub: 'Extended Practice Bank',
      options: ['$23.5\\text{ N}$', '$29.4\\text{ N}$', '$19.6\\text{ N}$', '$9.81\\text{ N}$'],
      ans: 0,
      exp: '$a = \\frac{(3-2)g}{3+2} = 0.2g = 1.962\\text{ m s}^{-2}$. For the $2\\text{ kg}$ block moving up: $T = 2(g + a) = 2(11.772) \\approx 23.5\\text{ N}$.'
    },
    {
      id: 'm-x8', exclusive: true, cat: 'Orbital Mechanics · Weightlessness',
      prompt: 'Evaluate the two statements below: (1st) Astronauts orbiting Earth in a space station experience apparent weightlessness. (2nd) The gravitational field strength of Earth is zero at the altitude of the space station.',
      sub: 'Extended Practice Bank',
      options: ['The 1st statement is true, but the 2nd statement is false', 'Both are true and the 2nd correctly explains the 1st', 'Both are true, but the 2nd does not explain the 1st', 'Both statements are false'],
      ans: 0,
      exp: 'Gravity is still strong ($\\approx 8.7\\text{ m s}^{-2}$) in low Earth orbit; astronauts feel weightless because both they and the station are in continuous free fall (normal reaction $= 0$).'
    }
  ]
};
