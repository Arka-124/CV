/*
 * Project register.
 * ------------------------------------------------------------
 * Every entry below is a SAMPLE. To add a real project, copy an
 * entry, change the text, and set `sample: false` so the red
 * "SAMPLE" stamp disappears.
 *
 * category : "hardware" | "software" | "hybrid"
 * icon     : "rover" | "gripper" | "nodes" | "pcb" | "sorter" | "dashboard"
 *            (line drawings defined in main.js; add your own there)
 * links    : leave a link as "" to show it as "coming soon"
 */
window.PROJECTS = [
  {
    id: 'DJ-P01',
    sample: true,
    title: 'Line-Following Courier Bot',
    category: 'hybrid',
    icon: 'rover',
    summary: 'A small differential-drive robot that follows a taped route and stops at marked drop points.',
    problem: 'Carry small parts between workbenches in a lab without anyone walking them over.',
    approach: [
      'Chassis modelled in Fusion 360 and 3D printed in two parts.',
      'Five-channel IR array reads the line; a PID loop on the microcontroller steers.',
      'Ultrasonic sensor stops the robot when something blocks the path.'
    ],
    specs: [
      ['Drive', '2 × geared DC motors, differential'],
      ['Controller', 'Microcontroller board'],
      ['Sensing', 'IR line array, ultrasonic'],
      ['Control', 'PID, tuned on the track']
    ],
    tags: ['Fusion 360', '3D printing', 'C++', 'PID'],
    links: { code: '', demo: '' }
  },
  {
    id: 'DJ-P02',
    sample: true,
    title: 'Compliant Gripper End-Effector',
    category: 'hardware',
    icon: 'gripper',
    summary: 'A servo-driven gripper with flexible printed fingers that wrap around irregular objects.',
    problem: 'Rigid two-finger grippers drop round or soft objects on small hobby arms.',
    approach: [
      'Finger geometry designed in SolidWorks with flexure joints.',
      'Printed in a mix of rigid and flexible filament.',
      'Iterated finger thickness across three print revisions.'
    ],
    specs: [
      ['Actuation', 'Single hobby servo'],
      ['Material', 'Rigid + flexible FDM filament'],
      ['Mount', 'Standard servo-horn interface'],
      ['Revisions', '3']
    ],
    tags: ['SolidWorks', 'FDM printing', 'Mechanism design'],
    links: { code: '', demo: '' }
  },
  {
    id: 'DJ-P03',
    sample: true,
    title: 'ROS Navigation Sandbox',
    category: 'software',
    icon: 'nodes',
    summary: 'A simulated mobile robot that maps a room with SLAM and then drives itself to goals.',
    problem: 'Try navigation ideas quickly before putting them on a real robot.',
    approach: [
      'Differential-drive robot described in URDF and spawned in simulation.',
      'SLAM builds the map; the navigation stack plans paths to clicked goals.',
      'Custom Python node logs path length and time to goal.'
    ],
    specs: [
      ['Framework', 'ROS'],
      ['Simulator', 'Gazebo'],
      ['Language', 'Python'],
      ['Output', 'Map + goal-reaching benchmark']
    ],
    tags: ['ROS', 'Gazebo', 'Python', 'SLAM'],
    links: { code: '', demo: '' }
  },
  {
    id: 'DJ-P04',
    sample: true,
    title: 'Sensor Hub PCB',
    category: 'hardware',
    icon: 'pcb',
    summary: 'A two-layer board that brings an IMU, distance sensors and power regulation onto one small robot-ready PCB.',
    problem: 'Breadboard wiring kept coming loose on moving robots.',
    approach: [
      'Schematic and two-layer layout with a single power input.',
      'Standard headers so it plugs onto common microcontroller boards.',
      'Hand-soldered and bring-up tested pin by pin.'
    ],
    specs: [
      ['Layers', '2'],
      ['Sensors', 'IMU, 2 × distance'],
      ['Power', 'On-board regulator'],
      ['Assembly', 'Hand-soldered']
    ],
    tags: ['PCB design', 'Electronics', 'Soldering'],
    links: { code: '', demo: '' }
  },
  {
    id: 'DJ-P05',
    sample: true,
    title: 'Vision Colour Sorter',
    category: 'hybrid',
    icon: 'sorter',
    summary: 'A camera reads the colour of blocks on a mini conveyor, and a servo flap pushes each one into the right bin.',
    problem: 'Show a full perception-to-actuation loop on a desk-sized build.',
    approach: [
      'Conveyor frame and flap designed in CAD and printed.',
      'Python and OpenCV classify colour in a region of interest.',
      'Serial link to the microcontroller triggers the flap at the right moment.'
    ],
    specs: [
      ['Vision', 'USB camera + OpenCV'],
      ['Actuator', 'Servo flap'],
      ['Link', 'Serial (USB)'],
      ['Classes', '3 colours']
    ],
    tags: ['Python', 'OpenCV', 'Microcontrollers', 'CAD'],
    links: { code: '', demo: '' }
  },
  {
    id: 'DJ-P06',
    sample: true,
    title: 'Robot Telemetry Dashboard',
    category: 'software',
    icon: 'dashboard',
    summary: 'A browser dashboard that streams a robot’s IMU, battery and motor data live over WebSockets.',
    problem: 'Debugging a moving robot from serial prints is slow.',
    approach: [
      'Robot publishes JSON telemetry over Wi-Fi.',
      'Small web app plots live charts and flags out-of-range values.',
      'Runs fully offline on a laptop at the test field.'
    ],
    specs: [
      ['Frontend', 'HTML, CSS, JavaScript'],
      ['Transport', 'WebSockets'],
      ['Data', 'IMU, battery, motor current'],
      ['Mode', 'Offline / local network']
    ],
    tags: ['JavaScript', 'WebSockets', 'Web development'],
    links: { code: '', demo: '' }
  }
];
