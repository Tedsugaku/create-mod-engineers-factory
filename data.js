/* =====================================================================
   CREATE // ARCHIVE — Concise Tabbed Data (Teen & Engineer Lens)
   ===================================================================== */

window.CREATE_DATA = {
  coreCards: [
    {
      tag: 'THINKING',
      title: 'Systems Thinking',
      teen: 'One stuck funnel slows your whole workshop. You learn to trace how moving parts affect each other.',
      eng: 'System-level diagnostics: identifying bottlenecks, throughput limits, and feedback loops across chained subsystems.'
    },
    {
      tag: 'PHYSICS',
      title: 'Ratios & Trade-Offs',
      teen: 'Spinning a cog 2× faster eats 2× the power. You feel speed vs. torque right inside your Stressometer.',
      eng: 'Mechanical advantage & conservation of power: P = τ·ω. At the same torque, higher angular velocity requires more power.'
    },
    {
      tag: 'MINDSET',
      title: 'Zero-Fear Debugging',
      teen: 'If your harvester throws potatoes into a cliff, it’s hilarious — not a failing grade. Grab the wrench and retry.',
      eng: 'Iterative prototyping & fault isolation: treating failed test runs as diagnostic data for revision v2.0.'
    },
    {
      tag: 'CREATIVITY',
      title: 'Creative Constraints',
      teen: 'Cramming a bread factory inside a tiny floating windmill house forces smarter, cooler designs than a blank page.',
      eng: 'Design optimization under spatial, energy (SU), and material constraints — balancing form and function.'
    }
  ],

  ponderSteps: [
    {
      tag: 'STEP 01 / 04',
      title: 'Spot the Bottleneck',
      teen: 'Making 64 brass sheets by hand is boring. Every great machine begins with a tiny annoyance.',
      eng: 'Problem scoping: defining the target output (brass sheets) and isolating manual labor as the bottleneck.',
      skill: 'Skill unlocked: Breaking a big wish into tiny mechanical steps.',
      rpm: 0, su: 0
    },
    {
      tag: 'STEP 02 / 04',
      title: 'Harvest Free Energy',
      teen: 'Drop a Water Wheel into a stream and watch flowing blocks turn into steady spinning power.',
      eng: 'Energy conversion: fluid flow generates rotational kinetic power rated at 16 RPM / 256 SU capacity.',
      skill: 'Skill unlocked: Energy budgeting before attaching machines.',
      rpm: 16, su: 32
    },
    {
      tag: 'STEP 03 / 04',
      title: 'Use Gear Ratios',
      teen: 'Big brass cog drives small terracotta cog = instant 2× speed. Math without a single worksheet!',
      eng: 'Gear transmission: 2:1 step-up ratio doubles angular speed (32 RPM) while doubling required SU load.',
      skill: 'Skill unlocked: Trading speed for torque intentionally.',
      rpm: 32, su: 96
    },
    {
      tag: 'STEP 04 / 04',
      title: 'Automate With Style',
      teen: 'Add a Press, Belt, and Brass Funnel — ingots stamp out on beat while you decorate the workshop.',
      eng: 'Closed-loop automation: synchronized linear transport, actuation, and output sorting with clean packaging.',
      skill: 'Skill unlocked: Combining reliability with personal expression.',
      rpm: 32, su: 160
    }
  ],

  parts: [
    { name: 'Water Wheel', cat: 'Power', icon: '≋', teen: 'Turns flowing water into calm starter rotation.', eng: 'Hydro-turbine prime mover converting fluid head into shaft torque.' },
    { name: 'Windmill Bearing', cat: 'Power', icon: '✳', teen: 'Spins sails in the sky for big steady power.', eng: 'High-torque rotary generator driven by aerodynamic sail area.' },
    { name: 'Steam Engine', cat: 'Power', icon: '♨', teen: 'Massive horsepower for giant dream factories.', eng: 'Thermodynamic boiler-piston drive delivering peak 1024+ SU.' },
    { name: 'Cogwheel', cat: 'Motion', icon: '⚙', teen: 'Transfers spin sideways and flips direction.', eng: 'Spur gear meshing tooth-to-tooth for axis transfer and reversal.' },
    { name: 'Large Cogwheel', cat: 'Motion', icon: '◎', teen: 'Pair with a small cog to double your speed.', eng: '16T reduction/overdrive gear enabling 2:1 mechanical ratios.' },
    { name: 'Mechanical Belt', cat: 'Motion', icon: '▭', teen: 'Moves items AND power cleanly across rooms.', eng: 'Continuous belt conveyor coupling torque transmission and transport.' },
    { name: 'Gearbox', cat: 'Motion', icon: '⊞', teen: 'Turns rotation around tight 90° corners.', eng: 'Bevel gear junction routing torque orthogonally in 3D space.' },
    { name: 'Mechanical Press', cat: 'Machine', icon: '⬇', teen: 'Stamps ingots into crisp flat sheets on beat.', eng: 'Reciprocating vertical press performing sheet-metal forming.' },
    { name: 'Crushing Wheels', cat: 'Machine', icon: '✺', teen: 'Chews ores and stone into bonus loot.', eng: 'Counter-rotating twin roller mill for high-energy comminution.' },
    { name: 'Mechanical Arm', cat: 'Logic', icon: '🦾', teen: 'A dancing robot arm that moves items smartly.', eng: 'Programmable pick-and-place robotic manipulator with waypoint logic.' },
    { name: 'Brass Funnel', cat: 'Logic', icon: '▽', teen: 'Filters exact items straight onto belts.', eng: 'Gated material-handling chute implementing rule-based sorting.' },
    { name: 'Redstone Link', cat: 'Logic', icon: '◉', teen: 'Wireless signals — zero messy wire spaghetti.', eng: 'RF-style wireless telemetry channel toggling remote actuators.' }
  ],

  sources: [
    { id: 'crank', name: 'Hand Crank', rpm: 8, maxSu: 128, color: '#D95E52', icon: '↺' },
    { id: 'water', name: 'Water Wheel', rpm: 16, maxSu: 256, color: '#59A8D9', icon: '≋' },
    { id: 'windmill', name: 'Windmill', rpm: 32, maxSu: 512, color: '#F2B872', icon: '✳' },
    { id: 'steam', name: 'Steam Engine', rpm: 64, maxSu: 1024, color: '#D95E52', icon: '♨' }
  ],

  machines: [
    { id: 'press', name: 'Mechanical Press', baseSu: 64, emoji: '⬇' },
    { id: 'mixer', name: 'Mechanical Mixer', baseSu: 48, emoji: '🌀' },
    { id: 'mill', name: 'Millstone', baseSu: 32, emoji: '◎' },
    { id: 'crusher', name: 'Crushing Wheels', baseSu: 128, emoji: '⚙' }
  ],

  presets: {
    starter: { source: 'water', stageA: 1, stageB: 1, machines: ['press'] },
    overload: { source: 'water', stageA: 2, stageB: 2, machines: ['press', 'crusher'] },
    torque: { source: 'water', stageA: 0.5, stageB: 1, machines: ['press', 'mixer', 'mill'] },
    factory: { source: 'steam', stageA: 1, stageB: 1, machines: ['press', 'mixer', 'crusher'] }
  },

  missions: [
    {
      code: 'MISSION 01',
      title: 'Lazy Pancake Rig',
      prompt: 'Auto-cook sweet berry pancakes waiting at your base every morning.',
      constraints: ['1 Water Wheel', 'Compact room', 'Looks cool'],
      approaches: [
        { name: 'The Robotic Arm', desc: 'A spinning Mechanical Arm dramatically slings ingredients into a heated Mixer and slides plates down a brass chute.', lesson: 'Teaches motion sequencing and timing.' },
        { name: 'Gravity Tower', desc: 'Stack Millstone → Chute → Mixer vertically so gravity does the moving with zero extra belts.', lesson: 'Saves SU, space, and failure points.' },
        { name: 'Glass Bakery', desc: 'Hide shafts below the floor and frame belts behind glass arches so friends can watch breakfast run.', lesson: 'Clean routing makes maintenance effortless.' }
      ]
    },
    {
      code: 'MISSION 02',
      title: 'Secret Bookshelf Door',
      prompt: 'Hide your workshop behind a wall that opens with one hidden switch.',
      constraints: ['Flush wall', 'Wireless trigger', 'Zero mess'],
      approaches: [
        { name: 'Rotating Pivot Wall', desc: 'Glue bookshelves to a Mechanical Bearing triggered by a Redstone Link tucked in a flowerpot.', lesson: 'Concealed hinges unlock clever spatial design.' },
        { name: 'Carpet Lift', desc: 'Use a Mechanical Piston to silently drop your floor down into a secret basement lab.', lesson: 'Clearance and linear guides stop jams.' },
        { name: 'Dramatic Drawbridge', desc: 'Lower a copper catwalk over lava whenever you flip a brass clutch — peak villain energy.', lesson: 'Safety clutches turn motion into storytelling.' }
      ]
    },
    {
      code: 'MISSION 03',
      title: 'Ravine Express Line',
      prompt: 'Your quarry sits 500 blocks away. Stop hauling full backpacks by hand.',
      constraints: ['30+ stacks', 'Cross ravine', 'Auto return'],
      approaches: [
        { name: 'Steam Train Viaduct', desc: 'Schedule a conductor train across sweeping terracotta arches straight into your storage vault.', lesson: 'Teaches logistics, scheduling, and throughput.' },
        { name: 'Tunnel Bore Cart', desc: 'Move the factory forward: a minecart rig lays track, mines ahead, and collects loot automatically.', lesson: 'Brings the tool directly to the problem.' },
        { name: 'Sky Cableway', desc: 'Float a lantern-lit glass gondola high above the forest using a Rope Pulley gantry.', lesson: 'Balances efficiency with human joy.' }
      ]
    }
  ],

  pathway: [
    { age: 'AGE 13–14', title: 'Tinker', desc: 'Build goofy water wheels without tutorials. Ask “why did that break?” instead of assuming you’re bad at math.' },
    { age: 'AGE 15–16', title: 'Systems Builder', desc: 'Chain belts, filters, and train schedules. Try Tinkercad/Onshape or join a school robotics & maker club.' },
    { age: 'AGE 17–18', title: 'Maker Mindset', desc: 'Physics and Arduino click fast because you already lived torque, sensors, and debugging in 3D.' },
    { age: 'BEYOND', title: 'Inventor', desc: 'Same spark, bigger playground: robotics, aerospace, software, architecture, or industrial design.' }
  ],

  vibes: [
    { id: 'factories', label: '⚙ Factories', title: 'Mechanical & Industrial Systems', desc: 'You love optimizing flow, ratios, and Stress budgets until a huge machine hums cleanly.' },
    { id: 'aesthetics', label: '🏛 Aesthetics', title: 'Design Engineering & Architecture', desc: 'You hide messy shafts cleanly behind brass and glass — uniting physics with beauty.' },
    { id: 'trains', label: '🚂 Trains', title: 'Aerospace, Transit & Mechatronics', desc: 'Curved tracks, schedules, and moving contraptions mean your brain loves motion control.' },
    { id: 'logic', label: '🔴 Logic', title: 'Software & Embedded Electronics', desc: 'Smart filters and wireless links are basically visual code and hardware engineering.' }
  ]
};
