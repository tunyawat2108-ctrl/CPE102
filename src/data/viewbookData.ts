export type PhotoOrientation = 'portrait' | 'landscape' | 'square' | 'wide';

export type WeekCategory =
  | 'all'
  | 'foundations'
  | 'design-hardware'
  | 'ai-data'
  | 'games-play'
  | 'systems-security';

export type AccentColorKey = 'cyan' | 'coral' | 'amber' | 'emerald' | 'cobalt';

export interface ViewbookPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  orientation: PhotoOrientation;
  kind?: 'activity' | 'game' | 'manual';
  gameTitle?: string;
}

export interface WeekEntry {
  weekNumber: number;
  code: string;
  title: string;
  subtitle: string;
  tags: string[];
  category: Exclude<WeekCategory, 'all'>;
  accent: AccentColorKey;
  classTopics: string[];
  whatWeLearned: string[];
  whatWeDid: string;
  whatWeGot: string;
  photos: ViewbookPhoto[];
  gameImages?: ViewbookPhoto[];
}

export interface TeamMember {
  id: string;
  label: string;
  name: string;
  studentId: string;
  instagramHandle: string;
  instagramUrl: string;
  photoSrc: string;
  photoAlt: string;
  isIllustration?: boolean;
  accent: AccentColorKey;
}

export interface SynthesisCard {
  id: string;
  label: string;
  title: string;
  text: string;
  accent: AccentColorKey;
  linkedCategory: Exclude<WeekCategory, 'all'>;
}

export const BRAND_ASSETS = {
  lockupSrc: '/src/assets/images/kmutt_cpe_lockup.png',
  lockupAlt: 'KMUTT and CPE (Computer Engineering) dual emblem',
  sealSrc: '/src/assets/images/kmutt_seal.png',
  sealAlt: "Official seal of King Mongkut's University of Technology Thonburi (KMUTT)",
};

export const HERO_COPY = {
  badge: 'CPE102 · Engineering Exploration · 2026',
  headline: 'Our CPE Journey',
  tagline: '15 weeks of exploring Computer Engineering',
  intro:
    'This is the viewbook collecting everything we studied and built together across the semester. Enjoy your journey!',
  ctaLabel: 'Start exploring',
  sticker: 'Different colors, one team!',
  bannerSrc: '/assets/aistudio/theme-banner_d87fd50a.jpg',
  bannerAlt: 'Engineering Exploration colorful banner with illustrated hero character on a motorcycle',
  coverBackdropSrc: '/src/assets/images/cpe_cover_backdrop_1796924096952.jpg',
  coverBackdropAlt: 'Vibrant engineering campus skyline at sunset with blueprint grid and geometric arcs',
  tickerItems: [
    'What we learned',
    'What we tried',
    'What we found',
    'The weekly edition',
  ],
};

export const INTRO_COPY = {
  kicker: 'Let me tell you what is',
  heading: 'Engineering Exploration',
  lead:
    "One semester, three professors, and a lot of hands-on work. We learned from our ajarns' real-world experience, then tried it ourselves: designing in CAD, wiring circuits, training AI models, building robots and games, and setting up our own servers.",
  highlights: [
    'Hands-on technical labs across CAD, embedded hardware, AI, web/OS, and cybersecurity',
    'Group collaboration, real presentations, and problem solving from Week 01 to Week 15',
  ],
  cubeSrc: '/src/assets/images/cpe_isometric_cube_1796924096987.jpg',
  cubeAlt: '3D isometric computer engineering cube over glowing circuit board traces',
};

export const TEAM_THEME_MEDIA = {
  src: '/assets/aistudio/team-theme_46099025.jpg',
  alt: 'CPE students in color-coded team jerseys alongside Power Rangers in front of the KMUTT Computer Engineering building',
  caption: 'Different colors, one team — color-coded student groups at KMUTT Computer Engineering.',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    label: 'Member 01',
    name: 'Chaiwarit Khaobang',
    studentId: '69070503414',
    instagramHandle: '@chaiwaritv',
    instagramUrl: 'https://www.instagram.com/chaiwaritv?evlk=MTk1YXI1OHhpbmJqaA==',
    photoSrc: '/assets/aistudio/member-1_d68b076d.jpg',
    photoAlt: 'Chaiwarit Khaobang outdoors portrait in student uniform',
    accent: 'coral',
  },
  {
    id: 'member-2',
    label: 'Member 02',
    name: 'Chanisorn Siritanakorn',
    studentId: '69070503413',
    instagramHandle: '@jsolei_',
    instagramUrl: 'https://www.instagram.com/jsolei_?cnvx=eWljb29uc2JhbHRq',
    photoSrc: '/assets/aistudio/member-2_00502197.jpg',
    photoAlt: 'Chanisorn Siritanakorn portrait holding an umbrella outdoors',
    accent: 'cyan',
  },
  {
    id: 'member-3',
    label: 'Member 03',
    name: 'Tunyawat Wangbenjasukhee',
    studentId: '69070503480',
    instagramHandle: '@tun.wang_m',
    instagramUrl: 'https://www.instagram.com/tun.wang_m?gwpx=MWM5enl4cmtzcW52eA==',
    photoSrc: '/assets/aistudio/member-3_c5cb53c2.jpg',
    photoAlt: 'Tunyawat Wangbenjasukhee formal student blazer portrait',
    accent: 'amber',
  },
  {
    id: 'member-4',
    label: 'Member 04',
    name: 'Rawipron Thanasupawat',
    studentId: '69070503441',
    instagramHandle: '@iiufxyw__',
    instagramUrl: 'https://www.instagram.com/iiufxyw__?fqnt=MWxjNDZxb2FrbG9qeQ==',
    photoSrc: '/assets/aistudio/image_7c3f81db.png',
    photoAlt: 'Rawipron Thanasupawat portrait in KMUTT uniform with leaf hairband',
    isIllustration: false,
    accent: 'emerald',
  },
];

export const CATEGORY_FILTERS: { id: WeekCategory; label: string }[] = [
  { id: 'all', label: 'All 15 Weeks' },
  { id: 'foundations', label: 'Foundations & Capstone' },
  { id: 'design-hardware', label: 'CAD & Robotics' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'games-play', label: 'Games & Play' },
  { id: 'systems-security', label: 'Systems & Security' },
];

export const WEEKS: WeekEntry[] = [
  {
    weekNumber: 1,
    code: 'Week 01',
    title: 'What Engineers Do?',
    subtitle: 'It all starts with a question.',
    tags: ['Engineering', 'Communication', 'Teamwork'],
    category: 'foundations',
    accent: 'coral',
    classTopics: [
      'What engineers actually do, and how they look at problems around them',
      'Why communication and teamwork matter as much as technical skill',
    ],
    whatWeLearned: [
      'To ask the right questions before jumping to a solution',
      'To get to know our classmates, our TAs, and how this course works',
    ],
    whatWeDid: 'Ice-breaking activities and group presentations in front of the class.',
    whatWeGot:
      'We met our team for the first time and found out that everyone brings something different. Presenting together on day one helped us see engineering from new angles, and it made the rest of the semester much easier.',
    photos: [
      {
        id: 'w1-p1',
        src: '/assets/aistudio/Week_01_Photo_01_ad0a926b.jpg',
        alt: 'Students collaborating around a classroom table during Week 01',
        caption: 'Group table discussion during Week 01 ice-breaking activities.',
        orientation: 'landscape',
      },
      {
        id: 'w1-p2',
        src: '/assets/aistudio/Week_01_Photo_02_afca7ae6.jpg',
        alt: 'Students discussing ideas together at a desk in Week 01',
        caption: 'Getting to know classmates and talking through ideas.',
        orientation: 'portrait',
      },
      {
        id: 'w1-p3',
        src: '/assets/aistudio/Week_01_Photo_03_095d444b.jpg',
        alt: 'Team members working together around a laptop and phones in Week 01',
        caption: 'Teamwork around the table on day one.',
        orientation: 'portrait',
      },
      {
        id: 'w1-p4',
        src: '/assets/aistudio/Week_01_Photo_04_2f174966.jpg',
        alt: 'Students reviewing a map and photo prompt sheet together in Week 01',
        caption: 'Exploring the problem prompt together at the desk.',
        orientation: 'portrait',
      },
      {
        id: 'w1-p5',
        src: '/assets/aistudio/Week_01_Photo_05_1082d64e.jpg',
        alt: 'Student speaking with a microphone during Week 01 classroom discussion',
        caption: 'Sharing team ideas with the class.',
        orientation: 'portrait',
      },
      {
        id: 'w1-p6',
        src: '/assets/aistudio/Week_01_Photo_06_6037e150.jpg',
        alt: 'Teammates gathered together reviewing notes at their table in Week 01',
        caption: 'Preparing our group thoughts before presenting.',
        orientation: 'portrait',
      },
    ],
  },
  {
    weekNumber: 2,
    code: 'Week 02',
    title: 'Working Foundation',
    subtitle: 'Understand each other first, then work as one.',
    tags: ['Goals', 'Decisions', 'Work together'],
    category: 'foundations',
    accent: 'amber',
    classTopics: [
      'Setting goals, planning, and following up as a team (Think Right, Work Right, Work with People)',
      'Making decisions together through consensus, and understanding people with DISC',
    ],
    whatWeLearned: [
      'To share information and explain our ideas so that teammates can follow',
      'To link the problem we see to a solution that actually fits it',
    ],
    whatWeDid:
      'Team brainstorm on "The Lost Freshman Challenge": a new student cannot find their classroom 10 minutes before class. We presented the problem, our solution, and why it works, then built a four-week plan.',
    whatWeGot:
      'Our first idea solved the wrong problem. Once we got more information, we realised the real cause was different, which taught us that engineers solve the right problem, not the first one they see.',
    photos: [
      {
        id: 'w2-p1',
        src: '/assets/aistudio/Week_02_Photo_01_90d47a22.jpg',
        alt: 'Students gathered around a tablet discussing their plan in Week 02',
        caption: 'Team brainstorming on The Lost Freshman Challenge.',
        orientation: 'landscape',
      },
      {
        id: 'w2-p2',
        src: '/assets/aistudio/Week_02_Photo_02_d18bbd34.jpg',
        alt: 'Group presenting Problem, Solution, and Why slides in front of the class',
        caption: 'Presenting Problem, Solution, and Why to the class.',
        orientation: 'landscape',
      },
      {
        id: 'w2-p3',
        src: '/assets/aistudio/Week_02_Photo_03_3e202850.jpg',
        alt: 'Team presenting the Influential DISC profile slide in front of the projector',
        caption: 'Exploring team communication styles through DISC.',
        orientation: 'landscape',
      },
      {
        id: 'w2-p4',
        src: '/assets/aistudio/Week_02_Photo_04_8d7d14bf.jpg',
        alt: 'Class session listing core engineering skills on the screen',
        caption: 'Key traits discussed: creativity, leadership, communication, ethics, critical thinking, and teamwork.',
        orientation: 'landscape',
      },
      {
        id: 'w2-p5',
        src: '/assets/aistudio/Week_02_Photo_05_31d05470.jpg',
        alt: 'Three students checking information together on a phone and tablet',
        caption: 'Sharing information and aligning ideas at the table.',
        orientation: 'landscape',
      },
      {
        id: 'w2-p6',
        src: '/assets/aistudio/Week_02_Photo_06_43686d0f.jpg',
        alt: 'Two students smiling during a Week 02 class moment',
        caption: 'Working together in class during Week 02.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 3,
    code: 'Week 03',
    title: 'Computer Aided Design',
    subtitle: 'From an idea in your head to a design anyone can read.',
    tags: ['Onshape', 'Sketch', '3D model'],
    category: 'design-hardware',
    accent: 'cyan',
    classTopics: [
      'Designing with Onshape: sketching, then forming and cutting 3D shapes',
      'Reading orthographic views of a part from different sides',
    ],
    whatWeLearned: [
      'How a 2D sketch turns into a 3D model',
      'How to communicate a shape through its front, side, and top views',
    ],
    whatWeDid:
      'We modelled a cube, a filleted cube, a bottle, and a robot base in Onshape, then designed a name tag for the laser cutter.',
    whatWeGot:
      'Small sketch mistakes become big problems in 3D, so we learned to fix our constraints before extruding and verify views from every side.',
    photos: [
      {
        id: 'w3-p1',
        src: '/assets/aistudio/Week_03_Photo_01_2f78acdb.jpg',
        alt: 'Onshape tutorial slide showing Sketch, Forming and Cutting, and View Orientation',
        caption: 'Learning the Onshape workflow: sketch, form and cut, and adjust view orientation.',
        orientation: 'landscape',
      },
      {
        id: 'w3-p2',
        src: '/assets/aistudio/Week_03_Photo_02_50667171.jpg',
        alt: 'Orthographic drawing example projected with Top, Front, Right Side, and Isometric views',
        caption: 'Reading and drawing orthographic views from multiple angles.',
        orientation: 'landscape',
      },
      {
        id: 'w3-p3',
        src: '/assets/aistudio/Week_03_Photo_03_73882146.jpg',
        alt: 'Lab briefing in the maker space on safety and equipment usage conditions',
        caption: 'Maker space briefing and safety rules before fabrication.',
        orientation: 'landscape',
      },
      {
        id: 'w3-p4',
        src: '/assets/aistudio/Week_03_Photo_04_52cfbe54.jpg',
        alt: 'Students working on laptops in the CAD lab',
        caption: 'Practising 3D modelling on laptops in class.',
        orientation: 'landscape',
      },
      {
        id: 'w3-p5',
        src: '/assets/aistudio/Week_03_Photo_05_f9f30c8b.jpg',
        alt: 'Row of students modelling CAD parts in Onshape on their laptops',
        caption: 'Building the cube, bottle, robot base, and name tag in Onshape.',
        orientation: 'landscape',
      },
      {
        id: 'w3-p6',
        src: '/assets/aistudio/Week_03_Photo_06_78fe40fc.jpg',
        alt: 'Student wearing a white safety helmet during a classroom demonstration',
        caption: 'Interactive classroom demonstration during the CAD week.',
        orientation: 'portrait',
      },
    ],
  },
  {
    weekNumber: 4,
    code: 'Week 04',
    title: 'Basic Embedded Systems',
    subtitle: 'When code on a screen controls something real.',
    tags: ['Embedded', 'Microcontroller', 'Arduino IDE'],
    category: 'design-hardware',
    accent: 'emerald',
    classTopics: [
      'What embedded systems and microcontrollers are',
      'Connecting our code to the ESP32 board and the robot kit',
    ],
    whatWeLearned: [
      'How to write code and upload it to the board through the Arduino IDE',
      'How the code, the wiring, and the hardware depend on each other',
    ],
    whatWeDid:
      'We blinked LEDs, dimmed them with PWM, read a potentiometer, and drove the robot with serial commands, working together on the robot kit.',
    whatWeGot:
      'Connecting software to the ESP32 and robot kit taught us to inspect both the wiring and the code together whenever hardware behaves unexpectedly.',
    photos: [
      {
        id: 'w4-p1',
        src: '/assets/aistudio/Week_04_Photo_01_4f44a054.jpg',
        alt: 'Student programming a robot motor sketch in Arduino IDE beside the ESP32 board',
        caption: 'Writing and uploading motor control code in Arduino IDE.',
        orientation: 'portrait',
      },
      {
        id: 'w4-p2',
        src: '/assets/aistudio/Week_04_Photo_02_a3f25b59.jpg',
        alt: 'Two students inspecting and adjusting their yellow-wheeled robot kit',
        caption: 'Testing the wheeled robot kit alongside laptop code.',
        orientation: 'portrait',
      },
      {
        id: 'w4-p3',
        src: '/assets/aistudio/Week_04_Photo_03_de3c6839.jpg',
        alt: 'Students watching the robot kit on their desk connected to a laptop',
        caption: 'Watching the robot respond to uploaded commands.',
        orientation: 'landscape',
      },
      {
        id: 'w4-p4',
        src: '/assets/aistudio/Week_04_Photo_04_052353c3.jpg',
        alt: 'Close teamwork testing the ESP32 robot kit with laptop and wiring',
        caption: 'Checking wiring and serial commands together.',
        orientation: 'landscape',
      },
      {
        id: 'w4-p5',
        src: '/assets/aistudio/Week_04_Photo_05_e89c53d4.jpg',
        alt: 'Classroom demonstration introducing the hardware kits and whiteboard diagram',
        caption: 'Motion equation and hardware kit demonstration in class.',
        orientation: 'landscape',
      },
      {
        id: 'w4-p6',
        src: '/assets/aistudio/Week_04_Photo_06_3c124a6e.jpg',
        alt: 'Projected robot movement challenge instructions in the embedded lab',
        caption: 'Movement challenges: forward 1 meter, 90-degree turn, and circular path.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 5,
    code: 'Week 05',
    title: 'Intelligent Systems',
    subtitle: 'Teaching machines to learn from images and data.',
    tags: ['AI', 'Image processing', 'Data'],
    category: 'ai-data',
    accent: 'cobalt',
    classTopics: [
      'The basics of AI, machine learning, and image processing',
      'Noise and image filtering, as shown in the class slides',
    ],
    whatWeLearned: [
      'The difference between processing an image and classifying it',
      'How lighting, camera angle, and background change the data a model sees',
    ],
    whatWeDid:
      'We tuned colour filters to pick out stones, then trained an image model in Teachable Machine using objects and body poses.',
    whatWeGot:
      'We saw firsthand how sensitive image models are to lighting, angles, and background clutter, and how adding varied samples and a background class makes predictions more reliable.',
    photos: [
      {
        id: 'w5-p1',
        src: '/assets/aistudio/Week_05_Photo_01_e10f3c30.jpg',
        alt: 'Two students holding a pose in front of the Teachable Machine challenge slide',
        caption: 'Collecting body pose data for the Teachable Machine challenge.',
        orientation: 'portrait',
      },
      {
        id: 'w5-p2',
        src: '/assets/aistudio/Week_05_Photo_02_e84dab0c.jpg',
        alt: 'Class slide introducing Noise and Image Filtering',
        caption: 'Lecture on Noise and Image Filtering.',
        orientation: 'landscape',
      },
      {
        id: 'w5-p3',
        src: '/assets/aistudio/Week_05_Photo_03_dea0fb1c.jpg',
        alt: 'Class slide explaining image Thresholding and binary segmentation',
        caption: 'Understanding grayscale thresholding and image segmentation.',
        orientation: 'landscape',
      },
      {
        id: 'w5-p4',
        src: '/assets/aistudio/Week_05_Photo_04_b1d58e75.jpg',
        alt: 'Student demonstrating hand gestures for image classification training',
        caption: 'Testing hand gesture classes for model training.',
        orientation: 'portrait',
      },
      {
        id: 'w5-p5',
        src: '/assets/aistudio/Week_05_Photo_05_a7878b33.jpg',
        alt: 'Students demonstrating a full-body pose in the classroom',
        caption: 'Capturing full-body pose samples in class.',
        orientation: 'portrait',
      },
    ],
  },
  {
    weekNumber: 6,
    code: 'Week 06',
    title: 'Natural Language Processing',
    subtitle: 'Exploring language models and experimenting with AI.',
    tags: ['Language models', 'Transformer', 'AI experiment'],
    category: 'ai-data',
    accent: 'cobalt',
    classTopics: [
      'An overview of AI, machine learning, and language models',
      'How input becomes output, and the idea behind the Transformer',
    ],
    whatWeLearned: [
      'The steps a language model takes to process text',
      'Bonus: classifying images with Teachable Machine',
    ],
    whatWeDid:
      'We tested an image model through a webcam and watched how its predictions changed, then built a simple chatbot flow in Langflow.',
    whatWeGot:
      'Watching live webcam predictions alongside the Transformer and Langflow sessions showed us both how language models turn input into output and how strongly training data shapes every answer.',
    photos: [
      {
        id: 'w6-p1',
        src: '/assets/aistudio/Week_06_Photo_01_02b7d772.jpg',
        alt: 'Slide showing Evolution of Artificial Intelligence from AI to Generative AI',
        caption: 'Evolution of Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI.',
        orientation: 'portrait',
      },
      {
        id: 'w6-p2',
        src: '/assets/aistudio/Week_06_Photo_02_0d4eb744.jpg',
        alt: 'Slide illustrating Language Model Process for Users from input to output',
        caption: 'How a Large Language Model takes user input and produces output.',
        orientation: 'portrait',
      },
      {
        id: 'w6-p3',
        src: '/assets/aistudio/Week_06_Photo_03_9a2b491b.jpg',
        alt: 'Transformer Model architecture diagram from Attention is All You Need',
        caption: 'Inside the Transformer architecture and token probability scoring.',
        orientation: 'portrait',
      },
      {
        id: 'w6-p4',
        src: '/assets/aistudio/Week_06_Photo_04_b3eed56e.jpg',
        alt: 'Students clustered around laptops testing AI flows in class',
        caption: 'Hands-on experimentation in groups around laptops.',
        orientation: 'landscape',
      },
      {
        id: 'w6-p5',
        src: '/assets/aistudio/Week_06_Photo_05_6d3ff54b.jpg',
        alt: 'Students working on laptops facing the classroom screen',
        caption: 'Building and testing workflows during Week 06.',
        orientation: 'landscape',
      },
      {
        id: 'w6-p6',
        src: '/assets/aistudio/Week_06_Photo_06_fc6a5590.jpg',
        alt: 'Laptop screen running Teachable Machine webcam preview with Class 1 at 98%',
        caption: 'Testing an image classification model live via webcam in Teachable Machine.',
        orientation: 'portrait',
      },
    ],
  },
  {
    weekNumber: 7,
    code: 'Week 07',
    title: 'Happy Coding',
    subtitle: 'POP-168: four labs that connect code to circuits.',
    tags: ['LED', 'Music', 'LDR + SLCD'],
    category: 'design-hardware',
    accent: 'emerald',
    classTopics: [
      'The structure of an Arduino program: setup(), loop(), and uploading',
      'Four labs: LED, sound, LDR light sensor, and the SLCD screen',
    ],
    whatWeLearned: [
      'To control outputs and set the timing of a blink or a tone',
      'To read light levels through the ADC and the Serial Monitor, and show text on the SLCD',
    ],
    whatWeDid:
      'We made an LED stay off for 1 second and on for 5 seconds, played notes on a speaker, read the LDR, and scrolled text across the SLCD, then combined the parts into one project.',
    whatWeGot:
      'Working through the four POP-168 labs connected timing, analog sensor readings, sound output, and SLCD display logic into one integrated circuit.',
    photos: [
      {
        id: 'w7-p1',
        src: '/assets/aistudio/Week_07_Photo_01_84e15bfd.jpg',
        alt: 'Student standing in the electronics lab beside a laptop with Arduino code',
        caption: 'Lab session working with the POP-168 board and Arduino code.',
        orientation: 'landscape',
      },
      {
        id: 'w7-p2',
        src: '/assets/aistudio/Week_07_Photo_02_1dd13d42.jpg',
        alt: 'Students and component boxes across the electronics lab tables',
        caption: 'Organising component boxes and kits across the lab.',
        orientation: 'landscape',
      },
      {
        id: 'w7-p3',
        src: '/assets/aistudio/Week_07_Photo_03_8b45dce8.jpg',
        alt: 'Students working in small groups at tables in the lab',
        caption: 'Lab teams building and testing circuits together.',
        orientation: 'landscape',
      },
      {
        id: 'w7-p4',
        src: '/assets/aistudio/Week_07_Photo_04_8139f072.jpg',
        alt: 'Students listening attentively during the lab briefing',
        caption: 'Following the lab explanation before wiring.',
        orientation: 'landscape',
      },
      {
        id: 'w7-p5',
        src: '/assets/aistudio/Week_07_Photo_05_d40c8834.jpg',
        alt: 'Two students wiring components onto a breadboard and board',
        caption: 'Wiring the LED and sensor circuits at the table.',
        orientation: 'landscape',
      },
      {
        id: 'w7-p6',
        src: '/assets/aistudio/Week_07_Photo_06_3906774e.jpg',
        alt: 'Four students leaning in to check wiring diagram and Arduino code',
        caption: 'Debugging breadboard wiring and Active High / Active Low LED connections together.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 8,
    code: 'Week 08',
    title: 'First Project Completion',
    subtitle: 'Bringing code, hardware, and teamwork together in one project.',
    tags: ['First project', 'Robot', 'Build as a team'],
    category: 'foundations',
    accent: 'amber',
    classTopics: [
      'Combining many skills into one working system',
      'Preparing and testing the robot on the competition field',
    ],
    whatWeLearned: [
      'How to link our program to the mechanics and the controls',
      'How to communicate and split roles during a real project',
    ],
    whatWeDid:
      'The Gemstone Color Sorting Robot competition: our robot had to sort coloured stones on the field in manual and autonomous rounds, followed by a presentation and a look behind the scenes.',
    whatWeGot:
      'Building and running our robot across manual and autonomous rounds showed us how software, mechanics, controls, and clear team roles must work together on the real field.',
    photos: [
      {
        id: 'w8-p1',
        src: '/assets/aistudio/Week_08_Photo_01_b29cbfc4.jpg',
        alt: 'Team posing proudly in yellow jerseys holding their completed robot',
        caption: 'Team photo with the completed Gemstone Color Sorting Robot.',
        orientation: 'landscape',
      },
      {
        id: 'w8-p3',
        src: '/assets/aistudio/Week_08_Photo_03_5d72282a.jpg',
        alt: 'Robot with AprilTag marker and gripper positioned beside coloured stones on the field',
        caption: 'Our robot with gripper and marker beside the coloured stones.',
        orientation: 'portrait',
      },
      {
        id: 'w8-p4',
        src: '/assets/aistudio/Week_08_Photo_04_dd29358c.jpg',
        alt: 'Robot gripping a red stone toward the red target zone while a green stone sits in the green zone',
        caption: 'Sorting coloured stones into their matching target zones on the competition field.',
        orientation: 'portrait',
      },
      {
        id: 'w8-p5',
        src: '/assets/aistudio/Week_08_Photo_05_a43214ca.jpg',
        alt: 'Monitor showing the live broadcast dashboard of the competition',
        caption: 'Behind the scenes of the competition livestream.',
        orientation: 'portrait',
      },
      {
        id: 'w8-p6',
        src: '/assets/aistudio/Week_08_Photo_06_eeec85d5.jpg',
        alt: 'Student resting in a chair beside the robot hardware and laptop after intensive work',
        caption: 'Taking a breather beside the robot and code.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 9,
    code: 'Week 09',
    title: 'Three Challenges',
    subtitle: 'Different fields, different problems to solve.',
    tags: ['Challenges', 'Track + Maze', 'Test & adjust'],
    category: 'design-hardware',
    accent: 'coral',
    classTopics: [
      'Testing our robot against the conditions of each field',
      'Spotting problems and adjusting how we control the robot',
    ],
    whatWeLearned: [
      'To read a curved track and the obstacles from the camera image',
      'To prepare our equipment and test before running on the real field',
    ],
    whatWeDid:
      'Three challenges: a curved race track, a maze, and a target to hit. Each one had its own rules, and we had to adapt our robot to every field.',
    whatWeGot:
      'Testing on each distinct course—curved track, maze, and target—highlighted how field conditions require tuning control parameters and checking equipment beforehand.',
    photos: [
      {
        id: 'w9-p1',
        src: '/assets/aistudio/Week_09_Photo_01_a0b99800.jpg',
        alt: 'Blue zig-zag tabletop maze with GOAL sign at the end',
        caption: 'The blue tabletop maze leading to the GOAL gate.',
        orientation: 'landscape',
      },
      {
        id: 'w9-p2',
        src: '/assets/aistudio/Week_09_Photo_02_1c103487.jpg',
        alt: 'Curved race track marked START to FINISH with red and white barriers',
        caption: 'The curved race track from START to FINISH.',
        orientation: 'landscape',
      },
      {
        id: 'w9-p3',
        src: '/assets/aistudio/Week_09_Photo_03_f841c6a0.jpg',
        alt: 'Student preparing batteries and sorting fasteners at the parts station',
        caption: 'Preparing batteries and hardware parts before testing.',
        orientation: 'landscape',
      },
      {
        id: 'w9-p4',
        src: '/assets/aistudio/Week_09_Photo_04_bd64abaf.jpg',
        alt: 'Paper target cutout mounted on the pink barrier for the target challenge',
        caption: 'The target mounted on the pink arena wall.',
        orientation: 'landscape',
      },
      {
        id: 'w9-p5',
        src: '/assets/aistudio/Week_09_Photo_05_3bb4cc7f.jpg',
        alt: 'Three students giving thumbs up beside the race track table',
        caption: 'Ready at the track during Week 09.',
        orientation: 'landscape',
      },
      {
        id: 'w9-p6',
        src: '/assets/aistudio/Week_09_Photo_06_79942ae0.jpg',
        alt: 'Student smiling with a peace sign beside the blue maze and tablet',
        caption: 'Testing and documenting the maze challenge.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 10,
    code: 'Week 10',
    title: 'Build a Simple Game',
    subtitle: 'Unity: from a starter game to Game Jam #40.',
    tags: ['Unity', '2 players, 1 screen', 'Game Jam #40'],
    category: 'games-play',
    accent: 'amber',
    classTopics: [
      'Getting started with Unity and setting up the tools from the guide',
      'Players, scores, and win conditions, using the examples from class',
    ],
    whatWeLearned: [
      'To connect rules, goals, and controls so that players understand the game',
      'To prepare a game page that explains the idea, the mechanics, and the credits',
    ],
    whatWeDid:
      'Game Jam #40: in pairs, we made a game for at least two players on one screen that reminds people of CPE102, and submitted it as a WebGL or PC build on itch.io by 12 November 2026.',
    whatWeGot:
      'Going from Unity starter components and C# score scripts to a two-player local game taught us how rules, win conditions, and clear game pages make an experience understandable.',
    photos: [
      {
        id: 'w10-p1',
        src: '/assets/aistudio/Week_10_Photo_01_0c0d76e4.jpg',
        alt: 'Students working on laptops in rows during the Unity game development lab',
        caption: 'Setting up Unity projects together in class.',
        orientation: 'landscape',
      },
      {
        id: 'w10-p2',
        src: '/assets/aistudio/Week_10_Photo_02_02af8406.jpg',
        alt: 'Game Design Theory book beside a microphone and plush mascot on the desk',
        caption: 'Game Design Theory reference on the desk.',
        orientation: 'landscape',
      },
      {
        id: 'w10-p3',
        src: '/assets/aistudio/Week_10_Photo_03_8b87fdda.jpg',
        alt: 'Class slide demonstrating adding the Player component in Unity Inspector',
        caption: 'Adding Player components and inspecting properties in Unity.',
        orientation: 'landscape',
      },
      {
        id: 'w10-p4',
        src: '/assets/aistudio/Week_10_Photo_04_cdb426eb.jpg',
        alt: 'Unity Inspector showing CoinScore C# MonoBehaviour script with win condition check',
        caption: 'Writing C# MonoBehaviour scripts for coin scoring and win conditions.',
        orientation: 'portrait',
      },
      {
        id: 'w10-p5',
        src: '/assets/aistudio/Week_10_Photo_05_1116db52.jpg',
        alt: 'Students collaborating and discussing game mechanics on laptops',
        caption: 'Testing game mechanics and helping classmates debug.',
        orientation: 'landscape',
      },
      {
        id: 'w10-p6',
        src: '/assets/aistudio/Week_10_Photo_06_8c18a3f3.jpg',
        alt: 'Student at the front desk with microphone during the Unity session',
        caption: 'Classroom session during Build a Simple Game.',
        orientation: 'portrait',
      },
    ],
  },
  {
    weekNumber: 11,
    code: 'Week 11',
    title: 'Network Security',
    subtitle: 'Looking at the web with a careful eye.',
    tags: ['Web security', 'Network', 'Training lab'],
    category: 'systems-security',
    accent: 'cyan',
    classTopics: [
      'How to think about network and web security',
      'Learning through practice in a safe, simulated environment',
    ],
    whatWeLearned: [
      'To notice what a web page reveals and how websites really work',
      'To keep practice in a training system separate from using real websites',
    ],
    whatWeDid:
      'A talk from a cyber security engineer at the Secretariat of the Cabinet, plus hands-on exercises on HackThisSite.',
    whatWeGot:
      'Practising in a controlled training environment taught us to inspect how websites work beneath the surface while strictly separating simulated labs from real-world systems.',
    photos: [
      {
        id: 'w11-p1',
        src: '/assets/aistudio/Week_11_Photo_01_1b6ef87c.jpg',
        alt: 'Cybersecurity talk slide displaying top visited websites table',
        caption: 'Guest talk on web traffic and cybersecurity fundamentals.',
        orientation: 'portrait',
      },
      {
        id: 'w11-p2',
        src: '/assets/aistudio/Week_11_Photo_02_22ea5137.jpg',
        alt: 'Laptop screen displaying a simulated HackThisSite realistic training mission',
        caption: 'Hands-on web security training mission on HackThisSite.',
        orientation: 'portrait',
      },
      {
        id: 'w11-p3',
        src: '/assets/aistudio/Week_11_Photo_03_901d0c5c.jpg',
        alt: 'Projected slide continuing the website traffic ranking overview',
        caption: 'Discussing web services and traffic patterns during the talk.',
        orientation: 'portrait',
      },
      {
        id: 'w11-p4',
        src: '/assets/aistudio/Week_11_Photo_04_c2d75aa9.jpg',
        alt: 'Snacks and water bottles alongside a tablet and laptop during the lab session',
        caption: 'Fueling up on the desk while working through training labs.',
        orientation: 'portrait',
      },
      {
        id: 'w11-p5',
        src: '/assets/aistudio/Week_11_Photo_05_02b77e14.jpg',
        alt: 'Cybersecurity illustration with lock icons and digital shields',
        caption: 'Network and web security theme graphic.',
        orientation: 'wide',
      },
    ],
  },
  {
    weekNumber: 12,
    code: 'Week 12',
    title: 'Operating Systems',
    subtitle: 'Ubuntu Server: from a virtual machine to a website and a database.',
    tags: ['VM + Ubuntu', 'SSH', 'Apache, PHP, MySQL'],
    category: 'systems-security',
    accent: 'cobalt',
    classTopics: [
      'Creating a VM, installing Ubuntu Server, and connecting to it over SSH',
      'Installing and setting up Apache, PHP, MySQL, and phpMyAdmin',
    ],
    whatWeLearned: [
      'The difference between the host OS and the guest OS, and how user permissions work',
      'How to connect a PHP page to a database and check the result in a browser',
    ],
    whatWeDid:
      'We built a web app on Ubuntu running inside a VM, connected it to a database, and wrote a PDF report covering each step, the problems we hit, and how we explained them.',
    whatWeGot:
      'Setting up Ubuntu Server in VMware, logging in via SSH, configuring Apache, PHP, MySQL, and phpMyAdmin, and documenting our steps clarified how host/guest OS layers and permissions interact.',
    photos: [
      {
        id: 'w12-p1',
        src: '/assets/aistudio/Week_12_Photo_01_5fc1f20c.jpg',
        alt: 'Lab guide slide showing Create a New VM specs for Ubuntu Server',
        caption: 'VMware Ubuntu Server setup guide: 4 GB RAM, 2 Core CPU, 15 GB disk, and OpenSSH.',
        orientation: 'wide',
        kind: 'manual',
      },
      {
        id: 'w12-p2',
        src: '/assets/aistudio/Week_12_Photo_02_d08fc3d4.jpg',
        alt: 'Web server lab manual page showing phpinfo test, ip a command, and browser output',
        caption: 'Web server manual: testing PHP and verifying Apache output in the browser.',
        orientation: 'portrait',
        kind: 'manual',
      },
    ],
  },
  {
    weekNumber: 13,
    code: 'Week 13',
    title: 'Project Progress',
    subtitle: "Sharing what we've done so far, and planning where to go next.",
    tags: ['Project plan', 'Progress', 'Test & share'],
    category: 'foundations',
    accent: 'emerald',
    classTopics: [
      'Presenting our project plan and progress clearly',
      'Explaining what we tried and deciding the next steps',
    ],
    whatWeLearned: [
      'To organise our ideas into a clear project-plan slide deck',
      'To play-test our work and find what could make the experience better',
    ],
    whatWeDid:
      'A 10-minute progress presentation followed by 5 minutes of Q&A, plus testing our project in front of the class.',
    whatWeGot:
      'Presenting our work-in-progress and running live tests in front of the class helped us organise our project plan and spot concrete improvements for the final stretch.',
    photos: [
      {
        id: 'w13-p1',
        src: '/assets/aistudio/Week_13_Photo_01_261ddbe6.jpg',
        alt: 'Students seated in a row with laptops smiling during Week 13',
        caption: 'Classmates seated together during the Week 13 progress session.',
        orientation: 'landscape',
      },
      {
        id: 'w13-p2',
        src: '/assets/aistudio/Week_13_Photo_02_b3e709b3.jpg',
        alt: 'Student speaking into a microphone during project progress presentation',
        caption: 'Delivering the 10-minute project progress presentation.',
        orientation: 'landscape',
      },
      {
        id: 'w13-p3',
        src: '/assets/aistudio/Week_13_Photo_03_29bfbb28.jpg',
        alt: 'Presenters standing at the front whiteboard while classmates listen at their laptops',
        caption: 'Presenting our progress and answering questions from the class.',
        orientation: 'landscape',
      },
      {
        id: 'w13-p4',
        src: '/assets/aistudio/Week_13_Photo_04_8c1dda72.jpg',
        alt: 'Team of three students standing in front of their BREACH game title slide',
        caption: 'Presenting the project title screen and plan.',
        orientation: 'landscape',
      },
      {
        id: 'w13-p5',
        src: '/assets/aistudio/Week_13_Photo_05_627f9a7c.jpg',
        alt: 'Two presenters setting up their laptop demo while speaking on the mic',
        caption: 'Preparing the live project test during the presentation.',
        orientation: 'landscape',
      },
      {
        id: 'w13-p6',
        src: '/assets/aistudio/Week_13_Photo_06_e3b24679.jpg',
        alt: 'Three presenters standing together during the Q&A segment',
        caption: 'Wrapping up the 5-minute Q&A segment.',
        orientation: 'landscape',
      },
    ],
  },
  {
    weekNumber: 14,
    code: 'Week 14',
    title: 'Game Day',
    subtitle: "Play, swap ideas, and see games through the players' eyes.",
    tags: ['Game Day', 'Play together', 'Player experience'],
    category: 'games-play',
    accent: 'coral',
    classTopics: [
      'Playing games together as a class',
      'Tournaments in Valorant, Overwatch, RoV, and TFT',
    ],
    whatWeLearned: [
      'To watch how people play, talk to each other, and react as a group',
      'To compare playing on our devices with playing around the same table',
    ],
    whatWeDid:
      'We played games together on phones, tablets, and around the activity table.',
    whatWeGot:
      'Observing how classmates communicated, reacted, and stayed engaged across both screen-based tournaments and tabletop games gave us fresh perspective on player experience.',
    photos: [
      {
        id: 'w14-p1',
        src: '/assets/aistudio/Week_14_Photo_01_a876a00b.jpg',
        alt: 'Students seated around wooden floor tables playing a card game together',
        caption: 'Playing tabletop card games together around the wooden table.',
        orientation: 'portrait',
        kind: 'activity',
      },
      {
        id: 'w14-p2',
        src: '/assets/aistudio/Week_14_Photo_02_4a3051c6.jpg',
        alt: 'Students gathered in the computer lab playing mobile and tablet games together',
        caption: 'Playing together on phones and tablets in the lab.',
        orientation: 'landscape',
        kind: 'activity',
      },
      {
        id: 'w14-p3',
        src: '/assets/aistudio/Week_14_Photo_03_a2bd6cdf.jpg',
        alt: 'Group of students seated around desks playing mobile games on phones and iPad',
        caption: 'Squad playtesting on phones and tablets during Game Day.',
        orientation: 'landscape',
        kind: 'activity',
      },
      {
        id: 'w14-p4',
        src: '/assets/aistudio/Week_14_Photo_04_9cb3604b.jpg',
        alt: 'Students playing Poker and Slave cards and chips around a classroom table',
        caption: 'Tabletop Poker & Slave games in the classroom.',
        orientation: 'portrait',
        kind: 'activity',
      },
    ],
    gameImages: [
      {
        id: 'w14-g1',
        src: '/assets/aistudio/Week_14_Photo_05_f22241e8.jpg',
        alt: 'Teamfight Tactics (TFT) cover artwork',
        caption: 'Teamfight Tactics (TFT)',
        gameTitle: 'Teamfight Tactics',
        orientation: 'wide',
        kind: 'game',
      },
      {
        id: 'w14-g2',
        src: '/assets/aistudio/Week_14_Photo_06_f645f2b8.jpg',
        alt: 'RoV 5v5 game icon',
        caption: 'RoV (Arena of Valor)',
        gameTitle: 'RoV',
        orientation: 'square',
        kind: 'game',
      },
      {
        id: 'w14-g3',
        src: '/assets/aistudio/Week_14_Photo_07_4420b0cc.png',
        alt: 'Valorant logo',
        caption: 'Valorant',
        gameTitle: 'Valorant',
        orientation: 'wide',
        kind: 'game',
      },
      {
        id: 'w14-g4',
        src: '/assets/aistudio/Week_14_Photo_08_591d8faf.jpg',
        alt: 'Among Us game artwork',
        caption: 'Among Us',
        gameTitle: 'Among Us',
        orientation: 'wide',
        kind: 'game',
      },
      {
        id: 'w14-g5',
        src: '/assets/aistudio/Week_14_Photo_09_810eb062.jpg',
        alt: 'Chayen party game icon',
        caption: 'Chayen',
        gameTitle: 'Chayen',
        orientation: 'square',
        kind: 'game',
      },
      {
        id: 'w14-g6',
        src: '/assets/aistudio/Week_14_Photo_10_9107732a.jpg',
        alt: 'UNO card game artwork',
        caption: 'UNO',
        gameTitle: 'UNO',
        orientation: 'wide',
        kind: 'game',
      },
      {
        id: 'w14-g7',
        src: '/assets/aistudio/Week_14_Photo_11_bf5556d9.jpg',
        alt: 'Poker and Slave playing cards and chips tabletop image',
        caption: 'Poker & Slave Tabletop Card Game',
        gameTitle: 'Poker & Slave',
        orientation: 'portrait',
        kind: 'game',
      },
    ],
  },
  {
    weekNumber: 15,
    code: 'Week 15',
    title: 'Final Exam',
    subtitle: 'One last challenge to bring the whole semester together.',
    tags: ['Final exam', 'Review', 'Wrap-up'],
    category: 'foundations',
    accent: 'cobalt',
    classTopics: [
      'The final exam on Friday 11 December 2026, covering everything from Weeks 1–14',
      'Submitting the final version of this Viewbook',
    ],
    whatWeLearned: [
      'How every topic, from CAD and circuits to AI, games, and servers, connects to the others',
      'That reviewing as a team helps us remember far more than studying alone',
    ],
    whatWeDid:
      'We reviewed the whole semester together, prepared our notes, and took the final exam while compiling the final version of this Viewbook.',
    whatWeGot:
      'Looking back across all 14 prior weeks showed how CAD, embedded systems, AI, game design, network security, and operating systems connect into one shared engineering foundation.',
    photos: [
      {
        id: 'w15-p1',
        src: '/assets/aistudio/image_b8071638.png',
        alt: 'CPE102 Final Exam Cheat Sheet notes beside a blue penguin plushie on a wooden desk',
        caption: 'CPE102 Final Exam Cheat Sheet & lucky penguin mascot on the desk before the 11 Dec 2026 exam.',
        orientation: 'portrait',
      },
    ],
  },
];

export interface SiamBreachCharacter {
  id: string;
  name: string;
  role: string;
  idleSrc: string;
  walkFrames: string[];
  accentHex: string;
  speedSec: number;
  startDelaySec: number;
}

export const FINAL_PROJECT_SIAM_BREACH = {
  label: 'Final Project · CPE102 Capstone',
  title: 'SIAM BREACH',
  tagline: '5 Chapters · 1–3 Players · Bangkok Cyberpunk Pixel-Art Mystery',
  description:
    'Built as our team’s interactive web game project using Phaser 3: a rain-drenched Bangkok cyberpunk alley adventure playable across Computer (WASD + E), Tablet / iPad (on-screen joystick & tap evidence), and Phone modes across 5 playable chapters for 1–3 players.',
  liveUrl: 'https://siam-breach.siam-breach.workers.dev/',
  ctaLabel: 'Play SIAM BREACH Live',
  modes: [
    { name: 'Computer', detail: 'Keyboard + mouse · WASD & E controls' },
    { name: 'Tablet / iPad', detail: 'Touch joystick + tap-the-evidence' },
    { name: 'Phone', detail: 'Sideways compact controls + extra time' },
  ],
  screenshots: [
    {
      id: 'sb-menu',
      src: '/assets/siam-breach/siam_breach_menu.png',
      alt: 'SIAM BREACH live game title screen in a rainy neon Bangkok alley with four pixel characters',
      caption: 'Title screen: 5 Chapters · 1–3 Players set in a neon-lit rainy Bangkok soi.',
      orientation: 'wide' as const,
    },
    {
      id: 'sb-stage',
      src: '/assets/siam-breach/siam_breach_stage.png',
      alt: 'SIAM BREACH device control mode selector showing Computer, Tablet / iPad, and Phone options',
      caption: 'Cross-device control adaptation for Computer, Tablet / iPad, and Phone.',
      orientation: 'wide' as const,
    },
  ],
  characters: [
    {
      id: 'char-1',
      name: 'Agent Cap',
      role: 'Field Lead',
      idleSrc: '/assets/siam-breach/sprites/player.png',
      walkFrames: [
        '/assets/siam-breach/sprites/player_w1.png',
        '/assets/siam-breach/sprites/player_w2.png',
        '/assets/siam-breach/sprites/player_w3.png',
        '/assets/siam-breach/sprites/player_w4.png',
      ],
      accentHex: '#FB7185',
      speedSec: 13,
      startDelaySec: 0,
    },
    {
      id: 'char-2',
      name: 'Breaker Red',
      role: 'Hardware Ops',
      idleSrc: '/assets/siam-breach/sprites/playerB.png',
      walkFrames: [
        '/assets/siam-breach/sprites/playerB_w1.png',
        '/assets/siam-breach/sprites/playerB_w2.png',
        '/assets/siam-breach/sprites/playerB_w3.png',
        '/assets/siam-breach/sprites/playerB_w4.png',
      ],
      accentHex: '#22D3EE',
      speedSec: 15,
      startDelaySec: -3.5,
    },
    {
      id: 'char-3',
      name: 'Analyst Gold',
      role: 'Intel & Logic',
      idleSrc: '/assets/siam-breach/sprites/playerC.png',
      walkFrames: [
        '/assets/siam-breach/sprites/playerC_w1.png',
        '/assets/siam-breach/sprites/playerC_w2.png',
        '/assets/siam-breach/sprites/playerC_w3.png',
        '/assets/siam-breach/sprites/playerC_w4.png',
      ],
      accentHex: '#FBBF24',
      speedSec: 14,
      startDelaySec: -7,
    },
    {
      id: 'char-4',
      name: 'Shadow V',
      role: 'Cyber Tactician',
      idleSrc: '/assets/siam-breach/sprites/v.png',
      walkFrames: [
        '/assets/siam-breach/sprites/v_w1.png',
        '/assets/siam-breach/sprites/v_w2.png',
        '/assets/siam-breach/sprites/v_w3.png',
        '/assets/siam-breach/sprites/v_w4.png',
      ],
      accentHex: '#34D399',
      speedSec: 16,
      startDelaySec: -10.5,
    },
  ] as SiamBreachCharacter[],
};

export const SYNTHESIS_SECTION = {
  label: 'Connect the dots',
  heading: 'What we tried along the way',
  cards: [
    {
      id: 'design',
      label: 'Design',
      title: 'Make ideas visible',
      text: 'From sketches to 3D models that explain what we have in mind',
      accent: 'cyan',
      linkedCategory: 'design-hardware',
    },
    {
      id: 'hardware',
      label: 'Hardware',
      title: 'Connect code to real things',
      text: 'Boards, circuits, sensors, and robots that show what our code does',
      accent: 'emerald',
      linkedCategory: 'design-hardware',
    },
    {
      id: 'intelligence',
      label: 'Intelligence',
      title: 'Work with data',
      text: 'Exploring images, language, and the results our models give back',
      accent: 'cobalt',
      linkedCategory: 'ai-data',
    },
    {
      id: 'projects',
      label: 'Projects',
      title: 'Combine many skills',
      text: 'Planning, testing, and splitting roles so the whole team moves forward',
      accent: 'amber',
      linkedCategory: 'foundations',
    },
    {
      id: 'systems',
      label: 'Systems',
      title: 'Look behind the web',
      text: 'From operating systems and networks to servers and databases',
      accent: 'coral',
      linkedCategory: 'systems-security',
    },
    {
      id: 'play',
      label: 'Play',
      title: "See through the players' eyes",
      text: 'Rules, controls, and play-testing that open up new perspectives',
      accent: 'amber',
      linkedCategory: 'games-play',
    },
  ] as SynthesisCard[],
};

export const JUNIORS_LETTER = {
  label: 'Pass it on',
  heading: 'To the juniors who are about to start ✦',
  intro:
    "Advice from our team's real experience: what to prepare, what to try, and the moments we hope you get to enjoy too.",
  greeting: 'Hi, future CPE students!',
  opening:
    "This course will throw a lot at you: CAD, circuits, AI, robots, games, and servers, often one after another. Don't panic. Nobody expects you to know it all on day one. Here is what we wish someone had told us:",
  tips: [
    {
      lead: 'Watch the videos before class.',
      body: 'Labs move fast, and the people who watched first finish first.',
    },
    {
      lead: 'Start every project early.',
      body: 'Our robot only worked properly after many test runs on the real field, and that takes time.',
    },
    {
      lead: 'Talk to your TAs.',
      body: 'They have been through all of this and genuinely want to help.',
    },
    {
      lead: 'Get to know your team.',
      body: 'Different people bring different strengths. Different colors, one team!',
    },
    {
      lead: 'Take photos every week.',
      body: "You'll thank yourself when it's time to build your Viewbook.",
    },
  ],
  closing:
    'Most of all, enjoy it. Some of our best memories came from the moments when things broke and we fixed them together.',
  signature: 'From us · Our CPE Journey',
};
